import {observationViews} from '../src/specimens/observation-views.ts';
import {catalog,createAssembly} from '../src/specimens/catalog.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {labSteps,procedureAnswer,procedureHTML} from '../src/experiment-steps.js';
import {observationSteps} from '../src/observation-steps.js';
import {MODEL_SPECS} from '../src/model-catalog.js';
import {teachingProcesses} from '../src/specimen-stages.js';

test('every bench links to a complete written workflow with matching local replies',async()=>{
  const html=await readFile(new URL('../desktop/index.html',import.meta.url),'utf8');
  const routes=[...html.matchAll(/class="lesson [^"]+" href="#([^"]+)"/g)].map(m=>m[1]);
  assert.equal(routes.length,7);
  assert.deepEqual(Object.keys(labSteps).sort(),[...routes,'frap-guide'].sort());
  for(const key of Object.keys(labSteps)){
    const list=procedureHTML(key);
    assert.equal((list.match(/<li>/g)||[]).length,4);
    for(const q of ['这个实验怎么做？','请讲一下实验流程','实验步骤','告诉我这个实验的操作步骤']){
      const reply=procedureAnswer(key,q);
      for(const [i,[name,body]] of labSteps[key].entries()){
        assert.ok(list.includes(name) && list.includes(body));
        assert.ok(reply.includes(body),q+key);
        assert.ok(procedureAnswer(key,'第'+'一二三四'[i]+'步怎么做？').includes(body));
      }
    }
  }
});
test('guidance does not intercept experiment controls, biology questions or unrelated pages',()=>{
  for(const q of ['把可移动比例调到40%','下一期','打开显微镜观察实验','刚才净扩散的方向为什么反过来了？','给我对比两条曲线','第五步怎么做']){
    assert.equal(procedureAnswer('frap',q),'');
  }
  for(const key of ['','constructor','home','labs'])assert.equal(procedureAnswer(key,'实验流程'),'');
});
test('all model procedures have four observations and every cue lands inside its own interval',()=>{
  let cues=0;
  for(const {id} of MODEL_SPECS){
    const {rows,frames}=observationSteps(id);
    assert.equal(rows.length,4);
    assert.equal(new Set(rows.map(row=>row[0])).size,4);
    for(const [name,body] of rows)assert.ok(name && body.length>10);
    if(!frames)continue;
    const process=teachingProcesses[id];
    assert.equal(frames.length,rows.length);
    assert.equal(frames[0][0],0);
    frames.forEach(([start,t],i)=>{
      if(process)assert.equal(start,process.stages[i].start);
      assert.ok(t>=start && t<(frames[i+1]?.[0] ?? process?.duration ?? 8),id+' step '+i);
      cues++;
    });
  }
  assert.equal(cues,24);
  assert.equal(observationSteps('cell-culture').frames,undefined);
});

test('view steps fit real geometry and never inherit unwanted anchors from clones',async()=>{
  const counts={'bilayer-edge':2, 'cut-channel':1, trna:2, 'attached-cells':62, vesicles:7};
  let total=0;
  for(const item of catalog){
    const views=observationViews(item.route);
    const data=observationSteps(item.route);
    assert.notEqual(!!views,!!data.frames);
    if(!views)continue;
    assert.equal(views.length,data.rows.length);
    const {scene}=await createAssembly(item,()=>true);
    for(const view of views){
      assert.ok(view.axis[0] || view.axis[2]);
      for(const part of view.parts||[])assert.ok(scene.getObjectByName(part),part);
      if(view.anchor) {
        let count=0;
        scene.traverse(node=>{if(node.userData.observationAnchor===view.anchor)count++});
        assert.equal(count,counts[view.anchor],view.anchor);
      }
      total++;
    }
  }
  assert.equal(total,32);
});
