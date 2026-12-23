import * as THREE from 'three';
import { beadInstances } from '../geometry.ts';
import { TAU, material, glass, add, ball, organic, torus, tube, specimenPart, label, rand } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 07 · nucleus                                                       */
/* ------------------------------------------------------------------ */
export default function buildNucleus(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 11.6;
  const envelope = specimenPart(group, '核被膜', '内外两层膜分隔核内空间与细胞质。');
  const npcDir = new THREE.Vector3(.867,.396,.296).normalize();
  // A cut through both membranes exposes the nuclear interior. Surface
  // pores are laid out on the remaining area, away from the cut margin.
  const windowDir = new THREE.Vector3(.072,.11,1).normalize();
  const axis = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),windowDir);
  const poreSites: THREE.Vector3[]=[];
  for(let i=0;i<82;i++) {
    const y = 1-(i+.5)/41;
    const r=Math.sqrt(1-y*y);
    const normal = new THREE.Vector3(r*Math.cos(i*2.4),y,r*Math.sin(i*2.4));
    if(normal.dot(windowDir)<.53 && normal.dot(npcDir)<.93) poreSites.push(normal);
  }
  for(const outer of [true,false]) {
    const radius=outer?2.21:2.08;
    const geometry = new THREE.SphereGeometry(radius,128,80,0,TAU,.92,Math.PI-.92);
    geometry.applyQuaternion(axis);
    const vertices=geometry.attributes.position;
    const margin: number[][]=[], colors: number[]=[];
    const direction=new THREE.Vector3();
    const mask:boolean[]=[];
    for(let i=0;i<vertices.count;i++) {
      direction.fromBufferAttribute(vertices,i).normalize();
      const {x,y,z} = direction;
      const relief=Math.sin(x*16 + y*13)*Math.cos(y*21 + z*10) + .5*Math.sin(x*38 - y*30 + z*35);
      mask.push(direction.dot(npcDir)>.991 || poreSites.some(site=>site.dot(direction)>.9991));
      direction.multiplyScalar(radius+.018*relief);
      vertices.setXYZ(i,direction.x,direction.y,direction.z);
      if(i<=128) margin.push(direction.toArray());
      const color=new THREE.Color(outer?0x7944ae:0x4e2874);
      color.multiplyScalar(1+.16*relief+.32*z);
      colors.push(...color.toArray());
    }
    const idx=geometry.index!.array;
    const kept:number[]=[];
    for(let i=0;i<idx.length;i+=3) {
      if(!mask[idx[i]] && !mask[idx[i+1]] && !mask[idx[i+2]]) kept.push(idx[i],idx[i+1],idx[i+2]);
    }
    geometry.setIndex(kept);
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    const surface=material(0xffffff,{roughness:.41,metalness:.045,side:THREE.DoubleSide});
    surface.vertexColors=true;
    add(geometry,surface,null,null,envelope).name=outer?'outer-nuclear-membrane':'inner-nuclear-membrane';
    tube(envelope,margin,.033,outer?0xe39bdf:0xba6cbf,{segments:144});
  }
  const rim=new THREE.InstancedMesh(new THREE.TorusGeometry(.12,.041,8,24),material(0xdf91ce),poreSites.length);
  const collars = new THREE.InstancedMesh(new THREE.CylinderGeometry(.138,.145,.157,16,1,true),
    material(0x7d499f,{side:THREE.DoubleSide}),poreSites.length);
  const dummy = new THREE.Object3D();
  const lobes:number[][]=[];
  poreSites.forEach((normal,index)=>{
    dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
    dummy.position.copy(normal).multiplyScalar(2.217);
    dummy.updateMatrix();
    rim.setMatrixAt(index,dummy.matrix);
    for(let j=0;j<8;j++) {
      const a=j*TAU/8;
      lobes.push(new THREE.Vector3(.145*Math.cos(a),.145*Math.sin(a),.02).applyMatrix4(dummy.matrix).toArray());
    }
    dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),normal);
    dummy.position.copy(normal).multiplyScalar(2.144);
    dummy.updateMatrix();
    collars.setMatrixAt(index,dummy.matrix);
  });
  envelope.add(rim,collars);
  beadInstances(envelope,lobes,.042,0xba81cd,[1,1,1],'pore-octamers');

  // Enlarged pore with a fixed scaffold and mobile cargo.
  const npc = new THREE.Group();
  npc.position.copy(npcDir.clone().multiplyScalar(2.2));
  npc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), npcDir);
  torus(npc, 0.38, 0.03, 0x8fdcff, [0, 0, 0], [0, 0, 0], { glow: 0.9, transparent: true, opacity: 0.82 });
  torus(npc, 0.24, 0.022, 0xffc6ea, [0, 0, 0], [0, 0, 0], { glow: 0.55, transparent: true, opacity: 0.68 });
  torus(npc, 0.46, 0.008, 0xc8f7ff, [0, 0, 0], [0, 0, 0], { glow: 0.35, transparent: true, opacity: 0.28 });
  const npcSpokes = new THREE.Group();
  npcSpokes.name = 'nuclear-pore-scaffold';
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * TAU;
    add(new THREE.CylinderGeometry(0.018, 0.018, 0.27, 6), material(0xc8f4ff, { transparent: true, opacity: 0.78, emissive: 0x2f8ba0, emissiveIntensity: 0.5 }), [Math.cos(a) * 0.30, Math.sin(a) * 0.30, 0], [0, 0, a - Math.PI / 2], npcSpokes);
    ball(npcSpokes, 0.045, 0x9cecff, [Math.cos(a) * 0.37, Math.sin(a) * 0.37, 0], { glow: 0.8, segments: 8, rings: 5 });
  }
  add(new THREE.CylinderGeometry(0.19, 0.19, 0.30, 16, 1, true), glass(0x9be8ff, 0.32), [0, 0, 0], [Math.PI / 2, 0, 0], npc);

  for (const z of [-0.10, 0.10]) torus(npcSpokes, 0.33, 0.035, 0xb0c5d6, [0, 0, z], null, { roughness: 0.6 });
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU, x = Math.cos(a), y = Math.sin(a);
    organic(npcSpokes,.113,0x428aa8,[x*.315,y*.315,.02],[1,.92,1.38],i,{roughness:.39});
    tube(npcSpokes, [[x * 0.32, y * 0.32, -0.1], [x * 0.27, y * 0.27, -0.35], [x * 0.16, y * 0.16, -0.48]], 0.012, 0xb1a4cd, { segments: 12 });
    tube(npcSpokes, [[x * 0.32, y * 0.32, 0.1], [x * 0.39, y * 0.39, 0.26], [x * 0.43, y * 0.43, 0.33]], 0.014, 0xa6d4db, { segments: 12 });
  }
  torus(npcSpokes, 0.16, 0.015, 0xb1a4cd, [0, 0, -0.48]);
  npc.add(npcSpokes);
  const npcCargo: Array<{mesh: ReturnType<typeof ball>; phase: number; speed: number; dir: 1 | -1}> = [];
  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * TAU + 0.4;
    const exportCargo = i % 2 === 1;
    const cargo = ball(npc, 0.055, exportCargo ? 0xffc27a : 0x75e8ff, [Math.cos(a) * 0.11, Math.sin(a) * 0.11, exportCargo ? 0.52 : -0.52], { glow: 1.15, segments: 10, rings: 7 });
    npcCargo.push({ mesh: cargo, phase: i / 4, speed: 0.32 + (i % 2) * 0.12, dir: exportCargo ? 1 : -1 });
  }
  group.add(npc);
  npc.userData.dissection = { title: '核孔复合体', note: '跨越核被膜的通道调节核质之间的大分子运输。' };

  // Ran-GTP is high in the nucleus and Ran-GDP is high in the cytoplasm;
  // the colour field makes the directionality of nuclear transport visible.
  const ranRng = rand(505);
  for (let i = 0; i < 14; i += 1) {
    const theta = ranRng() * TAU;
    const phi = Math.acos(2 * ranRng() - 1);
    const rr = 0.9 + ranRng() * 0.85;
    ball(group, 0.032, 0x7dffc4, [Math.cos(theta) * Math.sin(phi) * rr, Math.cos(phi) * rr, Math.sin(theta) * Math.sin(phi) * rr], { glow: 0.75, segments: 7, rings: 5 });
  }
  const ranTangent = new THREE.Vector3(-npcDir.y, npcDir.x, 0).normalize();
  const ranBitangent = new THREE.Vector3().crossVectors(npcDir, ranTangent).normalize();
  for (let i = 0; i < 8; i += 1) {
    const p = npc.position.clone()
      .addScaledVector(npcDir, 0.30 + ranRng() * 0.35)
      .addScaledVector(ranTangent, (ranRng() - 0.5) * 0.8)
      .addScaledVector(ranBitangent, (ranRng() - 0.5) * 0.8);
    ball(group, 0.032, 0xffb36b, [p.x, p.y, p.z], { glow: 0.8, segments: 7, rings: 5 });
  }

  const chromatin = specimenPart(group, '染色质', 'DNA 与蛋白质结合，形成可进一步折叠的纤维。');
  const octamerGeometry = new THREE.LatheGeometry(
    [[0,-.044],[.039,-.043],[.062,-.033],[.067,0],[.062,.033],[.039,.043],[0,.044]]
      .map(([x,y])=>new THREE.Vector2(x,y)),12);
  for(let i=0;i<6;i++) {
    // Separate coiled territories leave an open space for the nucleolus.
    const pts=[];
    for(let k=0;k<=64;k++) {
      const t=k/64*TAU;
      const a=t*.178+i*TAU/6;
      const r=1.29+.27*Math.sin(t*3+i)+.125*Math.sin(t*6+2*i);
      pts.push([r*Math.cos(a),r*Math.sin(a),.31+.69*Math.sin(t*2+i*.4)+.16*Math.cos(t*7+i)]);
    }
    const curve = new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));
    const count = Math.round(curve.getLength()/.254);
    const cores = new THREE.InstancedMesh(octamerGeometry,
      material(i%2 ? 0x8251ae : 0xbf4786,{roughness:.54,metalness:.03}),count);
    cores.name='chromatin-nucleosomes';
    chromatin.add(cores);
    // Follow the fibre tangent with each histone core. Connect successive
    // wraps with the same strand of DNA, including exposed linker segments.
    const dna:number[][]=[];
    for(let k=0;k<count;k++) {
      const u=(k+.5)/count;
      const center=curve.getPointAt(u), axis=curve.getTangentAt(u);
      const radial = new THREE.Vector3().crossVectors(axis,center);
      if(radial.lengthSq()<1e-8) radial.crossVectors(axis,new THREE.Vector3(0,1,0));
      radial.normalize().applyAxisAngle(axis, k*.42);
      const lateral = new THREE.Vector3().crossVectors(radial,axis);
      const transform = new THREE.Matrix4().makeBasis(radial,axis,lateral).setPosition(center);
      cores.setMatrixAt(k,transform);
      for(let j=0;j<=23;j++) {
        const t=j/23;
        const a=1.65*TAU*t;
        dna.push(new THREE.Vector3(.071*Math.cos(a), .095*(t-.5), .071*Math.sin(a))
          .applyMatrix4(transform).toArray());
      }
    }
    tube(chromatin,dna,.014,i%2?0xdba2df:0xffac74,{segments:count*36,roughness:.41})
      .name='nucleosomal-dna';
  }
  const nucleolus = specimenPart(group, '核仁', '核内的小体参与 rRNA 加工和核糖体亚基组装。');
  nucleolus.position.set(-.14,-.09,.24);
  const dense=organic(nucleolus,.624,0x9c195f,[0,0,0],[1,.97,.93],4,{strength:.144,roughness:.39});
  const grain=rand(605);
  const p=dense.geometry.attributes.position;
  const granularLayer:number[][]=[];
  // Sample the actual lobed surface rather than a concentric sphere.
  for(let i=0;i<300;i++) {
    const row=1+Math.floor(Math.acos(1-2*grain())*26/Math.PI);
    const k=41*row+Math.floor(40*grain());
    granularLayer.push([p.getX(k),p.getY(k),p.getZ(k)]);
  }
  beadInstances(dense,granularLayer,.038,0xd54283,[1,1,.96],'nucleolar-granules');
  for(let i=0;i<4;i++) {
    const a=i*2.4;
    organic(nucleolus,.127,0xf28caa,[Math.cos(a)*.392,Math.sin(a)*.39,.414],[.87,1,1],i,{strength:.17});
  }
  // Thin fibrillar regions curl around larger centres within the granular phase.
  for(let i=0;i<6;i++) {
    const path=[];
    for(let j=0;j<=26;j++) {
      const a=(j/26-.5)*1.86+i*TAU/6;
      const r=.47+.08*Math.cos(7*a+2*i);
      path.push([Math.cos(a)*r,Math.sin(a)*r,.31+.105*Math.sin(5*a+i)]);
    }
    tube(nucleolus,path,.018,0xf8909a,{segments:56});
  }
  // Lamina fibres hug the inner membrane without spanning the open face.
  for(let i=0;i<13;i++) {
    const paths=[];
    for(let j=0;j<=60;j++) {
      const a=TAU*j/60;
      const p=1+i*.132+Math.sin(a*7+i)*.047;
      const r=Math.sin(p);
      paths.push(new THREE.Vector3(Math.cos(a)*r,Math.cos(p),Math.sin(a)*r)
        .applyQuaternion(axis).multiplyScalar(2.036).toArray());
    }
    tube(envelope,paths,.014,0x976abe,{segments:98});
  }
  label(group, '核被膜', [-2.25, 1.25, 0.4], 'NUCLEAR ENVELOPE');
  label(group, '核孔复合体', [1.89, 1.18, .69], 'NUCLEAR PORE COMPLEX');
  label(group, '核质交换', [1.72, 0.92, 0.9], 'IMPORT / EXPORT');
  label(group, 'Ran-GTP 梯度', [-1.35, -1.6, 0.8], 'RAN-GTP GRADIENT');
  label(group, '染色质', [-0.9, -0.85, 1.3], 'CHROMATIN');
  label(group, '核仁', [-.14, -.09, .88], 'NUCLEOLUS');
  group.userData.update = (time: number) => {
    // The pore scaffold is fixed; only cargo traverses its central channel.
    npcCargo.forEach(({ mesh, phase, speed, dir }) => {
      const u = ((time * speed + phase) % 1 + 1) % 1;
      mesh.position.z = dir > 0 ? -0.56 + u * 1.12 : 0.56 - u * 1.12;
      mesh.scale.setScalar(0.8 + Math.sin(u * Math.PI) * 0.4);
      mesh.material.opacity = 0.45 + Math.sin(u * Math.PI) * 0.5;
    });
  };
  return group;
}
