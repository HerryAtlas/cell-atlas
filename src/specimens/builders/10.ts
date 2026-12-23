import * as THREE from 'three';
import { annulusGeometry } from '../geometry.ts';
import { brass, collar, dial, graphite, grip, opticalGlass, steel, ticks, tray } from '../instruments.ts';
import { TAU, material, glass, add, ball, box, torus, tube, specimenPart, label, screenPanel } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 10 · electron microscopy                                           */
/* ------------------------------------------------------------------ */
export default function buildElectronMicroscopy(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 12.8;
  // Console, feet and control panel
  for (const x of [-1.7, 1.7]) {
    for (const z of [-1.0, 1.0]) {
      add(new THREE.CylinderGeometry(0.18, 0.22, 0.18, 16), material(0x0b1428, { metalness: 0.5 }), [x, -2.05, z], null, group);
    }
  }
  tray(group, 4.4, 2.91, -1.86, 0x1d3050);
  box(group, 3.94, .24, 2.41, 0x4b6285, [0,-1.65,0], null, { metalness:.53 });
  box(group, 3.38, .72, .28, graphite,[0,-1.23,1.22],null,{metalness:.5});
  const screen = screenPanel(group, 1.24, .48, 0x0b3641, [.86,-1.19,1.377]);
  ticks(screen, 23, 0x83eada, (item,i) => {
    const h = .063 + .25 * Math.exp(-((i-11)**2)/12);
    item.position.set((i-11)*.048, h/2-.17, .036);
    item.scale.set(.026,h,.009);
  });
  for (let i = 0; i < 3; i++) dial(group,[-1.31+i*.55,-1.22,1.355], i===0 ? .21 : .148);
  // Sectioned vacuum vessel. The front remains clear to expose the beam path.
  add(new THREE.CylinderGeometry(1.04,1.04,4.4,64,1,true),opticalGlass(0x738be8,.032),[0,.68,0],null,group);
  for (let i = 0; i < 4; i++) {
    const y = -.975 + i * 1.05;
    const jacket = new THREE.CylinderGeometry(.995,.995,.93,36,1,true,1.57,Math.PI);
    add(jacket, material(0x314469,{side:THREE.DoubleSide, metalness:.47}),[0,y,0],null,group);
    for (const x of [-.992,.992]) box(group,.055,.926,.047,steel,[x,y,0]);
  }
  for (let i = 0; i < 5; i += 1) {
    const y = -1.5 + i * 1.05;
    for (let bolt = 0; bolt < 8; bolt++) {
      const a = bolt / 8 * TAU;
      add(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 6), material(0x8c99ad, { metalness: 0.65 }), [Math.cos(a), y + 0.085, Math.sin(a)], null, group);
    }
    add(annulusGeometry(1.08, 0.82, 0.12), material(0x2c3a60, { metalness: 0.65 }), [0, y, 0], null, group);
    collar(group,[0,y-.036,0],1.09,.042,steel,1.052);
  }
  // Electron gun, anode and apertures
  const emitter = specimenPart(group, '电子枪', '电子源提供形成图像所需的电子束。');
  add(new THREE.CylinderGeometry(0.34, 0.48, 0.68, 28), material(0x6178b0, { metalness: 0.55 }), [0, 3.48, 0], null, emitter);
  add(new THREE.CylinderGeometry(0.16, 0.26, 0.36, 20), material(0x203260, { metalness: 0.6 }), [0, 3.9, 0], null, emitter);
  ball(emitter, 0.11, 0xd7e2ff, [0, 3.62, 0], { glow: 1.2, segments: 12, rings: 8 });
  torus(emitter, 0.5, 0.04, 0xb2c3ff, [0, 3.12, 0], [Math.PI / 2, 0, 0], { glow: 0.6 });
  torus(group, 0.66, 0.035, 0x7085c7, [0, 2.55, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.5 });
  collar(emitter,[0,3.84,0],.318,.089,graphite);
  grip(emitter,[0,3.56,0],.392,.237,steel,32);
  collar(emitter,[0,3.16,0],.503,.106,steel,.19);
  add(new THREE.CylinderGeometry(.503,.91,.282,48,1,true),
    material(0x526589,{side:THREE.DoubleSide,metalness:.66}), [0,2.962,0],null,emitter);
  const apertures = specimenPart(group, '光阑', '光阑限制通过的电子束范围。');
  for (let i = 0; i < 3; i += 1) {
    const disc = add(annulusGeometry(0.48, 0.10, 0.025), material(0x394b7c, { metalness: 0.4 }), [0, 2.18 - i * 0.62, 0], null, apertures);
    ball(apertures, 0.055, 0x8fdfff, [0, 2.18 - i * 0.62 + 0.018, 0], { glow: 0.6, segments: 8, rings: 5 });
    disc.renderOrder = 1;
  }
  const lenses = specimenPart(group, '电磁透镜', '电磁场改变电子轨迹，使电子束聚焦。');
  // Copper windings and pole pieces with the inner bore kept open.
  for (const y of [1.44,-.035]) {
    for (const dy of [-.232,.232]) collar(lenses,[0,y+dy,0],.72,.073,steel,.51);
    for (let i=0;i<6;i++) torus(lenses,.658,.032,brass,[0,y-.165+i*.066,0],[Math.PI/2,0,0],{metalness:.51});
  }
  // Specimen airlock and holder rod
  add(new THREE.CylinderGeometry(0.22, 0.22, 0.9, 20), opticalGlass(0xb4c4ff, .11), [1.55, 0.38, 0], [0, 0, Math.PI / 2], group);
  add(new THREE.CylinderGeometry(0.28, 0.28, 0.32, 20), material(0x2e406c, { metalness: 0.6 }), [1.15, 0.38, 0], [0, 0, Math.PI / 2], group);
  add(annulusGeometry(0.45, 0.34, 0.05), material(0x8f8466, { metalness: 0.55 }), [0, 0.13, 0], null, group);
  for (let i = -3; i <= 3; i++) {
    const offset = i * 0.085, length = 2 * Math.sqrt(0.34 ** 2 - offset ** 2);
    box(group, length, 0.009, 0.008, 0xab9774, [0, 0.14, offset]);
    box(group, 0.008, 0.009, length, 0xab9774, [offset, 0.14, 0]);
  }
  tube(group, [[1.65, 0.38, 0], [0.75, 0.38, 0], [0.45, 0.13, 0]], 0.045, 0x7d90a8, { metalness: 0.6 });
  for (let i = 0; i < 5; i += 1) {
    ball(group, 0.045, 0xa8eaff, [-0.48 + i * 0.22, 0.13, -0.1 + (i % 2) * 0.22], { glow: 0.7, segments: 8, rings: 5 });
  }
  // Specimen grid, aperture strip and vacuum gauge.
  for (let i = 0; i < 7; i += 1) {
    for (let k = 0; k < 4; k += 1) {
      ball(group, 0.018, 0x8fe8ff, [-0.42 + i * 0.14, 0.145, -0.28 + k * 0.14], { glow: 0.45, segments: 5, rings: 4 });
    }
  }
  dial(group,[1.966,.38,0],.249,[0,0,-Math.PI/2]);
  const gauge = new THREE.Group();
  group.add(gauge);
  gauge.position.set(1.53,-.718,.437);
  gauge.rotation.set(Math.PI/2,-.1,.19);
  collar(gauge,[0,0,0],.341,.17,steel);
  collar(gauge,[0,.081,0],.302,.03,graphite);
  ticks(gauge,21,0x9ce6f0,(item,i) => {
    const a = (i-10)*.223;
    item.rotation.y = a;
    item.position.set(.238*Math.sin(a),.101,.238*Math.cos(a));
    item.scale.set(.013,.009,i%5===0?.071:.036);
  });
  box(gauge,.016,.014,.251,0xff9656,[.072,.114,.092],[0,.674,0],{glow:.37});
  collar(gauge,[0,.119,0],.042,.025,steel);
  tube(group,[[1.5,-.718,.34],[1.49,-.718,.04],[1.04,-.718,0]],.079,steel,{segments:15});
  // Projector lens and viewing screen
  add(annulusGeometry(0.74, 0.17, 0.32), material(0x202f58, { metalness: 0.55 }), [0, -0.82, 0], null, group);
  torus(group, 0.62, 0.04, 0x83a0ff, [0, -0.98, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.55 });
  box(group, 1.65, 0.1, 1.25, 0x111a36, [0, -1.35, 0.08], null, { metalness: 0.5 });
  screenPanel(group, 1.25, 0.85, 0x4ff0b3, [0, -1.26, 0.42], [Math.PI / 2, 0, 0]);
  // Side vacuum pump and cable
  add(new THREE.CylinderGeometry(0.35, 0.42, 1.0, 24), material(0x2a4160, { metalness: 0.5 }), [-1.65, -0.75, 0.15], null, group);
  torus(group, 0.4, 0.05, 0x6687a8, [-1.65, -0.3, 0.15], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.5 });
  tube(group, [[-1.65, -1.05, 0.1], [-1.3, -1.3, 0.1], [-0.4, -1.5, 0.1]], 0.055, 0x35556f, { metalness: 0.5, segments: 20 });
  collar(group,[-1.65,-.297,.15],.405,.091,steel);
  collar(group,[-1.65,-1.38,.15],.44,.28,graphite);
  grip(group,[-1.65,-.805,.15],.39,.717,0x576c84,22);
  tube(group,[[-1.65,-.27,.15],[-1.65,.24,.15],[-1.53,.483,.068],[-1,.483,0]],.121,steel,{segments:32,metalness:.54});
  for(let i=0;i<6;i++) collar(group,[-1.65,-.19+i*.076,.15],.15,.046,graphite,.116);
  // Beam
  const beam = add(new THREE.CylinderGeometry(0.028, 0.1, 4.5, 16), new THREE.MeshBasicMaterial({ color: 0xaab8ff, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false }), [0, 1.0, 0], null, group);
  label(group, '电子枪 / 灯丝', [0.0, 4.15, 0.2], 'ELECTRON GUN');
  label(group, '阳极 / 光阑', [-0.95, 2.75, 0.35], 'ANODE / APERTURE');
  label(group, '电磁透镜', [-1.2, 1.25, 0.35], 'MAGNETIC LENS');
  label(group, '样品杆', [1.6, 1.0, 0.3], 'SPECIMEN HOLDER');
  label(group, '观察屏 / 相机', [0.0, -1.75, 0.55], 'VIEWING SCREEN');
  label(group, '控制台', [0.7, -1.0, 1.35], 'CONTROL CONSOLE');
  beam.name = 'electron-beam';
  group.userData.update = (time: number) => {
    beam.material.opacity = 0.22 + Math.sin(time * 4.2) * 0.06;
  };
  return group;
}
