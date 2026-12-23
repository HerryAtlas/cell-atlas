import test from 'node:test';
import assert from 'node:assert/strict';
import {labCommand} from '../desktop/lab-commands.js';
import {observationLabs} from '../desktop/observation-labs.js';
import {assays} from '../desktop/measurement.js';

test('FRET efficiency bar and comparison use the same transfer fraction as the readout',()=>{
  const lab=assays['fret-lab'];
  for(const [distance,expected] of [[5,0.5],[5.5,1/(1+1.1**6)]]){
    const bars=[];
    const ctx={setLineDash(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},arc(){},fill(){},fillText(){},
      fillRect(x,y,width){bars.push(width);}};
    lab.draw(ctx,260,180,distance);
    assert.ok(Math.abs(bars[1]/bars[0]-expected)<1e-10);
    assert.equal(lab.format(lab.value(distance)),(expected*100).toFixed(1)+'%');
  }
  assert.match(lab.frameAnswer('为什么效率降了这么多？',{x:5.5},{x:5}),/下降 13.9 个百分点/);
  assert.match(lab.frameAnswer('刚才距离变了吗？',{x:5},{x:5.5}),/上升 13.9 个百分点/);
});

test('microscope readout counts the nuclei actually drawn inside the circular field',()=>{
  const lab=observationLabs.microscopy;
  for(const x of [0,1,2]){
    const nuclei=[];
    const ctx={
      translate(){},save(){},beginPath(){},arc(){},clip(){},fillRect(){},roundRect(){},
      stroke(){},fill(){},restore(){},moveTo(){},lineTo(){},fillText(){},
      ellipse(cx,cy,rx,ry){if(rx!==ry)nuclei.push([cx,cy]);}
    };
    // microscopeView reserves 30 px vertically in a 230 px canvas.
    lab.draw(ctx,420,230,x,0);
    const count=nuclei.filter(([cx,cy])=>Math.hypot(cx,cy)<=100).length;
    assert.ok(count>0);
    assert.ok(lab.result(x,0).includes(count+' 个细胞'));
  }
});

test('compound speech and text resolve in order, with or without punctuation',()=>{
  const expected={key:'microscopy',actions:[{field:'x',value:2},{field:'extra',value:0}]};
  assert.deepEqual(labCommand('打开显微镜观察实验，把物镜换成40倍，再帮我调清楚','home'),expected);
  assert.deepEqual(labCommand('打开显微镜观察实验把物镜换成四十倍再帮我调清楚','home'),expected);
  assert.deepEqual(labCommand('把物镜换成40倍，调清楚一点，再根据当前视野讲解一下','microscopy').actions,[...expected.actions,{field:'read'}]);
  assert.deepEqual(labCommand('把焦面偏移设为负三微米','microscopy').actions,[{field:'extra',value:-3}]);
  assert.deepEqual(labCommand('把膜通透性设为一点五，再把当前值设为对照','diffusion').actions,[{field:'extra',value:1.5},{field:'pin'}]);
});

test('a question or negation is not a control, invalid batches do not get an executable prefix',()=>{
  for(const text of ['如果把物镜换成四十倍会怎么样','不要把物镜换成四十倍','为什么看不清','物镜为什么要换']){
    assert.equal(labCommand(text,'microscopy'),null);
  }
  for(const text of ['把物镜换成20倍','把物镜换成40倍，再把焦面偏移设为20微米','把物镜换成40倍再把未知参数调到三','把焦面偏移瘦味酸微米']){
    const command=labCommand(text,'microscopy');
    assert.ok(command.error);
    assert.equal(command.actions,undefined);
  }
  assert.equal(labCommand('把物镜换成40倍','diffusion'),null);
});

test('the remaining lab parameters accept percentages, decimal units and inhibitor changes',()=>{
  assert.deepEqual(labCommand('打开 far实验把可移动比例调到百分之四十','home'),
    {key:'frap',actions:[{field:'fraction',value:40}]});
  assert.equal(labCommand('打开 far实验把距离调到五纳米','home'),null);
  assert.deepEqual(labCommand('打开FRAP实验，可移动比例60%，交换速度调到百分之五十，再讲讲结果','home').actions,
    [{field:'fraction',value:60},{field:'rate',value:50},{field:'read'}]);
  assert.deepEqual(labCommand('进入跨膜运输实验，ATP供应80%，梯度50%，取消抑制剂','home').actions,
    [{field:'atp',value:80},{field:'gradient',value:50},{field:'inhibitor',value:false}]);
  assert.deepEqual(labCommand('打开渗透实验，把外液浓度调到两百','home').actions,[{field:'x',value:200}]);
  assert.deepEqual(labCommand('打开FRET实验，把供体与受体之间的距离设为七点二五纳米','home').actions,[{field:'x',value:7.25}]);
  for(const [key,phrase] of [['frap','把可移动比例调到60%，交换速度调到30%'],['transport','加入抑制剂，ATP供应103%'],
    ['osmosis','把外液浓度降到170'],['fret-lab','把距离调到4.1纳米']]){
    assert.ok(labCommand(phrase,key).error);
    assert.equal(labCommand(phrase,key).actions,undefined);
  }
});
