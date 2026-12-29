import * as THREE from 'three';
import { microSurface } from '../surface.ts';
import { proteinPore } from '../channel.ts';
import { lipidBilayer } from '../geometry.ts';
import { ball, tube, specimenPart, label } from '../primitives.ts';

// Compact heavy-atom sketch. Index 0 marks the polar OH, followed by C1–C27.
// The three six-membered rings and one five-membered ring share their edges.
// The coordinate scale and puckering are illustrative, not crystallographic.
function cholesterol() {
  const scaffold = new THREE.Group();
  const normal = new THREE.Vector3(0,0,1);
  const points = [
    [1,1.73,0], [-1,0,.15],[-.5,.87,-.13],[.5,.87,.12],[1,0,-.16],
    [.5,-.87,0],[1,-1.73,0],[.5,-2.60,.18],[-.5,-2.60,-.13],[-1,-1.73,.12],[-.5,-.87,-.09],
    [-2,-1.73,-.16],[-2.5,-2.60,.12],[-2,-3.46,-.10],[-1,-3.46,.16],
    [-.69,-4.41,-.10],[-1.50,-5,.19],[-2.31,-4.41,.03],
    [-2.15,-3.35,-1.06],[-.56,-.8,-1.04],
    [-3.27,-4.67,.11],[-3.76,-4.07,.8],[-3.56,-5.58,-.18],[-4.48,-5.91,.03],
    [-4.73,-6.81,.36],[-5.67,-7.10,.15],[-5.95,-8.02,.43],[-6.31,-6.44,-.21],
  ].map(([x,y,z]) => new THREE.Vector3(x-1,y-1.73,z)
    .applyAxisAngle(normal,.54).multiplyScalar(.033));
  const links = [[0,3], [1,2,3,4,5,10,1], [5,6,7,8,9,10],
    [9,11,12,13,14,8], [14,15,16,17,13], [13,18], [10,19],
    [17,20,21], [20,22,23,24,25,26], [25,27]];
  const matrix = new THREE.Object3D(), yAxis = new THREE.Vector3(0,1,0);
  const atoms = new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),
    microSurface(new THREE.MeshStandardMaterial({roughness:.27,metalness:.065}),'sugar'),points.length);
  atoms.name='sterol-sites';
  points.forEach((p,i)=>{
    matrix.position.copy(p);
    matrix.scale.setScalar(i===0 ? .03 : (i===18||i===19) ? .022 : .016);
    matrix.updateMatrix();
    atoms.setMatrixAt(i,matrix.matrix);
    atoms.setColorAt(i,new THREE.Color(i===0?0xffe68a:i>19?0xf4950e:0xffb514));
  });
  const bonds = new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,8,1,true),
    new THREE.MeshStandardMaterial({color:0xdd7507,roughness:.32}),
    links.reduce((n,chain)=>n+chain.length-1,0)+1);
  bonds.name='sterol-bonds';
  let index=0;
  for (const chain of links) for (let j=1;j<chain.length;j++) {
    const a=points[chain[j-1]], b=points[chain[j]];
    const d=b.clone().sub(a);
    const double=chain[j-1]===5&&chain[j]===6;
    const r=double ? .004 : .0098;
    matrix.scale.set(r,d.length(),r);
    matrix.quaternion.setFromUnitVectors(yAxis,d.normalize());
    for(const offset of double?[-.007,.007]:[0]) {
      matrix.position.lerpVectors(a,b,.5);
      matrix.position.z+=offset;
      matrix.updateMatrix();
      bonds.setMatrixAt(index++,matrix.matrix);
    }
  }
  scaffold.add(atoms,bonds);
  return scaffold;
}

