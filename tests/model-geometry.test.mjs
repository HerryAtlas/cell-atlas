import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { MODEL_SPECS } from '../src/model-catalog.js';
import { buildModelSpecimen } from '../src/models-scene.js';
import { fractionGroups, teachingProcesses, stageAt } from '../src/specimen-stages.js';

test('paired tubulins dock at the plus end before peeling away in reverse order', () => {
  const model = buildModelSpecimen('cytoskeleton');
  const seed = model.getObjectByName('alpha-tubulin');
  const fixed = seed.instanceMatrix.array.slice();
  const positions = time => {
    model.userData.update(time);
    return [0,7].map(row => model.getObjectByName('plus-end-dimer-0-'+row).position.clone());
  };
  const start = positions(0), end = positions(7);
  assert.ok(positions(2)[0].distanceTo(end[0]) < .001);
  assert.ok(start[1].distanceTo(end[1]) > .5);
  assert.ok(positions(10)[0].distanceTo(end[0]) < .001);
  assert.ok(positions(10)[1].distanceTo(end[1]) > .5);
  assert.ok(positions(15)[0].distanceTo(end[0]) > .5);
  assert.deepEqual(seed.instanceMatrix.array,fixed);
});

test('fractionation carries only the remaining sample and keeps every previous pellet', () => {
  const model = buildModelSpecimen('centrifugation');
  const process = teachingProcesses.centrifugation;
  for(let round=0;round<4;round++){
    const t = round*6 + 3;
    model.userData.update(t);
    const stage = stageAt(process,t);
    assert.equal(stage.rows[1][1],fractionGroups[round].name);
    assert.equal(stage.rows[2][1],fractionGroups.slice(round+1).map(g=>g.name).join('；'));
    const particles = fractionGroups.map((_,i)=>model.getObjectByName('fraction-'+i+'-particle-0'));
    const settled = particles.map(n=>n.position.clone());
    for(const [i,p] of settled.entries()){
      assert.ok(Math.abs(p.x-(-2.4+1.6*Math.min(i,round))) < .25);
      assert.ok(i<=round ? p.y<1.65 : p.y>1.9);
    }
    model.userData.update(round*6+5.99);
    particles.forEach((n,i)=>{
      if(i<=round || round===3) assert.ok(n.position.distanceTo(settled[i])<.001);
      else assert.ok(n.position.x-settled[i].x>1.59);
    });
  }
});

for (const { id } of MODEL_SPECS) {
  test(id + ': finite geometry, animation and bounded rendering cost', () => {
    const model = buildModelSpecimen(id);
    let triangles = 0, meshes = 0;
    model.traverse(child => {
      if (!child.isMesh) return;
      meshes++;
      const geometry = child.geometry;
      for (const attr of ['position', 'normal']) {
        assert.ok(geometry.attributes[attr], child.name + ': missing ' + attr);
        assert.ok(geometry.attributes[attr].array.every(Number.isFinite), child.name + ': invalid ' + attr);
      }
      if (child.isInstancedMesh) assert.ok(child.instanceMatrix.array.every(Number.isFinite));
      triangles += (geometry.index?.count ?? geometry.attributes.position.count) / 3 * (child.count ?? 1);
    });
    assert.ok(meshes < 650, id + ': draw call budget exceeded (' + meshes + ')');
    assert.ok(triangles < 900000, id + ': triangle budget exceeded (' + triangles + ')');
    for (const time of [0, 0.5, 7, 120]) {
      model.userData.update?.(time);
      model.updateMatrixWorld(true);
      model.traverse(child => assert.ok(child.matrixWorld.elements.every(Number.isFinite), child.name));
      const bounds = new THREE.Box3().setFromObject(model);
      assert.ok(bounds.min.toArray().concat(bounds.max.toArray()).every(Number.isFinite));
      assert.ok(bounds.getSize(new THREE.Vector3()).length() < 20, id + ': unexpected bounds');
    }
  });
}

