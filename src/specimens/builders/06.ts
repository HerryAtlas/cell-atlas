import * as THREE from 'three';
import { microSurface } from '../surface.ts';
import { beadInstances } from '../geometry.ts';
import { teachingProcesses } from '../../specimen-stages.js';
import { TAU, material, add, ball, capsule, organic, torus, tube, specimenPart, label } from '../primitives.ts';

// The long axis is X. Y is radial and +Z is the lateral interface with
// the next protofilament. The peripheral ridge and binding cleft remain
// registered when a dimer leaves the pool and joins the lattice.
function tubulinGeometry(beta: boolean) {
  const geometry = new THREE.SphereGeometry(1, 18, 13);
  const p = geometry.attributes.position;
  const tones: number[] = [];
  const profile = (t: number) => Math.sign(t) * Math.abs(t) ** .76;
  const sign = beta ? 1 : -1;
  for (let i=0; i<p.count; i++) {
    const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
    const groove = Math.exp(-24*(x+.28*z-.16*sign)**2) * Math.max(0,y);
    const lateral = Math.exp(-6*((x-.34*sign)**2 + (y-.24)**2));
    const facets = .064*Math.sin(4*x + sign)*Math.cos(5*z-y*3)
      + .044*Math.sin(7*x-3*y)*Math.cos(z*6+sign);
    p.setXYZ(i, .086 * profile(x) * (1+.55*facets),
      .085 * profile(y) * (1-.31*groove+facets+.09*lateral) + x*z*.011,
      .077 * profile(z) * (1+facets+.12*lateral) + (.009*y*sign));
    const light = 1-.34*groove+.13*y+.24*lateral+.35*facets;
    tones.push(light,light,light);
  }
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
  geometry.computeVertexNormals();
  return geometry;
}