/* ------------------------------------------------------------------ */
/* 02 · membrane mosaic                                                */
/* ------------------------------------------------------------------ */
export default function buildMembrane(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 11.2;
  const bilayer = specimenPart(group, '磷脂分子', '单件显示一个磷脂：蓝色亲水头和两条疏水尾链。许多磷脂排成双层，头部朝向两侧水相，尾链在膜中央相对。');
  const sites = [[-1.65,.38,.60], [.22,1.09,.70], [1.85,.18,.61], [-.45,-.76,.58], [1.03,-.78,.58]];
  lipidBilayer(bilayer, { width: 6.25, depth: 2.35, half: .50, spacing: .255, holes: sites, mosaic:true });
  const proteins = specimenPart(group, '膜蛋白', '蓝紫色跨膜蛋白嵌入双层。这里的通道由多个亚基围成，中央亲水孔贯穿膜的两面。前排紫色通道展示局部剖面，从侧面也能看到孔壁。');
  const sterols = specimenPart(group, '胆固醇', '金色胆固醇插在脂肪酸尾链之间，羟基靠近亲水头部。刚性环系限制局部运动，也能阻碍低温下的紧密排列。');
  const sugars = specimenPart(group, '糖链', '洋红色分支伸向细胞外，连接在蛋白质或脂质上，共同构成糖萼，参与细胞识别。');
  // Semantic roles survive the animation exporter's unique object names.
  bilayer.userData.molecule = 'lipid';
  proteins.userData.molecule = 'channel';
  sterols.userData.molecule = 'sterol';
  sugars.userData.molecule = 'glycan';
  for (const [i,[x,z]] of sites.entries()) {
    const channel = new THREE.Group();
    channel.position.set(x,0,z);
    channel.userData.representative = i === 1;
    if(i===1) channel.userData.observationAnchor='cut-channel';
    proteins.add(channel);
    proteinPore(channel, i===1, i%2 ? 'violet' : 'indigo',i);
  }
  // OH faces the head group interface in either leaflet. Keep the sterol
  // scaffold within its own leaflet instead of bridging the bilayer.
  const sterol=cholesterol();
  const sitesOH=[
    [-2.86,1.21,1],[-2.19,1.22,-1],[-1.29,1.21,1],[-.49,1.20,-1],
    [1.08,1.20,-1],[1.78,1.22,1],[2.73,1.21,-1],
    [-2.87,-.41,-1],[-2.06,-.58,1],[-1.3,-.52,-1],[.32,-.39,1],[2.68,-.43,1],
  ];
  for (const [i,[x,z,side]] of sitesOH.entries()) {
    const copy=i===0?sterol:sterol.clone();
    copy.position.set(x,side*.424,z);
    copy.rotation.set(0,.46*Math.sin(1.82*i),.27*Math.cos(2.44*i)+(side<0?Math.PI:0));
    copy.userData.representative=i===0;
    copy.userData.leaflet=side;
    // Two adjacent front sterols bracket the height of the exposed tails.
    copy.userData.observationAnchor=i<2 ? 'bilayer-edge' : undefined;
    sterols.add(copy);
  }
  // The first three branches root on protein shoulders. The remaining two
  // attach directly to head groups on the outer leaflet.
  const roots=[[-1.94,.626,.61],[-.74,.681,-.99],[1.34,.626,-.56],[2.61,.53,.40],[-2.87,.55,.13]];
  for (const [i,[x,y,z]] of roots.entries()) {
    const chain=new THREE.Group();
    chain.position.set(x,y,z);
    chain.rotation.y=.22+Math.sin(i*2.17)*.44;
    chain.rotation.z=.26*Math.sin(i*3.6);
    chain.scale.setScalar(.92+.13*Math.cos(i*1.63));
    chain.userData.representative=i===0;
    chain.userData.anchoredToProtein=i<3;
    if(!chain.userData.anchoredToProtein) chain.userData.explodeY=1.35;
    sugars.add(chain);
    const fork=[.083,.277,0];
    const trunk=[[0,0,0],[.005,.15,.02],fork,[.15,.408,.03],[.235,.53,.06]];
    if(i!==3) trunk.push([.27,.674,-.013]);
    const arm=[fork,[-.045,.338,.044],[-.168,.43,.082]];
    if(i!==4) arm.push([-.238,.56,.11]);
    const branches=[trunk,arm];
    if(i===0||i===3) branches.push([trunk[3],[.08,.491,-.077],[.022,.61,-.16]]);
    for (const branch of branches) {
      tube(chain,branch,.026,0xc94fae,{roughness:.32,segments:16});
      for (const [j,pos] of branch.slice(1).entries()) {
        const tip=pos===branch.at(-1);
        const sugar=ball(chain,tip ? .072 : .061,tip?0xe387f8:j%2?0xb432a5:0xe052bb,pos,
          {roughness:.218,metalness:.045,segments:20,rings:14,scale:[1,.97+.085*Math.cos(i+j),1]});
        microSurface(sugar.material,'sugar');
      }
    }
  }
  // Inner-leaflet phosphatidylserine patch and fluorescent lipid markers
  // that visibly diffuse sideways in the outer leaflet.
  for (let i = 0; i < 7; i += 1) {
    const marker = ball(group, 0.079, 0xff9ecb, [-1.16 + i * 0.17, -0.55, -0.12], { glow: 0.45, segments: 8, rings: 6 });
    marker.userData.explodeY = -1.35;
  }
  const lipidMarkers: Array<{mesh: ReturnType<typeof ball>; baseX: number; phase: number}> = [];
  for (let i = 0; i < 7; i += 1) {
    const mesh = ball(group, 0.039, 0xffd36e, [-2.25 + i * 0.72, 0.629, 0.72], { glow: 1.0, segments: 8, rings: 6 });
    mesh.userData.explodeY = 1.35;
    lipidMarkers.push({ mesh, baseX: mesh.position.x, phase: i * 0.7 });
  }
  label(group, '磷脂双分子层', [-2.7, -.5, 1.16], 'PHOSPHOLIPID BILAYER');
  label(group, '整合膜蛋白', [1.85,.53,.24], 'INTEGRAL PROTEIN');
  label(group, '通道蛋白', [.22,.63,1.09], 'CHANNEL');
  label(group, '糖萼', [-1.96,1.04,.6], 'GLYCOCALYX');
  label(group, '胆固醇', [-.49,-.24,1.20], 'CHOLESTEROL');
  label(group, '磷脂酰丝氨酸', [-.18,-.55,-.12], 'PS · INNER LEAFLET');
  label(group, '脂质侧向扩散', [2.07,.63,.72], 'LATERAL DIFFUSION');
  group.userData.update = (time: number) => {
    lipidMarkers.forEach(({ mesh, baseX, phase }, i) => {
      mesh.position.x = baseX + Math.sin(time * 0.45 + phase) * 0.24;
      mesh.position.z = 0.72 + Math.cos(time * 0.32 + phase + i) * 0.10;
      mesh.material.emissiveIntensity = 0.8 + Math.sin(time * 1.8 + i) * 0.3;
    });
  };
  return group;
}
