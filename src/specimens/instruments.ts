import * as THREE from 'three';
import { add, box, material, TAU } from './primitives.ts';

type XYZ = [number, number, number];
export const steel = 0x9bb5c3, graphite = 0x162a3b, enamel = 0x316575, brass = 0xc98c52;

// Closed, chamfered cross-section. A through bore keeps glass or a beam visible.
export function collar(parent: THREE.Object3D, position: XYZ, r: number, height: number, color = steel, bore = 0) {
  const h = height / 2;
  const bevel = Math.min(height * .22, (r - bore) * .25, .038);
  const profile = [
    [bore, -h], [r - bevel, -h], [r, -h + bevel], [r, h - bevel], [r - bevel, h], [bore, h],
  ];
  if (bore > 0) profile.push([bore, -h]);
  return add(new THREE.LatheGeometry(profile.map(([x,y]) => new THREE.Vector2(x,y)), 48),
    material(color, { metalness: .59, roughness: .29 }), position, null, parent);
}

// Repeated grip ribs and scale ticks share geometry and a single draw call.
export function ticks(parent: THREE.Object3D, count: number, color: number, place: (item: THREE.Object3D, i: number) => void) {
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(), material(color, { roughness: .38, metalness: .24 }), count);
  const item = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    place(item, i);
    item.updateMatrix();
    mesh.setMatrixAt(i, item.matrix);
  }
  parent.add(mesh);
  return mesh;
}

export function grip(parent: THREE.Object3D, position: XYZ, r: number, h: number, color: number, count = 36) {
  const ribs = ticks(parent, count, color, (item, i) => {
    const a = TAU * i / count;
    item.position.set(r * Math.sin(a), 0, r * Math.cos(a));
    item.rotation.y = a;
    item.scale.set(2.5 * r / count, h, .052 * r);
  });
  ribs.position.set(...position);
  return ribs;
}

export function dial(parent: THREE.Object3D, position: XYZ, radius: number, rotation: XYZ = [Math.PI/2,0,0]) {
  const dial = new THREE.Group();
  dial.position.set(...position);
  dial.rotation.set(...rotation);
  dial.scale.setScalar(radius);
  parent.add(dial);
  collar(dial, [0,-.12,0], 1.13, .25, steel);
  collar(dial, [0,.29,0], 1, .65, graphite);
  grip(dial, [0,.3,0], 1, .53, 0x496470, 40);
  collar(dial, [0,.63,0], .88, .1, steel);
  collar(dial, [0,.69,0], .7, .07, enamel);
  box(dial,.09,.05,.55,0xf2c783,[0,.735,-.51],null,{ glow:.3 });
  return dial;
}

// Die-cast tray with a recessed join and a thin metallic rim.
export function tray(parent: THREE.Object3D, width: number, depth: number, y: number, color = graphite) {
  const outline = new THREE.Shape();
  const x = width/2 - .045, z = depth/2 - .045, r = .23;
  outline.moveTo(x-r,z);
  outline.lineTo(-x+r,z);
  outline.quadraticCurveTo(-x,z,-x,z-r);
  outline.lineTo(-x,-z+r);
  outline.quadraticCurveTo(-x,-z,-x+r,-z);
  outline.lineTo(x-r,-z);
  outline.quadraticCurveTo(x,-z,x,-z+r);
  outline.lineTo(x,z-r);
  outline.quadraticCurveTo(x,z,x-r,z);
  for (const [offset, height, scale, tint, edge] of [
    [-.125, .09, 1, color, .042], [-.017, .018, .994, steel, .006], [.018, .055, .99, color, .022],
  ]) {
    const shape = new THREE.ExtrudeGeometry(outline, {
      depth: height, bevelSegments: 3, bevelSize: edge, bevelThickness: edge, curveSegments: 8,
    });
    add(shape, material(tint, { metalness:.42, roughness:.35 }), [0,y+offset,0], [-Math.PI/2,0,0], parent, [scale,scale,1]);
  }
}

// Shared optical barrel: local Y = 0 at the specimen-facing glass, 1 at the thread.
export function objectiveBarrel(parent: THREE.Object3D, position: XYZ, radius: number, length: number, band: number) {
  const lens = new THREE.Group();
  lens.position.set(...position);
  lens.scale.set(radius, length, radius);
  parent.add(lens);
  collar(lens,[0,.065,0],.71,.13,graphite,.48);
  collar(lens,[0,.17,0],.8,.085,steel,.48);
  collar(lens,[0,.413,0],.94,.4,steel,.48);
  collar(lens,[0,.277,0],.96,.068,band,.93);
  collar(lens,[0,.713,0],1,.2,graphite,.48);
  grip(lens,[0,.713,0],1,.154,0x627483,48);
  collar(lens,[0,.86,0],.94,.09,steel,.48);
  collar(lens,[0,.953,0],.77,.1,brass,.48);
  add(new THREE.SphereGeometry(.49,32,16), new THREE.MeshPhysicalMaterial({
    color: 0x23628b, clearcoat: 1, roughness: .14, iridescence: .72, emissive: 0x072133,
  }), [0,.036,0], null, lens, [1,.124,1]);
  return lens;
}


// An opaque display avoids transparent sorting across the curve or moving bars.
export function readout(chart: THREE.Group, w: number, h: number) {
  box(chart,w+.151,h+.151,.106,steel,[0,0,-.082],null,{ metalness:.58 });
  box(chart,w+.113,h+.113,.068,graphite,[0,0,-.026]);
  const face = box(chart,w,h,.037,0x06151e,[0,0,.009],null,{roughness:.73,metalness:0});
  face.material.emissive.setHex(0x061d23);
  for (let i=0;i<4;i++) {
    const x = (i%2 ? 1 : -1)*(w/2+.03);
    const y = (i>1 ? 1 : -1)*(h/2+.03);
    add(new THREE.CylinderGeometry(.015,.015,.009,6),material(steel),[x,y,.01],[Math.PI/2,0,0],chart);
  }
}


// Keep the centre optically clear. The same physical material picks up the
// studio lights at grazing angles, so the rim stays readable as the user orbits.
class InstrumentGlass extends THREE.MeshPhysicalMaterial {
  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms) {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      float edge = pow(1.0 - clamp(abs(dot(normal, geometryViewDir)), 0.0, 1.0), 2.6);
      float glint = smoothstep(0.045, 0.62, max(max(totalSpecular.r, totalSpecular.g), totalSpecular.b));
      outgoingLight += edge * vec3(0.11, 0.24, 0.38);
      diffuseColor.a = min(0.88, diffuseColor.a + 0.42 * edge + 0.29 * glint);
      #include <opaque_fragment>
    `);
  }
}

export function opticalGlass(color: number, opacity: number) {
  return new InstrumentGlass({
    color, opacity, transparent:true, depthWrite:false, side:THREE.DoubleSide,
    roughness:.089, ior:1.47, clearcoat:1, clearcoatRoughness:.07, specularIntensity:1.28,
  });
}
