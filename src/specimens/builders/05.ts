import * as THREE from 'three';
import { beadInstances } from '../geometry.ts';
import { microSurface } from '../surface.ts';
import { TAU, material, add, ball, capsule, organic, cisterna, torus, tube, specimenPart, label, rand } from '../primitives.ts';

// Two nested, open envelopes leave a real window onto the matrix/stroma.
// The cut edges use the actual vertices of the corresponding surfaces.
function envelope(parent: THREE.Group, green: boolean) {
  const inner: THREE.Vector3[] = [];
  const opening = 1.15;
  for (const outer of [true,false]) {
    const scale = outer ? 1 : .91;
    const geometry = new THREE.SphereGeometry(1,96,50,0,TAU,opening,Math.PI-opening);
    geometry.rotateX(Math.PI/2);
    const p = geometry.attributes.position;
    const lip: number[][] = [], colors: number[] = [];
    for(let i=0;i<p.count;i++) {
      const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
      const grain = Math.sin(x*14 + y*13)*Math.cos(y*11 - z*9) + .35*Math.sin(x*30 - z*27);
      // Follow the same low frequencies in both envelopes. Only the finer
      // ripples diverge, retaining a clear intermembrane space at the cut.
      const shape = 1 + .011*grain + .017*Math.sin(x*6-z*3)*Math.cos(y*5)
        + (outer ? .005 : -.005)*Math.sin(18*y-8*z+7*x);
      const width = green ? 1.97 : 1.28*(1+.26*y*y);
      const px = x*width*shape + (green ? .12*y : .30*y*y-.09);
      const py = y*shape*(green ? 1.56 : 2.13);
      const pz = z*shape*(green ? 1.2 : 1.13);
      p.setXYZ(i,px*scale,py*scale,pz*scale);
      if (!outer && !green && pz>.13) inner.push(new THREE.Vector3(px*scale,py*scale,pz*scale));
      if (i<=96) lip.push([px*scale,py*scale,pz*scale]);
      const color = new THREE.Color(green ? (outer ? 0x148859 : 0x0c6248) : (outer ? 0xc44420 : 0x95281a));
      const cut = THREE.MathUtils.smoothstep(z,.29,.41);
      color.lerp(new THREE.Color(green ? 0x3bae71 : 0xff6c20),cut*.42);
      color.multiplyScalar(.89 + grain*.14 + .38*z);
      colors.push(...color.toArray());
    }
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    const surface = microSurface(material(0xffffff,{roughness:.34,metalness:.03,side:THREE.DoubleSide}),'tissue');
    surface.vertexColors=true;
    add(geometry,surface,null,null,parent).name=outer?'outer-envelope':'inner-envelope';
    const rim=tube(parent,lip,outer ? .031 : .024,
      green ? (outer ? 0x65c77b : 0x2aa476) : (outer ? 0xff8a3e : 0xe65120),
      {segments:150,metalness:.03,roughness:.38});
    microSurface(rim.material,'tissue');
  }
  return inner;
}