test('membrane acyl chains remain between leaflets in every membrane model', () => {
  for (const id of ['membrane-mosaic', 'transport', 'frap', 'fret']) {
    const model = buildModelSpecimen(id);
    const bilayer = model.getObjectByName('phospholipid-bilayer');
    const half = bilayer.userData.leafletHalfThickness;
    const matrix = new THREE.Matrix4(), point = new THREE.Vector3();
    for (const name of ['saturated-tails', 'kinked-tails']) {
      const mesh = bilayer.getObjectByName(name), positions = mesh.geometry.attributes.position;
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, matrix);
        for (let v = 0; v < positions.count; v++) {
          point.fromBufferAttribute(positions, v).applyMatrix4(matrix);
          assert.ok(Math.abs(point.y) < half, id + ': tail protrudes outside head plane');
        }
      }
    }
  }
});

test('nuclear scaffold is stationary while cargo moves; ATP synthase head does not rotate', () => {
  for (const [id, name] of [['nucleus', 'nuclear-pore-scaffold'], ['mito-chloro', 'atp-synthase-fixed-head']]) {
    const model = buildModelSpecimen(id), scaffold = model.getObjectByName(name);
    const rotation = scaffold.quaternion.toArray();
    model.userData.update(10);
    assert.deepEqual(scaffold.quaternion.toArray(), rotation);
  }
});

test('centrifuge tube bottom stays farther from rotor axis than tube mouth', () => {
  const model = buildModelSpecimen('centrifugation');
  for (const time of [0, 1, 10]) {
    model.userData.update(time);
    model.updateMatrixWorld(true);
    model.traverse(child => {
      if (child.name !== 'centrifuge-bucket') return;
      const bottom = child.localToWorld(new THREE.Vector3(0, -0.48, 0));
      const mouth = child.localToWorld(new THREE.Vector3(0, 1.13, 0));
      assert.ok(Math.hypot(bottom.x, bottom.z) > Math.hypot(mouth.x, mouth.z));
    });
  }
});

test('the focused prokaryote uses a centered specimen with four teachable structure anchors', () => {
  const specimen = buildModelSpecimen('prokaryote-eukaryote', 'prokaryote');
  assert.equal(specimen.children.length, 1);
  assert.equal(specimen.children[0].position.length(), 0);
  const labels = specimen.userData.labels;
  assert.deepEqual(labels.map(label => label.text), ['拟核 DNA', '鞭毛', '细胞壁与荚膜', '70S 核糖体']);
  assert.ok(labels.every(label => label.explanation && label.position.length() > 0));
});

test('the focused eukaryote has three labeled, selectable organelles at their model anchors', () => {
  const model = buildModelSpecimen('prokaryote-eukaryote', 'eukaryote');
  assert.equal(model.children.length, 1);
  assert.deepEqual(model.children[0].position.toArray(), [0, 0, 0]);
  assert.deepEqual(model.userData.labels.map(item => item.text), ['细胞核', '线粒体', '内膜系统']);
  for (const item of model.userData.labels) {
    const organelle = model.getObjectByName(item.text);
    assert.equal(organelle.userData.pick.structure, item.text);
    assert.ok(new THREE.Box3().setFromObject(organelle).containsPoint(item.position));
    assert.ok(item.explanation);
  }
});

test('whole-cell comparison and flagellum fit the default desktop and mobile views', () => {
  const model = buildModelSpecimen('prokaryote-eukaryote');
  model.rotation.y = 0.15;
  model.updateMatrixWorld(true);
  for (const aspect of [786 / 936, 390 / 370]) {
    const camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 80);
    const factor = aspect < 1 ? Math.min(1.8, 1 / Math.max(aspect, 0.55)) : 1;
    camera.position.set(0, 2.4, model.userData.distance * factor);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld(true);
    // Test actual surface points: a combined box invents a foreground corner
    // at the flagellum's X and the other cell's Z, where no geometry exists.
    model.traverse(child => {
      if (!child.isMesh) return;
      const positions = child.geometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        const screen = new THREE.Vector3().fromBufferAttribute(positions, i).applyMatrix4(child.matrixWorld).project(camera);
        assert.ok(Math.abs(screen.x) < 0.98 && Math.abs(screen.y) < 0.98,
          'default framing crops specimen at ' + screen.toArray());
      }
    });
  }
});


