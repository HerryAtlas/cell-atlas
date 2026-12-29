// Run after the Vite build. Supply the portable HTML path as the first argument
// to repeat the entire suite in a fresh, offline browser context.
const assert = require('node:assert/strict');
const { mkdir, writeFile } = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const output = path.resolve(__dirname,'../browser-results/procedural');
const counts = [13,4,3,3,3,3,4,4,3,3,4,4,4,4];
const stages = {
  cell_06: [[23,'组装'],[50,'帽消退'],[65,'解聚'],[94,'解聚后']],
  cell_11: [[21,'第一轮'],[46,'第二轮'],[71,'第三轮'],[96,'第四轮']],
};
const desktop = {width:1360,height:860};
const phone = {width:390,height:844};
const reports = [];
const failures = [];
const twoFrames = page=>page.evaluate(()=>new Promise(resolve=>
  requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))));

// Read pixels from the WebGL canvas, never the animation controls or captions.
// When the drawing buffer is discarded at compositing time, decode a canvas-only
// screenshot in the browser, masking HTML labels that overlap the canvas.
async function pixels(page) {
  const canvas = page.locator('#stage canvas');
  await twoFrames(page);
  const keep = await canvas.evaluate(el=>{
    const gl = el.getContext('webgl2');
    if (!gl || gl.isContextLost() || !el.width || !el.height) throw Error('Missing WebGL2 surface');
    return gl.getContextAttributes().preserveDrawingBuffer;
  });
  const png = keep ? null : (await canvas.screenshot({
    style:'#stage > :not(canvas) { visibility:hidden !important }',
  })).toString('base64');
  const result = await canvas.evaluate(async(el, encoded)=>{
    const scratch = document.createElement('canvas');
    scratch.width=320;
    scratch.height=200;
    const ctx=scratch.getContext('2d');
    let image=el;
    if(encoded){
      image=new Image();
      image.src='data:image/png;base64,'+encoded;
      await image.decode();
    }
    ctx.drawImage(image,0,0,320,200);
    const data=ctx.getImageData(0,0,320,200).data;
    let bytes='';
    for(let i=0;i<data.length;i+=8192) bytes+=String.fromCharCode(...data.subarray(i,i+8192));
    return btoa(bytes);
  },png);
  return Buffer.from(result,'base64');
}

function changed(a,b,what,min=5) {
  let count=0;
  for (let i=0;i<a.length;i+=4) {
    if (Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])+Math.abs(a[i+3]-b[i+3])>12) count++;
  }
  assert.ok(count>=min,what+' changed only '+count+' sampled pixels');
  return count;
}

function checkImage(data) {
  let lit=0;
  const shades=new Set();
  for(let i=0;i<data.length;i+=4) {
    if (data[i+3]>10 && Math.max(data[i],data[i+1],data[i+2])>65) lit++;
    shades.add((data[i]>>3)*1024+(data[i+1]>>3)*32+(data[i+2]>>3));
  }
  assert.ok(lit>50 && shades.size>20,'Blank or flat canvas: '+lit+' lit pixels, '+shades.size+' shades');
  return lit;
}

async function select(page,id) {
  await page.selectOption('#models',id);
  await page.waitForFunction(id=>{
    const option = document.querySelector('#models').selectedOptions[0];
    return option.value===id && document.querySelector('#title').textContent===option.textContent &&
      document.querySelector('#status').textContent.includes('已载入') &&
      !document.querySelector('#parts').disabled;
  },id);
  assert.ok(await page.locator('#status').isVisible());
  assert.ok(await page.locator('#stage canvas').isVisible());
}

