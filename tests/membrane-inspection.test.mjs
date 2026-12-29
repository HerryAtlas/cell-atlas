import test from 'node:test';
import assert from 'node:assert/strict';
import {Box3, Vector3, OrthographicCamera, PerspectiveCamera, Raycaster} from 'three';
import {createAssembly,catalog} from '../src/specimens/catalog.ts';
import {channelSample,disposeSample,lipidSample,moleculePick} from '../src/specimens/membrane-detail.ts';
import {compareMolecules} from '../src/specimens/membrane-comparison.ts';
import {visibleLandmarks} from '../src/specimens/membrane-marks.ts';

function lookAt(node,kind,axis,orthographic=true){
  node.updateWorldMatrix(true,true);
  const box=new Box3().setFromObject(node,true);
  const pivot=box.getCenter(new Vector3());
  const camera=orthographic ? new OrthographicCamera(-1,1,1,-1,.01,200) : new PerspectiveCamera(38,1,.01,200);
  camera.position.copy(pivot).addScaledVector(new Vector3(...axis).normalize(),box.getSize(new Vector3()).length()*1.9);
  camera.lookAt(pivot);
  camera.updateMatrixWorld(true);
  return visibleLandmarks(camera,node,kind).map(pin=>pin?.name);
}

test('a polar head occludes its own tails only when it actually faces the viewer', async()=>{
  const {scene}=await createAssembly(catalog[1],()=>true);
  const group=scene.getObjectByName('Phospholipids');
  for(const unit of group.children[0].children){
    const index=37;
    const pick=moleculePick(group,{object:unit.children[1],instanceId:index});
    const pair=compareMolecules(group,pick);
    assert.equal(pair.options[pair.active],pick);
    assert.equal(pair.options[1-pair.active].index,index);
    assert.notEqual(pair.options[1-pair.active].unit,unit);
    const lipid=lipidSample(unit,index);
    unit.add(lipid);
    for(const ortho of [true,false]){
      const top=lookAt(lipid,'lipid',[0,lipid.userData.leaflet,.0001],ortho);
      assert.deepEqual(top,['亲水头部',undefined,undefined]);
      assert.deepEqual(lookAt(lipid,'lipid',[0,0,1],ortho),['亲水头部','较直的尾链','弯折的尾链']);
    }
    disposeSample(lipid);
  }
});

test('each section and full channel share four walls and keep a clear central pore',async()=>{
  const {scene}=await createAssembly(catalog[1],()=>true);
  const proteins=scene.getObjectByName('Membrane_Proteins');
  const channels=proteins.children.filter(n=>n.children.length);
  assert.equal(channels.length,5);
  for(const unit of channels){
    const walls=unit.children[0].children, count=walls.length;
    const pick=moleculePick(proteins,{object:walls[0]});
    const {options,active}=compareMolecules(proteins,pick);
    assert.equal(options[active],pick);
    const [complete,cut]=options.map(channelSample);
    assert.equal(cut.children[0].children.length,4);
    assert.equal(complete.children[0].children.length,6);
    const surfaces=new Set(complete.children[0].children.map(m=>m.geometry));
    for(const wall of cut.children[0].children) assert.ok(surfaces.has(wall.geometry));
    for(const [i,sample] of [complete,cut].entries()){
      unit.add(sample);
      for(const ortho of [true,false]){
        const front=lookAt(sample,'channel',[0,0,1],ortho);
        assert.equal(front[0],i===0?undefined:'亲水孔道');
        assert.equal(front[1],'通道亚基');
        assert.equal(lookAt(sample,'channel',[0,0,-1],ortho)[0],undefined);
        assert.ok(lookAt(sample,'channel',[0,1,.0001],ortho)[0]);
      }
      const through=new Raycaster(sample.getWorldPosition(new Vector3()).add(new Vector3(0,2,0)),new Vector3(0,-1,0));
      assert.equal(through.intersectObject(sample,true).length,0);
      disposeSample(sample);
    }
    assert.equal(walls.length,count,'original channel was changed by inspection');
    assert.equal(unit.children.length,1);
  }
});

test('a glycan and a sterol use real counterparts and never select a generated label',async()=>{
  const {scene}=await createAssembly(catalog[1],()=>true);
  for(const [kind,field] of [['Cholesterol','leaflet'],['Carbohydrate_Chains','anchoredToProtein']]){
    const part=scene.getObjectByName(kind);
    for(const unit of part.children.filter(n=>n.children.length)){
      const pick=moleculePick(part,{object:unit.children[0]});
      const pair=compareMolecules(part,pick);
      assert.equal(pair.options[pair.active].unit,unit);
      const [outer,inner]=pair.options.map(e=>e.unit);
      assert.ok(Number(outer.userData[field])>0);
      assert.ok(Number(inner.userData[field])<=0);
      assert.ok(outer.parent===part && inner.parent===part);
    }
  }
});
