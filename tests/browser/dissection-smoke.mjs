import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { MODEL_SPECS } from '../../src/model-catalog.js';
import { serve } from './server.mjs';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const {server, url} = await serve(fileURLToPath(new URL('../../docs/', import.meta.url)));
const browser = await chromium.launch({executablePath: process.env.BROWSER_EXECUTABLE, headless:true});
try {
  const page = await browser.newPage({viewport:{width:1440,height:900}});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto((process.env.ATLAS_MODELS_URL || url + '/models.html') + '?model=prokaryote-eukaryote');
  const click = selector => page.locator(selector).click();
  const dialog = page.locator('.ca-dissection');
  const part = dialog.locator('.cad-parts button');
  const stage = dialog.locator('.cad-stage');
  const motion = name => dialog.locator('.cad-motion').getByRole('button',{name,exact:true});
  const back = dialog.getByRole('button',{name:'返回展开图',exact:true});
  const scrub = dialog.locator('.cad-scrub input');
  const picture = async () => {
    // Locator screenshots may round a fractional origin outward and include
    // the pressed toolbar border above the canvas. Compare only interior pixels.
    const box = await stage.locator('canvas').boundingBox();
    return page.screenshot({clip:{x:Math.ceil(box.x)+1,y:Math.ceil(box.y)+1,
      width:Math.floor(box.width)-3,height:Math.floor(box.height)-3}});
  };
  const assertExpanded = async percent => {
    assert.equal(await dialog.getByRole('button',{name:'展开',exact:true}).getAttribute('aria-pressed'),'true');
    assert.equal(await scrub.inputValue(),String(percent));
  };
  async function dragStage(button) {
    const box = await stage.boundingBox();
    const x = box.x + box.width*.5, y = box.y + box.height*.5;
    await page.mouse.move(x,y);
    await page.mouse.down({button});
    await page.mouse.move(x+58,y-31,{steps:4});
    await page.mouse.up({button});
  }
  for (const [index, spec] of MODEL_SPECS.entries()) {
    if (index) await click('[data-model="' + spec.id + '"]');
    await click('.cm-dissect-open');
    assert.equal(await dialog.locator('h2').textContent(), spec.title);
    assert.ok(await part.count() >= 3);
    if (!index) {
      assert.equal(await part.count(), 7);
      if (process.env.ATLAS_PLATE_IMAGE) await dialog.screenshot({path:process.env.ATLAS_PLATE_IMAGE});
      await dialog.getByRole('button',{name:'原核细胞',exact:true}).click();
      const bacterium = await part.allTextContents();
      assert.deepEqual(new Set(bacterium), new Set(['荚膜与细胞壁','细胞膜','菌毛','拟核 DNA','70S 核糖体','鞭毛']));
      for (const piece of await part.all()) {
        await piece.click();
        assert.equal(await dialog.locator('.cad-caption h3').textContent(), await piece.textContent());
      }
      await dialog.getByRole('button',{name:'真核细胞',exact:true}).click();
      await page.waitForFunction(() => Number(document.querySelector('.cad-scrub input').value)>0 && Number(document.querySelector('.cad-scrub input').value)<100);
      await page.waitForFunction(() => document.querySelector('.cad-scrub input').value==='100');
      if (process.env.ATLAS_EXPLODED_IMAGE) await dialog.screenshot({path:process.env.ATLAS_EXPLODED_IMAGE});
      // Work on stationary geometry so that the animation cannot pass a
      // camera test merely by moving its own parts between screenshots.
      await scrub.fill('64');
      const base = await picture();
      await dragStage('left');
      const turned = await picture();
      assert.ok(!base.equals(turned),'rotation did not move the expanded model');
      await dragStage('right');
      const offset = await picture();
      assert.ok(!turned.equals(offset),'right drag did not pan the expanded model');
      await page.mouse.wheel(0,-240);
      const zoomed = await picture();
      assert.ok(!offset.equals(zoomed),'wheel did not zoom the expanded model');
      await motion('平移').click();
      await dragStage('left');
      const overview = await picture();
      assert.ok(!zoomed.equals(overview),'drag in pan mode did not move the model');
      await assertExpanded(64);
      await part.nth(2).click();
      await motion('回正').click();
      await motion('旋转').click();
      await dragStage('left');
      await part.nth(3).click();
      await back.click();
      await assertExpanded(64);
      assert.equal(await back.isVisible(),false);
      assert.equal(await motion('平移').getAttribute('aria-pressed'),'true');
      assert.ok(overview.equals(await picture()),'return should restore the same exploded frame');
      await motion('回正').click();
      await assertExpanded(64);
      await motion('旋转').click();
      await scrub.fill('100');
      const bounds = await stage.boundingBox();
      await stage.click({position:{x:bounds.width*.578,y:bounds.height*.366}});
      assert.match(await dialog.locator('.cad-caption h3').textContent(),/细胞核/);
    }
    if (spec.id === 'membrane-mosaic') {
      assert.deepEqual(await part.allTextContents(), ['磷脂分子','膜蛋白','胆固醇','糖链']);
      await dialog.getByRole('button',{name:'展开',exact:true}).click();
      assert.match(await dialog.locator('.cad-caption p').textContent(),/外侧叶层上移/);
      await scrub.fill('100');
      const initial=await picture();
      await part.first().click();
      assert.deepEqual(await stage.locator('.molecule-marks text:visible').allTextContents(),['亲水头部','较直的尾链','弯折的尾链']);
      assert.match(await dialog.locator('.cad-caption p').textContent(),/来自外层/);
      await dragStage('left');
      await back.click();
      assert.ok(initial.equals(await picture()),'membrane camera after single lipid');
      await assertExpanded(100);
      for (const piece of await part.all()) {
        await piece.click();
        assert.equal(await dialog.locator('.cad-caption h3').textContent(), await piece.textContent());
      }
    }
    await part.nth(1).click();
    assert.equal(await part.nth(1).textContent(), await dialog.locator('.cad-caption h3').textContent());
    assert.ok((await dialog.locator('.cad-caption p').textContent()).length > 8);
    await dialog.getByRole('button',{name:'展开',exact:true}).click();
    if (spec.id === 'endomembrane') {
      await dragStage('left');
      const before = await picture();
      await dialog.getByRole('button',{name:'单件',exact:true}).click();
      await motion('回正').click();
      await back.click();
      assert.ok(before.equals(await picture()),'static dissection should restore the same frame');
    }
    await dialog.getByRole('button',{name:'侧视',exact:true}).click();
    assert.equal(await dialog.getByRole('button',{name:'侧视',exact:true}).getAttribute('aria-pressed'),'true');
    await dialog.getByRole('button',{name:'整体',exact:true}).click();
    await click('.cad-close');
    assert.equal(await dialog.isVisible(), false);
    console.log(spec.id, 'OK');
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto((process.env.ATLAS_MODELS_URL || url + '/models.html') + '?focus=eukaryote&dissect=1');
  await part.first().waitFor();
  assert.equal(await part.count(), 7);
  await dialog.locator('.cad-parts').getByRole('button',{name:'溶酶体',exact:true}).click();
  assert.match(await dialog.locator('.cad-caption h3').textContent(),/溶酶体/);
  assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth+1));
  await page.keyboard.press('Escape');
  assert.equal(await dialog.isVisible(),false);
  await page.goto((process.env.ATLAS_MODELS_URL || url + '/models.html') + '?model=membrane-mosaic&dissect=1');
  await dialog.getByRole('button',{name:'展开',exact:true}).click();
  await scrub.fill('82');
  await motion('平移').click();
  const box = await stage.boundingBox();
  const point = (id,x,y) => ({id,x:box.x+box.width*x,y:box.y+box.height*y});
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  const touch = (type,...touchPoints) => session.send('Input.dispatchTouchEvent',{type,touchPoints});
  const initial = await picture();
  await touch('touchStart',point(1,.46,.55));
  await touch('touchMove',point(1,.59,.42));
  await touch('touchEnd');
  const panned = await picture();
  assert.ok(!initial.equals(panned),'single touch did not pan');
  await touch('touchStart',point(1,.39,.5),point(2,.61,.5));
  await touch('touchMove',point(1,.27,.45),point(2,.81,.45));
  await touch('touchEnd');
  assert.ok(!panned.equals(await picture()),'two-finger gesture did not change the view');
  await assertExpanded(82);
  await session.send('Emulation.setTouchEmulationEnabled',{enabled:false});
  await session.detach();
  await motion('回正').click();
  await assertExpanded(82);
  await dialog.locator('.cad-parts').getByRole('button',{name:'胆固醇',exact:true}).click();
  assert.match(await dialog.locator('.cad-caption p').textContent(),/尾链之间/);
  assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth+1));
  await back.click();
  await assertExpanded(82);
  if (process.env.ATLAS_MODELS_URL) {
    await page.setViewportSize({width:1440,height:900});
    await page.goto(new URL(process.env.ATLAS_MODELS_URL).origin + '/#models/eukaryote');
    const frame = page.frameLocator('#course');
    await frame.locator('.cm-dissect-open').click();
    await frame.locator('.cad-parts').getByRole('button',{name:'线粒体', exact:true}).click();
    const guide = page.locator('#structureGuide');
    await guide.waitFor();
    assert.equal(await guide.locator('h3').textContent(),'线粒体');
    assert.match(await guide.locator('p').textContent(),/内膜折叠成嵴/);
    await frame.locator('.cad-close').click();
    assert.notEqual(await guide.locator('h3').textContent(),'线粒体');
    console.log('embedded model and Jarvis structure guide OK');
  }
  assert.deepEqual(errors, []);
  console.log('mobile focused model OK');
} finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }


