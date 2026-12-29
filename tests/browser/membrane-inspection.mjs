// Exercise exactly the same four comparisons in the gallery, in a disconnected
// copy of the single HTML file, and in the lesson's dissection dialog.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { serve } from './server.mjs';
const { chromium }=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root=fileURLToPath(new URL('../../',import.meta.url));
const dest=path.join(root,'tests/browser-results/membrane');
const portable=pathToFileURL(path.resolve(process.argv[2]||path.join(root,'dist/Cell Atlas 模型馆.html'))).href;
const tests=[
  ['磷脂分子','外层','内层',/来自外层/,/来自内层/],
  ['膜蛋白','完整','剖面',/六个亚基/,/局部剖面/],
  ['糖链','糖蛋白','糖脂',/形成糖蛋白/,/形成糖脂/],
  ['胆固醇','外层','内层',/外层的胆固醇/,/内层的胆固醇/],
];
const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE,headless:true});
const {server,url}=await serve(path.join(root,'docs'));
await mkdir(dest,{recursive:true});
const errors=[];
try{
  for(const mode of ['web','portable','classroom']){
    const classroom=mode==='classroom';
    const touch=mode==='portable';
    const page=await browser.newPage({viewport:touch?{width:390,height:844}:classroom?{width:1360,height:860}:{width:550,height:605},
      hasTouch:touch,offline:touch,deviceScaleFactor:1,serviceWorkers:'block'});
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300));});
    page.on('request',r=>{if(touch && /^https?:/.test(r.url()))errors.push(r.url());});
    page.setDefaultTimeout(9500);
    await page.goto(classroom ? url+'/models.html?model=membrane-mosaic&dissect=1' :
      (touch?portable:url+'/m.html')+'#02');
    const area=page.locator(classroom?'.ca-dissection':'#viewer');
    const stage=area.locator(classroom?'.cad-stage':'#stage');
    const frame=stage.locator('canvas');
    const progress=area.locator(classroom?'.cad-scrub input':'#time');
    const strip=stage.getByRole('group',{name:'对照观察'});
    const text=page.locator(classroom?'.cad-caption p':'#note');
    const wait=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));
    const click=async (name,base=area)=>{
      const button=base.getByRole('button',{name,exact:true});
      if(touch)await button.tap();else await button.click();
      await wait();
    };
    const shot=async name=>area.screenshot({path:path.join(dest,mode+'-'+name+'.png')});
    const marks=()=>stage.locator('.molecule-marks text:visible').allTextContents();
    const pixels=async()=>{await wait();return frame.evaluate(c=>c.toDataURL())};
    await click('展开');
    await progress.fill('100');await wait();
    const baseline=await pixels();
    for (const [id,[name,a,b,first,second]] of tests.entries()){
      if(classroom)await click(name,area.locator('.cad-parts'));
      else await click('聚焦'+name);
      await strip.waitFor();
      const savedA=await strip.getByRole('button',{name:a,exact:true}).getAttribute('aria-pressed')==='true';
      await click(a,strip);
      assert.match(await text.innerText(),first);
      await shot(id+'a');
      const before=await pixels();
      await click(b,strip);
      assert.match(await text.innerText(),second);
      assert.equal(await strip.getByRole('button',{name:b,exact:true}).getAttribute('aria-pressed'),'true');
      await shot(id+'b');
      if(!classroom)assert.ok(before!==await pixels(),name+' comparison did not change the geometry');
      await click(a,strip);
      if(!classroom)assert.ok(before===await pixels(),name+' did not return to the same molecule');
      const labels=await marks();
      assert.ok(labels.length>0,name+' has no landmarks');
      const r=await stage.boundingBox(), switchBox=await strip.boundingBox();
      assert.ok(switchBox.x>=r.x && switchBox.x+switchBox.width<=r.x+r.width+1);
      if(!classroom){
        const back=await area.locator('#backToAssembly').boundingBox();
        assert.ok(back.x+back.width<switchBox.x,'switch overlaps return');
        if(id===0){
          await click('俯视');
          assert.deepEqual(await marks(),['亲水头部']);
          await click('正视');
          assert.deepEqual(await marks(),['亲水头部','较直的尾链','弯折的尾链']);
        }
        if(id===1){
          await click('正视');
          assert.deepEqual(await marks(),['通道亚基']);
          await click('俯视');assert.ok((await marks()).includes('孔口'));
          await shot('pore');
          await click('剖面',strip);await click('背面');
          assert.ok(!(await marks()).includes('亲水孔道'));
          await click('正视');assert.ok((await marks()).includes('亲水孔道'));
        }
        const {x,y,width,height}=await frame.boundingBox();
        await page.mouse.move(x+width*.52,y+height*.51);
        await page.mouse.down();await page.mouse.move(x+width*.58,y+height*.55,{steps:4});await page.mouse.up();
        await page.mouse.wheel(0,-80);await wait();
        const current=await strip.locator('button[aria-pressed="true"]').textContent();
        const custom=await pixels();
        await click(current===a?b:a,strip);await click(current,strip);
        assert.ok(custom===await pixels(),name+' lost the rotated and zoomed view');
      }
      await click('返回展开图');
      assert.equal(await strip.isVisible(),false);
      assert.equal(await progress.inputValue(),'100');
      if(!classroom)assert.ok(baseline===await pixels(),'comparison changed the expanded camera');
      console.log(mode,name,'PASS',savedA?a:b);
    }
    if(!classroom) {
      await click('聚焦膜蛋白'); await click('完整',strip);
      await page.selectOption('#models','cell_04');
      await page.locator('#title').filter({hasText:'内膜系统'}).waitFor();
      assert.equal(await stage.locator('.membrane-compare,.molecule-marks').count(),0);
    }
    await page.close();
  }
  assert.deepEqual(errors,[]);
  console.log('PASS 12 molecule comparisons, occlusion, camera, offline and classroom');
}finally{
  await browser.close();await new Promise(resolve=>server.close(resolve));
}
