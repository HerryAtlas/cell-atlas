// Procedural teaching geometry. Shape cues are anatomical approximations,
// not atomic coordinates or calibrated dimensions from a specimen.
import * as THREE from 'three';
import { microSurface } from './surface.ts';

export function organicGeometry(radius = 1, strength = 0.12, phase = 0) {
  const geometry = new THREE.SphereGeometry(radius, 40, 28);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / radius, y = p.getY(i) / radius, z = p.getZ(i) / radius;
    // Cartesian noise is continuous across the UV seam and at both poles.
    const lobes = Math.sin(x * 4.1 + phase) * Math.cos(y * 3.3 - z * 2.7)
      + 0.4 * Math.sin(z * 9 + y * 5 + phase) * Math.cos(x * 7 - y * 2);
    const s = 1 + strength * lobes;
    p.setXYZ(i, x * radius * s, y * radius * s, z * radius * s);
  }
  geometry.computeVertexNormals();
  return geometry;
}

// A closed, bowed membrane sac, with a lumen rather than a solid flat disc.
export function cisternaGeometry(width: number, depth: number, thickness: number, bend = 0.15, phase = 0) {
  const geometry = new THREE.SphereGeometry(1, 40, 20);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const edge = 1 + 0.065 * Math.sin(x * 5 + phase) * Math.cos(z * 6);
    p.setXYZ(i, x * width * edge, y * thickness + bend * (x * x + 0.4 * z * z)
      + thickness * 0.3 * Math.sin(x * 5 + z * 3 + phase), z * depth * edge);
  }
  geometry.computeVertexNormals();
  return geometry;
}

// Closed annular machined part, axis Y; the electron/optical path stays open.
export function annulusGeometry(outer: number, inner: number, height: number, segments = 48) {
  return new THREE.LatheGeometry([
    new THREE.Vector2(inner, -height / 2), new THREE.Vector2(outer, -height / 2),
    new THREE.Vector2(outer, height / 2), new THREE.Vector2(inner, height / 2),
    new THREE.Vector2(inner, -height / 2),
  ], segments);
}

