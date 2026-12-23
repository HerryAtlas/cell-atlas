// Render small navigation previews from the current native Three.js models.
const { chromium }=require(process.env.PLAYWRIGHT_MODULE || require.resolve('playwright',{paths:[__dirname+'/../../tests/browser']}));
const { writeFile }=require('node:fs/promises');
const path=require('node:path');

(async()=>{
  const root=path.resolve(__dirname,'../..');
  const {serve}=await import('../../tests/browser/server.mjs');
  const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE,headless:true});
  const {server,url}=await serve(path.join(root,'docs'));
  try {
    const page=await browser.newPage({viewport:{width:1200,height:860},reducedMotion:'reduce'});
    await page.goto(url+'/m.html');
    await page.addStyleTag({content:'#stage {width:720px;height:540px}'});
    await page.locator('#status').filter({hasText:'已载入'}).waitFor();
    const ids=await page.locator('#models option').evaluateAll(options=>options.map(o=>o.value));
    if(ids.length!==14) throw Error('Expected 14 models');
    await page.evaluate(count=>{
      const strip=document.createElement('canvas');
      strip.hidden=true; strip.id='thumbnails'; strip.width=count*288; strip.height=216;
      document.body.append(strip);
    },ids.length);
    for (const [i,id] of ids.entries()) {
      await page.selectOption('#models',id);
      await page.waitForFunction(no=>document.getElementById('counter').textContent.startsWith(no) &&
        document.getElementById('status').textContent.includes('已载入'),id.slice(-2));
      await page.click('#reset');
      if (id==='cell_11') await page.getByRole('button',{name:'45°',exact:true}).click();
      await page.locator('#stage canvas').evaluate(async (canvas,i)=>{
        await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
        const ctx=document.getElementById('thumbnails').getContext('2d');
        ctx.imageSmoothingQuality='high';
        ctx.drawImage(canvas,i*288,0,288,216);
      },i);
    }
    const encoded=await page.locator('#thumbnails').evaluate(c=>c.toDataURL('image/jpeg',.9).split(',')[1]);
    await writeFile(path.join(root,'demo/model-previews.jpg'),Buffer.from(encoded,'base64'));
    console.log('Rendered',ids.length,'native previews');
  }finally{await browser.close();await new Promise(done=>server.close(done));}
})().catch(e=>{console.error(String(e.stack).slice(0,500));process.exitCode=1});
