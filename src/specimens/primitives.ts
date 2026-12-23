import * as THREE from 'three';
import { microSurface } from './surface.ts';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { organicGeometry, cisternaGeometry, beadInstances } from './geometry.ts';

type Color = THREE.ColorRepresentation;
type XYZ = [number, number, number];
type Coordinates = readonly number[];
interface ShapeOptions extends THREE.MeshStandardMaterialParameters {
  glass?: boolean;
  glow?: number;
  scale?: Coordinates;
  segments?: number;
  rings?: number;
  strength?: number;
  granular?: boolean;
  arc?: number;
}

export const TAU = Math.PI * 2;

export function material(color: Color, opts: THREE.MeshStandardMaterialParameters = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.36,
    metalness: opts.metalness ?? 0.18,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 1,
    side: opts.side ?? THREE.FrontSide,
  });
}
export function glow(color: Color, intensity = 1.6) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: intensity,
    roughness: 0.28,
    metalness: 0.1,
    transparent: true,
    opacity: 0.92,
  });
}
export function glass(color: Color, opacity = 0.18, extra: THREE.MeshPhysicalMaterialParameters = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    transparent: true,
    opacity,
    roughness: 0.16,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.2,
    ior: 1.33,
    side: THREE.DoubleSide,
    depthWrite: false,
    ...extra,
  });
}
export function add<G extends THREE.BufferGeometry, M extends THREE.Material>(geometry: G, mat: M, position: Coordinates | null, rotation: Coordinates | null, group: THREE.Object3D, scale?: Coordinates) {
  const mesh = new THREE.Mesh(geometry, mat);
  if (position) mesh.position.set(position[0], position[1], position[2]);
  if (rotation) mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  if (scale) mesh.scale.set(scale[0], scale[1], scale[2]);
  group.add(mesh);
  return mesh;
}
export function ball(group: THREE.Object3D, r: number, color: Color, position: Coordinates, opts: ShapeOptions = {}) {
  const mat = opts.glass ? glass(color, opts.opacity ?? 0.3) : opts.glow ? glow(color, opts.glow) : material(color, opts);
  return add(new THREE.SphereGeometry(r, opts.segments ?? 24, opts.rings ?? 16), mat, position, null, group, opts.scale);
}
export function capsule(group: THREE.Object3D, r: number, length: number, color: Color, position: Coordinates, rotation: Coordinates | null = null, opts: ShapeOptions = {}) {
  return add(new THREE.CapsuleGeometry(r, length, 6, 14), opts.glass ? glass(color, opts.opacity ?? 0.2) : material(color, opts), position, rotation, group, opts.scale);
}
export function box(group: THREE.Object3D, sx: number, sy: number, sz: number, color: Color, position: Coordinates, rotation: Coordinates | null = null, opts: ShapeOptions = {}) {
  const mat = opts.glass ? glass(color, opts.opacity ?? 0.2) : opts.glow ? glow(color, opts.glow) : material(color, opts);
  const radius = Math.min(sx, sy, sz) * 0.16;
  return add(new RoundedBoxGeometry(sx, sy, sz, 2, radius), mat, position, rotation, group);
}
export function organic(group: THREE.Object3D, radius: number, color: Color, position: Coordinates, scale: Coordinates = [1, 1, 1], phase = 0, opts: ShapeOptions = {}) {
  const mesh = add(organicGeometry(radius, opts.strength ?? 0.10, phase),
    opts.glass ? glass(color, opts.opacity ?? 0.2) : material(color, { roughness: 0.65, metalness: 0.02, ...opts }),
    position, null, group, scale);
  if (!opts.glass) microSurface(mesh.material, radius > .5 ? 'tissue' : 'protein');
  if (opts.granular) {
    const p = mesh.geometry.attributes.position, points = [];
    for (let row = 3; row < 26; row += 2) for (let col = row % 3; col < 40; col += 3) {
      const index = row * 41 + col;
      points.push([p.getX(index) * 0.985, p.getY(index) * 0.985, p.getZ(index) * 0.985]);
    }
    beadInstances(mesh, points, radius * 0.045, color, [1, 1, 1], 'molecular-surface-relief');
  }
  return mesh;
}
export function cisterna(group: THREE.Object3D, width: number, depth: number, thickness: number, color: Color, position: Coordinates, bend = 0.15, phase = 0) {
  return add(cisternaGeometry(width, depth, thickness, bend, phase),
    microSurface(material(color, { roughness: 0.49, metalness: 0.02, transparent: true, opacity: 0.89 }), 'tissue'), position, null, group);
}
export function torus(group: THREE.Object3D, r: number, tube: number, color: Color, position: Coordinates, rotation: Coordinates | null = null, opts: ShapeOptions = {}) {
  return add(new THREE.TorusGeometry(r, tube, 12, 40, opts.arc ?? TAU), opts.glow ? glow(color, opts.glow) : material(color, opts), position, rotation, group);
}
export function tube(group: THREE.Object3D, points: readonly Coordinates[], radius: number, color: Color, opts: ShapeOptions = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.4);
  const geom = new THREE.TubeGeometry(curve, opts.segments ?? 64, radius, 8, false);
  return add(geom, opts.glow ? glow(color, opts.glow) : material(color, opts), null, null, group);
}
export function specimenPart(parent: THREE.Object3D, title: string, note: string) {
  const part = new THREE.Group();
  part.userData.dissection = { title, note };
  parent.add(part);
  return part;
}

