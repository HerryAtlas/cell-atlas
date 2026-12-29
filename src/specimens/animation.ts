import * as T from 'three';
import { teachingProcesses } from '../specimen-stages.js';

export interface SpecimenPart {
  objectId: string;
  title: string;
  note: string;
}

export interface PreparedSpecimen {
  scene: T.Group;
  animations: T.AnimationClip[];
  parts: SpecimenPart[];
}

// Keep the public structure IDs independent of the translated labels.
const partIds = [
  'Cell_Wall Plasma_Membrane Pili Nucleoid_DNA Flagellum Ribosomes Nucleus Mitochondria Endoplasmic_Reticulum Golgi_Apparatus Animal_Plasma_Membrane Cytoplasm Lysosome',
  'Phospholipids Membrane_Proteins Cholesterol Carbohydrate_Chains',
  'Phospholipids Ion_Channel ATP_Pump',
  'Endoplasmic_Reticulum Golgi_Apparatus Lysosome',
  'Cristae ATP_Synthase Granum',
  'Microfilament Microtubule Intermediate_Filament',
  'Nuclear_Envelope Nuclear_Pore Chromatin Nucleolus',
  'Messenger_RNA Large_Subunit Small_Subunit Polypeptide',
  'Illuminator Stage Objective_Turret',
  'Electron_Gun Apertures Electromagnetic_Lenses',
  'Control_Panel Chamber Rotor Fraction_Tubes',
  'Culture_Flask Filter_Cap Culture_Medium Pipette',
  'Fluorophores Bleach_ROI Objective_Lens Recovery_Curve',
  'Donor Acceptor Optical_Filters Spectrum_Graph',
].map(ids => ids.split(' '));
// A shared comparison plane keeps the two cells on their original sides.
// x, y and outward start time, in the normalized three-unit pair.
const pairedLayout:Record<string,[number,number,number]> = {
  Cell_Wall: [-1.99,1.06,.02], Plasma_Membrane: [-1.99,.11,.38],
  Pili: [-1.99,-.97,.04], Nucleoid_DNA: [-.73,.07,1.06],
  Flagellum: [-.73,.97,.27], Ribosomes: [-.73,-.89,.73],
  Animal_Plasma_Membrane: [.69,1.03,.02], Cytoplasm: [.69,-.14,.43],
  Mitochondria: [.69,-1.11,.83], Nucleus: [1.88,1.0,1.06],
  Endoplasmic_Reticulum: [1.88,.03,.66], Golgi_Apparatus: [1.78,-1.08,.39],
  Lysosome: [2.23,-.65,.18],
};
// Centre of each separated part in the same normalized world coordinates as
// the assembled specimen. Keep layers in biological order and leave space
// for the scaffold, vessels and optics that stay fixed during disassembly.
const openCenters: Record<string,[number,number,number]> = {
  Phospholipids:[0,-1.08,0], Ion_Channel:[-1.17,1.29,0], ATP_Pump:[1.24,1.35,0],
  Endoplasmic_Reticulum:[-2.43,.67,.02], Golgi_Apparatus:[.05,-1.12,.41], Lysosome:[2.28,.69,-.1],
  Cristae:[-1.37,-1.61,.22], ATP_Synthase:[-.17,-1.38,.27], Granum:[1.02,-1.54,.21],
  Microfilament:[0,1.19,.05], Microtubule:[.37,-.07,.09], Intermediate_Filament:[-.13,-1.24,.01],
  Nuclear_Envelope:[-2.6,.02,0], Nuclear_Pore:[.4,1.03,1.2], Chromatin:[2.69,.13,.1], Nucleolus:[.46,-1.04,1.42],
  Messenger_RNA:[0,-.13,.51], Large_Subunit:[.12,.97,0], Small_Subunit:[.13,-1.03,.02], Polypeptide:[1.61,1.1,.19],
  Illuminator:[-2.86,-1.49,.95], Stage:[3.85,-.31,.11], Objective_Turret:[-2.48,1.08,1.15],
  Electron_Gun:[-2.28,1.84,.67], Apertures:[-2.42,-.08,.79], Electromagnetic_Lenses:[2.64,.35,.07],
  Control_Panel:[-2.85,-.99,1.42], Chamber:[0,-.2,-.37], Rotor:[.18,1.18,.3], Fraction_Tubes:[-.3,2.65,0],
  Culture_Flask:[.05,.41,.19], Filter_Cap:[1.98,.97,.06], Culture_Medium:[.06,-1.58,.2], Pipette:[-1.93,.65,.26],
  Fluorophores:[-1.76,.49,.31], Bleach_ROI:[-.64,1.19,.38], Objective_Lens:[.62,1.47,.15], Recovery_Curve:[2.04,.42,.03],
  Donor:[-1.06,.55,.64], Acceptor:[1.3,1.21,.14], Optical_Filters:[1.33,.35,.70], Spectrum_Graph:[1.94,-.09,0]
};
const widths = [3, 4, 4, 5, 3, 3, 3.5, 3, 4.5, 4, 3.5, 3, 3.5, 3];

