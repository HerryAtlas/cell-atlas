import * as THREE from 'three';
import { microSurface } from '../surface.ts';
import { proteinPore } from '../channel.ts';
import { lipidBilayer } from '../geometry.ts';
import { getTransportStructure } from '../../transport-lesson.js';
import { advancePumpCycle } from '../../transport-motion.js';
import { TAU, ball, capsule, organic, torus, tube, specimenPart, label, rand } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 03 · transport                                                      */
/* ------------------------------------------------------------------ */
export default function buildTransport(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 11.4;
  const lipids = specimenPart(group, '磷脂双层', '膜内的疏水区域阻碍离子自由穿过。前排局部剖开，露出后方的离子通道与钠钾泵。');
  lipidBilayer(lipids, { width: 6.2, depth: 1.88, half: 0.285, transport: true, spacing:.241,
    holes: [[-1.65, 0, 0.64], [1.65, 0, 0.54], [-2.62, 0.55, 0.14], [-2.2, -0.72, 0.14], [0.15, 0.72, 0.14], [2.55, -0.6, 0.14]] });
  // A few integral proteins and carbohydrate chains give the membrane its
  // mosaic character while keeping the channel and pump visually dominant.
  for (const [x, z, hue] of [[-2.62, 0.55, 0x4fc9b8], [-2.2, -0.72, 0x65d8c4], [0.15, 0.72, 0x4fc9b8], [2.55, -0.6, 0x65d8c4]]) {
    capsule(lipids, 0.085, 0.5, hue, [x, -0.02, z], [0, 0, x * 0.035], { glow: 0.35, transparent: true, opacity: 0.85 });
    for(let j=0;j<3;j++){
      ball(lipids,.038,0x5cccc1,[x+[.04,.07,.015][j],.33+j*.12,z+.03*j],{roughness:.29,segments:10,rings:7});
    }
    tube(lipids, [[x, 0.26, z], [x + 0.07, 0.43, z + 0.02], [x + 0.015, 0.58, z + 0.06]], 0.012, 0x9bffe9, { glow: 0.5 });
  }

  const pore = specimenPart(group, '离子通道', '蓝色亚基围成亲水孔，浅蓝色窄环标出选择性滤过区。离子沿电化学梯度通过孔道。');
  const channel = proteinPore(pore,true,'blue',1);
  channel.position.x=-1.65;
  channel.scale.set(1.09,.88,1.09);
  torus(channel,.164,.016,0x84e4ff,[0,.14,0],[Math.PI/2,0,0],{roughness:.22});
  for(let i=0;i<6;i++){
    const a=i*TAU/6;
    ball(channel,.027,0x9fefff,[Math.cos(a)*.155,.14,Math.sin(a)*.155],{glow:.51,segments:12,rings:8});
  }

  const pump = new THREE.Group();
  pump.position.set(1.65, 0, 0);
  const pumpBody = organic(pump, 0.33, 0xb55227, [0, 0.12, 0], [1, 1.48, 0.85], 3, { roughness:.34, strength:.15 });
  pumpBody.name = 'pump-transmembrane-core';
  const pumpLeft = organic(pump, 0.29, 0xd97826, [-0.25, -0.64, 0], [0.88, 1.25, 1], 1, {roughness:.34, strength:.16});
  pumpLeft.name = 'pump-cytoplasmic-domain-left';
  const pumpRight = organic(pump, 0.28, 0xffaf4f, [0.27, -0.59, 0], [1, 1.18, 1], 4, {roughness:.35, strength:.18});
  pumpRight.name = 'pump-cytoplasmic-domain-right';
  const pumpAtp = ball(pump, 0.16, 0xffe6a6, [0, -0.65, 0], { glow: 1.8 });
  // P-type pump detail: transmembrane helices, a phosphorylation site and a
  // small bound-ATP phosphate chain. The lesson controls still drive the lobes.
  for (let i = 0; i < 10; i += 1) {
    const angle = i / 10 * TAU;
    const bundle=[];
    for (let j=0;j<=24;j++) {
      const f=j/24, a=angle+.19*Math.sin(f*4.9)+.039*Math.sin(5.6*i+6*f), turn=f*TAU*4.3+i;
      const r=.329+.045*Math.sin(f*7+i)+.025*Math.cos(turn)+.012*Math.cos(22*f-5*i);
      bundle.push([Math.cos(a)*r+.025*Math.sin(turn), -.49+f*(.91+.08*Math.cos(i*3)), Math.sin(a)*r]);
    }
    const helix=tube(pump,bundle,.097,i%2 ? 0xe36525 : 0xf78f2a,{roughness:.365,segments:54});
    microSurface(helix.material,'protein');
    if (!(i%2)) {
      const end=bundle.at(-1)!;
      const a=angle+TAU/10-.20;
      tube(pump,[end,[end[0]*1.06,.51,end[2]*1.03],[.34*Math.cos(a),.53,.34*Math.sin(a)],[.33*Math.cos(a),.31,.33*Math.sin(a)]],.059,0xff9d35,{segments:16});
    }
  }
  organic(pump,.22,0xeb9043,[-.17,.49,-.19],[1.29,.94,1.01],2,{roughness:.36});
  organic(pump,.19,0xe96a23,[.23,.46,.13],[1,.87,.92],3,{roughness:.3});
  ball(pump, 0.055, 0x9dffe0, [0, -0.48, 0.3], { glow: 1.1, segments: 8, rings: 6 }).name = 'pump-phosphorylation-site';
  torus(pump, 0.25, 0.018, 0xffe2af, [0, 0.22, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.55 });
  const pumpAtpDetail = new THREE.Group();
  for (let i = 0; i < 3; i += 1) {
    ball(pumpAtpDetail, 0.042, 0xffd477, [-0.11 + i * 0.11, -0.66 + Math.sin(i * 1.7) * 0.025, 0.02], { glow: 1.1, segments: 7, rings: 5 });
  }
  torus(pumpAtpDetail, 0.09, 0.012, 0xffe6a6, [0, -0.7, 0], [Math.PI / 2, 0, 0], { glow: 0.7, transparent: true, opacity: 0.8 });
  pump.add(pumpAtpDetail);
  group.add(pump);
  pump.userData.dissection = { title: '钠钾泵', note: '泵利用 ATP 改变构象，每循环运出三个钠离子、运入两个钾离子。' };

  const ions: Array<{mesh: ReturnType<typeof ball>; x: number; y: number; z: number; phase: number; speed: number}> = [];
  const ionColors = [0x78d8ff, 0xffd28c, 0xb2a2ff];
  const r = rand(77);
  for (let i = 0; i < 18; i += 1) {
    const moving=i<4;
    const x=moving ? -1.65 : -2.8+r()*5.6;
    const y=moving ? 1.7-i*.85 : (i%2?1:-1)*(.86+r()*.81);
    const z=moving ? 0 : -.74+r()*1.48;
    const mesh=ball(group,.076,moving?0x62dfff:ionColors[i%3],[x,y,z],{glow:.48,segments:22,rings:16});
    microSurface(mesh.material,'sugar');
    mesh.name=moving?'permeating-ion-'+i:'solvent-ion-'+i;
    ions.push({ mesh, x,y,z,phase:r()*TAU,speed:.3+r()*.6 });
  }

  // Dedicated lesson actors. They are hidden in the normal specimen view and
  // only become visible while the guided lesson is open.
  const lesson = { active: false, step: 0, atp: 1, gradient: 1, inhibitor: false, experimentRate: null as number | null, phase: 0 };
  const lessonGroup = new THREE.Group();
  lessonGroup.visible = false;
  group.add(lessonGroup);
  const naInside = [[1.35, -0.72, 0.2], [1.62, -0.92, -0.16], [1.92, -0.72, 0.3]].map((p) => new THREE.Vector3(...p));
  const naPump = [[1.5, -0.38, 0.15], [1.65, -0.5, -0.1], [1.82, -0.38, 0.22]].map((p) => new THREE.Vector3(...p));
  const naOutside = [[1.3, 0.75, 0.1], [1.62, 0.9, -0.12], [1.94, 0.76, 0.25]].map((p) => new THREE.Vector3(...p));
  const kOutside = [[1.42, 0.86, 0.22], [1.86, 0.74, -0.1]].map((p) => new THREE.Vector3(...p));
  const kPump = [[1.54, 0.35, 0.15], [1.78, 0.28, -0.08]].map((p) => new THREE.Vector3(...p));
  const kInside = [[1.4, -0.55, 0.18], [1.82, -0.72, -0.12]].map((p) => new THREE.Vector3(...p));
  const lessonIons: Array<{mesh: ReturnType<typeof ball>; target: THREE.Vector3}> = [];
  for (let i = 0; i < 3; i += 1) {
    const mesh = ball(lessonGroup, 0.075, 0x78d8ff, naInside[i].toArray(), { glow: 1.45, segments: 10, rings: 8 });
    lessonIons.push({ mesh, target: naInside[i].clone() });
  }
  for (let i = 0; i < 2; i += 1) {
    const mesh = ball(lessonGroup, 0.08, 0xffd28c, kOutside[i].toArray(), { glow: 1.35, segments: 10, rings: 8 });
    lessonIons.push({ mesh, target: kOutside[i].clone() });
  }
  const lessonAtp = ball(lessonGroup, 0.12, 0xffcf72, [1.65, -0.82, 0.35], { glow: 1.8, segments: 12, rings: 8 });

  function setLessonTargets(step: number) {
    const naTargets = step <= 0 ? naInside : step === 1 ? naPump : naOutside;
    const kTargets = step <= 2 ? kOutside : step === 3 ? kPump : kInside;
    naTargets.forEach((p, i) => lessonIons[i].target.copy(p));
    kTargets.forEach((p, i) => lessonIons[3 + i].target.copy(p));
    lessonAtp.visible = step <= 1;
    lessonAtp.position.set(step <= 0 ? 1.65 : 1.52, step <= 0 ? -0.82 : -0.42, 0.35);
  }
  setLessonTargets(0);
  group.userData.picks = {
    membrane: { ...getTransportStructure('membrane'), position: new THREE.Vector3(0, 0, 0) },
    channel: { ...getTransportStructure('channel'), position: new THREE.Vector3(-1.65, 0, 0.05) },
    pump: { ...getTransportStructure('pump'), position: new THREE.Vector3(1.65, 0.05, 0.05) },
    atp: { ...getTransportStructure('atp'), position: new THREE.Vector3(1.65, -0.75, 0.35) },
  };
  function pickTarget(geometry: THREE.BufferGeometry, position: [number, number, number], id: string) {
    const hit = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    hit.position.set(...position);
    hit.userData.pick = group.userData.picks[id];
    group.add(hit);
    return hit;
  }
  pickTarget(new THREE.BoxGeometry(6.4, 0.28, 2.5), [0, 0, 0], 'membrane');
  pickTarget(new THREE.SphereGeometry(0.7, 10, 8), [-1.65, 0, 0.05], 'channel');
  pickTarget(new THREE.SphereGeometry(0.82, 10, 8), [1.65, 0.08, 0.05], 'pump');
  pickTarget(new THREE.SphereGeometry(0.26, 10, 8), [1.65, -0.82, 0.35], 'atp');

  group.userData.applyLesson = (state: Partial<Pick<typeof lesson, "active" | "step" | "experimentRate">> = {}) => {
    lesson.active = Boolean(state.active);
    lesson.step = state.step !== undefined && Number.isInteger(state.step) ? Math.max(0, Math.min(4, state.step)) : 0;
    lesson.experimentRate = state.experimentRate != null && Number.isFinite(state.experimentRate) ? state.experimentRate : null;
    lesson.phase = 0;
    lessonGroup.visible = lesson.active;
    ions.forEach((ion) => { ion.mesh.visible = !lesson.active; });
    setLessonTargets(lesson.step);
  };
  group.userData.applyExperiment = (state: Partial<Pick<typeof lesson, "atp" | "gradient" | "inhibitor">> = {}) => {
    lesson.atp = state.atp != null && Number.isFinite(state.atp) ? Math.max(0, Math.min(1, state.atp)) : 1;
    lesson.gradient = state.gradient != null && Number.isFinite(state.gradient) ? Math.max(0, Math.min(1, state.gradient)) : 1;
    lesson.inhibitor = Boolean(state.inhibitor);
    pumpAtp.material.emissiveIntensity = lesson.inhibitor ? 0.15 : 1.2 + lesson.atp * 1.4;
    // No bound ATP is shown at zero ATP or when the pump is inhibited.
    pumpAtp.visible = lesson.atp > 0 && !lesson.inhibitor;
    pumpAtpDetail.visible = pumpAtp.visible;
  };

  group.userData.update = (time: number, delta = 0, { reducedMotion = false } = {}) => {
    if (lesson.active && lesson.experimentRate !== null) {
      lesson.phase = advancePumpCycle(lesson.phase, delta, lesson.experimentRate, reducedMotion);
      const step = Math.floor(lesson.phase);
      if (step !== lesson.step) {
        // Each wrap represents a new set of ions, not ions transported backward.
        if (step === 0) {
          setLessonTargets(0);
          lessonIons.forEach(({ mesh, target }) => mesh.position.copy(target));
        }
        lesson.step = step;
        setLessonTargets(step);
      }
    }
    if (!lesson.active) {
      ions.forEach((ion, i) => {
        // Only ions in the pore cross the hydrophobic core. The other
        // markers stay in the aqueous compartment they started in.
        const a=time*ion.speed+ion.phase;
        if(i<4){
          const y=1.7-((time*.425+i*.85)%3.4);
          const drift=.014+.23*THREE.MathUtils.smoothstep(Math.abs(y),.62,1.7);
          ion.mesh.position.set(ion.x+drift*Math.sin(a),y,drift*Math.cos(a));
        } else {
          ion.mesh.position.set(ion.x+.09*Math.sin(a),ion.y+.12*Math.cos(a),ion.z+.11*Math.cos(2*a));
        }
        ion.mesh.material.emissiveIntensity = .49 + Math.sin(time * 2 + i) * .16;
      });
      pumpLeft.rotation.z = -0.35 + Math.sin(time * 0.9) * 0.08;
      pumpRight.rotation.z = 0.35 - Math.sin(time * 0.9) * 0.08;
    } else {
      const blend = reducedMotion ? 1 : 1 - Math.exp(-7 * delta);
      lessonIons.forEach(({ mesh, target }) => mesh.position.lerp(target, blend));
      const lobe = lesson.step === 1 || lesson.step === 2 ? 0.52 : lesson.step === 3 ? 0.18 : -0.35;
      pumpLeft.rotation.z += (-lobe - pumpLeft.rotation.z) * blend;
      pumpRight.rotation.z += (lobe - pumpRight.rotation.z) * blend;
      lessonAtp.material.emissiveIntensity = reducedMotion || lesson.experimentRate === 0
        ? 1.2 : 1.2 + Math.sin(time * 2.1) * 0.45;
      // Zero ATP and inhibited runs must not look like ongoing ATP consumption.
      lessonAtp.visible = lesson.step <= 1 && lesson.atp > 0 && !lesson.inhibitor;
    }
    pumpBody.material.emissiveIntensity = 0.3 + (lesson.active ? 0.25 : 0);
  };
  label(group, '通道蛋白', [-1.91, .43, .23], 'CHANNEL');
  label(group, 'Na⁺/K⁺ 泵', [1.51, .56, -.04], 'P-TYPE PUMP');
  label(group, '3 Na⁺ 出', [2.04, .81, .25], '3 Na⁺ OUT');
  label(group, '2 K⁺ 入', [2.09, -.92, .25], '2 K⁺ IN');
  label(group, '1 ATP', [1.65, -.65, .07], 'ENERGY');
  label(group, '膜电位', [2.86,-.29,.94], 'MEMBRANE POTENTIAL');
  label(group, '细胞外', [-2.9, 1.55, 0.1], 'EXTRACELLULAR');
  label(group, '细胞质', [-2.9, -1.6, 0.1], 'CYTOPLASM');
  return group;
}
