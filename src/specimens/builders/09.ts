import * as THREE from 'three';
import { annulusGeometry } from '../geometry.ts';
import { brass, collar, dial, enamel, graphite, grip, objectiveBarrel, steel, ticks, tray } from '../instruments.ts';
import { material, add, ball, box, torus, specimenPart, label, rand, lensElement, beamCylinder } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 09 · light & fluorescence microscopy                               */
/* ------------------------------------------------------------------ */
export default function buildLightMicroscopy(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 12.4;

  // Feet and heavy base
  for (const x of [-1.9, 1.9]) {
    for (const z of [-0.85, 0.85]) {
      add(new THREE.CylinderGeometry(0.2, 0.24, 0.18, 18), material(0x0d2328, { metalness: 0.5 }), [x, -2.05, z], null, group);
    }
  }
  tray(group, 4.7, 2.5, -1.86);
  box(group, 4.23, .17, 2.14, 0x658b99, [0,-1.69,0], null, { metalness:.38 });
  dial(group, [1.63,-1.81,1.23], .147);
  ticks(group, 14, 0x070f19, (item,i) => {
    item.position.set(-1.96+i*.079,-1.81,1.24);
    item.scale.set(.041,.135,.022);
  });
  // base light source and field lens
  const illumination = specimenPart(group, '照明光源', '照明系统将光引向样品。');
  add(new THREE.CylinderGeometry(0.5, 0.55, 0.28, 32), material(0x10282e, { metalness: 0.6 }), [0, -1.5, 0], null, illumination);
  add(new THREE.CylinderGeometry(0.34, 0.34, 0.16, 32), material(0x8ef2ff, { emissive: 0x1e7b91, emissiveIntensity: 0.9 }), [0, -1.33, 0], null, illumination);
  lensElement(illumination, 0.42, 0.08, 0x9aeaff, [0, -1.18, 0]);

  // Continuous cast arm with a recessed guide rail for the stage.
  const frame = new THREE.Shape();
  frame.moveTo(-2.03,-1.58);
  frame.lineTo(-2.03,.79);
  frame.bezierCurveTo(-2.03,1.31,-1.79,1.51,-1.31,1.51);
  frame.lineTo(.15,1.51);
  frame.lineTo(.15,1.05);
  frame.lineTo(-1.04,1.05);
  frame.quadraticCurveTo(-1.5,1.05,-1.5,.52);
  frame.lineTo(-1.5,-1.07);
  frame.quadraticCurveTo(-1.5,-1.48,-1.06,-1.58);
  frame.closePath();
  add(new THREE.ExtrudeGeometry(frame, { depth:.59, bevelThickness:.07, bevelSize:.07, bevelSegments:5 }),
    material(0x89aab4,{ metalness:.37, roughness:.32 }),[0,0,-.295],null,group);
  box(group,.16,1.76,.55,graphite,[-1.40,-.30,0]);
  box(group,.21,1.58,.44,steel,[-1.39,-.30,0]);
  box(group, 1.0, 0.35, 0.79, enamel, [0, 1.02, 0], null, { metalness: 0.5 });
  dial(group,[-1.77,-.59,.36],.33);
  dial(group,[-1.77,-.59,.614],.165);
  dial(group,[-1.77,-.59,-.36],.31,[-Math.PI/2,0,0]);
  collar(group,[0,-1.43,0],.57,.09,steel,.4);
  grip(group,[0,-1.525,0],.52,.11,enamel,48);

  const stage = specimenPart(group, '载物台与样品', '载玻片固定在台面上，孔径允许光线通过。');
  // Stage, slide clips and sample
  for (const x of [-1.01, 1.01]) box(stage, 1.13, 0.14, 1.95, 0x1e5056, [x, -0.43, 0], null, { metalness: 0.55 });
  for (const z of [-0.71, 0.71]) box(stage, 0.9, 0.14, 0.53, 0x1e5056, [0, -0.43, z], null, { metalness: 0.55 });
  add(annulusGeometry(0.45, 0.35, 0.14), material(0x547678, { metalness: 0.65 }), [0, -0.43, 0], null, stage).name = 'stage-light-aperture';
  box(stage, 1.9, 0.045, 1.0, 0xa9f2ef, [0, -0.33, 0.05], null, { glass: true, opacity: 0.2 });
  box(stage, 1.4, 0.025, 0.62, 0xc9fcff, [0.05, -0.3, 0.05], null, { glass: true, opacity: 0.24 });
  box(stage, 0.34, 0.045, 0.62, 0x6b9a9e, [-0.75, -0.3, 0.05], null, { metalness: 0.5 });
  box(stage, 0.34, 0.045, 0.62, 0x6b9a9e, [0.78, -0.3, 0.05], null, { metalness: 0.5 });
  box(stage,.19,.18,.89,graphite,[1.56,-.47,.37]);
  dial(stage,[1.54,-.56,.58],.15,[Math.PI,0,0]);
  dial(stage,[1.54,-.684,.58],.115,[Math.PI,0,0]);
  box(stage,2.59,.033,.16,graphite,[0,-.35,.79]);
  ticks(stage,49,steel,(item,i) => {
    const length = i%5 === 4 ? .123 : .061;
    item.scale.set(.011,.006,length);
    item.position.set((i-24)*.05,-.332,.72+length/2);
  });
  const randCell = rand(91);
  for (let i = 0; i < 24; i += 1) {
    const x = -0.55 + randCell() * 1.1;
    const z = -0.22 + randCell() * 0.48;
    const cell = ball(stage, 0.04 + randCell() * 0.022, i % 4 ? 0x65f2ad : 0xff83bd, [x, -0.275, z], { glow: 0.6, segments: 10, rings: 7 });
    cell.scale.y = 0.55;
  }

  // Condenser and illumination cone
  add(annulusGeometry(0.46, 0.27, 0.3), material(0x2b6268, { metalness: 0.55 }), [0, -0.72, 0], null, group);
  lensElement(group, 0.27, 0.04, 0xc5ded7, [0, -0.57, 0]);
  torus(group, 0.4, 0.025, 0x9af6ef, [0, -0.58, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.55 });
  for (let i = 0; i < 5; i += 1) {
    torus(group, 0.34 - i * 0.02, 0.01, 0x82e8e4, [0, -0.83 + i * 0.035, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.28 });
  }
  const beam = add(new THREE.ConeGeometry(0.62, 1.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x8ae9ff, transparent: true, opacity: 0.075, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }), [0, -0.95, 0], [0, Math.PI, 0], group);
  beam.renderOrder = -1;

  // Revolving nosepiece and objectives
  const turret = new THREE.Group();
  turret.position.set(0, 0.7, 0);
  add(new THREE.CylinderGeometry(0.62, 0.52, 0.18, 32), material(0x2b5f65, { metalness: 0.6 }), [0, 0, 0], null, turret);
  torus(turret, 0.55, 0.025, 0x8debe4, [0, -0.09, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.45 });
  grip(turret,[0,.013,0],.593,.105,steel,52);
  collar(turret,[0,.118,0],.49,.076,steel,.17);
  for (const [x,z,len,band] of [[-.38,-.12,.48,0xffc345],[.38,-.12,.4,0xe9514a],[0,0,.78,0x329dfd]]) {
    const lens = objectiveBarrel(turret, [x,-.084-len,z], .17, len, band);
    lens.rotation.z = x * .58;
    lens.position.x += Math.sin(lens.rotation.z) * len;
  }
  group.add(turret);
  turret.userData.dissection = { title: '物镜转盘', note: '转盘用于选择不同倍率的物镜。' };

  // Body tube, binocular head and camera port
  add(annulusGeometry(0.3, 0.18, 1.25), material(0x2b5f65, { metalness: 0.55 }), [0, 1.65, 0], null, group);
  collar(group,[0,1.62,0],.389,.14,graphite,.18);
  collar(group,[0,2.06,0],.337,.072,steel,.18);
  box(group, 1.07, .34, .74, 0x819dac, [0,2.28,0], null, {metalness:.43});
  for (const x of [-.269,.269]) {
    const ocular = new THREE.Group();
    ocular.position.set(x,2.38,0);
    ocular.rotation.set(.4,0,-x*.36);
    group.add(ocular);
    collar(ocular,[0,.06,0],.24,.15,graphite);
    collar(ocular,[0,.25,0],.18,.27,steel);
    collar(ocular,[0,.36,0],.205,.166,graphite);
    grip(ocular,[0,.36,0],.205,.109,0x49576b);
    collar(ocular,[0,.49,0],.22,.12,graphite,.145);
    lensElement(ocular,.132,.028,0x3188ab,[0,.517,0]);
  }
  add(new THREE.CylinderGeometry(0.2, 0.24, 0.42, 22), material(0x1d454a, { metalness: 0.55 }), [0, 2.2, -0.48], [Math.PI / 2, 0, 0], group);
  add(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 20), material(0x67dce5, { emissive: 0x1d6170, emissiveIntensity: 0.4 }), [0, 2.2, -0.72], [Math.PI / 2, 0, 0], group);

  // Fluorescence filter cube
  box(group, 1.1, 0.78, 0.9, 0x1c464c, [1.25, 0.45, 0.72], null, { transparent: true, opacity: 0.62 });
  box(group, 0.78, 0.035, 0.55, 0x9d8cff, [1.25, 0.45, 0.72], [0, 0, 0.72], { glow: 0.5, transparent: true, opacity: 0.68 });
  // Color-separated excitation and emission around the dichroic plate.
  for (const y of [.043,.856]) box(group,1.12,.053,.94,graphite,[1.25,y,.72]);
  for (const x of [.724,1.776]) box(group,.042,.8,.044,steel,[x,.45,.267]);
  beamCylinder(group,.054,.94,0x62e9ff,[1.719,.45,.72],[0,0,Math.PI/2],.61);
  beamCylinder(group,.07,.72,0x62e9ff,[1.25,.09,.72],[0,0,0],.43);
  beamCylinder(group,.061,.99,0xff80b4,[1.25,.945,.72],[0,0,0],.56);
  collar(group,[1.25,.886,.72],.244,.054,brass,.185);
  collar(group,[1.25,.003,.72],.244,.054,steel,.185);
  for (const x of [-1.94,1.94]) for (const z of [-.86,.86]) {
    collar(group,[x,-1.594,z],.072,.026,steel,.03);
    box(group,.079,.009,.018,graphite,[x,-1.58,z]);
  }

  label(group, '光源 / 视场光阑', [-1.25, -1.42, 0.55], 'LIGHT SOURCE');
  label(group, '聚光镜 / 载物台', [1.05, -0.38, 0.65], 'CONDENSER / STAGE');
  label(group, '物镜转盘', [-0.82, 0.72, 0.48], 'NOSEPIECE');
  label(group, '荧光滤块', [1.65, 0.75, 0.65], 'FILTER CUBE');
  label(group, '目镜 / 相机', [0.0, 2.95, 0.1], 'EYEPIECE / CAMERA');
  label(group, '样品 / 荧光标记', [0.0, 0.12, 0.72], 'SAMPLE');
  group.userData.update = (time: number) => {
    beam.material.opacity = 0.055 + Math.sin(time * 2) * 0.018;
  };
  return group;
}