// The builder callbacks also change materials, draw ranges and child visibility.
// Keep a single rest pose so stopping a demonstration restores all of them.
function captureRestPose(model: T.Group): () => void {
  const materials = new Set<T.Material>();
  const reset: Array<() => void> = [];
  model.traverse(node => {
    const p = node.position.clone(), q = node.quaternion.clone(), s = node.scale.clone();
    const visible = node.visible;
    reset.push(() => {
      node.position.copy(p);
      node.quaternion.copy(q);
      node.scale.copy(s);
      node.visible = visible;
    });
    if (!(node instanceof T.Mesh || node instanceof T.Line || node instanceof T.Points)) return;
    if (node instanceof T.InstancedMesh) {
      const count = node.count;
      reset.push(() => { node.count = count; });
    }
    if (node instanceof T.Line) {
      const { start, count } = node.geometry.drawRange;
      reset.push(() => node.geometry.setDrawRange(start, count));
    }
    const surfaces = Array.isArray(node.material) ? node.material : [node.material];
    for (const surface of surfaces) {
      if (materials.has(surface)) continue;
      materials.add(surface);
      const { opacity } = surface;
      reset.push(() => { surface.opacity = opacity; });
      if (surface instanceof T.MeshStandardMaterial) {
        const color = surface.color.clone(), intensity = surface.emissiveIntensity;
        reset.push(() => {
          surface.color.copy(color);
          surface.emissiveIntensity = intensity;
        });
      }
    }
  });
  return () => { for (const restore of reset) restore(); };
}

// A single linear clock drives the native time-based functions, including
// material and instanced effects. Arbitrary seeks cost one pose evaluation.
class AnimatedSpecimen extends T.Group {
  private seconds = -1;
  private pose: (time: number) => void;
  private restore: () => void;
  constructor(pose: (time: number) => void, restore: () => void) {
    super();
    this.pose = pose;
    this.restore = restore;
  }
  get demoTime(): number { return this.seconds; }
  set demoTime(time: number) {
    this.seconds = time;
    if (time < 0) this.restore();
    else this.pose(time);
  }
}

function extraMotion(model: T.Group, route: string, parts: T.Object3D[]): (t: number) => void {
  switch (route) {
    case 'prokaryote-eukaryote': {
      const cell = model.children[0];
      const yaw = cell.rotation.y;
      return t => { cell.rotation.y = yaw + 0.18 * Math.sin(t * Math.PI / 4); };
    }
    case 'membrane-mosaic': {
      const proteins = parts[1], startX = proteins.position.x;
      const glycans = parts[3].children.map((chain,i)=>({
        chain, x:chain.position.x, angle:chain.rotation.z, phase:i*1.3
      }));
      return t => {
        const drift=.05*Math.sin(t);
        proteins.position.x=startX+drift;
        for(const {chain,x,angle,phase} of glycans) {
          chain.position.x=x+(chain.userData.anchoredToProtein?drift:0);
          chain.rotation.z=angle+.076*Math.sin(t)*Math.cos(.63*t+phase);
        }
      };
    }
    case 'light-microscopy':
      return t => {
        parts[2].rotation.y = 2 * Math.PI / 3 * T.MathUtils.smoothstep(t, 1, 4);
        parts[1].position.y = 0.13 * Math.sin(t * Math.PI / 4);
      };
    case 'electron-microscopy': {
      const beam = model.getObjectByName('electron-beam');
      if (!beam) throw new Error('Missing electron beam');
      const y = beam.position.y;
      return t => {
        const growth = 0.01 + 0.99 * T.MathUtils.smoothstep(t, 0.5, 5);
        beam.scale.y = growth;
        beam.position.y = y + 2.25 * (1 - growth);
      };
    }
    default: return () => {};
  }
}

