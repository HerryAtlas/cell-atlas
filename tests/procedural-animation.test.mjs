import test from 'node:test';
import assert from 'node:assert/strict';
import { AnimationMixer, LoopOnce, Box3, Vector3, Raycaster } from 'three';
import { catalog, createAssembly } from '../src/specimens/catalog.ts';

// Record values changed by native procedural motion as well as keyframes.
// Compare one node at a time to identify the structure on a failed seek.
function snapshot(scene) {
  const pose = new Map();
  scene.traverse(node => {
    const m = node.material;
    pose.set(node, [
      ...node.position, ...node.quaternion, ...node.scale, node.visible,
      m?.opacity, m?.emissiveIntensity, m?.color?.getHex(),
      node.geometry?.drawRange.start, node.geometry?.drawRange.count, node.isInstancedMesh ? node.count : undefined,
    ]);
  });
  return pose;
}

function samePose(actual, expected, phase) {
  assert.equal(actual.size, expected.size, phase);
  for (const [node, values] of expected) {
    const current = actual.get(node);
    assert.ok(current, phase + ' lost ' + node.name);
    for (const [i, value] of values.entries()) {
      if (current[i] === value) continue;
      // Position tracks are stored as floats while the source uses doubles.
      if (typeof value === 'number' && Math.abs(value - current[i]) <= 1e-6) continue;
      assert.equal(current[i], value, phase + ' at ' + node.name + ', field ' + i);
    }
  }
}

function checkMicrotubule(scene, seek) {
  const tips = scene.getObjectByName('Microtubule').children
    .filter(node => node.name.startsWith('plus-end-dimer-'));
  assert.equal(tips.length, 13 * 8);
  seek(7);
  const docked = tips.map(node => node.position.clone());
  seek(15);
  assert.ok(tips.every((node, i) => node.position.distanceTo(docked[i]) > 0.4));
}

function checkPellets(scene, seek) {
  const rack = scene.getObjectByName('Fraction_Tubes');
  assert.equal(rack.children.filter(node => node.name.startsWith('Fraction_Tubes__Torus')).length, 4);
  for (let kind = 0; kind < 4; kind++) {
    const particles = rack.children.filter(node => node.name.startsWith('fraction-' + kind + '-particle-'));
    assert.equal(particles.length, 6);
    seek(kind * 6 + 3);
    const deposit = particles.map(node => node.position.clone());
    for (let round = kind; round < 4; round++) {
      seek(round * 6 + 5);
      assert.ok(particles.every((node, i) => node.position.distanceTo(deposit[i]) < 1e-6),
        'pellet ' + kind + ' moved during round ' + round);
    }
  }
}

test('the full procedural catalog supports cancelling stale selections', async () => {
  assert.equal(catalog.length, 14);
  assert.equal(new Set(catalog.map(item => item.id)).size, 14);
  assert.equal(await createAssembly(catalog[0], () => false), null);
});

for (const item of catalog) {
  test(item.id + ' ' + item.route + ': mixer playback, reverse seek, assembly and reset', async () => {
    const { scene, animations, parts } = await createAssembly(item, () => true);
    assert.equal(parts.length, [13, 4, 3, 3, 3, 3, 4, 4, 3, 3, 4, 4, 4, 4][item.index]);
    assert.equal(new Set(parts.map(part => part.objectId)).size, parts.length);
    for (const { objectId } of parts) assert.ok(scene.getObjectByName(objectId), objectId);

    const mixer = new AnimationMixer(scene);
    const rest = snapshot(scene);
    let expanded;
    for (const name of ['Explode', 'Reassemble', 'Demonstration']) {
      const clip = animations.find(c => c.name === name);
      assert.ok(clip?.validate(), name);
      const action = mixer.clipAction(clip).setLoop(LoopOnce, 1);
      action.clampWhenFinished = true;
      action.play();
      const seek = time => {
        action.time = time;
        action.paused = true;
        mixer.update(0);
      };
      seek(0);
      const start = snapshot(scene);
      if (name === 'Explode') samePose(start, rest, 'assembled');
      if (name === 'Reassemble') samePose(start, expanded, 'fully separated');

      action.paused = false;
      mixer.update(clip.duration * 0.64);
      const moving = snapshot(scene);
      assert.ok([...moving].some(([node, values]) => values.some((v, i) => v !== start.get(node)[i])),
        name + ' playback was static');
      seek(clip.duration);
      if (name === 'Explode') expanded = snapshot(scene);
      if (name === 'Reassemble') samePose(snapshot(scene), rest, 'reassembled');
      seek(clip.duration * 0.22);
      seek(clip.duration * 0.64);
      samePose(snapshot(scene), moving, name + ' seek');

      if (name === 'Demonstration') {
        if (item.route === 'cytoskeleton') checkMicrotubule(scene, seek);
        if (item.route === 'centrifugation') checkPellets(scene, seek);
      }
      mixer.stopAllAction();
      samePose(snapshot(scene), rest, name + ' reset');
    }
    mixer.uncacheRoot(scene);
  });
}

