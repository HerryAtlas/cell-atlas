import * as THREE from 'three';
import { microSurface } from '../surface.ts';
import { beadInstances } from '../geometry.ts';
import { TAU, glass, material, add, ball, organic, tube, specimenPart, label, rand } from '../primitives.ts';

// A flattened lumen opens out into a rolled margin. Sample the same
// surface for buds and ribosomes so they stay attached through dissection.
function sheet(parent: THREE.Group, index: number, golgi: boolean) {
  const width = golgi ? 1.13 - index * .045 : 1.02 - index * .026;
  const phase = index * .84;
  const point = (x: number, y: number, z: number) => {
    const r2=x*x+z*z;
    const scallop = Math.sin(6*x+phase)*Math.cos(7*z-phase) + .47*Math.cos(14*z-8*x+phase);
    const edge = 1 + r2*(.072*scallop + .05*Math.sin(4*z+phase));
    const bend = (golgi ? .36 : .16) * (x*x + .31*z*z) + .049*Math.sin(x*4 + z*2 + phase)
      + .024*scallop + .075*x*Math.cos(phase*.6);
    // Puff out the periphery, keeping the middle of each cisterna thin.
    const bulge = y * (.040 + r2*r2*r2*(.205 + .037*scallop));
    return [width*x*edge, bend + bulge, .77*z*edge + .19*x*x];
  };
  const geometry = new THREE.SphereGeometry(1, 92, 36);
  const p = geometry.attributes.position;
  const colors: number[] = [];
  const center = new THREE.Color(golgi ? 0xa82d14 : 0x104674);
  const margin = new THREE.Color(golgi ? 0xf2781c : 0x21b2b7);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const [px, py, pz] = point(x,y,z);
    p.setXYZ(i,px,py,pz);
    const rim = Math.pow(1-y*y,3);
    const exposed = golgi ? index===0 : index===3;
    const color = center.clone().lerp(margin, rim*(.83+.15*Math.sin(8*x+z*4+phase)));
    color.multiplyScalar((exposed ? .91 : .51+.52*rim) * (1+.17*y+.08*Math.cos(x*11-z*8+phase)));
    colors.push(...color.toArray());
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const finish = material(0xffffff,{roughness:.37,metalness:.045});
  finish.vertexColors = true;
  microSurface(finish,'tissue');
  const sac = add(geometry, finish, golgi ? [.2 + index*.055, .55-index*.27, 0] : [-2.38,-.34+index*.31,0], null, parent);
  sac.name = golgi ? 'golgi-cisterna' : 'er-cisterna';
  if (golgi) {
    // Budding profiles share a tapered neck with the edge, at different
    // stages of swelling before a transport vesicle detaches.
    for (const t of [-.63,.37,2.58]) {
      const a = t + .34*Math.sin(phase*2+t);
      const x=Math.cos(a), z=Math.sin(a), pos=point(x,0,z);
      const f=.5+.5*Math.cos(phase*3+t*2);
      const radius=.053+.045*f;
      const stem=point(x*.91,.21,z*.91);
      const tip=[pos[0]+x*radius, pos[1]+.048*f, pos[2]+z*radius];
      tube(sac,[stem,pos,tip],.032+.018*(1-f),0xde5519,{segments:8,metalness:.02});
      const bud=ball(sac,radius,0xed771e,tip,{segments:16,rings:10,metalness:.035});
      microSurface(bud.material,'sugar');
    }
  } else {
    const random = rand(244 + index);
    const large: number[][] = [], small: number[][] = [];
    for (let k = 0; k < 50; k++) {
      const a = k * 2.4 + phase + (random()-.5)*.082, r = Math.sqrt((k+.4)/50) * .91;
      const [x,y,z] = point(r*Math.cos(a), Math.sqrt(1-r*r), r*Math.sin(a));
      large.push([x,y+.04,z]);
      small.push([x+.016,y+.093,z+random()*.028]);
    }
    beadInstances(sac,large,.049,0x6648a4,[1,.9,1],'bound-ribosome-large');
    beadInstances(sac,small,.036,0xce89da,[1,.82,.9],'bound-ribosome-small');
  }
  return (x:number,z:number)=>new THREE.Vector3()
    .fromArray(point(x,-Math.sqrt(1-x*x-z*z),z)).add(sac.position).toArray();
}