export function prepareSpecimen(model: T.Group, index: number, route: string): PreparedSpecimen {
  const ids = partIds[index], width = widths[index];
  if (!ids) throw new RangeError('Unknown model index: ' + index);
  const bounds = new T.Box3().setFromObject(model);
  const ratio = width / bounds.getSize(new T.Vector3()).x;
  model.name = 'MAIN_STRUCTURE';
  model.scale.setScalar(ratio);
  model.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-ratio);

  const structures: T.Object3D[] = [];
  const layers: T.Object3D[] = [];
  model.traverse(node => {
    if (node.userData.dissection) structures.push(node);
    if (node.userData.explodeY) layers.push(node);
  });
  if (structures.length !== ids.length) throw new Error(route + ': unexpected number of structures');
  // Resolve any builder-specific names before assigning public IDs.
  const animate = extraMotion(model, route, structures);
  const parts = structures.map((node, i): SpecimenPart => {
    const { title, note } = node.userData.dissection;
    node.name = ids[i];
    return { objectId: node.name, title, note };
  });
  let serial = 0;
  model.traverse(node => {
    if (node === model || node.userData.dissection) return;
    if (node.userData.specimen) {
      node.name = node.userData.specimen === '原核细胞' ? 'PROCARYOTIC_CELL' : 'EUKARYOTIC_CELL';
    } else {
      const parent = node.parent?.name.split('__')[0] || 'Specimen';
      const kind = node instanceof T.Mesh ? node.geometry.type.replace('Geometry', '') : 'Assembly';
      const prefix = /^[A-Za-z][\w-]+$/.test(node.name) ? node.name : parent + '__' + kind;
      node.name = prefix + '_' + (++serial);
    }
  });

  const scene = new AnimatedSpecimen(t => {
    model.userData.update?.(t, 0);
    animate(t);
  }, captureRestPose(model));
  scene.name = 'CELL_' + String(index + 1).padStart(2, '0') + '_ROOT';
  scene.add(model);
  scene.updateMatrixWorld(true);

  const outward: T.VectorKeyframeTrack[] = [], inward: T.VectorKeyframeTrack[] = [];
  function separate(node: T.Object3D, end: T.Vector3, startTime: number, endTime: number) {
    const start = node.position.toArray();
    const finish = end.toArray();
    const times = [0,startTime], values = [...start,...start];
    const path = node.name + '.position';
    // Ease at both ends, with a time-reversed return to the exact rest pose.
    for(let k=1;k<12;k++) {
      times.push(startTime+(endTime-startTime)*k/12);
      values.push(...node.position.clone().lerp(end,T.MathUtils.smoothstep(k/12,0,1)).toArray());
    }
    times.push(endTime,3);
    values.push(...finish,...finish);
    outward.push(new T.VectorKeyframeTrack(path,times,values));
    const reversed = times.flatMap((_,i)=>values.slice((times.length-1-i)*3,(times.length-i)*3));
    inward.push(new T.VectorKeyframeTrack(path,times.reverse().map(t=>3-t),reversed));
  }

  structures.forEach((node, j) => {
    const anchor = new T.Box3().setFromObject(node).getCenter(new T.Vector3());
    Object.assign(node.userData, {
      objectId: node.name, displayName: parts[j].title, description: parts[j].note,
      labelAnchor: anchor.toArray(),
    });
    const label = new T.Group();
    label.name = 'Label_' + node.name;
    label.position.copy(node.worldToLocal(anchor.clone()));
    node.add(label);
    if (layers.length) return;
    if (route==='prokaryote-eukaryote') {
      const [x,y,delay]=pairedLayout[node.name];
      const destination = new T.Vector3(x,y,anchor.z);
      const parent = node.parent!;
      const delta = parent.worldToLocal(destination).sub(parent.worldToLocal(anchor));
      separate(node,node.position.clone().add(delta),delay,delay+1.85);
      return;
    }
    const target = new T.Vector3(...openCenters[node.name]);
    const parent = node.parent!;
    const delta = parent.worldToLocal(target).sub(parent.worldToLocal(anchor));
    const delay = 0.88 * j / parts.length;
    separate(node, node.position.clone().add(delta), delay + 0.01, delay + 1.7);
  });
  // In the membrane, separate the two leaflets along their normals while the
  // channel remains centred. Glycolipids move with their leaflet, glycoproteins stay intact.
  for (const node of layers) {
    const end = node.position.clone();
    end.y += node.userData.explodeY;
    const start = node.userData.explodeY > 0 ? 0.01 : 1;
    separate(node, end, start, start + 1.95);
  }

  const process = teachingProcesses[route as keyof typeof teachingProcesses];
  const duration = process?.duration ?? 8;
  const animations = [
    new T.AnimationClip('Explode', 3, outward),
    new T.AnimationClip('Reassemble', 3, inward),
    new T.AnimationClip('Demonstration', duration, [
      new T.NumberKeyframeTrack('.demoTime', [0, duration], [0, duration]),
    ]),
  ];
  return { scene, animations, parts };
}