test('the hydrated window admits DNA picks and the expanded pair stays on separate sides',async()=>{
  const {scene,animations,parts}=await createAssembly(catalog[0],()=>true);
  scene.updateMatrixWorld(true);
  const dna=scene.getObjectByName('Nucleoid_DNA');
  const site=new Box3().setFromObject(dna).getCenter(new Vector3());
  const ray=new Raycaster(site.clone().add(new Vector3(0,0,3)),new Vector3(0,0,-1));
  const hits=ray.intersectObject(scene,true);
  const index=hits.findIndex(hit=>hit.object.parent===dna);
  assert.ok(index>=0);
  for(const hit of hits.slice(0,index)){
    assert.notEqual(hit.object.parent.name,'Cell_Wall');
    assert.notEqual(hit.object.parent.name,'Plasma_Membrane');
  }
  const mixer=new AnimationMixer(scene);
  const clip=animations.find(a=>a.name==='Explode');
  const track=mixer.clipAction(clip).setLoop(LoopOnce,1);
  track.clampWhenFinished=true;
  track.play();
  mixer.update(clip.duration);
  scene.updateMatrixWorld(true);
  const extents=[];
  for(const [i,{objectId}] of parts.entries()){
    const node=scene.getObjectByName(objectId);
    const box=new Box3().setFromObject(node,true);
    assert.ok(i<6 ? box.max.x<0 : box.min.x>0, objectId);
    for(const [name,other] of extents){
      assert.ok(box.max.x<other.min.x || box.min.x>other.max.x ||
        box.max.y<other.min.y || box.min.y>other.max.y,objectId+' overlaps '+name);
    }
    extents.push([objectId,box]);
  }
});

test('glycans stay rooted on their respective protein or lipid through motion and separation',async()=>{
  const {scene,animations}=await createAssembly(catalog[1],()=>true);
  const mixer=new AnimationMixer(scene);
  const groups=scene.getObjectByName('Carbohydrate_Chains').children.filter(c=>c.userData.anchoredToProtein!==undefined);
  const lipids=scene.getObjectByName('Phospholipids').children[0].children[0];
  const protein=scene.getObjectByName('Membrane_Proteins');
  const offsets=()=>groups.map(c=>c.getWorldPosition(new Vector3()).sub(
    (c.userData.anchoredToProtein?protein:lipids).getWorldPosition(new Vector3())));
  const initial=offsets();
  assert.equal(initial.length,5);
  for(const clip of animations) {
    const action=mixer.clipAction(clip).setLoop(LoopOnce,1);
    action.clampWhenFinished=true;
    action.play();
    for(const f of [.16,.44,.75,1]){
      action.time=f*clip.duration;
      mixer.update(0);
      for(const [i,p] of offsets().entries()) assert.ok(p.distanceTo(initial[i])<1e-5,clip.name+' '+i);
    }
    mixer.stopAllAction();
  }
});

test('separated organelles keep scale and fit in a compact field without intersecting', async () => {
  for(const index of [2,3,4,5,6,7,8,9,10,11,12,13]){
    const { scene, animations, parts }=await createAssembly(catalog[index],()=>true);
    const nodes=parts.map(p=>scene.getObjectByName(p.objectId));
    const bounds=()=>nodes.map(n=>new Box3().setFromObject(n,true));
    const rest=bounds();
    const mixer=new AnimationMixer(scene);
    const clip=animations.find(c=>c.name==='Explode');
    const action=mixer.clipAction(clip).setLoop(LoopOnce,1);
    action.clampWhenFinished=true;
    action.play();
    mixer.update(clip.duration);
    scene.updateMatrixWorld(true);
    const open=bounds();
    for(const [i,box] of open.entries()){
      const title=catalog[index].id+' '+nodes[i].name;
      assert.ok(box.getSize(new Vector3()).distanceTo(rest[i].getSize(new Vector3()))<1e-5,title+' scale');
      for(let j=0;j<i;j++) assert.ok(!box.intersectsBox(open[j]),title+' overlaps '+nodes[j].name);
    }
    if(index===3){
      const field=new Box3().setFromObject(scene,true).getSize(new Vector3());
      assert.ok(field.x<6.5 && field.y<3.7, 'endomembrane dissection is too spread out');
    }
  }
});
