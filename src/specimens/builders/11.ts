import * as THREE from 'three';
import { fractionGroups } from '../../specimen-stages.js';
import { brass, collar, dial, enamel, graphite, grip, opticalGlass, steel, ticks, tray } from '../instruments.ts';
import { TAU, material, glass, add, ball, box, torus, specimenPart, label, screenPanel } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 11 · differential centrifugation                                   */
/* ------------------------------------------------------------------ */
export default function buildCentrifugation(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 11.8;
  // Instrument base and feet
  for (const x of [-2.0, 2.0]) {
    for (const z of [-1.1, 1.1]) {
      add(new THREE.CylinderGeometry(0.18, 0.23, 0.2, 16), material(0x0c2024, { metalness: 0.5 }), [x, -2.1, z], null, group);
    }
  }
  tray(group,5.42,3.79,-1.94);
  collar(group,[0,-1.52,0],2.32,.51,graphite);
  collar(group,[0,-1.29,0],2.52,.07,steel);
  add(new THREE.CylinderGeometry(2.988,2.513,.275,72),material(enamel,{metalness:.55}),[0,-1.152,0],null,group);
  const consoleUnit = specimenPart(group, '控制台', '在控制台上设置离心运行参数。');
  // Control console
  box(consoleUnit, 2.78, .849, .48, graphite,[0,-1.386,2.582],null,{metalness:.54});
  const display = screenPanel(consoleUnit, 1.18,.378,0x09313b,[-.54,-1.352,2.842]);
  const progress = ticks(display, 24,0x77e1c9,(item,i) => {
    item.position.set(-.527+i*.046,0,.039);
    item.scale.set(.031,i%6===0?.232:.17,.011);
  });
  dial(consoleUnit,[.573,-1.377,2.834],.206);
  dial(consoleUnit,[1.065,-1.377,2.834],.128);
  // Rotor chamber with transparent lid
  const chamber = specimenPart(group, '离心腔', '离心腔围住高速旋转的部件。');
  add(new THREE.CylinderGeometry(2.85, 3.0, 1.85, 64, 1, true), opticalGlass(0x7be4dc,.036), [0, -0.15, 0], null, chamber);
  torus(chamber, 2.85, 0.06, 0x5b999e, [0, 0.78, 0], [Math.PI / 2, 0, 0], { metalness: 0.6, transparent: true, opacity: 0.6 });
  torus(chamber, 2.95, 0.05, 0x5b999e, [0, -1.02, 0], [Math.PI / 2, 0, 0], { metalness: 0.6, transparent: true, opacity: 0.55 });
  collar(chamber,[0,-1.037,0],3.038,.122,steel,2.795);
  collar(chamber,[0,.765,0],2.924,.104,graphite,2.782);
  collar(chamber,[0,.825,0],2.932,.035,steel,2.776);
  collar(chamber,[0,-.89,0],.647,.48,steel);
  for (const x of [-.9,.9]) {
    box(chamber,.492,.186,.305,steel,[x,.698,-2.752]);
    collar(chamber,[x,.762,-2.856],.102,.53,graphite).rotation.z=Math.PI/2;
  }
  add(new THREE.CylinderGeometry(0.18, 0.18, 1.05, 16), material(0x4e7f85, { metalness: 0.5 }), [0, 0.25, 0], null, group);
  // Rotor
  const rotor = new THREE.Group();
  rotor.position.y = -0.4;
  add(new THREE.CylinderGeometry(0.52, 0.62, 0.55, 32), material(0x3f6c73, { metalness: 0.65, roughness: 0.3 }), [0, 0, 0], null, rotor);
  torus(rotor, 0.53, 0.05, 0x8ce6d9, [0, 0.25, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.55 });
  collar(rotor,[0,.31,0],.471,.125,graphite,.189);
  collar(rotor,[0,.405,0],.381,.077,steel,.189);
  collar(rotor,[0,.485,0],.291,.084,brass,.189);
  const tubes: Array<THREE.Group> = [];
  for (let i = 0; i < 6; i += 1) {
    const holder = new THREE.Group();
    holder.rotation.y = (i / 6) * TAU;
    box(holder,.973,.16,.413,enamel,[.754,.045,0],null,{metalness:.6});
    for(const z of [-.286,.286]) box(holder,.69,.126,.098,steel,[1.4,.04,z]);
    // trunnion pins
    for (const z of [-0.24, 0.24]) {
      add(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 10), material(0xb6f1e4, { metalness: 0.55 }), [1.55, 0.04, z], [Math.PI / 2, 0, 0], holder);
    }
    const bucket = new THREE.Group();
    bucket.position.set(1.65, 0.1, 0);
    bucket.rotation.z = 0.82;
    bucket.name = 'centrifuge-bucket';
    add(new THREE.LatheGeometry([
      new THREE.Vector2(0, -0.84), new THREE.Vector2(0.08, -0.78), new THREE.Vector2(0.20, -0.55),
      new THREE.Vector2(0.23, -0.44), new THREE.Vector2(0.24, 0.77),
    ], 32), opticalGlass(0xb1dfef,.09), [0, 0.36, 0], null, bucket);
    add(new THREE.CylinderGeometry(0.26, 0.24, 0.16, 24), material(0x5c8c91, { metalness: 0.55 }), [0, 1.17, 0], null, bucket);
    torus(bucket, 0.24, 0.025, 0xb8fff2, [0, 1.27, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.55 });
    add(new THREE.CylinderGeometry(.18,.16,.69,18), glass(0x79aece,.17), [0,.14,0], null, bucket);
    grip(bucket,[0,1.17,0],.253,.12,0x7fabb9,24);
    collar(bucket,[0,.005,0],.266,.139,steel,.233);
    add(new THREE.CircleGeometry(.176,32),glass(0x7cd5ed,.38),[0,.485,0],[-Math.PI/2,0,0],bucket);
    holder.add(bucket);
    rotor.add(holder);
    tubes.push(bucket);
  }
  group.add(rotor);
  rotor.userData.dissection = { title: '转子与吊桶', note: '转子带动吊桶与管中样品旋转。' };
  // Transparent rotor lid and locking ring; the lid is visual, not a second
  // rotating body, so the buckets remain readable through it.
  add(new THREE.CylinderGeometry(2.85, 2.85, .055, 64), opticalGlass(0x9df4e8,.032), [0,.81,0],null,chamber);
  collar(chamber,[0,.872,0],.536,.09,steel);
  collar(chamber,[0,.976,0],.373,.138,graphite);
  grip(chamber,[0,.976,0],.375,.101,enamel);
  collar(chamber,[0,1.06,0],.24,.05,brass);
  label(group, '转子 / 吊桶', [-1.9, 1.25, 0.3], 'ROTOR / BUCKET');
  const rack = specimenPart(group, '四轮分离管', '从左至右，只把上一管的上清液送入下一管；各管底部保留本轮沉淀。');
  const tubeX = [-2.4,-.8,.8,2.4], floor = 1.42;
  // Keep only the four rim tori at rack level: the teaching overlay uses
  // those direct children to anchor its round labels above the tube mouths.
  const levels = tubeX.map(x => {
    const vessel = new THREE.Group();
    rack.add(vessel);
    // Rounded heel, conical bottom and a rolled lip. The volume and the
    // glass wall have separate silhouettes so the meniscus stays distinct.
    const contour = [[0,0],[.054,.006],[.095,.022],[.17,.069],[.327,.237],
      [.354,.274],[.367,.302],[.37,.336],[.37,1.49],[.374,1.51],
      [.387,1.529],[.39,1.55],[.358,1.55],[.352,1.517]]
      .map(([r,h]) => new THREE.Vector2(r,h));
    add(new THREE.LatheGeometry(contour,72),opticalGlass(0xa2d7eb,.041),[x,floor,0],null,vessel);
    torus(rack,.37,.019,0xa3dfed,[x,floor+1.55,0],[Math.PI/2,0,0]);
    torus(vessel,.367,.009,0xddeeff,[x,floor+1.488,0],[Math.PI/2,0,0]);
    ticks(vessel,11,0xb6d6e8,(item,i) => {
      item.rotation.y = .672;
      item.position.set(x+.233,floor+.418+i*.094,.292);
      item.scale.set(i%5===0?.148:.072,.014,.009);
    });
    const solution = glass(0x1686bd,.211, { roughness:.17, emissive:0x003153, emissiveIntensity:.42 });
    const foot = [[0,.02],[.081,.039],[.154,.085],[.312,.251],[.341,.294],[.35,.328]]
      .map(([r,y])=>new THREE.Vector2(r,y));
    const lower = add(new THREE.LatheGeometry(foot,52),solution,[x,floor,0],null,vessel);
    const liquid = add(new THREE.CylinderGeometry(.35,.35,1,52,1,true),solution,[x,floor+.328,0],null,vessel);
    liquid.geometry.translate(0,.5,0);
    const surface = [[0,0],[.248,0],[.284,.002],[.311,.006],[.334,.016],[.344,.029],[.35,.049]]
      .map(([r,y])=>new THREE.Vector2(r,y));
    const meniscus = add(new THREE.LatheGeometry(surface,52),
      opticalGlass(0x83daff,.328),[x,floor,0],null,vessel);
    return {liquid,lower,meniscus};
  });
  // Follow the same particles through successive tubes. Deposited groups
  // stop moving while every smaller group is carried forward together.
  const particles: Array<{particle: ReturnType<typeof ball>; kind: number; dx: number; dz: number; height: number}> = [];
  for (const [kind, groupInfo] of fractionGroups.entries()) {
    for (let i = 0; i < 6; i++) {
      const particle = ball(rack,.094-kind*.011,groupInfo.color,[0,0,0],
        {segments:20,rings:12,roughness:.27,metalness:.04,emissive:groupInfo.color,emissiveIntensity:.12});
      particle.name = 'fraction-' + kind + '-particle-' + i;
      const angle = i*2.4 + kind*1.1;
      particles.push({particle,kind,dx:.21*Math.cos(angle),dz:.17*Math.sin(angle), height:.52+((i*7+kind*3)%17)*.05});
    }
  }
  label(group, '四轮分离管', [0,3.28,0], '左 → 右 · 仅转移上清液');
  label(group, '转速控制', [-1.65,-1.1,1.8], 'SPEED CONTROL');
  group.userData.update = (time: number) => {
    const t = Math.min(time,24), round = Math.min(3, Math.floor(t/6)), local = t-round*6;
    rotor.rotation.y = time * 1.15;
    tubes.forEach((tube, i) => { tube.rotation.z = .82 + Math.sin(time*2.2+i)*.018; });
    const settle = THREE.MathUtils.smoothstep(local,.3,2.7);
    const transfer = round < 3 ? THREE.MathUtils.smoothstep(local,4,5.9) : 0;
    progress.count = Math.min(24,1+Math.floor(t));
    // Drain as the mobile particles rise and refill only after they cross the next rim.
    const outflow = THREE.MathUtils.smoothstep(transfer,0,.3);
    const inflow = THREE.MathUtils.smoothstep(transfer,.7,1);
    levels.forEach(({liquid,lower,meniscus},i) => {
      const fill = i===round ? 1-outflow : i===round+1 ? inflow : 0;
      lower.visible = liquid.visible = meniscus.visible = fill > .002;
      liquid.scale.y = Math.max(.001, fill * 1.039);
      meniscus.position.y = floor + .328 + liquid.scale.y;
    });
    for (const {particle,kind,dx,dz,height} of particles) {
      const deposit = kind < round ? 1 : kind === round ? settle : 0;
      const carry = kind > round ? transfer : 0;
      const spread = 1-deposit*.54;
      // Lift above the rim before translating horizontally, then enter the next tube.
      const slide = THREE.MathUtils.smoothstep(carry,.30,.70);
      const lift = THREE.MathUtils.smoothstep(carry,0,.3) * (1-THREE.MathUtils.smoothstep(carry,.70,1));
      particle.position.set(tubeX[Math.min(kind,round)]+dx*spread+1.6*slide,
        floor + height*(1-deposit)+(.13+Math.abs(dz)*.4)*deposit+1.32*lift, dz*spread);
    }
  };
  group.userData.update(0);
  return group;
}