// Ignore controls and labels. At 100% the geometry is stationary, so a
// changed canvas can only come from the camera or an unintended selection.
async function expandedCamera(page, id, baseline, save) {
  const button=name=>page.getByRole('button',{name,exact:true}).click();
  const canvas=page.locator('#stage canvas');
  const box=await canvas.boundingBox();
  const x=box.x+box.width*.5, y=box.y+box.height*.5;
  const drag=async(button,dx,dy)=>{
    await page.mouse.move(x,y);
    await page.mouse.down({button});
    await page.mouse.move(x+dx,y+dy,{steps:3});
    await page.mouse.up({button});
    return pixels(page);
  };
  const expected=counts[Number(id.slice(-2))-1];
  const labels=page.locator('.part-link:visible,button.part-caption:visible');
  const count=await labels.count();
  assert.ok(count>=1 && count<=expected,'missing exploded labels for '+id);
  if(id==='cell_04' || id==='cell_02' || id==='cell_01'){
    assert.equal(count,expected);
    await button('聚焦'+({cell_04:'高尔基体',cell_02:'膜蛋白',cell_01:'细胞核'})[id]);
    const detail=await pixels(page);
    checkImage(detail);
    assert.equal(await page.locator('#isolate').getAttribute('aria-pressed'),'true');
    changed(detail,await drag('left',35,18),'inspection rotation',100);
    await button('返回展开图');
    assert.ok(changed(baseline,await pixels(page),'return',0)<30,'changed after return');
    assert.equal(await page.inputValue('#time'),'100');
  }
  if (id==='cell_02') {
    const names=()=>page.locator('.molecule-marks text:visible').allTextContents();
    for(const [label,expected] of [['磷脂分子',/来自内层/],['糖链',/形成糖脂/],['胆固醇',/四环骨架/]]){
      await button('聚焦'+label);
      assert.match(await page.locator('#note').innerText(),expected);
      if(label==='磷脂分子'){
        // The sidebar changes on click. The pins are projected on the next WebGL frame.
        await twoFrames(page);
        assert.deepEqual(await names(),['亲水头部','较直的尾链','弯折的尾链']);
        await save(id+'-lipid');
        const pin=page.locator('.molecule-marks circle').first();
        const before=await pin.getAttribute('cx');
        await drag('left',29,25);
        assert.notEqual(before,await pin.getAttribute('cx'),'pins must track orbit');
        await page.locator('#time').fill('25');
        checkImage(await pixels(page));
      }
      await button('返回展开图');
      assert.equal(await page.inputValue('#time'),'100');
      assert.ok(changed(baseline,await pixels(page),'return molecule',0)<30);
    }
    // Hit a head in each leaflet, an intact channel and its section, without
    // using the label links. These locations are relative to the camera frame.
    for(const [u,v,note] of [[.384,.238,/来自外层/],[.626,.856,/来自内层/],[.36,.50,/六个亚基/],[.46,.51,/局部剖面/]]){
      await page.mouse.dblclick(box.x+u*box.width,box.y+v*box.height);
      await twoFrames(page);
      assert.match(await page.locator('#note').innerText(),note);
      assert.equal(await page.locator('#isolate').getAttribute('aria-pressed'),'true');
      await button('返回展开图');
      assert.ok(changed(baseline,await pixels(page),'double-click return',0)<30);
    }
  }
  const turned=await drag('left',50,22);
  const rotate=changed(baseline,turned,'expanded rotation',50);
  await button('平移');
  const moved=await drag('left',43,-21);
  const pan=changed(turned,moved,'expanded pan',50);
  const shifted=await drag('right',-30,11);
  changed(moved,shifted,'right-button pan',50);
  await page.mouse.wheel(0,-210);
  await twoFrames(page);
  const enlarged=await pixels(page);
  changed(shifted,enlarged,'expanded zoom',50);
  assert.equal(await page.inputValue('#parts'),'','drag accidentally picked a structure');
  if (id==='cell_04') {
    const center=data=>{
      let sum=0, n=0;
      for(let i=0;i<data.length;i+=4) if(Math.max(data[i],data[i+1],data[i+2])>82) {
        sum+=(i/4)%320;
        n++;
      }
      return sum/n;
    };
    assert.ok(center(moved)-center(turned)>6,'expected rightward screen motion');
    await page.setViewportSize({...desktop,width:desktop.width-2});
    assert.ok(Math.abs(center(enlarged)-center(await pixels(page)))<3,'panel resize lost pan');
    await page.setViewportSize(desktop);
    await twoFrames(page);
    await save(id+'-free-view');
  }
  await button('回正');
  assert.equal(await page.inputValue('#time'),'100');
  assert.equal(await page.locator('#pause').innerText(),'重播');
  assert.equal(await page.getByRole('button',{name:'展开',exact:true}).getAttribute('aria-pressed'),'true');
  assert.ok(changed(baseline,await pixels(page),'home',0)<100,'home did not restore framing');
  await button('旋转');
  if(id==='cell_04'){
    await page.locator('#time').fill('68');
    await drag('left',39,13);
    await button('平移');
    await drag('left',33,-18);
    await page.mouse.wheel(0,-140);
    await twoFrames(page);
    await page.selectOption('#parts','Golgi_Apparatus');
    const before=await pixels(page);
    await button('单独查看');
    await drag('left',43,25);
    await page.selectOption('#parts','Lysosome');
    await button('返回展开图');
    assert.equal(await page.inputValue('#parts'),'Golgi_Apparatus');
    assert.equal(await page.inputValue('#time'),'68');
    assert.equal(await page.locator('#panView').getAttribute('aria-pressed'),'true');
    assert.ok(changed(before,await pixels(page),'restore partial assembly',0)<30,'lost previous free camera');
    await page.locator('#time').fill('100');
  }
  return {rotate, pan, labels:count};
}

