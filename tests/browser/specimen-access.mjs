// Check the two ways to reopen a model after the local server has stopped.
import assert from 'node:assert/strict';
import { catalog } from '../../src/specimens/catalog.ts';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { serve } from './server.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const docs = fileURLToPath(new URL('../../docs',import.meta.url));
assert.equal(catalog.length,14);
const browser = await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE});
const { server, url } = await serve(docs);
const stop = () => new Promise((done,fail)=>{
  server.close(error=>error ? fail(error) : done());
  server.closeIdleConnections();
});
const errors = [];
const context = await browser.newContext();
context.on('weberror',err=>errors.push(err.error().message));
async function loaded(page,id) {
  await page.waitForFunction(expected=>
    document.querySelector('#models')?.value===expected &&
    document.querySelector('#status').textContent.includes('已载入'),id);
}
// Use the canvas itself for equality. A viewport screenshot may include
// a fractional edge of the active preset just above the 3D surface.
async function expandedTouch(page) {
  await page.setViewportSize({width:390,height:844});
  await page.selectOption('#models','cell_04');
  await loaded(page,'cell_04');
  const button = name => page.getByRole('button',{name,exact:true}).click();
  await button('展开');
  await page.locator('#time').fill('68');
  const canvas=page.locator('#stage canvas');
  const picture=()=>canvas.evaluate(async el=>{
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    return el.toDataURL();
  });
  const initial=await picture();
  const box=await canvas.boundingBox();
  const point=(id,x,y)=>({id,x:box.x+box.width*x,y:box.y+box.height*y});
  const session=await page.context().newCDPSession(page);
  const touch=(type,...touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
  const swipe=async()=>{
    await touch('touchStart',point(1,.5,.5));
    await touch('touchMove',point(1,.64,.45));
    await touch('touchEnd');
    return picture();
  };
  await session.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  try {
    const rotated=await swipe();
    assert.ok(initial!==rotated,'single finger should orbit');
    await button('平移');
    const panned=await swipe();
    assert.ok(panned!==rotated,'single finger should pan');
    await touch('touchStart',point(1,.34,.5),point(2,.66,.5));
    await touch('touchMove',point(1,.27,.42),point(2,.77,.42));
    await touch('touchEnd');
    assert.ok(panned!==await picture(),'pinch should change magnification');
    assert.equal(await page.inputValue('#parts'),'');
    await button('回正');
    assert.equal(await page.inputValue('#time'),'68');
    assert.ok(initial===await picture(),'camera did not return to the initial frame');
    await page.locator('#time').fill('100');
    const open=await picture();
    await button('聚焦高尔基体');
    const focused=await picture();
    assert.ok(open!==focused && focused!==await swipe(),'could not orbit the Golgi');
    await button('返回展开图');
    assert.equal(await page.inputValue('#time'),'100');
    assert.ok(open===await picture(),'lost mobile framing');
    console.log('PASS expanded touch rotation, pan, pinch and home at 68%, focus and return at 100%');
  } finally {
    await session.send('Emulation.setTouchEmulationEnabled',{enabled:false});
    await session.detach();
  }
}
async function gallery(page) {
  await page.locator('#browse').click();
  await page.waitForFunction(()=>Array.from(document.querySelectorAll('#tiles img'))
    .filter(img=>img.naturalWidth>0).length===14);
  await page.locator('#dismiss').click();
  for (const {id} of catalog) {
    await page.selectOption('#models',id);
    await loaded(page,id);
    const current = new URL(page.url());
    const implicitFirst = current.protocol==='file:' && id==='cell_01' && !current.hash;
    if (!implicitFirst) assert.equal(current.hash,'#'+id.slice(-2));
  }
}
try {
  const first = await context.newPage();
  const old = url+'/specimen.html?id=cell_06';
  const short = url+'/m.html#06';
  await first.goto(old);
  await loaded(first,'cell_06');
  assert.equal(first.url(),short);
  await first.locator('#cacheState').filter({hasText:'可离线重开'}).waitFor();
  await first.locator('#next').click();
  await loaded(first,'cell_07');
  await first.goBack();
  await loaded(first,'cell_06');
  await first.close();
  await stop();
  const reopened = await context.newPage();
  for (const link of [old, short]) {
    await reopened.goto('about:blank');
    const response = await reopened.goto(link);
    assert.ok(response.fromServiceWorker());
    await loaded(reopened,'cell_06');
    assert.equal(reopened.url(),short);
  }
  await gallery(reopened);
  await reopened.reload();
  await loaded(reopened,'cell_14');
  await expandedTouch(reopened);
  await reopened.close();
  console.log('PASS old and short links, back, closed tab + stopped server, 14 cached models, refresh');
  if (process.argv[2]) {
    const local = await context.newPage();
    const requests = [];
    local.on('request',r=>{ if(/^https?:/.test(r.url())) requests.push(r.url()); });
    await context.setOffline(true);
    await local.goto(pathToFileURL(resolve(process.argv[2])).href);
    await loaded(local,'cell_01');
    await gallery(local);
    await expandedTouch(local);
    assert.deepEqual(requests,[]);
    console.log('PASS portable file, 14 models without network requests');
  }
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
  if (server.listening) await stop();
}
