import * as THREE from 'three';
import { microSurface } from '../surface.ts';
import { lipidBilayer } from '../geometry.ts';
import { collar, graphite, grip, readout, steel, ticks, tray } from '../instruments.ts';
import { TAU, material, add, ball, capsule, box, organic, torus, tube, specimenPart, label } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 14 · FRET                                                          */
/* ------------------------------------------------------------------ */
export default function buildFret(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 11.4;
  // Lab bench and membrane
  tray(group,6.06,3.15,-1.45);
  box(group,5.55,.087,2.51,0x4a8ea3,[0,-1.307,0],null,{glass:true,opacity:.245});
  lipidBilayer(group, { width: 5.1, depth: 2, y: -0.88, half: 0.14, spacing: 0.2,
    holes: [[-0.42, 0, 0.20], [0.42, 0, 0.20]] });
  // Receptor dimer: extracellular domains, transmembrane helices, intracellular tails
  for (const x of [-0.42, 0.42]) {
    const tilt = Math.sign(x);
    const points = Array.from({length:57},(_,i)=>{
      const a = i * TAU / 9;
      return [x+.094*Math.cos(a),-1.111+i*.017,.094*Math.sin(a)];
    });
    tube(group,points,.047,0x777ad2,{segments:115,roughness:.48});
    tube(group,[[x,-1.038,0],[x+tilt*.116,-1.147,.134],[x+tilt*.232,-1.183,.091],
      [x+tilt*.341,-1.164,.18]],.042,0xa690d0,{segments:24});
    organic(group,.245,0x546aaf,[x,.016,.02],[.82,1.31,.78],x*4,{strength:.157});
    organic(group,.303,0x7584bc,[x,.411,.02],[.93,1.18,.88],x*4,{strength:.18});
    organic(group,.173,0x96acd1,[x+tilt*.117,.593,.018],[1,1.22,1],x*3);
    tube(group,[[x,-.184,.082],[x-tilt*.148,.03,.105],[x,.18,.239],
      [x+tilt*.2,.42,.197],[x,.562,.198],[x,.747,.129]],.045,0xafa9d6,{segments:32});
  }
  capsule(group, 0.11, 0.5, 0x91a5ec, [0, 0.16, 0], [0, 0, Math.PI / 2], { transparent: true, opacity: 0.7 });
  // Donor and acceptor fluorophores with lobes and rims
  const donorGroup = new THREE.Group();
  donorGroup.position.set(-0.42, 0.95, 0.12);
  const donor = ball(donorGroup,.137,0x16dbff,[0,0,0],{ glow:1, segments:28,rings:18 });
  group.add(donorGroup);
  donorGroup.userData.dissection = { title: '供体荧光团', note: '供体被激发后，可以将能量转移给邻近的受体。' };
  const acceptorGroup = new THREE.Group();
  acceptorGroup.position.set(0.42, 0.95, 0.12);
  const acceptor = ball(acceptorGroup,.137,0xff9442,[0,0,0],{ glow:.5, segments:28,rings:18 });
  group.add(acceptorGroup);
  acceptorGroup.userData.dissection = { title: '受体荧光团', note: '受体获得能量后可以发出荧光。' };
  for (const [barrel, hue] of [[donorGroup,0x27bde9],[acceptorGroup,0xf38b37]] as const) {
    barrel.name = 'fluorescent-protein-beta-barrel';
    // Twisted beta strands encircle the chromophore. Tapered ends draw the
    // strand direction, with gaps retained for viewing the emissive core.
    for (let i=0;i<11;i++) {
      const vertices: number[] = [], indices: number[] = [];
      for (let j=0;j<=12;j++) {
        const t = j/12, y = (i%2===0 ? 1 : -1) * (t-.5)*.529;
        const halfWidth = j===12 ? .018 : j===10 ? .257 : .147;
        for (const v of [-1,0,1]) {
          const angle = i*TAU/11 + y*.715 + v*halfWidth;
          const r = .191 + .043*Math.sin(t*Math.PI) + (v===0 ? .01 : 0);
          vertices.push(Math.cos(angle)*r,y,Math.sin(angle)*r);
        }
        if (j===0) continue;
        const k = (j-1)*3;
        indices.push(k,k+1,k+3,k+3,k+1,k+4,k+1,k+2,k+4,k+4,k+2,k+5);
      }
      const ribbon = new THREE.BufferGeometry();
      ribbon.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
      ribbon.setIndex(indices);
      ribbon.computeVertexNormals();
      add(ribbon,microSurface(material(hue,{side:THREE.DoubleSide,roughness:.28,metalness:.12}),'protein'),null,null,barrel);
    }
    const twist = Array.from({length:34},(_,i)=> {
      const a = i*.59;
      return [.047*Math.sin(a),-.247+i*.015,.047*Math.cos(a)];
    });
    tube(barrel,twist,.022,hue,{segments:45});
  }
  // The bracket spans the chromophore centres; its ticks scale with it.
  const bracket=new THREE.Group();
  bracket.name='fret-distance';
  group.add(bracket);
  const markers=[donorGroup,acceptorGroup].map((barrel,i)=>{
    const hue=i ? 0xffab54 : 0x4ee4ff;
    const halo=add(new THREE.SphereGeometry(.237,28,16),new THREE.MeshBasicMaterial({
      color:hue,transparent:true,opacity:.12,blending:THREE.AdditiveBlending,depthWrite:false
    }),null,null,barrel);
    const marker=torus(barrel,.261,.008,hue,[0,0,0],[Math.PI/2,0,0],{transparent:true,opacity:.52});
    return {halo,marker};
  });
  box(bracket, 0.84, 0.014, 0.014, 0xb7fff2, [0, 1.34, 0.12], null, { transparent: true, opacity: 0.45 });
  for (const x of [-0.42, 0.42]) {
    box(bracket, 0.012, 0.12, 0.012, 0x9ff7e2, [x, 1.3, 0.12], null, { transparent: true, opacity: 0.45 });
  }
  for (let i = 1; i < 5; i += 1) {
    box(bracket, 0.01, 0.045, 0.01, 0x9ff7e2, [-0.42 + i * 0.168, 1.36, 0.12], null, { transparent: true, opacity: 0.34 });
  }
  // Excitation filter cube and dichroic mirrors.
  const filters = specimenPart(group, '滤光组件', '不同滤光元件用于分开激发光和发射光。');
  box(filters, 0.72, 0.46, 0.34, 0x173f43, [1.45, 0.08, 0.98], null, { transparent: true, opacity: 0.65, metalness: 0.25 });
  box(filters, 0.58, 0.035, 0.24, 0x5de8ff, [1.45, 0.08, 0.98], [0, 0, 0.72], { glow: 0.6, transparent: true, opacity: 0.7 });
  box(filters, 0.58, 0.035, 0.24, 0xffb45e, [1.45, 0.08, 0.98], [0, 0, -0.72], { glow: 0.35, transparent: true, opacity: 0.6 });
  for (const y of [-.156,.316]) box(filters,.755,.037,.386,graphite,[1.45,y,.98]);
  const axes:THREE.Mesh[]=[];
  for (const [x,color] of [[-.42,0x5de8ff],[.42,0xffb45e]]) {
    collar(group,[x,2.865,.12],.291,.201,graphite,.139);
    grip(group,[x,2.865,.12],.291,.149,steel,33);
    collar(group,[x,2.747,.12],.238,.068,steel,.139);
    collar(group,[x,2.981,.12],.29,.051,steel,.139);
    add(new THREE.CylinderGeometry(.14,.14,.048,32),material(color,{emissive:color,emissiveIntensity:.36}),[x,2.746,.12],null,group);
    axes.push(box(group,.012,1,.012,color,[x,1.99,.12],null,{glow:.5}));
  }
  // Excitation and emission beams
  const excitation = add(new THREE.CylinderGeometry(0.025, 0.115, 1, 32), new THREE.MeshBasicMaterial({ color: 0x5de8ff, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false }), [-0.42, 1.95, 0.12], null, group);
  const emission = add(new THREE.CylinderGeometry(0.025, 0.13, 1, 32), new THREE.MeshBasicMaterial({ color: 0xffb45e, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }), [0.42, 1.95, 0.12], null, group);
  // Spectral readout panel: donor emission falls, acceptor rises
  const chart = new THREE.Group();
  chart.position.set(2.45, 0.15, 0.25);
  chart.rotation.y = -0.35;
  chart.scale.setScalar(1.13);
  readout(chart,1.22,.9);
  ticks(chart,6,0x30545e,(item,i)=>{
    item.position.set(0,-.264+i*.103,.033);
    item.scale.set(.922,.008,.006);
  });
  box(chart, 0.7, 0.01, 0.012, 0x80c8b7, [0, -0.27, 0.05], null, { transparent: true, opacity: 0.5 });
  const donorBar = add(new THREE.BoxGeometry(0.16, 0.5, 0.035), new THREE.MeshBasicMaterial({color:0x45d9ff}), [-0.19, -0.27, 0.06], null, chart);
  const acceptorBar = add(new THREE.BoxGeometry(0.16, 0.5, 0.035), new THREE.MeshBasicMaterial({color:0xffad52}), [0.19, -0.27, 0.06], null, chart);
  donorBar.geometry.translate(0, 0.25, 0);
  acceptorBar.geometry.translate(0, 0.25, 0);
  group.add(chart);
  chart.userData.dissection = { title: '光谱读数', note: '供体与受体的发射信号可用于观察能量转移。' };
  donor.name='fret-donor';
  acceptor.name='fret-acceptor';
  donorBar.name='fret-donor-bar';
  acceptorBar.name='fret-acceptor-bar';
  const beams=[excitation,emission];
  // In this teaching view the initial separation represents R0. The same
  // dimensionless distance drives the geometry and normalized excitation share.
  group.userData.update = (time: number) => {
    const relativeDistance=1+.32*Math.sin(time*Math.PI/4);
    const efficiency=1/(1+relativeDistance**6);
    bracket.scale.x=relativeDistance;
    for(let i=0;i<2;i++){
      const protein=i ? acceptorGroup : donorGroup;
      const signal=i ? efficiency : 1-efficiency;
      const fixed=i ? .42 : -.42;
      const x=fixed*relativeDistance;
      protein.position.x=x;
      protein.rotation.y=(i ? -1 : 1)*time*.35;
      const dx=fixed-x, dy=2.722-.95;
      for(const node of [axes[i],beams[i]]){
        node.position.set((fixed+x)*.5,.95+dy*.5,.12);
        node.scale.y=Math.hypot(dx,dy);
        node.rotation.z=-Math.atan2(dx,dy);
      }
      markers[i].halo.material.opacity=.038+.28*signal;
      markers[i].marker.material.opacity=.18+.62*signal;
    }
    donor.material.emissiveIntensity=.16+1.75*(1-efficiency);
    acceptor.material.emissiveIntensity=.16+1.75*efficiency;
    emission.material.opacity=.029+.45*efficiency;
    donorBar.scale.y=1-efficiency;
    acceptorBar.scale.y=efficiency;
  };
  group.userData.update(0);
  label(group, '供体荧光团', [-1.3, 1.55, 0.3], 'DONOR');
  label(group, '受体荧光团', [1.35, 1.55, 0.3], 'ACCEPTOR');
  label(group, '能量转移', [0.0, 1.32, 0.4], 'ENERGY TRANSFER');
  label(group, '距离 1–10 nm', [0.0, -0.28, 0.5], 'DISTANCE');
  label(group, '供体发射 ↓ / 受体发射 ↑', [2.35, -0.4, 0.4], 'SPECTRAL SHIFT');
  return group;
}