async function inspect(page,id,index,save) {
  const button=name=>page.getByRole('button',{name,exact:true}).click();
  const time=page.locator('#time');
  const seek=async pct=>{
    await time.fill(String(pct));
    await page.waitForFunction(n=>document.querySelector('#time').value===String(n) &&
      document.querySelector('#pause').textContent===(n===100?'重播':'继续'),pct);
  };
  await select(page,id);
  const row={id,title:await page.locator('#title').innerText()};
  await button('复位');
  const base=await pixels(page);
  row.lit=checkImage(base);
  await save(id);
  const box=await page.locator('#stage canvas').boundingBox();
  const x=box.x+box.width*.5,y=box.y+box.height*.5;
  await page.mouse.move(x,y);
  await page.mouse.down();
  await page.mouse.move(x+88,y+31,{steps:4});
  await page.mouse.up();
  const orbit=await pixels(page);
  row.orbit=changed(base,orbit,'orbit',100);
  await page.mouse.wheel(0,-160);
  row.zoom=changed(orbit,await pixels(page),'zoom',50);
  await button('复位');

  // Pick real lit areas of the model, with no access to its object tree.
  const candidates=[];
  for(let py=4;py<197;py+=5) for(let px=4;px<317;px+=5) {
    const o=(py*320+px)*4;
    if(Math.max(base[o],base[o+1],base[o+2])>112) candidates.push([px,py]);
  }
  for(let k=0;k<28 && candidates.length;k++){
    const [px,py]=candidates[Math.floor(candidates.length*((0.5+k*.61803398875)%1))];
    await page.mouse.click(box.x+(px+.5)*box.width/320,box.y+(py+.5)*box.height/200);
    row.picked=await page.inputValue('#parts');
    if(row.picked) break;
  }
  assert.ok(row.picked,id+' should pick a visible part with a pointer');
  await button('复位');
  const whole=await page.locator('#note').innerText();
  const parts=await page.locator('#parts option').evaluateAll(items=>items.map(el=>el.value).filter(Boolean));
  assert.equal(parts.length,counts[index]);
  assert.equal(new Set(parts).size,parts.length);
  for(const part of parts){
    await page.selectOption('#parts',part);
    assert.equal(await page.inputValue('#parts'),part);
    const text=await page.locator('#note').innerText();
    assert.ok(text.length>5 && text!==whole,'No explanation for '+part);
    await button('局部放大');
    await button('单独查看');
    assert.equal(await page.locator('#isolate').getAttribute('aria-pressed'),'true');
    assert.ok(await page.locator('#visibility').isDisabled());
    await button('显示整体');
    await button('隐藏结构');
    assert.ok(await page.locator('#focus').isDisabled());
    await button('显示结构');
    assert.ok(await page.locator('#focus').isEnabled());
  }
  row.parts=parts.length;
  await button('复位');
  for(const name of ['展开','重新组合','过程演示']){
    await button(name);
    await seek(3);
    const early=await pixels(page);
    const demo=name==='过程演示';
    await seek(demo ? 36 : 100);
    const late=await pixels(page);
    row[name]=changed(early,late,name);
    if(name==='展开') {
      await save(id+'-expanded');
      row.freeView=await expandedCamera(page,id,late,save);
    }
    if(demo && stages[id]){
      for(const [pct,label] of stages[id]){
        await seek(pct);
        assert.equal(await page.locator('#process button[aria-current=step]').innerText(),label);
        if(id==='cell_11'){
          const panel=await page.locator('#process article').innerText();
          assert.match(panel,/沉淀富集/);
          assert.match(panel,pct===96 ? /最终上清液/ : /上清液 → 下一轮/);
        }
        await twoFrames(page);
        await save(id+'-'+pct);
      }
    }
    if(demo) await seek(100);
    await button('重播');
    await page.waitForFunction(()=>Number(document.querySelector('#time').value)>1 &&
      document.querySelector('#pause').textContent==='暂停');
    await button('暂停');
    const held=await time.inputValue();
    await page.waitForTimeout(130);
    assert.equal(await time.inputValue(),held,name+' did not stay paused');
  }
  return row;
}

