// Run against the open desktop host with a dedicated profile and a Chinese WAV fixture.
const { chromium }=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('node:fs'), os=require('node:os'), path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'cellatlas-dock-test-'));
  const wav=process.env.DOCK_TEST_WAV;
  assert.ok(wav && fs.existsSync(wav));
  async function launch(){
    return chromium.launchPersistentContext(profile,{headless:false,executablePath:process.env.BROWSER_EXECUTABLE,
      args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required',
        '--use-file-for-fake-audio-capture='+wav,'--app=http://127.0.0.1:18764']});
  }
  let ctx=await launch();
  try {
    async function page(){
      const p=ctx.pages()[0]||await ctx.waitForEvent('page');
      if(!p.url().startsWith('http://127.0.0.1:18764'))await p.goto('http://127.0.0.1:18764');
      await p.bringToFront();
      p.on('pageerror',e=>console.error(e.message));
      await p.evaluate(()=>new MutationObserver(()=>console.log('dock',document.querySelector('#status').textContent)).observe(document.querySelector('#status'),{childList:true}));
      p.on('console',msg=>{if(msg.text().startsWith('dock'))console.log(msg.text());});
      console.log(await p.locator('#status').innerText(),await p.evaluate(()=>localStorage.getItem('dock.auto')));
      return p;
    }
    let p=await page();
    await p.locator('#allow').click();
    function waitStatus(p,s){return p.waitForFunction(s=>document.querySelector('#status').textContent.includes(s),s,{timeout:60000});}
    await waitStatus(p,'监听');await ctx.close();ctx=await launch();p=await page();
    await waitStatus(p,'监听');console.log('Automatic listening after relaunch');
    await p.locator('nav a[href="#labs"]').click();
    await p.locator('#labHub a[href="#frap"]').click();
    await p.getByRole('button',{name:'低可移动比例',exact:true}).click();
    await waitStatus(p,'正在说话');
    let lines=await p.locator('#thread p').allTextContents();console.log(lines);assert.match(lines.at(-1),/52/);
    await waitStatus(p,'正在听你说');console.log('Speech interruption during playback');
    await p.getByRole('button',{name:'慢交换',exact:true}).click();
    await p.waitForFunction(()=>document.querySelector('#thread p:last-child')?.textContent.startsWith('Jarvis') && document.querySelector('#thread p:last-child').textContent.includes('84'),null,{timeout:60000});
    lines=await p.locator('#thread p').allTextContents();console.log(lines.slice(-2));assert.match(lines.at(-2),/^你.*平台/);
    if(process.env.DOCK_SCREENSHOT)await p.screenshot({path:process.env.DOCK_SCREENSHOT});
    await p.locator('#mute').click();
  }finally{await ctx.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
