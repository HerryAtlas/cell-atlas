import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {mkdir,readFile} from 'node:fs/promises';
import {serve} from './server.mjs';
import {MODEL_SPECS} from '../../src/model-catalog.js';
import {observationSteps} from '../../src/observation-steps.js';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE});
const {server,url}=await serve('docs');
const out='tests/browser-results/procedures';
const offline=pathToFileURL(process.argv[2]||'dist/Cell Atlas 模型馆.html').href;
const errors=[];
try {
  await mkdir(out,{recursive:true});
  for (const mode of ['web','offline','classroom']) {
    const gallery=mode!=='classroom';
    const file=mode==='offline';
    const page=await browser.newPage({viewport:file?{width:390,height:844}:{width:1440,height:920},hasTouch:file,offline:file,reducedMotion:'reduce',serviceWorkers:'block'});
    page.setDefaultTimeout(12000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(file && /^https?:/.test(r.url()))errors.push(r.url())});
    await page.goto(file?offline+'#01':url+(gallery?'/m.html#01':'/models.html'));
    const root=page.locator(gallery?'#procedure':'#cmProcedure');
    const tap=async loc=>file?await loc.tap():await loc.click();
    let checks=0, stills=0, angles=0;
    const rendered=async()=>page.locator('#stage canvas').evaluate(async c=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))));
      return c.toDataURL();
    });
    for(const [i,spec] of MODEL_SPECS.entries()){
      const {rows,frames}=observationSteps(spec.id);
      if(i){
        if(gallery)await page.selectOption('#models','cell_'+spec.no);
        else await page.locator('[data-model="'+spec.id+'"]').click();
      }
      await root.locator('summary').waitFor();
      await page.waitForFunction(([sel,title])=>document.querySelector(sel+' li b')?.textContent===title,[gallery?'#procedure':'#cmProcedure',rows[0][0]]);
      if(!await root.locator('details').evaluate(e=>e.open))await tap(root.locator('summary'));
      const labels=root.locator('li span');
      await labels.first().waitFor();
      assert.deepEqual(await labels.allTextContents(),rows.map(row=>row[1]));
      assert.ok(await root.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
      checks++;
      if(gallery && [0,12].includes(i)) {
        const [download]=await Promise.all([
          page.waitForEvent('download'),
          (async()=>{await tap(page.locator('#files summary'));await tap(page.locator('#downloads button').filter({hasText:/保存(观察|实验)流程/}));})()
        ]);
        const data=await readFile(await download.path(),'utf8');
        assert.match(download.suggestedFilename(),/\.txt$/);
        for(const [title,body] of rows)assert.ok(data.includes(title)&&data.includes(body));
      }
      if(gallery && frames) {
        const timed=root.locator('button');
        assert.equal(await timed.count(),4);
        for(const [index,[,time]] of frames.entries()) {
          await tap(timed.nth(index));
          const duration=spec.no==='06'?16:spec.no==='11'?24:8;
          assert.equal(await page.locator('#time').inputValue(),String(Math.round(time/duration*100)));
          assert.equal(await timed.nth(index).getAttribute('aria-current'),'step');
          assert.equal(await page.locator('#pause').innerText(),'继续');
          if(file) {
            const captions=page.locator('#clipText');
            assert.equal(await captions.isVisible(),true);
            assert.ok((await captions.innerText()).includes(rows[index][1]));
            const rect=await captions.boundingBox();
            assert.ok(rect.y>=0 && rect.y+rect.height<844,'caption outside display');
          }
          stills++;
          if(!file && ((spec.no==='13'&&index===1)||(spec.no==='11'&&index===2)||(spec.no==='14'&&index===3))){
            await page.screenshot({path:out+'/model-'+spec.no+'.png'});
          }
        }
        await page.locator('#time').fill('0');
        assert.equal(await timed.first().getAttribute('aria-current'),'step');
        await tap(page.locator('#pause'));
        await page.waitForFunction(()=>Number(document.getElementById('time').value)>0);
        await tap(page.locator('#reset'));
        assert.ok(!await page.locator('#clipText').isVisible());
        assert.equal(await root.locator('[aria-current=step]').count(),0);
        if(file && spec.no==='13') {
          await tap(timed.nth(2));
          await page.screenshot({path:out+'/offline.png',fullPage:true});
        }
      } else if(gallery) {
        const steps=root.locator('button');
        assert.equal(await steps.count(),4);
        const initial=await rendered();
        const poses=new Set();
        for(const [index,[label,body]] of rows.entries()){
          await tap(steps.nth(index));
          const pixels=await rendered();
          poses.add(pixels);
          const active=root.locator('button[aria-current=step]');
          assert.equal(await active.locator('b').innerText(),label);
          const cap=page.locator('#clipText');
          if(file) {
            assert.equal(await cap.isVisible(),true);
            assert.ok((await cap.innerText()).includes(body));
          }
          assert.equal(await page.locator('#backToAssembly').innerText(),'返回原视角');
          angles++;
          if(!file || (i===7 && index===2)){
            await page.screenshot({path:out+'/'+mode+'-look-'+spec.no+'-'+(index+1)+'.png'});
          }
        }
        assert.equal(poses.size,4,'duplicate camera presets in '+spec.id);
        await tap(page.locator('#backToAssembly'));
        assert.ok(initial===await rendered(),'did not restore the original camera in '+spec.id);
        assert.equal(await root.locator('button[aria-current=step]').count(),0);
        if(spec.no==='08'){
          await tap(page.getByRole('button',{name:'展开',exact:true}));
          await page.locator('#time').fill('68');
          await tap(page.locator('#panView'));
          const prev=await rendered();
          await tap(steps.nth(2));
          await tap(page.locator('#backToAssembly'));
          assert.equal(await page.locator('#time').inputValue(),'68');
          assert.equal(await page.locator('#panView').getAttribute('aria-pressed'),'true');
          assert.ok(prev===await rendered(),'expanded ribosome framing changed');
        }
      } else if(!gallery && spec.no==='10') {
        await root.scrollIntoViewIfNeeded();
        await page.screenshot({path:out+'/classroom.png'});
      }
      await tap(root.locator('summary'));
      assert.equal(await labels.first().isVisible(),false);
      assert.deepEqual(errors,[]);
    }
    if(gallery) {
      const base=file?offline:url+'/m.html';
      const active=root.locator('button[aria-current=step] b');
      await page.setViewportSize({width:550,height:605});
      await page.goto(base+'#08/3');
      await active.filter({hasText:'辨 tRNA'}).waitFor();
      await page.reload();
      await active.filter({hasText:'辨 tRNA'}).waitFor();
      assert.equal(await page.locator('#backToAssembly').innerText(),'返回原视角');
      await rendered();
      await page.screenshot({path:out+'/'+mode+'-step-link.png'});
      await page.goto(base+'#13/2');
      await active.filter({hasText:'局部漂白'}).waitFor();
      assert.equal(await page.locator('#time').inputValue(),'27');
      assert.equal(await page.locator('#pause').innerText(),'继续');
      await page.goto(base+'#02/2');
      await active.filter({hasText:'看尾链'}).waitFor();
      assert.deepEqual(errors,[]);
    }
    console.log(mode,'PASS',checks,'guides',stills,'stills',angles,'views');
    await page.close();
  }
} finally {if(errors.length)console.log(errors);await browser.close();server.close();}
