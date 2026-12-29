// Run against the local VoiceDock host. No microphone, external tutor or stored student session.
import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {labSteps} from '../../src/experiment-steps.js';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE});
const origin=process.env.DOCK_TEST_ORIGIN || 'http://127.0.0.1:18764';
const out='tests/browser-results/procedures';
const errors=[];
try {
  await mkdir(out,{recursive:true});
  const page=await browser.newPage({viewport:{width:1440,height:940},reducedMotion:'reduce'});
  page.setDefaultTimeout(12000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  await page.route('**/ask',route=>{errors.push('unexpected remote question');return route.abort()});
  await page.goto(origin+'/#labs');
  const cards=page.locator('#hubLabs a.lesson');
  await cards.first().waitFor();
  const routes=await cards.evaluateAll(links=>links.map(l=>l.hash.slice(1)));
  assert.equal(routes.length,7);
  const goto=async id=>{await page.goto(origin+'/#'+id)};
  const change=async (id,x)=>page.locator('#'+id).fill(String(x));
  const click=async id=>page.locator('#'+id).click();
  const result=()=>page.locator('#measureResult').innerText();
  const question=async text=>{
    const box=page.locator('#question');
    const answers=page.locator('#thread [data-speaker=jarvis]');
    const n=await answers.count();
    await box.fill(text);await box.press('Enter');
    await answers.nth(n).waitFor();
    return answers.nth(n).innerText();
  };
  for(const key of [...routes,'frap-guide']) {
    if(key==='frap-guide') await goto(key);
    else {await goto('labs');await page.locator('#hubLabs [href="#'+key+'"]').click();}
    const lesson=['frap-guide','transport'].includes(key);
    const container=lesson?page.frameLocator('#course'):page;
    const steps=container.locator('.lab-procedure:visible');
    await steps.waitFor();
    if(lesson) await container.locator('#cmLesson [data-stage="2"]').click();
    const content=steps.locator('ol li span');
    await content.first().waitFor();
    assert.deepEqual(await content.allTextContents(),labSteps[key].map(step=>step[1]));
    const inputs=container.locator('input:visible');
    const values=()=>inputs.evaluateAll(nodes=>nodes.map(n=>[n.value,n.checked]));
    const before=await values();
    const historyRows=container.locator(lesson?'tr[data-record]':key==='frap'?'#curves button':'#measureReference');
    const records=await historyRows.allTextContents();
    await steps.locator('summary').click();
    assert.equal(await content.first().isVisible(),false);
    await steps.locator('summary').click();
    const text=await question('这个实验怎么做？');
    for(const [,body] of labSteps[key]) assert.ok(text.includes(body),text);
    assert.ok((await question('第三步怎么做？')).includes(labSteps[key][2][1]));
    assert.deepEqual(await values(),before);
    assert.deepEqual(await historyRows.allTextContents(),records,'a guidance request performed an experiment');
    if (key==='microscopy') {
      assert.ok((await question('请讲一下实验流程')).includes(labSteps[key][0][1]));
    }
    if(lesson) {
      const f=container;
      await f.locator('[data-prediction]').first().click();
      const bounds=await f.locator('#modelStage').boundingBox(), panel=await f.locator('#cmLesson').boundingBox();
      assert.ok(bounds.x+bounds.width<=panel.x+1,'lesson covered the model');
      const params=f.locator(key==='transport'?'#lsnAtp':'#lsnMobileFraction');
      for(const value of key==='transport'?[100,0]:[80,40]){
        await params.fill(String(value));
        await f.locator('[data-act="run-experiment"]').click();
        await f.locator('.cm-lsn-result').waitFor();
        const readout=await f.locator('.cm-lsn-result strong').first().innerText();
        const expected=({0:0,100:78,80:84,40:52})[value];
        assert.equal(Number(readout.match(/\d+/)?.[0]),expected);
        console.log(key,value,readout);
      }
      await steps.scrollIntoViewIfNeeded();
    } else if(key==='frap') {
      await page.locator('#curves button').first().click();
      await change('fraction',40);
      await page.locator('#experiment button').click();
      await page.locator('[data-frap-mode=recovery]').first().click();
      const nums=await page.locator('#prevPlateau,#plateau,#prevHalf,#half').allTextContents();
      assert.deepEqual(nums,['84','3.47','52','3.47']);
      console.log(key,nums.join(' / '));
    } else {
      const [a,b,checkA,checkB]={
        mitosis:[1,2,/4/,/8/],microscopy:[0,2,/4\.50.*815/,/0\.45.*8/],
        osmosis:[200,400,/1\.38/,/0\.81/],diffusion:[8,2,/^3 .*净流入/,/^3 .*净流出/],'fret-lab':[5,6,/50.0%/,/25.1%/],
      }[key];
      if(key==='mitosis'){
        await change('measureExtra',4); await change('measureInput',0);
        assert.equal(await page.locator('#measureValue').innerText(),'前期');
        await click('phaseNext');
      } else {
        if(key==='osmosis')assert.match(await result(),/^1.00 倍/);
        await change('measureInput',a);
      }
      await click('measurePin');
      const control=await result();assert.match(control,checkA);
      if(key==='mitosis')await click('phaseNext');else await change('measureInput',b);
      if(key==='microscopy'){await change('measureExtra',3);await change('measureExtra',0);}
      assert.match(await result(),checkB);
      console.log(key,control,'→',await result());
    }
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:out+'/'+key+'.png'});
    if(key==='diffusion') {
      await change('measureInput',5);
      assert.match(await result(),/^0 .*无净通量/);
      console.log('equal concentrations',await result());
    } else if(key==='mitosis') {
      await click('phaseNext'); await click('phaseNext');
      assert.match(await result(),/每个子细胞 4 条/);
      console.log('division',await result());
    } else if(key==='fret-lab') {
      await change('measureInput',5);assert.equal(await result(),'50.0%');
      await change('measureInput',4);assert.equal(await result(),'79.2%');
      console.log('4 nm',await result());
    }
    assert.deepEqual(errors,[]);
  }
  await page.setViewportSize({width:390,height:844});
  await goto('microscopy');
  await page.locator('#measureProcedure li').first().waitFor();
  await page.screenshot({path:out+'/narrow.png'});
  assert.ok(await page.locator('#measureProcedure').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  assert.deepEqual(errors,[]);
  await page.setViewportSize({width:550,height:605});
  await page.goto(origin+'/docs/m.html#08/3');
  await page.locator('#procedure button[aria-current=step] b').filter({hasText:'辨 tRNA'}).waitFor();
  await page.locator('#stage canvas').waitFor();
  await page.screenshot({path:out+'/live-step-08.png'});
  assert.deepEqual(errors,[]);
  console.log('PASS 7 benches + FRAP lesson, local answers, controls, readings and narrow view');
} finally {if(errors.length)console.log(errors);await browser.close();}