test('mosaic dissection separates matched leaflets and keeps both tails on each lipid', () => {
  const specimen = buildModelSpecimen('membrane-mosaic');
  const membrane = specimen.getObjectByName('phospholipid-bilayer');
  const [outer, inner] = membrane.children;
  assert.ok(outer.userData.explodeY > 0 && inner.userData.explodeY < 0);
  assert.equal(outer.getObjectByName('polar-heads').count, inner.getObjectByName('polar-heads').count);
  for (const [layer, sign] of [[outer,1],[inner,-1]]) {
    const heads=layer.getObjectByName('polar-heads');
    assert.equal(heads.count*2, membrane.userData.lipidCount);
    for (const name of ['saturated-tails','kinked-tails']) {
      const tails=layer.getObjectByName(name);
      assert.equal(tails.count, heads.count);
      const transform=new THREE.Matrix4();
      for (let i=0;i<tails.count;i++) {
        tails.getMatrixAt(i,transform);
        const points=tails.geometry.attributes.position;
        for(let v=0;v<points.count;v++){
          const y=sign*new THREE.Vector3().fromBufferAttribute(points,v).applyMatrix4(transform).y;
          assert.ok(y>=0 && y<membrane.userData.leafletHalfThickness);
        }
      }
    }
  }
  const sugars=specimen.children.find(child=>child.userData.dissection?.title==='糖链');
  assert.equal(sugars.children.filter(chain=>chain.userData.anchoredToProtein).length,3);
  assert.equal(sugars.children.filter(chain=>!chain.userData.anchoredToProtein).length,2);
  for(const chain of sugars.children) {
    assert.equal(chain.userData.explodeY,chain.userData.anchoredToProtein ? undefined : outer.userData.explodeY);
  }
});


test('specimen separation starts in place, staggers motion and preserves individual dimensions', async () => {
  const {createSeparation} = await import('../src/model-dissection.js');
  for(const [id,species] of [['membrane-mosaic',null],['prokaryote-eukaryote','真核细胞'],['prokaryote-eukaryote','原核细胞']]){
    const original=buildModelSpecimen(id);
    const subject=original.children.find(n=>n.userData.specimen===species)||original;
    const titles=[];
    subject.traverse(n=>{if(n.userData.dissection)titles.push(n.userData.dissection.title);});
    const animation=createSeparation(original,species,titles);
    function snapshot(root){
      root.updateMatrixWorld(true);
      const all=[];
      root.traverse(n=>all.push(n.matrixWorld.elements.slice()));
      return all;
    }
    const assembled=snapshot(original);
    animation.seek(0);assert.deepEqual(snapshot(animation.model),assembled);
    animation.seek(.28);const halfway=snapshot(animation.model);
    animation.seek(1);const end=snapshot(animation.model);
    assert.notDeepEqual(halfway,assembled);assert.notDeepEqual(end,halfway);
    end.forEach((m,i)=>assert.deepEqual(m.slice(0,12),assembled[i].slice(0,12)));
    animation.seek(0);assert.deepEqual(snapshot(animation.model),assembled);
  }
});

test('membrane cutaways show an open channel along the pore axis', () => {
  for(const id of ['membrane-mosaic','transport']){
    const model=buildModelSpecimen(id);
    model.updateMatrixWorld(true);
    const pores=[];
    model.traverse(node=>{ if(node.name==='channel-lumen') pores.push(node); });
    assert.equal(pores.length,id==='transport'?1:5);
    const sectioned=pores.filter(pore=>pore.getObjectByName('pore-subunit-4')===undefined);
    assert.equal(sectioned.length,1);
    for(const pore of pores){
      const center=pore.getWorldPosition(new THREE.Vector3());
      const ray=new THREE.Raycaster(center.clone().add(new THREE.Vector3(0,1.6,0)),new THREE.Vector3(0,-1,0));
      assert.equal(ray.intersectObject(pore,true).length,0,'the pore must not be capped');
      assert.equal(ray.intersectObject(model.getObjectByName('phospholipid-bilayer'),true).length,0);
    }
  }
});