/* ------------------------------------------------------------------ */
/* 04 · endomembrane                                                  */
/* ------------------------------------------------------------------ */
export default function buildEndomembrane(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 12.6;
  const reticulum = specimenPart(group, '内质网', '成片的内质网膜参与新生蛋白质的折叠。');
  const underside=sheet(reticulum,0,false);
  for (let i = 1; i < 4; i++) sheet(reticulum,i,false);
  // Cross-link the smooth ER branches at their real nodes. Successive
  // branches interdigitate instead of repeating a regular pipe grid.
  const branches:number[][][]=[];
  for (let i = 0; i < 4; i++) {
    const z = -.45 + .32*i;
    const path=[underside(-.54,z),[-3.13,-.56,z],[-2.98,-.85,z],
      [-2.62,-.83,z],[-2.24,-.93,z],[-1.86,-.71,z],underside(.53,z)];
    path.slice(1,-1).forEach((p,k)=>{
      p[0]+=.13*Math.cos(2.75*i+k);
      p[1]+=.14*Math.sin(2.23*k+i*1.6);
      p[2]+=.089*Math.sin(i*2+k);
    });
    const branch=tube(reticulum,path,.066,0x148a9d,{segments:65,metalness:.035});
    microSurface(branch.material,'tissue');
    branches.push(path);
  }
  for(let j=0;j<3;j++) {
    for(const k of (j===1 ? [1,3,5] : [2,4])) {
      const a=branches[j][k], b=branches[j+1][k];
      const mid=[(a[0]+b[0])*.5+.058, (a[1]+b[1])*.5-.062,(a[2]+b[2])*.5];
      const cross=tube(reticulum,[a,mid,b],.058,0x168a99,{segments:16,metalness:.035});
      microSurface(cross.material,'tissue');
    }
  }

  const stack = specimenPart(group, '高尔基体', '弯曲膜囊组成具有方向性的加工和分选系统。');
  for (let i = 0; i < 5; i++) sheet(stack,i,true);
  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.58,.65,.17), new THREE.Vector3(-1.03,1.02,.27),
    new THREE.Vector3(-.5,.92,.57), new THREE.Vector3(.5,-.42,.81),
    new THREE.Vector3(1.49,-.63,.38), new THREE.Vector3(2.11,-.15,.24),
  ]);
  const vesicles = Array.from({length:7},(_,i)=>{
    const mesh = ball(group,.152,0x5bdece,[0,0,0],{glass:true,opacity:.56,segments:20,rings:14});
    mesh.userData.observationAnchor='vesicles';
    mesh.material.emissive.set(0x113431);
    microSurface(mesh.material,'head');
    // Leave a small opening in the coat so the cargo can be seen.
    const coat:number[][]=[];
    for(let k=0;k<30;k++) {
      const h=-.98+k*.054, r=.153*Math.sqrt(1-h*h);
      coat.push([r*Math.cos(k*2.4),.153*h,r*Math.sin(k*2.4)]);
    }
    const shell=beadInstances(mesh,coat,.019,0x9bdedb,[1.25,.98,1],'vesicle-coat');
    microSurface(shell.material,'sugar');
    for(let j=0; j<4; j++) {
      ball(mesh,.048,0xffbb63,[Math.cos(j*2.4)*.06,Math.sin(j*2.4)*.06,.035*(j-1.5)],{segments:8,rings:6});
    }
    return {mesh,offset:i/7};
  });
  const lysosome = specimenPart(group, '溶酶体', '膜包围的酸性腔室容纳水解酶。');
  lysosome.position.set(2.56,.05,.1);
  const membrane = organic(lysosome,.89,0x9845be,[0,0,0],[1,.98,1],2,{glass:true,opacity:.32,strength:.048});
  membrane.material.roughness=.19;
  membrane.material.opacity=.28;
  membrane.material.vertexColors=true;
  const surface=membrane.geometry.attributes.position, tint:number[]=[];
  for(let i=0;i<surface.count;i++) {
    const t=.5+.5*Math.sin(7*surface.getY(i)+4*surface.getX(i))*Math.cos(6*surface.getZ(i));
    tint.push(.39+.6*t,.33+.48*t,.68+.3*t);
  }
  membrane.geometry.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));
  microSurface(membrane.material,'head');
  const random = rand(146);
  const enzymes: number[][] = [];
  for (let i = 0; i < 76; i++) {
    const theta = random()*TAU, y = 2*random()-1, r = .7 * Math.cbrt(random());
    const xy = r * Math.sqrt(1-y*y);
    const p = [Math.cos(theta)*xy, r*y, Math.sin(theta)*xy];
    if(i<7) {
      const enzyme=organic(lysosome,.12 + random()*.065,i%2 ? 0xe361aa : 0x7135b3,p,[1,.83,1.1],i,{strength:.24});
      enzyme.rotation.set(i*1.35,i*.78,i*.52);
      organic(enzyme,.092,i%2 ? 0xb43481 : 0xab59df,[-.08,.064,.064],[1.21,.68,1],i+3,{strength:.19});
    }
    else enzymes.push(p);
  }
  const cargo = beadInstances(lysosome,enzymes,.046,0xffb757,[1,.85,.82],'hydrolases');
  microSurface(cargo.material,'sugar');
  for (const [x,y,z] of [[1.64,-.86,.68],[2.05,-1,.35]]) {
    add(new THREE.SphereGeometry(.20,20,14),glass(0x82efec,.3),[x,y,z],null,group);
    add(new THREE.SphereGeometry(.235,20,14),glass(0x5baeb7,.2),[x,y,z],null,group);
    organic(group,.119,0xe2855b,[x,y,z],[1,.8,.9],3,{strength:.24});
  }
  group.userData.update = (time: number) => {
    vesicles.forEach(({mesh,offset})=>{
      const u = (offset + time*.035)%1;
      mesh.position.copy(path.getPoint(u));
      mesh.material.color.set(u < .4 ? 0x40d4cf : 0xff9740);
      mesh.material.emissiveIntensity=.4 + .24 * Math.sin(time*2.5 + offset*8);
      mesh.rotation.y=time*.55 + offset*5;
    });
  };
  group.userData.update(0);
  label(group, '内质网', [-2.7, 1.45, 0.2], 'ENDOPLASMIC RETICULUM');
  label(group, '高尔基体', [0.35, 1.25, 0.1], 'GOLGI APPARATUS');
  label(group, '顺面 / 反面', [0.35, 1.78, 0.1], 'CIS / TRANS');
  label(group, '转运膜泡', [0.95, -0.95, 0.5], 'TRANSPORT VESICLE');
  label(group, 'COPI / COPII', [1.45, -0.38, 0.55], 'COATOMER');
  label(group, '溶酶体', [2.65, -0.95, 0.2], 'LYSOSOME');
  return group;
}
