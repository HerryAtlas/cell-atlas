import * as THREE from 'three';
import { lipidBilayer } from '../geometry.ts';
import { getFrapStructure } from '../../frap-lesson.js';
import { frapIntensity, FRAP_OBSERVATION_END } from '../../frap-experiment.js';
import { objectiveBarrel, readout, ticks, tray } from '../instruments.ts';
import { TAU, glass, add, ball, capsule, box, organic, torus, tube, specimenPart, label, rand } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 13 · FRAP                                                          */
/* ------------------------------------------------------------------ */
export default function buildFrap(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 11.0;
  tray(group,6.1,3.32,-1.35);
  box(group,5.28,.09,2.95,0x68b2c3,[0,-1.215,0],null,{glass:true,opacity:.21});
  ticks(group,51,0xb7e1df,(item,i) => {
    item.position.set((i-25)*.1,-1.161,1.375);
    item.scale.set(.012,.005,i%5===0?.119:.051);
  });
  add(new THREE.SphereGeometry(2,56,34),glass(0x549ab9,.082),[0,-.74,0],null,group,[1.275,.244,.671]);
  const rim = torus(group,1,.01,0x86efd7,[0,-.74,0],[Math.PI/2,0,0], {transparent:true,opacity:.4});
  rim.scale.set(2.55,1.342,1);
  lipidBilayer(group, { width: 4.2, depth: 2.65, y: -0.59, half: 0.10,
    spacing: 0.18, ellipse: true });
  for (const [angle, hue] of [[0.35, 0x4bc8b4], [2.0, 0x5ed6c2], [3.8, 0x3fae9f], [5.1, 0x66dcca]]) {
    const x = Math.cos(angle) * 1.16;
    const z = Math.sin(angle) * 0.82;
    capsule(group, 0.06, 0.36, hue, [x, -0.47, z], [0, 0, angle * 0.24], { glow: 0.3, transparent: true, opacity: 0.8 });
    tube(group, [[x, -0.32, z], [x + 0.08, -0.16, z + 0.03], [x + 0.02, -0.02, z + 0.08]], 0.01, 0x99ffe4, { glow: 0.4 });
  }
  organic(group, 0.48, 0xa186bd, [-0.58, -0.89, 0.02], [1.1, 0.32, 0.85], 3, { glass: true, opacity: 0.55 });
  organic(group, 0.14, 0xd49cbe, [-0.58, -0.87, 0.02], [1, 0.4, 1], 1);

  // The unbleached pool stays bright. Only molecules initially inside the
  // ROI are bleached; recovery is illustrated by different, bright arrivals.
  const r = rand(781);
  for (let i = 0; i < 110; i += 1) {
    const a = r() * TAU;
    const rr = 0.55 + Math.sqrt(r()) * 1.25;
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr * 0.72;
    if (Math.hypot(x - 0.72, z - 0.08) < 0.62) continue;
    ball(group, 0.023 + r() * 0.019, 0x49ffac, [x, -0.43 + r() * 0.04, z], { glow: 0.65, segments: 7, rings: 5 });
  }
  // An enlarged cluster provides a visible, accessible selection target.
  const fluorophore = new THREE.Group();
  fluorophore.position.set(-1.25, -0.39, 0.55);
  for (let i = 0; i < 5; i += 1) {
    ball(fluorophore, 0.048, 0x49ffac, [Math.cos(i * 2.4) * 0.12, 0.02, Math.sin(i * 2.4) * 0.09], { glow: 0.85, segments: 10, rings: 7 });
  }
  group.add(fluorophore);
  fluorophore.userData.dissection = { title: '荧光标记', note: '荧光标记使分子的移动能够通过光强变化观察。' };

  const region = new THREE.Group();
  region.position.set(0.72, -0.4, 0.08);
  const spot = add(new THREE.CircleGeometry(0.5, 40), new THREE.MeshBasicMaterial({
    color: 0x2bffd2, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false,
  }), [0, 0, 0], [-Math.PI / 2, 0, 0], region);
  spot.name = 'frap-roi-fluorescence';
  torus(region, 0.56, 0.012, 0x60ffd8, [0, 0.01, 0], [Math.PI / 2, 0, 0], { glow: 0.5, transparent: true, opacity: 0.65 });
  torus(region, 0.76, 0.01, 0x9fffe8, [0, 0.02, 0], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.22 });
  box(region, 1.16, 0.007, 0.009, 0xb5fff0, [0, 0.035, 0], null, { transparent: true, opacity: 0.28 });
  box(region, 0.009, 0.007, 1.0, 0xb5fff0, [0, 0.035, 0], null, { transparent: true, opacity: 0.28 });
  for (let i = 0; i < 4; i += 1) {
    const a = i / 4 * TAU;
    ball(region, 0.018, 0xffffff, [Math.cos(a) * 0.65, 0.04, Math.sin(a) * 0.55], { glow: 0.6, segments: 6, rings: 4 });
  }
  group.add(region);
  region.userData.dissection = { title: '漂白区 ROI', note: '这是记录局部荧光强度随时间变化的区域。' };

  const residents: Array<{mesh: ReturnType<typeof ball>; x: number; z: number; angle: number}> = [];
  const arrivals: Array<{mesh: ReturnType<typeof ball>; x: number; z: number; angle: number}> = [];
  for (let i = 0; i < 25; i += 1) {
    const angle = i * 2.39996;
    const radius = 0.12 + Math.sqrt((i + 0.5) / 25) * 0.28;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const mesh = ball(region, 0.036, 0x49ffac, [x, 0.055, z], { glow: 0.8, segments: 8, rings: 6 });
    mesh.name = i < 5 ? 'frap-unbleached-resident' : 'frap-bleached-resident';
    residents.push({ mesh, x, z, angle });
    if (i >= 5) {
      const incoming = ball(region, 0.037, 0x49ffac, [Math.cos(angle) * 0.9, 0.06, Math.sin(angle) * 0.9], { glow: 0.8, segments: 8, rings: 6 });
      incoming.name = 'frap-unbleached-arrival';
      arrivals.push({ mesh: incoming, x, z, angle });
    }
  }

  const objective = specimenPart(group, '物镜', '物镜参与聚焦照明和收集来自样品的荧光。');
  objectiveBarrel(objective,[.72,.94,.08],.437,.984,0x26b7c2);
  // A pulse is never left on during recovery.
  const laser = add(new THREE.CylinderGeometry(0.02, 0.09, 1.65, 14), new THREE.MeshBasicMaterial({
    color: 0xff7fc8, transparent: true, opacity: 0.57, blending: THREE.AdditiveBlending, depthWrite: false,
  }), [0.72, 0.48, 0.08], null, group);
  laser.name = 'frap-bleach-pulse';
  const pulseRings = new THREE.Group();
  for (let i = 0; i < 3; i += 1) torus(pulseRings, 0.62 + i * 0.13, 0.01, 0xff9fc9, [0.72, -0.36 + i * 0.1, 0.08], [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.14 });
  group.add(pulseRings);

  const chart = new THREE.Group();
  chart.position.set(2.25, -0.05, 0.15);
  chart.rotation.y = -0.32;
  chart.scale.setScalar(1.168);
  readout(chart,1.16,.82);
  box(chart, 0.012, 0.52, 0.012, 0x76b8aa, [-0.43, -0.02, 0.045], null, { transparent: true, opacity: 0.6 });
  box(chart, 0.88, 0.01, 0.012, 0x76b8aa, [0, -0.27, 0.045], null, { transparent: true, opacity: 0.6 });
  for (let i = 1; i <= 3; i += 1) {
    box(chart, 0.82, 0.004, 0.006, 0x2f8f7f, [0, -0.27 + i * 0.12, 0.042], null, { transparent: true, opacity: 0.24 });
    box(chart, 0.004, 0.48, 0.006, 0x2f8f7f, [-0.43 + i * 0.2, -0.02, 0.042], null, { transparent: true, opacity: 0.2 });
  }
  // Baseline, vertical bleach drop, then the same sampled curve as the lesson.
  // The buffer is allocated once; changing conditions only rewrites its values.
  const curvePositions = new Float32Array(63 * 3);
  const curveGeometry = new THREE.BufferGeometry();
  curveGeometry.setAttribute('position', new THREE.BufferAttribute(curvePositions, 3));
  const curve = new THREE.Line(curveGeometry, new THREE.LineBasicMaterial({ color: 0x7dffce }));
  curve.name = 'frap-recovery-curve';
  chart.add(curve);
  // The GPU's one-pixel line disappears on a dense screen. Sleeve each sampled
  // segment in the same local coordinates; the marker and graph stay in sync.
  const trace = new THREE.InstancedMesh(new THREE.CylinderGeometry(.009,.009,1,6),
    new THREE.MeshBasicMaterial({color:0x7dffce}),62);
  trace.frustumCulled = false;
  chart.add(trace);
  const chartMarker = ball(chart, 0.035, 0xffd47e, [-0.29, 0.23, 0.07], { glow: 1, segments: 10, rings: 7 });
  chartMarker.name = 'frap-recovery-marker';
  group.add(chart);
  chart.userData.dissection = { title: '恢复曲线', note: '曲线记录漂白区域的荧光强度随时间的变化。' };

  type ExperimentResult = { plateau: number; halfTime: number | null; runId?: string; attemptId?: string };
  const defaults = { mobileFraction: 80, exchangeRate: 100 };
  const lesson = { active: false, mode: 'mechanism', step: 0, result: null as ExperimentResult | null, elapsed: 0, signature: '', conditions: { ...defaults } };
  let plottedMobile: number | null = null;
  let plottedRate: number | null = null;
  function updateCurve(conditions: typeof defaults) {
    if (plottedMobile === conditions.mobileFraction && plottedRate === conditions.exchangeRate) return;
    plottedMobile = conditions.mobileFraction;
    plottedRate = conditions.exchangeRate;
    curvePositions.set([-0.43, 0.23, 0.06, -0.29, 0.23, 0.06]);
    for (let i = 0; i <= 60; i += 1) {
      const t = FRAP_OBSERVATION_END * i / 60;
      const offset = (i + 2) * 3;
      curvePositions[offset] = -0.29 + 0.72 * i / 60;
      curvePositions[offset + 1] = -0.27 + frapIntensity(conditions, t) / 200;
      curvePositions[offset + 2] = 0.06;
    }
    curveGeometry.attributes.position.needsUpdate = true;
    curveGeometry.computeBoundingSphere();
    const start = new THREE.Vector3(), end = new THREE.Vector3(), segment = new THREE.Object3D();
    for(let i=0;i<62;i++) {
      start.fromArray(curvePositions,i*3);
      end.fromArray(curvePositions,(i+1)*3);
      segment.position.lerpVectors(start,end,.5);
      segment.scale.y = start.distanceTo(end);
      segment.rotation.z = Math.atan2(start.x-end.x,end.y-start.y);
      segment.updateMatrix();
      trace.setMatrixAt(i,segment.matrix);
    }
    trace.instanceMatrix.needsUpdate = true;
  }

  group.userData.picks = Object.fromEntries(([
    ['membrane', [-1.75, -0.6, 0.15]],
    ['fluorophore', [-1.25, -0.39, 0.55]],
    ['bleach-region', [0.72, -0.4, 0.08]],
    ['recovery-curve', [2.25, -0.05, 0.15]],
  ] as const).map(([id, position]) => [id, { ...getFrapStructure(id), position: new THREE.Vector3(...position) }]));
  const pickMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  function pickTarget(geometry: THREE.BufferGeometry, position: [number, number, number], id: string, parent = group) {
    const hit = add(geometry, pickMaterial, position, null, parent);
    hit.userData.pick = group.userData.picks[id];
    return hit;
  }
  pickTarget(new THREE.BoxGeometry(1.0, 0.4, 1.4), [-1.95, -0.64, -0.05], 'membrane');
  pickTarget(new THREE.SphereGeometry(0.32, 12, 8), [-1.25, -0.39, 0.55], 'fluorophore');
  pickTarget(new THREE.SphereGeometry(0.57, 16, 10), [0.72, -0.4, 0.08], 'bleach-region');
  pickTarget(new THREE.BoxGeometry(1.25, 0.92, 0.16), [0, 0, 0], 'recovery-curve', chart);

  group.userData.applyExperiment = (state: Partial<typeof defaults> = {}) => {
    lesson.conditions.mobileFraction = state.mobileFraction != null && Number.isFinite(state.mobileFraction) ? Math.max(0, Math.min(100, state.mobileFraction)) : defaults.mobileFraction;
    lesson.conditions.exchangeRate = state.exchangeRate != null && Number.isFinite(state.exchangeRate) ? Math.max(25, Math.min(200, state.exchangeRate)) : defaults.exchangeRate;
  };
  group.userData.applyLesson = (state: {
    active?: boolean; step?: number; mode?: string;
    experimentResult?: ExperimentResult;
  } = {}) => {
    const active = Boolean(state.active);
    const mode = state.mode === 'experiment' ? 'experiment' : 'mechanism';
    const result = state.experimentResult || null;
    const signature = result ? JSON.stringify([result.plateau, result.halfTime, result.runId, result.attemptId, lesson.conditions.mobileFraction, lesson.conditions.exchangeRate]) : '';
    if (active !== lesson.active || mode !== lesson.mode || signature !== lesson.signature) lesson.elapsed = 0;
    lesson.active = active;
    lesson.mode = mode;
    lesson.result = result;
    lesson.signature = signature;
    lesson.step = state.step !== undefined && Number.isInteger(state.step) ? Math.max(0, Math.min(3, state.step)) : 0;
  };
  group.userData.update = (time: number, delta = 0, { reducedMotion = false } = {}) => {
    const conditions = lesson.active && lesson.mode === 'experiment' ? lesson.conditions : defaults;
    updateCurve(conditions);
    let baseline = false;
    let bleach = false;
    let t = 0;
    if (lesson.active && lesson.mode === 'experiment') {
      baseline = !lesson.result;
      if (lesson.result) {
        // One finite observation per run. UI refreshes do not restart it.
        lesson.elapsed = reducedMotion ? FRAP_OBSERVATION_END : Math.min(FRAP_OBSERVATION_END, lesson.elapsed + Math.max(0, Math.min(delta, 0.05)) * 4);
        t = lesson.elapsed;
        bleach = !reducedMotion && t < 0.8;
      }
    } else if (lesson.active) {
      baseline = lesson.step === 0;
      bleach = lesson.step === 1;
      t = lesson.step <= 1 ? 0 : lesson.step === 2 ? 5 : FRAP_OBSERVATION_END;
    } else if (reducedMotion) {
      t = FRAP_OBSERVATION_END;
    } else {
      const cycle = time % 10;
      baseline = cycle < 2;
      bleach = cycle >= 2 && cycle < 2.25;
      t = Math.max(0, Math.min(FRAP_OBSERVATION_END, (cycle - 2.25) * 4));
    }
    const intensity = baseline ? 100 : frapIntensity(conditions, t);
    const fraction = baseline || conditions.mobileFraction === 0 ? 0 : (intensity - 20) / (0.8 * conditions.mobileFraction);
    spot.material.opacity = 0.018 + intensity * 0.0034;
    laser.visible = bleach;
    pulseRings.visible = bleach;
    curveGeometry.setDrawRange(0, baseline ? 2 : 3 + Math.floor(t / FRAP_OBSERVATION_END * 60));
    trace.count = curveGeometry.drawRange.count - 1;
    chartMarker.position.set(baseline ? -0.29 : -0.29 + t / FRAP_OBSERVATION_END * 0.72, -0.27 + intensity / 200, 0.075);
    residents.forEach(({ mesh, x, z, angle }, i) => {
      const isBleached = !baseline && i >= 5;
      mesh.material.emissiveIntensity = isBleached ? 0.015 : 0.8;
      mesh.material.color.setHex(isBleached ? 0x101a32 : 0x49ffac);
      const mobile = i >= 5 && (i - 5) / 20 < conditions.mobileFraction / 100;
      const travel = mobile && !baseline ? fraction * 0.7 : 0;
      mesh.position.set(x + Math.cos(angle) * travel, 0.055, z + Math.sin(angle) * travel);
    });
    arrivals.forEach(({ mesh, x, z, angle }, i) => {
      mesh.visible = !baseline && i / 20 < conditions.mobileFraction / 100;
      const startX = Math.cos(angle) * 0.9;
      const startZ = Math.sin(angle) * 0.9;
      mesh.position.set(startX + (x - startX) * fraction, 0.06, startZ + (z - startZ) * fraction);
    });
  };
  group.userData.update(0, 0);
  label(group, '膜的侧向流动', [-1.85, 0.35, 0.4], 'LATERAL DIFFUSION');
  label(group, '荧光标记', [-1.35, -0.85, 0.6], 'FLUORESCENT LABEL');
  label(group, '物镜', [1.45, 1.45, 0.2], 'OBJECTIVE');
  label(group, '漂白区 ROI', [1.05, -0.85, 0.2], 'BLEACH ROI');
  label(group, '激光脉冲', [1.55, 1.0, 0.1], 'LASER PULSE');
  label(group, '恢复曲线', [2.65, -0.85, 0.35], 'RECOVERY');
  return group;
}