test('only channel tracers cross the slab and the front cut leaves them visible',()=>{
  const model=buildModelSpecimen('transport');
  const lipids=model.getObjectByName('phospholipid-bilayer');
  model.updateMatrixWorld(true);
  const half=lipids.userData.leafletHalfThickness;
  const axis=model.getObjectByName('channel-lumen').position;
  const view=new THREE.Raycaster(new THREE.Vector3(axis.x,0,3),new THREE.Vector3(0,0,-1),0,3);
  assert.equal(view.intersectObject(lipids,true).length,0);
  const crossed=new Set();
  for(let i=0;i<=80;i++){
    model.userData.update(i/10);
    for(const particle of model.children){
      const p=particle.position;
      if(particle.name.startsWith('solvent-ion-')) assert.ok(Math.abs(p.y)>half+.1);
      if(particle.name.startsWith('permeating-ion-') && Math.abs(p.y)<half){
        assert.ok(Math.hypot(p.x-axis.x,p.z-axis.z)<.025);
        crossed.add(particle.name);
      }
    }
  }
  assert.equal(crossed.size,4);
});

test('single lipid detail preserves the selected head and chain pigments',async()=>{
  const {partDetail}=await import('../src/model-dissection.js');
  const root=buildModelSpecimen('membrane-mosaic');
  const lipid=root.getObjectByName('phospholipid-bilayer');
  const detail=partDetail(lipid.parent,root);
  const samples=[];
  detail.traverse(mesh=>{if(mesh.isInstancedMesh) samples.push(mesh);});
  assert.equal(samples.length,3);
  for(const [i,sample] of samples.entries()){
    const original=lipid.children[0].children[i];
    assert.equal(sample.count,1);
    const color=new THREE.Color();
    sample.getColorAt(0,color);
    assert.ok(color.b>color.r);
    const before=new THREE.Color();
    original.getColorAt(0,before);
    assert.ok(color.equals(before));
    const matrix=new THREE.Matrix4(),reference=new THREE.Matrix4();
    sample.getMatrixAt(0,matrix); original.getMatrixAt(0,reference);
    assert.ok(matrix.equals(reference));
  }
});

test('FRET distance, signals and brightness use a single efficiency',()=>{
  const model=buildModelSpecimen('fret');
  const donor=model.getObjectByName('fret-donor'), acceptor=model.getObjectByName('fret-acceptor');
  const scale=model.getObjectByName('fret-distance').scale;
  const left=model.getObjectByName('fret-donor-bar'), right=model.getObjectByName('fret-acceptor-bar');
  for(const t of [0,2,4,6,8,2]){
    model.userData.update(t);
    const distance=acceptor.parent.position.distanceTo(donor.parent.position);
    const e=1/(1+(distance/.84)**6);
    assert.ok(Math.abs(scale.x*.84-distance)<1e-8);
    assert.ok(Math.abs(e-right.scale.y)<1e-8);
    assert.ok(Math.abs(1-left.scale.y-right.scale.y)<1e-8);
    if(Math.abs(e-.5)>.01) assert.equal(acceptor.material.emissiveIntensity>donor.material.emissiveIntensity,e>.5);
  }
});

test('microscopic relief stays on the three cut surfaces without intercepting selection', () => {
  const model = buildModelSpecimen('prokaryote-eukaryote');
  const skins = model.getObjectsByProperty('name', 'hydrated-surface-grain');
  assert.equal(skins.length, 3);
  model.updateMatrixWorld(true);
  for (const skin of skins) {
    assert.ok(skin.isInstancedMesh && skin.count > 0);
    assert.ok(skin.instanceMatrix.array.every(Number.isFinite));
    const surface = skin.parent.children.find(m => m.isMesh && !m.isInstancedMesh);
    for (const i of [0, Math.floor(skin.count / 2), skin.count - 1]) {
      const matrix = new THREE.Matrix4();
      skin.getMatrixAt(i, matrix);
      matrix.premultiply(skin.matrixWorld);
      const center = new THREE.Vector3().setFromMatrixPosition(matrix);
      const normal = new THREE.Vector3(0,0,1).transformDirection(matrix);
      const ray = new THREE.Raycaster(center.clone().addScaledVector(normal,.02), normal.negate(),0,.04);
      assert.ok(ray.intersectObject(surface,false).some(hit => hit.point.distanceTo(center) < .0001));
      assert.equal(ray.intersectObject(skin,false).length, 0);
    }
  }
});