export function label(group: THREE.Object3D, text: string, position: Coordinates, sub = '') {
  if (!group.userData.labels) group.userData.labels = [];
  group.userData.labels.push({ text, sub, position: new THREE.Vector3(...position) });
}
export function rand(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function setDistance(group: THREE.Group, distance: number) {
  group.userData.distance = distance;
  return group;
}
export function knob(group: THREE.Object3D, radius: number, height: number, color: Color, position: XYZ, rotation: XYZ = [0, 0, 0], ridges = 7) {
  const g = new THREE.Group();
  g.position.set(...position);
  g.rotation.set(...rotation);
  add(new THREE.CylinderGeometry(radius, radius, height, 28), material(color, { metalness: 0.55, roughness: 0.35 }), [0, 0, 0], null, g);
  for (let i = 0; i < ridges; i += 1) {
    const y = -height / 2 + (i + 0.5) * (height / ridges);
    torus(g, radius * 0.98, 0.009, 0xd8fff7, [0, y, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.25 });
  }
  group.add(g);
  return g;
}
export function lensElement(group: THREE.Object3D, radius: number, height: number, color: Color, position: XYZ, rotation: XYZ = [0, 0, 0]) {
  const g = new THREE.Group();
  g.position.set(...position);
  g.rotation.set(...rotation);
  const profile = Array.from({length:34},(_,i)=>{
    const d=(i%17)/16;
    const r=i<17 ? d : (33-i)/16;
    const surface=i<17 ? -1 : 1;
    return new THREE.Vector2(radius*r,surface*height*(.17+.40*(1-r*r)));
  });
  const lens=new THREE.LatheGeometry(profile,48);
  add(lens,glass(color,.275,{roughness:.08,clearcoatRoughness:.11,ior:1.52,
    iridescence:.24,iridescenceIOR:1.35,iridescenceThicknessRange:[135,330]}),null,null,g);
  torus(g, radius + 0.015, 0.018, 0xbffcf0, [0, height / 2, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.5 });
  torus(g, radius + 0.015, 0.018, 0xbffcf0, [0, -height / 2, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.5 });
  group.add(g);
  return g;
}
export function screenPanel(group: THREE.Object3D, w: number, h: number, color: Color, position: XYZ, rotation: XYZ = [0, 0, 0]) {
  const g = new THREE.Group();
  g.position.set(...position);
  g.rotation.set(...rotation);
  box(g, w + 0.12, h + 0.12, 0.055, 0x0a1b20, [0, 0, 0], null, { metalness: 0.45 });
  box(g, w, h, 0.045, color, [0, 0, 0.01], null, { glow: 0.45 });
  group.add(g);
  return g;
}
export function beamCylinder(group: THREE.Object3D, radius: number, length: number, color: Color, position: Coordinates, rotation: Coordinates = [0, 0, 0], opacity = 0.2) {
  return add(
    new THREE.CylinderGeometry(radius * 0.55, radius, length, 16, 1, true),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
    position,
    rotation,
    group
  );
}
