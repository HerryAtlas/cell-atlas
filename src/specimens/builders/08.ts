import * as THREE from 'three';
import { beadInstances } from '../geometry.ts';
import { TAU, ball, organic, torus, tube, specimenPart, label, rand } from '../primitives.ts';

// Schematic protein domains and rRNA helices sit on the same irregular
// surface. Keep the cleft facing the student free of foreground lobes.
function subunit(part: THREE.Group, upper: boolean) {
  const random=rand(upper?811:812);
  const hue=upper?0x7640ad:0x168c92;
  const core=organic(part,1,hue,[0,0,-.15],upper?[1.44,.79,1.04]:[1.33,.52,.94],upper?2:4,
    {strength:.163,roughness:.42});
  const p=core.geometry.attributes.position;
  const grains:number[][]=[];
  for(let i=0;i<p.count;i++) {
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const depth=Math.exp(-x*x*2.2)*(upper?Math.max(.57-y,0):Math.max(.57+y,0));
    const ripple=1+.032*Math.sin(14*x+8*z)*Math.cos(11*y-6*x);
    const dz=z>0 ? z*Math.min(.59,.61*depth) : 0;
    p.setXYZ(i,x*ripple,y*ripple,z*ripple-dz);
    if(i%3===0 && Math.abs(y)<.94) grains.push([p.getX(i),p.getY(i),p.getZ(i)]);
  }
  core.geometry.computeVertexNormals();
  const relief=beadInstances(core,grains,.057,upper?0x9757bc:0x49b3a6,[1,.94,1],'molecular-surface-relief');
  relief.material.roughness=.36;
  for(let i=0;i<17;i++) {
    const a=i*TAU/17;
    const x=Math.cos(a),z=Math.sin(a);
    const size=.21+random()*.144;
    if(z>.5 && Math.abs(x)<.59) continue;
    const y=(random()-.5)*.47;
    organic(part,size,i%2 ? hue : (upper?0xaf6cce:0x49bdad),
      [x*(upper?1.31:1.19),y,z*(upper ? .89:.79)-.15],[1,.87+random()*.52,.89],i,{strength:.24,roughness:.4});
  }
  for(let n=0;n<7;n++) {
    // Short double helices wrap out from each domain and return into it.
    const t=n*TAU/7+.25;
    const x=Math.cos(t),z=Math.sin(t);
    if(z>.4 && Math.abs(x)<.45) continue;
    for(let side=0;side<2;side++) {
      const pts=[];
      for(let i=0;i<=32;i++) {
        const u=i/32;
        const a=u*TAU*1.44+side*Math.PI;
        const r=.76+Math.sin(u*Math.PI)*.34+Math.sin(a)*.066;
        const b=t+(u-.5)*.63;
        pts.push([Math.cos(b)*r*(upper?1.32:1.24),
          (upper ? .25:-.18)+Math.sin(u*TAU)*.12+Math.cos(a)*.068,
          Math.sin(b)*r*(upper ? .98:.91)-.13]);
      }
      tube(part,pts,.04,upper?0xdd92dd:0x7be1d5,{segments:40,roughness:.36});
    }
  }
}