/* ------------------------------------------------------------------ */
/* 05 · mitochondrion / chloroplast                                   */
/* ------------------------------------------------------------------ */
export default function buildMitoChloro(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 12.0;
  const mito = new THREE.Group();
  mito.position.set(-2.25, 0.1, 0);
  const innerSurface=envelope(mito,false);
  const cristae = specimenPart(mito, '线粒体嵴', '内膜的折叠扩展了呼吸链与 ATP 合酶所在的表面。');
  const motors: number[][] = [];
  const anchor = new THREE.Vector3();
  for (let i=0;i<7;i++) {
    // Each fold extends from one wall, turning back before the opposite
    // wall. A thickened edge picks out the return of the inner membrane.
    const sign=i%2 ? 1 : -1;
    const y=(i-3)*.425+.013*Math.sin(i*1.96);
    const width=.83-.124*Math.abs(y)+.074*Math.sin(i*2.13+.35);
    const x=.155*sign + .09*y*y;
    const fold = cisterna(cristae,width,.625,.103,0xec6718,[x,y,-.08],.062,i*.5);
    fold.name='crista-membrane';
    fold.rotation.z=sign*(.109 + .031*Math.sin(i*1.6));
    fold.rotation.x=.11 + .093*Math.cos(i*2.44);
    fold.material.transparent=false;
    fold.material.opacity=1;
    fold.material.roughness=.39;
    // Warp the attached pole of the fold onto a real inner-envelope
    // vertex. This preserves the junction even on the domed ends.
    const p=fold.geometry.attributes.position;
    const target=new THREE.Vector3(sign*1.09,y+.15,.245);
    const junction=innerSurface.reduce((best,v)=>
      v.distanceToSquared(target) < best.distanceToSquared(target) ? v : best);
    const pole = 10*41 + (sign>0 ? 20 : 0);
    const localTip = new THREE.Vector3().fromBufferAttribute(p,pole);
    const delta=junction.clone().sub(fold.position)
      .applyQuaternion(fold.quaternion.clone().invert()).sub(localTip);
    const color:number[]=[];
    for(let k=0;k<p.count;k++) {
      const w=THREE.MathUtils.smoothstep(p.getX(k)/localTip.x,.16,1);
      const a=p.getX(k)/width, b=p.getZ(k)/.625;
      const lobe=(.054*Math.sin(3.1*a-i*.8)+.034*Math.sin(5*b+3*a+i))*(1-w);
      const row=Math.floor(k/41);
      // Broaden the rim and taper the lumen towards the attachment.
      const bulge=.043*Math.sin((10-row)*.36)*(a*a+b*b);
      const scallop=.06*Math.sin(8*a+i*1.72)*Math.cos(5*b+i)*(1-w);
      p.setXYZ(k,p.getX(k)+delta.x*w,p.getY(k)+delta.y*w+lobe+bulge,p.getZ(k)+delta.z*w+b*scallop);
      const shade=.57+.15*Math.cos(row*.23)+.26*b-.18*w+.08*Math.sin(a*7+i);
      color.push(shade,shade*(.76+.16*b),shade*.74);
    }
    fold.geometry.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
    fold.material.vertexColors=true;

    // Open the front of each fold, leaving a continuous cut edge along
    // both membrane faces and exposing the darker intracristal space.
    const indices=fold.geometry.index!.array, keep:number[]=[];
    for(let k=0;k<indices.length;k+=3) {
      const triangle=[indices[k],indices[k+1],indices[k+2]];
      if(!triangle.every(j=>j>=7*41 && j<14*41 && j%41>=4 && j%41<=16)) {
        keep.push(...triangle);
      }
    }
    fold.geometry.setIndex(keep);
    fold.geometry.computeVertexNormals();
    const lining = material(0x721b0d,{side:THREE.BackSide,roughness:.55,metalness:.015});
    lining.vertexColors=true;
    add(fold.geometry,microSurface(lining,'tissue'),null,null,fold);
    const edge:number[][]=[];
    const sample=(row:number,col:number)=>new THREE.Vector3().fromBufferAttribute(p,row*41+col);
    for(let k=4;k<=16;k++) {
      const pos=sample(7,k);
      edge.push(pos.toArray());
      if(i===4 && k===14) anchor.copy(pos).applyQuaternion(fold.quaternion).add(fold.position);
      if(k%2===0 && (i!==4 || k<12)) {
        const m=pos.applyQuaternion(fold.quaternion).add(fold.position);
        for(const dx of [-.029,.029]) motors.push([m.x+dx,m.y+.049,m.z]);
      }
    }
    for(let row=8;row<13;row++) edge.push(sample(row,16).toArray());
    for(let k=16;k>=4;k--) edge.push(sample(13,k).toArray());
    for(let row=12;row>=7;row--) edge.push(sample(row,4).toArray());
    const rim=tube(fold,edge,.018,0xff9229,{segments:90,roughness:.37,metalness:.04});
    microSurface(rim.material,'tissue');
    rim.name='crista-cut-edge';

  }
  beadInstances(cristae,motors.map(([x,y,z])=>[x,y-.024,z]),.016,0xe7972d,[.9,1.95,.9],'crista-ridge-stalks');
  const heads=beadInstances(cristae,motors,.026,0xffc566,[1,1.15,1],'crista-ridge-complexes');
  microSurface(heads.material,'sugar');
  const random=rand(232);
  const granules=Array.from({length:64},()=>{
    const y=2.9*random()-1.45;
    return [(random()-.5)*1.6*Math.sqrt(1-y*y/3),y,random()*.45-.1];
  });
  beadInstances(mito,granules,.037,0x92e9d1,[1,.9,1],'matrix-granules');
  const mtDNA = [];
  for (let i = 0; i <= 36; i++) {
    const a = i / 36 * TAU;
    mtDNA.push([-.21+.36*Math.cos(a)+.06*Math.sin(3*a),-.74+.102*Math.sin(2*a)+.042*Math.sin(a),
      .49+.097*Math.sin(a)+.04*Math.cos(3*a)]);
  }
  tube(mito, mtDNA, 0.018, 0x58cbbb, { segments: 76 });
  group.add(mito);

  // ATP synthase on the inner membrane: F0 ring, stalk, F1 head, proton
  // influx and newly synthesised ATP leaving the enzyme.
  const synthase = new THREE.Group();
  synthase.position.copy(anchor);
  synthase.rotation.set(.62, -.16, -.16);
  torus(synthase, 0.20, 0.03, 0x77f5e2, [0, 0, 0], [Math.PI / 2, 0, 0], { glow: 0.9, transparent: true, opacity: 0.82 });
  torus(synthase, 0.12, 0.018, 0xffd18e, [0, 0, 0], [Math.PI / 2, 0, 0], { glow: 0.65, transparent: true, opacity: 0.75 });
  add(new THREE.CylinderGeometry(0.045, 0.045, 0.20, 12), material(0xc4fff2, { metalness: 0.25, emissive: 0x236f64, emissiveIntensity: 0.5 }), [0, 0.14, 0], null, synthase);
  const rotor = new THREE.Group();
  rotor.name = 'atp-synthase-fixed-head';
  rotor.position.y = 0.30;
  const shaft = capsule(synthase, 0.038, 0.26, 0xd9edcf, [0, 0.18, 0], [0.1, 0, 0.15], { metalness: 0.02 });
  shaft.name = 'atp-synthase-rotating-shaft';
  tube(synthase, [[0.19, 0, 0], [0.23, 0.23, 0], [0.13, 0.37, 0]], 0.018, 0xadcdb6);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU;
    organic(rotor, 0.075, i % 2 ? 0x50c0d1 : 0x427baf, [Math.cos(a) * 0.11, 0, Math.sin(a) * 0.11], [0.85, 1.1, 0.85], i);
  }
  torus(rotor, 0.14, 0.028, 0xffc275, [0, 0, 0], [Math.PI / 2, 0, 0], { glow: 0.8, transparent: true, opacity: 0.8 });
  synthase.userData.dissection = { title: 'ATP 合酶', note: '质子沿电化学梯度流动，驱动 ATP 合成。' };
  const f1Sites: Array<{mesh: ReturnType<typeof ball>; phase: number}> = [];
  for (let i = 0; i < 3; i += 1) {
    const a = (i / 3) * TAU;
    ball(rotor, 0.04, 0xffe0a4, [Math.cos(a) * 0.13, 0, Math.sin(a) * 0.13], { glow: 1.1, segments: 8, rings: 6 });
    const site = ball(rotor, 0.032, 0x8ff7ff, [Math.cos(a) * 0.19, 0, Math.sin(a) * 0.19], { glow: 0.9, segments: 7, rings: 5 });
    f1Sites.push({ mesh: site, phase: i / 3 });
  }
  synthase.add(rotor);
  add(new THREE.CylinderGeometry(0.08, 0.11, 0.08, 16), material(0xffd08f, { metalness: 0.3, emissive: 0x8a4c18, emissiveIntensity: 0.5 }), [0, 0.38, 0], null, synthase);
  mito.add(synthase);
  const synthaseProtons: Array<{mesh: ReturnType<typeof ball>; phase: number}> = [];
  const synthaseAtp: Array<{mesh: ReturnType<typeof ball>; phase: number}> = [];
  for (let i = 0; i < 6; i += 1) {
    const proton = ball(synthase, 0.03, 0x6beafa, [.12, 0, .1], { glow: 1.0, segments: 8, rings: 6 });
    synthaseProtons.push({ mesh: proton, phase: i / 6 });
  }
  for (let i = 0; i < 4; i += 1) {
    const atpParticle = ball(synthase, 0.052, 0xffac33, [0,.31,.09], { glow: 1.2, segments: 10, rings: 7 });
    synthaseAtp.push({ mesh: atpParticle, phase: i / 4 });
  }
  label(group, 'ATP 合酶', [-1.5, 1.2, 0.85], 'ATP SYNTHASE');
  label(group, 'H⁺ 回流', [-1.45, 0.28, 0.82], 'H⁺ FLOW');
  label(group, 'F₁ 中央轴旋转', [-0.72, 1.02, 0.8], 'F₁ · CENTRAL SHAFT');
  label(group, 'ADP + Pi → ATP', [-1.15, -1.12, 0.72], 'ATP SYNTHESIS');

  const chloro = new THREE.Group();
  chloro.position.set(2.15, 0.05, 0);
  envelope(chloro,true);
  chloro.rotation.x=.18;
  const grana = specimenPart(chloro, '基粒', '类囊体层层堆叠，膜上有参与光反应的蛋白质。');
  // Staggered granum stacks linked by thin stroma lamellae.
  const stacks = [[-1.01,-.48,-.04,6],[.02,-.78,.32,8],[1.04,-.53,.04,6],
    [-.51,.1,-.52,5],[.56,.27,-.55,5]];
  const photosystems: number[][]=[];
  type Disc = { x:number; y:number; z:number; width:number; bend:(u:number,v:number)=>number };
  const levels: Disc[][]=[];
  // Rounded sac margins enclose a narrow lumen. Members of a stack share
  // one smooth tilt so the faces stay apposed across the full diameter.
  const profile = [[0,-.048],[.55,-.049],[.83,-.055],[.941,-.05],[.986,-.036],
    [1,0],[.986,.036],[.941,.05],[.83,.055],[.55,.049],[0,.048]]
    .map(([r,h])=>new THREE.Vector2(r,h));
  const diskFinish=microSurface(material(0xffffff,{roughness:.4,metalness:.04}),'tissue');
  diskFinish.vertexColors=true;
  const pigmentCore=new THREE.Color(0x0e693e), pigmentEdge=new THREE.Color(0x7bc431);
  for(const [x,y,z,n] of stacks) {
    const stack: Disc[]=[];
    levels.push(stack);
    for(let i=0;i<n;i++) {
      const cy=y+i*.151;
      const width=.39 + Math.sin(i*.8+x)*.033;
      const geometry = new THREE.LatheGeometry(profile,44);
      const p=geometry.attributes.position, shades:number[]=[];
      const tilt=.126*Math.cos(1.6*x), lean=.088*Math.sin(x*1.9);
      const bend=(u:number,v:number)=>tilt*u + lean*v + .015*Math.sin(6*u-4*v+x)
        +.011*Math.cos(9*v+5*u+x);
      for(let k=0;k<p.count;k++) {
        const u=p.getX(k), v=p.getZ(k), h=p.getY(k);
        const scallop=1+.046*Math.sin(4*u+3*v+x)*Math.cos(v*6+i*.54)
          +.018*Math.cos(9*v-7*u+i*.69);
        const px=u*width*scallop, pz=v*.373*scallop;
        p.setXYZ(k,px,h+bend(px,pz),pz);
        // Darken the appressed faces but leave each exposed disc legible.
        const rim=1-Math.abs(h)/.055, exposed=i===n-1 && h>0;
        const pigment=pigmentCore.clone().lerp(pigmentEdge,.75*rim+.08);
        pigment.multiplyScalar((exposed ? 1 : .49+.32*rim) * (1+.13*Math.sin(5*u+2*v+i*.87+x)+h*4)
          * (z < -.25 ? .66 : 1));
        shades.push(...pigment.toArray());
      }
      geometry.setAttribute('color',new THREE.Float32BufferAttribute(shades,3));
      geometry.computeVertexNormals();
      const cx=x+.037*Math.sin(i*.73+x);
      stack.push({x:cx,y:cy,z,width,bend});
      const disk=add(geometry,diskFinish,[cx,cy,z],null,grana);
      disk.name='thylakoid-sac';
      for(let k=0;k<(i===n-1?24:11);k++) {
        const t=k*2.40+i*.77+x;
        const r=Math.sqrt((k+.35)/(i===n-1?24:11))*.93;
        const u=Math.cos(t)*width*r, v=Math.sin(t)*.373*r;
        photosystems.push([cx+u,cy+bend(u,v)+.055,z+v]);
      }
    }
  }
  beadInstances(grana,photosystems,.019,0x95c736,[1.38,.77,.87],'photosystem-complexes');
  // Start each stroma lamella just inside the corresponding thylakoid
  // rim, accounting for the stack's lean and lateral drift at that level.
  function anchorOnDisc(d:Disc,other:Disc) {
    const dx=other.x-d.x, dz=other.z-d.z;
    const scale=.8/Math.hypot(dx/d.width,dz/.373);
    const u=dx*scale, v=dz*scale;
    return new THREE.Vector3(d.x+u,d.y+d.bend(u,v),d.z+v);
  }
  for(const [a,b,i,j] of [[0,1,0,2],[0,1,3,5],[1,2,2,1],[1,2,6,4],[3,4,2,1],[3,0,1,4],[3,1,1,6],[4,2,0,4]]) {
    const from=levels[a][i], to=levels[b][j];
    const start=anchorOnDisc(from,to), end=anchorOnDisc(to,from);
    const delta=end.clone().sub(start);
    const lamella=cisterna(grana,delta.length()/2,.149,.034,0x459e60,
      start.clone().lerp(end,.5).toArray(),0,a);
    // Preserve both endpoint heights while bowing the free span.
    const p=lamella.geometry.attributes.position;
    for(let k=0;k<p.count;k++) {
      const u=2*p.getX(k)/delta.length();
      p.setY(k,p.getY(k)+.026*(1-u*u)*Math.sin(2*u+a+i));
    }
    lamella.geometry.computeVertexNormals();
    lamella.material.transparent=false;
    lamella.material.opacity=1;
    lamella.rotation.order='YXZ';
    lamella.rotation.y=-Math.atan2(delta.z,delta.x);
    lamella.rotation.z=Math.atan2(delta.y,Math.hypot(delta.x,delta.z));
    lamella.name='stroma-lamella';
  }
  const dna=[];
  for(let i=0;i<=38;i++) {
    const a=i*TAU/38;
    dna.push([-.36+.43*Math.cos(a)+.084*Math.cos(3*a),.79+.128*Math.sin(a)+.06*Math.sin(3*a),
      .2+.19*Math.sin(2*a)+.065*Math.cos(a)]);
  }
  tube(chloro,dna,.017,0x9ada8a,{segments:80});
  organic(chloro,.24,0xf2d598,[.68,-.74,.23],[1.36,.67,.84],6,{strength:.058});
  const stroma=Array.from({length:95},()=>{
    const a=TAU*random(), radius=.75+.25*random();
    return [Math.cos(a)*1.39*radius,Math.sin(a)*1.15*radius,(random()-.5)*.75];
  });
  beadInstances(chloro,stroma,.024,0x93d173,[1,1,1],'stroma-granules');
  group.add(chloro);

  group.userData.update = (time: number) => {
    mito.rotation.z = Math.sin(time * 0.25) * 0.03;
    chloro.rotation.y = Math.sin(time * 0.22) * 0.08;
    shaft.rotation.y = time * 1.7;
    f1Sites.forEach(({ mesh, phase }) => {
      mesh.material.emissiveIntensity = 0.6 + Math.sin(time * 3 + phase * TAU) * 0.55;
      mesh.scale.setScalar(0.85 + Math.sin(time * 3 + phase * TAU) * 0.25);
    });
    synthaseProtons.forEach(({ mesh, phase }) => {
      const u = ((time * 0.26 + phase) % 1 + 1) % 1;
      // H+ crosses the F0 sector into the matrix. ATP leaves the F1 head.
      mesh.position.set(.105+.13*u*u, -.12+.35*u, .09+.12*u*u);
      mesh.scale.setScalar(0.65 + Math.sin(u * Math.PI) * 0.5);
    });
    synthaseAtp.forEach(({ mesh, phase }) => {
      const u = ((time * 0.34 + phase) % 1 + 1) % 1;
      mesh.position.set(-.04-.34*u, .34+.36*u, .09+.09*u);
      mesh.scale.setScalar(0.7 + Math.sin(u * Math.PI) * 0.45);
      mesh.material.opacity = 0.35 + Math.sin(u * Math.PI) * 0.6;
    });
  };
  group.userData.update(0);
  label(group, '线粒体', [-2.25, 1.85, 0.2], 'MITOCHONDRION');
  label(group, '嵴', [-2.55, 0.82, 0.55], 'CRISTAE');
  label(group, '叶绿体', [2.15, 2.25, 0.2], 'CHLOROPLAST');
  label(group, '类囊体 / 基粒', [2.8, -0.9, 0.6], 'THYLAKOID / GRANA');
  return group;
}