async function exercise(browser,mode,url) {
  const offline=mode==='portable';
  const dir=path.join(output,mode);
  await mkdir(dir,{recursive:true});
  const context=await browser.newContext({viewport:desktop,offline,deviceScaleFactor:1});
  const page=await context.newPage();
  page.setDefaultTimeout(12000);
  const errors=new Set();
  const requests=new Set();
  const save=name=>page.screenshot({path:path.join(dir,name+'.png')});
  const error=message=>errors.add(message.slice(0,300));
  context.on('request',request=>{
    const address=request.url();
    if(!/^(?:https?|file):/i.test(address)) return;
    const pathName=decodeURIComponent(new URL(address).pathname);
    if (/\.(glb|gltf|blend|blend1)($|[?#])|\/draco[^/]*\.(wasm|js)$/i.test(pathName)) error('Old asset '+pathName);
    if (/^https?:/i.test(address)){
      requests.add(address);
      if(offline || new URL(address).origin!==new URL(url).origin) error('Network '+address);
    }
  });
  context.on('response',response=>{ if(response.status()>=400) error(response.status()+' '+response.url()); });
  page.on('pageerror',e=>error(e.message));
  page.on('console',message=>{ if(message.type()==='error') error(message.text()); });
  const rows=[];
  const report={mode,rows};
  reports.push(report);
  try{
    await page.goto(url,{waitUntil:'domcontentloaded'});
    await page.locator('#status').filter({hasText:'已载入'}).waitFor();
    assert.equal(await page.locator('#models option').count(),14);
    for(let index=0;index<counts.length;index++){
      const id='cell_'+String(index+1).padStart(2,'0');
      try{
        const row=await inspect(page,id,index,save);
        await page.setViewportSize(phone);
        await page.locator('#reset').click();
        await twoFrames(page);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile overflow');
        const rect=await page.locator('#stage canvas').boundingBox();
        assert.ok(rect.width>200 && rect.height>120,'mobile canvas collapsed');
        row.mobileLit=checkImage(await pixels(page));
        if(['cell_01','cell_02','cell_06','cell_11'].includes(id)) await save(id+'-mobile');
        rows.push(row);
        console.log(mode,JSON.stringify(row));
      } catch(e) {
        error(id+' '+e.message);
        console.error(mode,id,e.message.slice(0,350));
        await save(id+'-failed').catch(()=>{});
      } finally {
        await page.setViewportSize(desktop);
      }
    }
    assert.equal(rows.length,14);
    assert.equal(rows.reduce((n,row)=>n+row.parts,0),59);
  } catch(e) {
    error(e.message);
    await save('failure').catch(()=>{});
  } finally {
    await context.close();
    report.errors=[...errors];
    report.httpRequests=requests.size;
    for(const msg of errors) failures.push(mode+': '+msg);
  }
  if(!errors.size) console.log('PASS',mode,'14 models, 59 parts, 42 clips, mobile, HTTP resources:',requests.size);
}

(async()=>{
  const { serve }=await import('./server.mjs');
  const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE,headless:true});
  try{
    const { server,url }=await serve(path.resolve(__dirname,'../../docs'));
    try { await exercise(browser,'web',url+'/m.html'); }
    finally { await new Promise(done=>server.close(done)); }
    if(process.argv[2]) await exercise(browser,'portable',pathToFileURL(path.resolve(process.argv[2])).href);
    await writeFile(path.join(output,'report.json'),JSON.stringify(reports,null,2));
    assert.deepEqual(failures,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(String(e.stack).slice(0,2400));process.exitCode=1;});