/* ------------------------------------------------------------------ */
/* 08 · ribosome                                                      */
/* ------------------------------------------------------------------ */
export default function buildRibosome(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 10.8;
  const message = specimenPart(group, 'mRNA', '密码子的先后顺序决定多肽的氨基酸顺序。');
  const mrna = [];
  for(let i=0;i<=72;i++) {
    const x=-3.55+(i-1)*7.1/72;
    const t=Math.max(0,Math.abs(x)-.98);
    mrna.push([x,-.255+Math.sin(2.3*t)*.249*Math.sign(x),.676-.104*t*t]);
  }
  tube(message,mrna,.069,0xe88b38,{segments:160,roughness:.38});
  const codons=[0x58d8cb,0xffb449,0xa98bed,0xff8bb2];
  for(let i=0;i<36;i++) {
    const [x,y,z]=mrna[2*i+1];
    const base=ball(message,.076,codons[i%4],[x,y+.097,z],{segments:9,rings:6,scale:[.8,1.34,.8]});
    base.rotation.z=Math.atan2(mrna[2*i+2][1]-mrna[2*i][1],mrna[2*i+2][0]-mrna[2*i][0]);
  }

  const large=specimenPart(group,'大亚基','大亚基催化相邻氨基酸之间的肽键形成。');
  large.position.set(.11,.71,0);
  subunit(large,true);
  organic(large,.405,0x9856bd,[-.35,.61,-.1],[1.07,1,.95],2,{strength:.2,roughness:.39});
  const small=specimenPart(group,'小亚基','小亚基帮助 mRNA 密码子与 tRNA 反密码子配对。');
  small.position.set(.1,-.71,0);
  subunit(small,false);
  organic(small,.407,0x26a298,[-.84,.045,-.26],[1.1,1,1],3,{strength:.24});
  for(let i=0;i<3;i++) {
    torus(group,.185,.018,0xffc753,[-.592+i*.592,.048,.733],null,{transparent:true,opacity:.65});
  }

  // Two L-shaped tRNAs meet above two consecutive mRNA triplets.
  for(let i=0;i<2;i++) {
    const x=i ? .592:0;
    const d=i?1:-1;
    const color=i?0xf04685:0x38cbed;
    const pts=[[x-.175,.09,.723],[x,.035,.73],[x+.175,.09,.723],
      [x+.068,.35,.785],[x+d*.176,.707,.83],[x+d*.24,.84,.805],
      [x+d*.064,.938,.747],[x-d*.18,.938,.61]];
    const backbone=tube(group,pts,.066,color,{segments:64,roughness:.35});
    backbone.userData.observationAnchor='trna';
    tube(group,[[x-.175,.09,.723],[x-.068,.35,.785],[x+d*.042,.716,.827],
      [x+d*.069,.817,.789],[x-d*.18,.83,.59]],.052,i?0xff8dbe:0x9ce6ff,{segments:54});
    for(let j=0;j<3;j++) {
      ball(group,.048,color,[x+(j-1)*.197,-.019,.712],{segments:10,rings:7});
    }
    ball(group,.114,i?0xf88d4a:0xffc34e,[x-d*.18,.91,.59],{segments:16,rings:10});
  }
  const chain = specimenPart(group, '新生肽链', '多肽随翻译延长，从核糖体出口伸出。');
  const peptide=[];
  for(let i=0;i<=30;i++) {
    const u=i/30;
    peptide.push([.18+u*1.19+.18*Math.sin(u*TAU*1.7),.91+u*1.6,.59+.19*Math.cos(u*TAU)-.19]);
  }
  tube(chain,peptide,.05,0xff9740,{segments:68,roughness:.34});
  const exit=torus(large,.16,.047,0xb576db,[.481,.53,.399],null,{roughness:.42});
  exit.rotation.x=-1.18;
  for(let j=0;j<15;j++) {
    const aa=ball(chain,.095,[0xf47c36,0xfabc5c,0xf66738,0xffb358][j%4],peptide[j*2],
      {segments:12,rings:9,scale:[1,.85,1]});
    ball(aa,.052,0xffb65e,[.079*Math.cos(j*2.4),.033,.074*Math.sin(j*2.4)],{segments:8,rings:6});
  }
  const peptideTip=ball(chain,.098,0xffbb44,peptide[30],{glow:.28,segments:14,rings:10});
  const trnaShuttle: Array<{mesh: ReturnType<typeof ball>; phase: number}> = [];
  for (let i = 0; i < 3; i += 1) {
    const bead = ball(group, 0.055, i === 1 ? 0xffb0d6 : 0x8fe7ff, [-0.35 + i * 0.34, 0.28, 0.86], { glow: 0.9, segments: 9, rings: 6 });
    trnaShuttle.push({ mesh: bead, phase: i / 3 });
  }
  group.userData.update = (time: number) => {
    large.rotation.z = Math.sin(time * 0.35) * 0.015;
    small.rotation.z = -Math.sin(time * 0.35) * 0.01;
    peptideTip.position.y = 2.5 + Math.sin(time * 0.8) * 0.08;
    peptideTip.scale.setScalar(0.85 + Math.sin(time * 0.8) * 0.15);
    trnaShuttle.forEach(({ mesh, phase }, i) => {
      const u = ((time * 0.12 + phase) % 1 + 1) % 1;
      mesh.position.x = .63 - u * 1.25;
      mesh.position.y = 0.18 + Math.sin(u * Math.PI) * 0.18;
      mesh.position.z = 0.86 + Math.sin(u * TAU + i) * 0.04;
    });
  };
  label(group, '大亚基', [0.9, 1.45, 0.4], 'LARGE SUBUNIT');
  label(group, '小亚基', [-0.45, -0.9, 0.4], 'SMALL SUBUNIT');
  label(group, 'mRNA', [-2.5, -0.4, 0.4], 'MESSENGER RNA');
  label(group, 'tRNA', [-0.24, .84, .81], 'TRANSFER RNA');
  label(group, '新生肽链', [1.8, 1.8, 0.3], 'POLYPEPTIDE');
  label(group, 'A / P / E 位点', [0.55, 0.1, 0.95], 'SITES');
  label(group, '肽键形成', [.29,.91,.63], 'PEPTIDYL TRANSFER');
  label(group, 'mRNA 5′→3′', [-2.55, 0.4, 0.5], 'TRANSLATION DIRECTION');
  return group;
}