export function beadInstances(parent: THREE.Object3D, points: readonly (readonly number[])[], radius: number,
  color: THREE.ColorRepresentation, scale: [number, number, number] = [1, 1, 1], name = '') {
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(radius, 12, 8),
    new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.02 }), points.length);
  const dummy = new THREE.Object3D();
  dummy.scale.set(...scale);
  points.forEach((point, i) => {
    dummy.position.fromArray(point);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.name = name;
  parent.add(mesh);
  return mesh;
}

interface BilayerOptions {
  width: number;
  depth: number;
  y?: number;
  half?: number;
  spacing?: number;
  holes?: readonly (readonly number[])[];
  ellipse?: boolean;
  mosaic?: boolean;
  transport?: boolean;
}

// Two leaflets with polar heads outside and two inward acyl chains per lipid.
// One chain is kinked; all repeated molecules use just three draw calls.
export function lipidBilayer(parent: THREE.Object3D, { width, depth, y = 0, half = 0.23,
  spacing = 0.22, holes = [], ellipse = false, mosaic = false, transport = false }: BilayerOptions) {
  const group = new THREE.Group();
  group.name = 'phospholipid-bilayer';
  group.position.y = y;
  const sites: [number, number][] = [];
  const nx = Math.floor(width / spacing), nz = Math.floor(depth / spacing);
  for (let ix = 0; ix <= nx; ix++) for (let iz = 0; iz <= nz; iz++) {
    const x = -width / 2 + ix * width / nx + Math.sin(ix * 7 + iz * 11) * spacing * 0.08;
    const z = -depth / 2 + iz * depth / nz + Math.cos(ix * 9 - iz * 4) * spacing * 0.08;
    // The viewer-facing cross section opens only in front of the selected
    // protein. The rear leaflet rows remain continuous behind each cutout.
    if (transport && z>0 && holes.slice(0,2).some(([x0,,r])=>Math.abs(x-x0)<r+.08*z)) continue;
    if (ellipse && (x / (width / 2)) ** 2 + (z / (depth / 2)) ** 2 > 1) continue;
    if (holes.some(([hx, hz, r]) => Math.hypot(x - hx, z - hz) < r)) continue;
    sites.push([x, z]);
  }
  const detailed = mosaic || transport;
  const headR = detailed ? spacing * .488 : Math.min(spacing * .411, half * .63);
  const end = half - headR * .61;
  const tailR = headR * (detailed ? .16 : .206);
  // In the close-up the roots nest inside the head even on the most tilted
  // molecules. A shorter projection distinguishes the bent tail end-on.
  const straightCurve = new THREE.CatmullRomCurve3(mosaic ? [
    new THREE.Vector3(0, half - headR*.45, 0),
    new THREE.Vector3(-.065*headR, end*.76, .04*headR),
    new THREE.Vector3(-.036*headR, end*.48, -.045*headR),
    new THREE.Vector3(-.095*headR, end*.25, .01*headR),
    new THREE.Vector3(-.10*headR, tailR*1.33, .016*headR),
  ] : [
    new THREE.Vector3(0, end, 0),
    new THREE.Vector3(-.07*headR, end * .78, .065*headR),
    new THREE.Vector3(-.038*headR, end * .53, -.035*headR),
    new THREE.Vector3(-.13*headR, end * .27, .06*headR),
    new THREE.Vector3(-.08*headR, 0.012, 0),
  ]);
  const bentCurve = new THREE.CatmullRomCurve3(mosaic ? [
    new THREE.Vector3(0, half - headR*.45, 0),
    new THREE.Vector3(-.04*headR, end*.78, .036*headR),
    new THREE.Vector3(-.12*headR, end*.52, -.066*headR),
    new THREE.Vector3(.24*headR, end*.36, -.018*headR),
    new THREE.Vector3(.56*headR, tailR*2.85, .12*headR),
  ] : [
    new THREE.Vector3(0, end, 0), new THREE.Vector3(-headR*.034, end*.82,.01),
    new THREE.Vector3(.022*headR, end * 0.55, -.01),
    new THREE.Vector3(headR * .51, end * .32, .02), new THREE.Vector3(headR * .62, 0.013, .012),
  ]);
  for (const signs of mosaic ? [[1], [-1]] : [[-1, 1]]) {
    type Site = [number, number, number];
    const headPoints: Site[] = [], straight: Site[] = [], bent: Site[] = [];
    const layer = mosaic ? new THREE.Group() : group;
    if (mosaic) {
      layer.userData.explodeY = signs[0] * 1.35;
      group.add(layer);
    }
    for (const [x, z] of sites) for (const sign of signs) {
      headPoints.push([x, sign * half, z]);
      straight.push([x - headR * 0.45, z, sign]);
      bent.push([x + headR * 0.45, z, sign]);
    }
    const heads = beadInstances(layer, headPoints, headR, mosaic ? 0x439ed6 : 0x409f9f, [1, mosaic ? 1 : .85, 1], 'polar-heads');
    if (detailed) {
      heads.material.dispose();
      heads.geometry.dispose();
      heads.geometry=new THREE.SphereGeometry(headR,22,15);
      heads.material = new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.192,metalness:.013,
        clearcoat:.95,clearcoatRoughness:.129,ior:1.38,vertexColors:true});
      // The dark equator and bounced light on the pole stay with each head
      // during separation. No transparency sorting between hundreds of instances.
      const p=heads.geometry.attributes.position, tones=new Float32Array(p.count*3);
      const color = new THREE.Color();
      for(let n=0;n<p.count;n++){
        const h=Math.abs(p.getY(n)/headR);
        color.setRGB(.46+.54*h,.60+.40*h,.65+.35*h).toArray(tones,n*3);
      }
      heads.geometry.setAttribute('color',new THREE.BufferAttribute(tones,3));
      const cool=new THREE.Color(transport ? 0x0b666e : 0x0e5688);
      const warm=new THREE.Color(transport ? 0x65d3c5 : 0x77cced);
      const head=new THREE.Object3D();
      headPoints.forEach(([x,h,z], i) => {
        const u=.38+.086*Math.cos(i*2.63)+.068*Math.sin(z*9)+.036*Math.sign(h);
        const radius=.978+.034*Math.cos(2.39*i);
        head.position.set(x,h+headR*.143*Math.sin(3.8*x+2.1*z+.6*Math.cos(i)),z);
        head.scale.set(radius,.95+.061*Math.sin(i*1.31),radius);
        head.updateMatrix();
        heads.setMatrixAt(i,head.matrix);
        heads.setColorAt(i,color.copy(cool).lerp(warm,u));
      });
    } else {
      heads.material.roughness=.32;
      heads.material.metalness=.09;
      heads.material.color.setHex(0x2b7c87);
    }
    microSurface(heads.material,'head');
    for (const [points, curve, name] of [[straight, straightCurve, 'saturated-tails'], [bent, bentCurve, 'kinked-tails']] as const) {
      const geometry = mosaic ? closedChain(curve, tailR)
        : new THREE.TubeGeometry(curve, detailed ? 15 : 6, tailR, detailed ? 8 : 5, false);
      const mesh = new THREE.InstancedMesh(geometry,
        new THREE.MeshStandardMaterial({color:detailed ? 0xffffff : 0x276d79, roughness:detailed ? .38 : .7, metalness:.07}), points.length);
      const kink=name==='kinked-tails';
      const pigment=transport ? (kink ? 0x468e9c : 0x72cfcc) : (kink ? 0x4485aa : 0x7daecc);
      if (mosaic) mesh.userData.tailPigment=pigment;
      const tint = new THREE.Color();
      if (detailed && !mosaic) {
        // Slim the distal ends. A subtle stagger breaks up parallel highlights
        // without moving the kink past the midplane into the opposite leaflet.
        const p=mesh.geometry.attributes.position;
        for (let j=0;j<p.count;j++) {
          const u=mesh.geometry.attributes.uv.getX(j);
          const center=curve.getPointAt(u);
          const scale=(1-.16*u)*(.97+.057*Math.cos(34*u));
          const q=new THREE.Vector3().fromBufferAttribute(p,j).sub(center).multiplyScalar(scale).add(center);
          p.setXYZ(j,q.x,q.y,q.z);
        }
        mesh.geometry.computeVertexNormals();
      }
      if (detailed) microSurface(mesh.material,'chain');
      const dummy = new THREE.Object3D();
      points.forEach(([x, z, sign], i) => {
        dummy.position.set(x, 0, z);
        dummy.rotation.x = sign < 0 ? Math.PI : 0;
        if (detailed) {
          const angle=.66*Math.sin(i*2.3+.9*Math.sign(sign))+.11*Math.cos(x*4.7+z*3.1);
          const offset=(name==='kinked-tails'?1:-1)*headR*.45;
          dummy.position.set(x+offset*(Math.cos(angle)-1),0,z-sign*offset*Math.sin(angle));
          dummy.rotation.set(sign < 0 ? Math.PI : 0,angle,0);
          dummy.scale.y=1+.034*Math.sin(i*2.835)+.018*sign*Math.sin(3.8*x+2.1*z);
          // Occlusion deep in the slab, with a clearer exposed cross-section.
          const edge=Math.max(Math.abs(z*2/depth),Math.abs(x*2/width));
          // The small offset of the two roots under one head must not
          // shadow one of the tails in the exposed outermost row.
          const light=.091+.909*THREE.MathUtils.smoothstep(edge,.76,mosaic ? .97 : 1);
          mesh.setColorAt(i,tint.setHex(pigment).multiplyScalar(light));
        }
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.name = name;
      layer.add(mesh);
    }
  }
  group.userData.leafletHalfThickness = half;
  group.userData.lipidCount = sites.length * 2;
  parent.add(group);
  return group;

  // Weld each ring across the seam and round the ends into poles. A chain
  // stays solid viewed down its axis without a separate mesh for each tip.
  function closedChain(curve: THREE.CatmullRomCurve3, radius: number) {
    const steps=17, sides=10;
    const frames=curve.computeFrenetFrames(steps,false);
    const positions:number[]=[], uv:number[]=[], indices:number[]=[];
    const p=new THREE.Vector3(), center=new THREE.Vector3();
    curve.getPointAt(0,p).addScaledVector(frames.tangents[0],-.86*radius);
    positions.push(p.x,p.y,p.z);
    uv.push(0,.5);
    for(let ring=0;ring<=steps+1;ring++){
      const i=Math.min(ring,steps), u=i/steps;
      curve.getPointAt(u,center);
      const cap=ring>steps;
      if(cap) center.addScaledVector(frames.tangents[i],.64*radius);
      const r=radius*(1-.14*u)*(.97+.06*Math.cos(10*Math.PI*u))*(cap ? .71 : 1);
      for(let j=0;j<sides;j++){
        const angle=2*Math.PI*j/sides;
        p.copy(center).addScaledVector(frames.normals[i],-r*Math.cos(angle))
          .addScaledVector(frames.binormals[i],r*Math.sin(angle));
        positions.push(p.x,p.y,p.z);
        uv.push(u,j/sides);
        const a=1+ring*sides+j, b=1+ring*sides+(j+1)%sides;
        if(ring===0) indices.push(0,a,b);
        else indices.push(a-sides,a,b-sides, a,b,b-sides);
        if(cap) indices.push(b,a,1+(steps+2)*sides);
      }
    }
    curve.getPointAt(1,p).addScaledVector(frames.tangents[steps],.90*radius);
    positions.push(p.x,p.y,p.z);
    uv.push(1,.5);
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }
}