/* ------------------------------------------------------------------ */
/* 06 · cytoskeleton                                                  */
/* ------------------------------------------------------------------ */
export default function buildCytoskeleton(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 12.2;
  const actin = specimenPart(group, '微丝', '两股肌动蛋白丝缠绕，可参与细胞运动。');
  // A small axial stagger places each actin monomer in the cleft of its
  // neighbours on the opposite strand, instead of two rows of flat beads.
  for (let strand = 0; strand < 2; strand++) {
    const points: number[][]=[], lobes: number[][]=[];
    for (let i = 0; i < 36; i++) {
      const u = (i + strand*.5)/35.5;
      const a = u * TAU * 2.8 + strand * Math.PI;
      const y = 1.21 + .15*Math.cos(u*TAU);
      points.push([-3+6*u,y+.10*Math.cos(a),.10*Math.sin(a)]);
      lobes.push([-3+6*u+.052,y+.141*Math.cos(a+.46),.141*Math.sin(a+.46)]);
    }
    const core = beadInstances(actin,points,.113,strand ? 0x0b8f87 : 0x5fdbc9,[1,.94,1],'actin-strand-'+strand);
    core.material.roughness=.32;
    beadInstances(actin,lobes,.072,strand ? 0x3dba9f : 0x91eed5,[.96,.81,1],'actin-domains-'+strand);
  }

  const microtubule = specimenPart(group, '微管', '微管蛋白原纤丝围成中空管壁。');
  const alpha: number[][] = [], beta: number[][] = [];
  const tips: Array<{
    pair: THREE.Group; row: number; strand: number; angle: number; x: number; y: number; z: number;
  }> = [];
  const subunits=[tubulinGeometry(false),tubulinGeometry(true)];
  const hues = [0x1d65bb, 0x7bd8fd];
  const colors = hues.map(color => {
    const surface=material(color,{metalness:.03,roughness:.39});
    surface.vertexColors=true;
    return microSurface(surface,'protein');
  });
  for (let strand = 0; strand < 13; strand++) {
    const angle = TAU * strand / 13, y = Math.cos(angle), z = Math.sin(angle);
    for (let i = 0; i < 18; i++) {
      (i % 2 ? beta : alpha).push([-2.92 + i * .165 + strand * .004, -.55 + y * .30, z * .30]);
    }
    for (let row = 0; row < 8; row++) {
      const pair = new THREE.Group();
      pair.name = 'plus-end-dimer-' + strand + '-' + row;
      microtubule.add(pair);
      for (let i = 0; i < 2; i++) add(subunits[i],colors[i],[i*.165,0,0],[angle,0,0],pair);
      tips.push({pair, row, strand, angle, x:.05 + row * .33 + strand * .004, y, z});
    }
  }
  [alpha,beta].forEach((points,i)=>{
    const strand = new THREE.InstancedMesh(subunits[i],colors[i],points.length);
    strand.name=i ? 'beta-tubulin' : 'alpha-tubulin';
    const transform = new THREE.Matrix4();
    points.forEach(([x,y,z],index)=>{
      transform.makeRotationX(Math.atan2(z,y+.55));
      transform.setPosition(x,y,z);
      strand.setMatrixAt(index,transform);
    });
    microtubule.add(strand);
  });
  const cap = torus(microtubule,.36,.025,0x4df8d8,[0,-.55,0],[0,Math.PI/2,0],{glow:.6});
  cap.name = 'GTP-cap-indicator';
  function updateTip(t: number) {
    const smooth = THREE.MathUtils.smoothstep;
    for (const {pair, row, strand, angle, x, y, z} of tips) {
      const arrival = .65 * row + (strand % 5) * .14;
      const release = 9 + (7 - row) * .49 + (strand % 5) * .11;
      const entering = 1 - smooth(t, arrival, arrival + 1.15);
      const leaving = smooth(t, release, release + 1.03);
      const free = entering + leaving;
      const curl = Math.sin(leaving * Math.PI);
      // A released dimer clears its docking site without clipping either
      // neighbouring filament. Widen the free pool in depth, not in height.
      const spread = .535 + .093 * Math.sin(2.1 * row + strand);
      const angleFree = angle + .19*free*Math.sin(2.37*row+strand);
      pair.position.set(x + free * (.48 + .48 * Math.cos(row + strand)),
        -.55 + Math.cos(angleFree)*(.30 + free*spread),
        Math.sin(angleFree)*(.30 + free*spread*1.65));
      pair.quaternion.setFromAxisAngle(new THREE.Vector3(0,-z,y), curl*1.35 + free*.63*Math.sin(angle+row));
    }
    cap.position.x = .02 + 2.56 * smooth(t, 0, 6.5);
    cap.scale.setScalar(1 - .99999 * smooth(t, 7, 9));
  }
  group.userData.protofilaments = 13;
  const intermediate = specimenPart(group, '中间丝', '多股纤维聚集形成抗拉的支撑结构。');
  // The intermediate filament is a cable of coiled-coil pairs, with
  // individual paired strands discernible at the exposed ends.
  const colorsIF = [0xe37569,0xffab6c,0xd05776,0xf19a66];
  for (let strand = 0; strand < 8; strand++) {
    for (let half=0; half<2; half++) {
      const pts=[];
      for(let i=0; i<=132; i++) {
        const u=i/132;
        const a=u*TAU*3.3+strand*TAU/8;
        const twist=TAU*u*13+half*Math.PI+strand;
        const r=.127 + Math.pow(Math.abs(2*u-1),6)*.085;
        pts.push([-3+6*u,-1.82+Math.cos(a)*r+.031*Math.cos(twist),
          Math.sin(a)*r+.031*Math.sin(twist)]);
      }
      tube(intermediate,pts,.034,colorsIF[strand%2*2+half],{roughness:.36,metalness:.045,segments:204});
    }
  }
  const motors: Array<{group: THREE.Group; phase: number; speed: number; direction: 1 | -1}> = [];
  const motorColors = [0xffd36e, 0xffd36e, 0xff9fc9];
  for (let i = 0; i < 3; i += 1) {
    const motor = new THREE.Group();
    motor.position.set(-2.2 + i * 1.5, -.29, i===2 ? -.21 : .22);
    organic(motor, 0.085, motorColors[i], [-0.09, 0.025, 0], [1.1, 0.7, 1], i);
    organic(motor, 0.085, motorColors[i], [0.09, 0.025, 0], [1.1, 0.7, 1], i + 2);
    capsule(motor, 0.025, 0.24, motorColors[i], [0, 0.28, 0], null, { metalness: 0.02 });
    organic(motor,.198,i===2 ? 0xe13691 : 0xf59327,[0,.568,0],[1.1,.97,1],i,{glass:true,opacity:.58});
    organic(motor,.095,motorColors[i],[.026,.568,-.025],[1,.84,1],i,{strength:.25});
    tube(motor,[[-.06,.4,0],[0,.368,0],[.06,.4,0]],.024,motorColors[i],{segments:10});
    capsule(motor, 0.035, 0.16, motorColors[i], [-0.08, 0.12, 0], [0, 0, -0.45], { glow: 0.8 });
    capsule(motor, 0.035, 0.16, motorColors[i], [0.08, 0.12, 0], [0, 0, 0.45], { glow: 0.8 });
    ball(motor, 0.045, 0xfff0bd, [0, 0.16, 0], { glow: 0.7, segments: 8, rings: 5 });
    group.add(motor);
    motors.push({ group: motor, phase: i===2 ? .14 : i*.42, speed: 0.10 + i * 0.012, direction: i === 2 ? -1 : 1 });
  }
  label(group, '微丝', [-2.0, 1.55, 0.4], 'ACTIN FILAMENT · 7 nm');
  label(group, '微管', [-1.6, -0.98, 0.55], 'MICROTUBULE · 24 nm');
  label(group, '中间丝', [2.2, -1.35, 0.4], 'INTERMEDIATE FILAMENT · 10 nm');
  label(group, '分子马达', [-1.6, .36, 0.45], 'MOLECULAR MOTOR');
  label(group, '驱动蛋白 →', [1.25, 0.05, 0.55], 'KINESIN · + END');
  label(group, '动力蛋白 ←', [-1.8, -0.18, 0.55], 'DYNEIN · − END');
  group.userData.update = (time: number) => {
    const t = Math.min(time, teachingProcesses.cytoskeleton.duration);
    updateTip(t);
    motors.forEach(({ group: motor, phase, speed, direction }) => {
      const u = ((time * speed + phase) % 1 + 1) % 1;
      motor.position.x = direction > 0 ? -2.85 + u * 2.7 : -.15 - u * 2.7;
      motor.position.y = -.29 + Math.sin(u * TAU * 4 + phase) * 0.035;
      motor.rotation.z = direction > 0 ? 0.05 : -0.05;
    });
  };
  group.userData.update(0);
  return group;
}
