import test from 'node:test';
import assert from 'node:assert/strict';
import {units,unitFor} from '../desktop/classroom-units.js';
import {sourceText} from '../desktop/classroom-text.js';
import {findKnowledge,observations,teachingText,frapComparisonAnswer} from '../desktop/classroom-knowledge.js';
import {runFrapExperiment} from '../src/frap-experiment.js';
import {chapters,slideAt,slideFromRoute,slideRoute,slideIntent,sourceLabel,spokenSlideText} from '../desktop/course-slides.js';

test('FRAP tutor compares each curve at half its own recovery amplitude',()=>{
  function curve(mobileFraction,exchangeRate){
    const params={mobileFraction,exchangeRate};
    const result=runFrapExperiment(params,'decrease');
    return {name:'对照',...params,...result,end:+result.samples.at(-1).intensity.toFixed(2)};
  }
  const question='为什么这次曲线最后停得更低，是恢复变慢了吗？';
  const first=curve(80,100);
  assert.match(frapComparisonAnswer(question,curve(40,100),first),/强度 52.*在 36.*恢复没有变慢/s);
  assert.match(frapComparisonAnswer(question,curve(80,50),first),/长期平台也相同.*确实变慢/s);
  assert.match(frapComparisonAnswer(question,curve(0,100),first),/半恢复时间无定义/);
  const overlap='为什么两条曲线现在重合了？';
  assert.match(frapComparisonAnswer(overlap,curve(40,100),first,'recovery'),/曲线重合.*幅度是 64，这次是 32/s);
  assert.match(frapComparisonAnswer(overlap,curve(40,50),first,'recovery'),/不同时间穿过 50%/);
  assert.match(frapComparisonAnswer(overlap,curve(0,100),first,'recovery'),/半恢复时间无定义/);
});

test('student questions can draw on each lecture without opening the reader',()=>{
  for(const [question,chapter] of [['磷脂为什么能形成双层',2],['钠钾泵',3],['纺锤体',4],['活化能',5],['冈崎片段',6],['肌梭',11]]){
    const matches=findKnowledge(question);
    assert.ok(matches.some(s=>s.chapter===chapter && teachingText(s).length>15),question);
  }
  assert.deepEqual(findKnowledge('举个例子'),[]);
  assert.ok(!findKnowledge('交换速度').some(s=>s.chapter===11));
  for(const lab of ['frap','transport','diffusion','osmosis','mitosis','microscopy','fret-lab']){
    assert.equal(observations[lab].length,2);
  }
});

test('classroom routes use the requested editions and valid PDF ordinals',()=>{
  assert.deepEqual(Object.values(chapters).map(c=>c.pages),[102,111,63,68,135,161]);
  assert.equal(chapters[6].edition,'v2');
  for(const key of Object.keys(chapters)){
    assert.equal(units[key][0][0],1);
    assert.equal(sourceText[key].length,chapters[key].pages);
    assert.ok(units[key].every(([p],i)=>p<=chapters[key].pages && (!i || p>units[key][i-1][0])));
    for(let page=1;page<=chapters[key].pages;page++){
      assert.ok(unitFor(key,page)[2]);
      const slide=slideAt(+key,page);
      assert.deepEqual(slideFromRoute(slideRoute(slide)),slide);
    }
  }
  for(const route of ['slides/6/136','slides/1/1','slides/3/00','slides/3/66.5','slides/6/98/1']){
    assert.equal(slideFromRoute(route),null);
  }
});
test('energy questions and page references resolve in ordinary Mandarin and observed speech transcripts',()=>{
  for(const text of ['钠钾泵为什么需要 ATP？','那甲崩为什么需要 a d b','为什么需要能量？']){
    const intent=slideIntent(spokenSlideText(text,'transport',false),'transport');
    assert.equal(intent.kind,'pump');
    assert.equal(sourceLabel(intent.source),'第三章《细胞的结构与功能》第 66 页');
  }
  for(const text of ['打开那一页','打开那一眼','打开哪一点','帮我翻到刚才提到的那页'])assert.equal(slideIntent(spokenSlideText(text,'transport',true),'transport').kind,'open');
  assert.equal(spokenSlideText('打开哪一点','home',false),'打开哪一点');
  assert.equal(spokenSlideText('那甲苯为什么需要哎比比','transport',false),'钠钾泵为什么需要 ATP');
  assert.equal(spokenSlideText('那驾崩为什么需要哎逼','transport',false),'钠钾泵为什么需要 ATP');
  assert.equal(slideIntent('不要打开那一页','transport'),null);
  assert.equal(slideIntent('为什么需要能量？','home'),null);
  assert.equal(slideIntent('交叉互换发生在哪里？','home').source.page,30);
  assert.equal(slideIntent('蛋白质合成在哪一页','home').source.page,98);
  assert.equal(slideIntent('打开第六章第九十八页','home').source.page,98);
  assert.equal(slideIntent('第三章第十页','home').source.page,10);
  assert.equal(slideIntent('打开第六章第136页','home').kind,'range');
  assert.equal(slideIntent('打开第十一章','home').source.page,1);
  assert.equal(slideIntent('打开第十一章第一百六十一页','home').source.page,161);
  assert.equal(slideIntent('打开第11章第162页','home').kind,'range');
  assert.equal(sourceLabel(slideIntent('反射弧在哪一页？','home').source),'第十一章《动物的结构与功能》第 57 页');
});
