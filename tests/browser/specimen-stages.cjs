const assert = require('node:assert/strict');
const { mkdir } = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const output = path.resolve(__dirname,'../browser-results/specimen-stages');
  await mkdir(output,{recursive:true});
  const browser = await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:820}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for(const [id,stages] of [['cell_06',['组装','帽消退','解聚','解聚后']],['cell_11',['第一轮','第二轮','第三轮','第四轮']]]){
      await page.goto('http://127.0.0.1:18764/docs/specimen.html?id='+id);
      await page.getByText(/已载入.*类结构/).waitFor();
      const captions = page.locator('#process');
      for (const [index,label] of stages.entries()) {
        await captions.locator('button[aria-current=step]').filter({hasText:new RegExp('^'+label+'$')}).waitFor({timeout:65000});
        if(id==='cell_11'){
          await captions.getByText(index===3?'最终上清液':'上清液 → 下一轮',{exact:true}).waitFor();
          await captions.getByText('沉淀富集',{exact:true}).waitFor();
          await captions.locator('h2').filter({hasText:'观察管底沉淀'}).waitFor({timeout:65000});
        }
        console.log(id, label, (await captions.locator('dl').innerText()).replaceAll('\n',' / '));
        await page.screenshot({path:path.join(output,id+'-'+(index+1)+'.png')});
      }
      await captions.getByRole('button',{name:stages[0],exact:true}).click();
      await page.getByRole('button',{name:'暂停',exact:true}).click();
      const paused = await page.locator('#time').inputValue();
      await page.waitForTimeout(250);
      assert.equal(await page.locator('#time').inputValue(),paused);
      await page.locator('#time').fill('93');
      await captions.locator('button[aria-current=step]').filter({hasText:stages[3]}).waitFor();
      await page.getByRole('button',{name:'展开',exact:true}).click();
      assert.equal(await captions.locator('article').isVisible(),false);
      await page.getByRole('button',{name:'过程演示',exact:true}).click();
      await captions.locator('button[aria-current=step]').filter({hasText:stages[0]}).waitFor();
    }
    await page.setViewportSize({width:390,height:844});
    await page.getByRole('button',{name:'第四轮',exact:true}).click();
    await page.getByText('最终上清液',{exact:true}).waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log('PASS real-time playback, seek, pause, replay and mobile');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