test('both membrane leaflets resolve one tapped molecule even on a tail and after track naming', async()=>{
  const {prepareSpecimen}=await import('../src/specimens/animation.ts');
  const {moleculePick,lipidSample,moleculeText,disposeSample}=await import('../src/specimens/membrane-detail.ts');
  const {membranePins}=await import('../src/specimens/membrane-marks.ts');
  const root=prepareSpecimen(buildModelSpecimen('membrane-mosaic'),1,'membrane-mosaic').scene;
  const lipids=root.getObjectByName('Phospholipids'), [outer,inner]=lipids.children[0].children;
  for(const layer of [outer,inner]) {
    const index=Math.floor(layer.children[0].count/2);
    for (const object of layer.children) {
      const pick=moleculePick(lipids,{object,instanceId:index});
      assert.equal(pick.unit,layer);
      assert.equal(pick.index,index);
      const sample=lipidSample(pick.unit,pick.index);
      assert.equal(sample.children.length,3);
      assert.match(moleculeText('lipid',sample).text,layer===outer?/外层/:/内层/);
      const coords=membranePins('lipid',sample).map(pin=>pin.at);
      assert.ok(coords.every(p=>p.toArray().every(Number.isFinite)));
      assert.ok((coords[0].y-coords[1].y)*Math.sign(layer.userData.explodeY)>0);
      assert.ok(coords[1].distanceTo(coords[2])>.04);
      for(const [i,mesh] of sample.children.entries()){
        const original=layer.children[i], color=new THREE.Color(), m=new THREE.Matrix4();
        original.getColorAt(index,color); original.getMatrixAt(index,m);
        const c=new THREE.Color(), n=new THREE.Matrix4();
        mesh.getColorAt(0,c);mesh.getMatrixAt(0,n);
        assert.ok(n.equals(m));
        if (!i) assert.ok(c.equals(color));
        else {
          const exposed=new THREE.Color();
          original.getColorAt(0,exposed);
          assert.ok(c.equals(exposed),'isolated chain retains its unoccluded pigment');
          assert.ok(c.b>color.b*2,'interior chain must lose the shadow of neighbouring molecules');
        }
        assert.equal(mesh.material,original.material);
        assert.equal(mesh.count,1);
      }
      layer.add(sample);
      disposeSample(sample);
      assert.equal(layer.children.length,3);
    }
  }
  for(const id of ['Membrane_Proteins','Cholesterol','Carbohydrate_Chains']){
    const part=root.getObjectByName(id);
    for(const unit of part.children){
      if(unit.name==='Label_'+id) continue; // generated text anchor, not pickable geometry
      let object=unit;
      while(object.children.length) object=object.children[0];
      const hit=moleculePick(part,{object,instanceId:1});
      assert.equal(hit.unit,unit);
      assert.equal(hit.index,undefined);
      const kind=part.userData.molecule;
      assert.ok(membranePins(kind,unit).length>=2);
      if(kind==='glycan') assert.match(moleculeText(kind,unit).text,unit.userData.anchoredToProtein?/糖蛋白/:/糖脂/);
      if(kind==='channel') assert.match(moleculeText(kind,unit).text,unit.userData.representative?/剖面/:/六个亚基/);
    }
  }
});

test('mosaic tails have closed tips and the root of each tail sits inside its own head',()=>{
  const pair=buildModelSpecimen('membrane-mosaic').getObjectByName('phospholipid-bilayer');
  for(const layer of pair.children){
    const [heads,...tails]=layer.children;
    for (const mesh of tails) {
      const edges=new Map(), indices=mesh.geometry.index.array;
      for(let i=0;i<indices.length;i+=3) for(let j=0;j<3;j++){
        const a=indices[i+j],b=indices[i+(j+1)%3],key=Math.min(a,b)+','+Math.max(a,b);
        edges.set(key,(edges.get(key)||0)+1);
      }
      assert.ok([...edges.values()].every(n=>n===2));
      for(let i=0;i<mesh.count;i++){
        const head=new THREE.Matrix4(), tail=new THREE.Matrix4();
        mesh.getMatrixAt(i,tail);heads.getMatrixAt(i,head);
        const root=new THREE.Vector3().fromBufferAttribute(mesh.geometry.attributes.position,0)
          .applyMatrix4(tail).applyMatrix4(head.invert());
        assert.ok(root.length()<heads.geometry.parameters.radius);
      }
    }
  }
});
