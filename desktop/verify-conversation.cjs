// Live desktop regression. Start VoiceDock and set PLAYWRIGHT_MODULE if needed.
// Only the microphone source is replaced. VAD, recognition, navigation, tutor and TTS use the running app.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const origin = process.env.DOCK_TEST_ORIGIN || 'http://127.0.0.1:18764';

async function run() {
  const browser = await chromium.launch({
    channel: 'msedge', headless: true,
    ...(process.env.DOCK_TEST_BROWSER ? {executablePath:process.env.DOCK_TEST_BROWSER,channel:undefined} : {}),
    args: ['--autoplay-policy=no-user-gesture-required','--enable-unsafe-swiftshader']
  });
  try {
    const page = await browser.newPage({viewport:{width:1100,height:740},reducedMotion:'reduce'});
    page.setDefaultTimeout(90000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response',async response=>{if(response.url()===origin+'/listen' && response.ok()) console.log('Heard:',(await response.json()).text);});
    await page.addInitScript(() => {
      let context, input;
      navigator.mediaDevices.getUserMedia = async () => {
        context = new AudioContext();
        input = context.createMediaStreamDestination();
        await context.resume();
        return input.stream;
      };
      window.playFixture = async (encoded, gain = 1) => {
        const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
        const source = context.createBufferSource();
        source.buffer = await context.decodeAudioData(bytes.buffer);
        const level = context.createGain();
        level.gain.value = gain;
        source.connect(level).connect(input);
        source.onended = () => { source.disconnect(); level.disconnect(); };
        source.start();
      };
    });
    await page.goto(origin);
    const key = await page.locator('[name=dock-key]').getAttribute('content');
    async function recording(text) {
      const response = await page.request.post(origin+'/speak', {
        headers: {Origin:origin,'X-Dock-Key':key}, data: {text}
      });
      assert.equal(response.status(),200);
      return (await response.body()).toString('base64');
    }
    const phrases = [
      '贾维斯，带我看看线粒体。', '详细讲讲它的结构。', '等一下，换成叶绿体。',
      '那另一个呢？', '我想看线粒体和细胞核。', '第二个。'
    ];
    const recordings = [];
    const fixtureNames=['mito','guide','replace','other','choice','second'];
    for(const [index,phrase] of phrases.entries()){
      const directory=process.env.DOCK_VOICE_FIXTURES;
      recordings.push(directory ? (await fs.readFile(path.join(directory,fixtureNames[index]+'.wav'))).toString('base64') : await recording(phrase));
    }
    await page.locator('#allow').click();
    await page.locator('#mute').waitFor({state:'visible'});
    async function say(index, expected) {
      const before = await page.locator('#thread p').count();
      await page.evaluate(audio => window.playFixture(audio),recordings[index]);
      console.log('Testing:',phrases[index]);
      try { await page.waitForFunction(({before,expected}) => {
        const lines = document.querySelectorAll('#thread p');
        return lines.length >= before+2 && lines[lines.length-1].textContent.includes(expected);
      }, {before,expected}); } catch (error) {
        console.error(await page.locator('#thread').innerText(),await page.locator('#status').innerText());
        throw error;
      }
      return page.locator('#thread p').last().innerText();
    }
    async function playing() {
      await page.locator('#avatar[data-phase="speaking"]').waitFor();
    }
    async function spoken(text, expected, fixture) {
      const index=phrases.push(text)-1;
      const directory=process.env.DOCK_CONTROL_FIXTURES;
      recordings.push(directory && fixture
        ? (await fs.readFile(path.join(directory,fixture+'.wav'))).toString('base64')
        : await recording(text));
      return say(index,expected);
    }
    if(process.argv.includes('--course-slides')){
      await spoken('打开跨膜运输实验，把能量供应调到百分之八十，再把钠离子梯度调到百分之五十，讲讲结果','58%','transport');
      const frame=page.frameLocator('#course');
      assert.equal(await frame.locator('#lsnPreviewRate').innerText(),'58%');
      const why='钠钾泵为什么需要 ATP';
      const reply=await spoken(why,'三个钠离子','why');
      assert.equal(new URL(page.url()).hash,'#transport');
      for(const term of ['80%','50%','58%','三个钠离子','两个钾离子'])assert.ok(reply.includes(term),term);
      await spoken('加入抑制剂，再讲讲结果','相对速率为 0%','block');
      const inhibited=await spoken(why,'三个钠离子','why');
      assert.ok(inhibited.includes('已加入抑制剂') && inhibited.includes('相对速率为 0%'));
      await spoken('打开那一页','已打开第三章','page');
      assert.equal(new URL(page.url()).hash,'#slides/3/66');
      assert.equal(await page.locator('#slideHeading').innerText(),'钠钾泵为什么需要 ATP？');
      assert.equal(await page.locator('#slideReader').getAttribute('data-page'),'3/66');
      assert.equal(await page.locator('#classSource').getAttribute('href'),'/slides/3/66.jpg');
      assert.ok(await page.locator('#pumpCanvas').isVisible());
      assert.equal(await page.locator('#pumpCanvas[data-art]').count(),0);
      assert.equal(await page.locator('#classLab').getAttribute('href'),'#transport');
      assert.equal(await page.locator('#slideReader img:visible').count(),0);
      if(process.env.DOCK_CONTROLS_SHOTS)await page.screenshot({path:path.join(process.env.DOCK_CONTROLS_SHOTS,'classroom-pump-voice.png')});
      await page.locator('#classBack').click();
      await page.waitForFunction(()=>{
        const art=Array.from(document.querySelectorAll('#slideChapters canvas'));
        return art.length===6 && art.every(c=>c.clientWidth>0) && new Set(art.map(c=>c.toDataURL())).size===6;
      });
      assert.deepEqual(errors,[]);
      console.log('PASS: actual speech, live pump rate before/after inhibitor, cited slide loaded.');
      return;
    }
    if(process.argv.includes('--four-labs')){
      const trials=[
        ['frap','打开荧光漂白恢复实验，把可移动比例调到百分之六十，再把交换速度调到百分之五十，讲讲结果','长期平台 68'],
        ['transport','打开跨膜运输实验，把能量供应调到百分之八十，再把钠离子梯度调到百分之五十，讲讲结果','相对速率为 58%'],
        ['osmosis','打开渗透实验，把外液浓度调到两百，讲讲结果','1.38 倍'],
        ['fret-lab','打开荧光能量转移实验，把距离调到十纳米，讲讲结果','1.5%']
      ];
      for(const [key,phrase,expected] of trials){
        const reply=await spoken(phrase,expected,key==='fret-lab'?'fret':key);
        assert.equal(new URL(page.url()).hash,'#'+key);
        if(key==='frap'){
          assert.equal(await page.locator('#fraction').inputValue(),'60');
          assert.equal(await page.locator('#rate').inputValue(),'50');
          for(const [id,num] of [['plateau','68'],['endValue','65.61'],['half','6.93']]){
            assert.equal(await page.locator('#'+id).innerText(),num);
            assert.ok(reply.includes(num),reply);
          }
          assert.equal(await page.locator('#curves [aria-pressed="true"]').innerText(),'实验 1');
        }else if(key==='transport'){
          const frame=page.frameLocator('#course');
          assert.equal(await frame.locator('#lsnAtp').inputValue(),'80');
          assert.equal(await frame.locator('#lsnGradient').inputValue(),'50');
          assert.equal(await frame.locator('#lsnPreviewRate').innerText(),'58%');
          assert.equal(await frame.locator('[data-prediction].is-selected').count(),0);
        }else{
          assert.equal(await page.locator('#measureInput').inputValue(),key==='osmosis'?'200':'10');
          assert.equal(await page.locator('#measureResult').innerText(),expected);
          assert.ok(reply.includes(key==='osmosis'?'水净流入细胞':'六次方'),reply);
        }
        console.log('Verified:',reply);
        if(process.env.DOCK_CONTROLS_SHOTS)await page.screenshot({path:path.join(process.env.DOCK_CONTROLS_SHOTS,'voice-four-'+key+'.png')});
        if(key==='transport'){
          await spoken('加入抑制剂，再讲讲结果','相对速率为 0%','block');
          const frame=page.frameLocator('#course');
          assert.ok(await frame.locator('#lsnInhibitor').isChecked());
          assert.equal(await frame.locator('#lsnPreviewRate').innerText(),'0%');
        }
      }
      await spoken('打开FRAP实验，把可移动比例调到百分之四十','长期平台 52','frap-short');
      assert.equal(new URL(page.url()).hash,'#frap');
      assert.equal(await page.locator('#plateau').innerText(),'52');
      await spoken('打开FRET实验，把距离调到五纳米','5 nm → 50.0%','fret-short');
      assert.equal(new URL(page.url()).hash,'#fret-lab');
      assert.equal(await page.locator('#measureResult').innerText(),'50.0%');
      assert.deepEqual(errors,[]);
      console.log('PASS: four spoken experiments, current readings, inhibitor follow-up and spoken abbreviations.');
      return;
    }
    if(process.argv.includes('--controls')){
      // Seed an off-focus slide, then start the compound voice test from home.
      await page.locator('#home a[href="#microscopy"]').click();
      await page.locator('#measureExtra').waitFor({state:'visible'});
      await spoken('把焦面偏移设为三微米','离焦 3 μm','defocus');
      assert.equal(await page.locator('#measureExtra').inputValue(),'3');
      await page.locator('nav a[href="#home"]').click();
      await page.locator('#home').waitFor();
      const trials=[
        ['打开显微镜观察实验，把物镜换成四十倍，再帮我调清楚','microscopy','2','0','400× · 视场 0.45 mm · 已合焦','细胞壁和细胞核'],
        ['打开有丝分裂实验，把亲代染色体数设为六条，再推进到后期','mitosis','2','6','12 条染色体','每极正在获得 6 条'],
        ['打开细胞膜扩散实验，把外液浓度调到八，再把膜通透性设为二','diffusion','8','2','6 μmol/(m²·s) · 净流入','高浓度一侧流向低浓度一侧']
      ];
      for(const [phrase,lab,first,second,result,explanation] of trials){
        const fixtures={microscopy:'mic',mitosis:'mit',diffusion:'dif'};
        const reply=await spoken(phrase,result,fixtures[lab]);
        assert.equal(new URL(page.url()).hash,'#'+lab);
        assert.equal(await page.locator('#measureInput').inputValue(),first);
        assert.equal(await page.locator('#measureExtra').inputValue(),second);
        assert.equal(await page.locator('#measureResult').innerText(),result);
        assert.ok(reply.includes(explanation),reply);
        console.log('Verified controls:',reply);
        if(process.env.DOCK_CONTROLS_SHOTS)await page.screenshot({path:path.join(process.env.DOCK_CONTROLS_SHOTS,'voice-controls-'+lab+'.png')});
      }
      await spoken('把当前值设为对照','对照 8 mmol/L','pin');
      await spoken('把通透性降到零','膜对该溶质不通透','zero');
      assert.equal(await page.locator('#measureExtra').inputValue(),'0');
      assert.ok((await page.locator('#measureReference').innerText()).includes('6 μmol/(m²·s)'));
      assert.deepEqual(errors,[]);
      console.log('PASS: spoken lab navigation, compound parameter changes, focus, references and follow-up.');
      return;
    }
    // Exercise wake-only input through the microphone, including a quieter
    // second greeting. The page must acknowledge it without leaving home.
    for (const [phrase, gain] of [['贾维斯。', 1], ['贾维斯，你在吗？', .05]]) {
      const before = await page.locator('#thread p').count();
      const encoded = await recording(phrase);
      await page.evaluate(async ({encoded, gain}) => window.playFixture(encoded, gain), {encoded, gain});
      await page.waitForFunction(before => {
        const lines = document.querySelectorAll('#thread p');
        return lines.length >= before + 2 && lines[lines.length-1].textContent.includes('我在。');
      }, before);
      assert.match(await page.locator('#thread p').nth(before).innerText(), /贾维斯/);
      assert.equal(new URL(page.url()).hash.replace('#home',''), '');
    }
    await say(0,'现在看线粒体');
    assert.match(await page.locator('#thread p').nth(-2).innerText(), /贾维斯/);
    const frame = page.frameLocator('#course');
    assert.match(await frame.locator('#cmTitle').innerText(),/线粒体/);
    const firstDocument = await frame.locator('body').elementHandle();
    await say(1,'质子从基质');
    await playing();
    await say(2,'现在看叶绿体');
    assert.equal(await page.locator('#selection').innerText(),'正在讲解 · 叶绿体');
    assert.ok(await firstDocument.evaluate(el => el.isConnected));
    assert.doesNotMatch(await say(1,'类囊体腔'),/线粒体/);
    await say(3,'现在看线粒体');
    const previousUrl = page.url();
    await say(4,'1、线粒体；2、细胞核');
    assert.equal(page.url(),previousUrl);
    await say(5,'细胞核与染色质');
    assert.match(page.url(),/#models\/nucleus$/);
    for(const trial of [
      {command:'贾维斯，打开有丝分裂实验',key:'mitosis',before:['End'],after:['ArrowRight'],extra:[],
        current:'12 条染色体',reference:'6 条染色体',mechanism:'每极正在获得 6 条'},
      {command:'打开显微镜观察实验',key:'microscopy',before:[],after:['End'],extra:['ArrowRight','ArrowRight','ArrowRight'],
        current:'400× · 视场 0.45 mm · 离焦 3 μm',reference:'40× · 视场 4.50 mm · 已合焦',mechanism:'向 0 μm 微调'},
      {command:'我想做一个细胞膜扩散实验',key:'diffusion',before:[],after:['ArrowRight','ArrowRight','ArrowRight'],extra:['ArrowRight','ArrowRight'],
        current:'6 μmol/(m²·s) · 净流入',reference:'0 μmol/(m²·s) · 无净通量',mechanism:'高浓度一侧流向低浓度一侧'}
    ]){
      await spoken(trial.command,'已打开');
      assert.equal(new URL(page.url()).hash,'#'+trial.key);
      const primary=page.locator('#measureInput'),secondary=page.locator('#measureExtra');
      for(const key of trial.before)await secondary.press(key);
      await page.getByRole('button',{name:'将当前值设为对照'}).click();
      for(const key of trial.after)await primary.press(key);
      for(const key of trial.extra)await secondary.press(key);
      assert.equal(await page.locator('#measureResult').innerText(),trial.current);
      assert.ok((await page.locator('#measureReference').innerText()).includes(trial.reference));
      const reply=await spoken('讲讲现在的结果',trial.current);
      assert.ok(reply.includes(trial.reference) && reply.includes(trial.mechanism),reply);
      console.log('Verified:',reply);
    }
    for (const [command, key, edge, expected] of [
      ['打开渗透实验','osmosis','Home','1.50 倍'],
      ['打开荧光能量转移实验','fret-lab','End','1.5%']
    ]) {
      const i=phrases.push(command)-1;
      recordings.push(await recording(command));
      await say(i,'已打开');
      assert.equal(new URL(page.url()).hash,'#'+key);
      const slider=page.getByRole('slider');
      await slider.press(edge);
      assert.equal(await page.locator('#measureResult').innerText(),expected);
      await page.getByRole('button',{name:'将当前值设为对照'}).click();
      await slider.press(edge==='End'?'Home':'End');
      assert.ok((await page.locator('#measureReference').innerText()).includes(expected));
      const j=phrases.push('比较两组结果')-1;
      recordings.push(await recording(phrases[j]));
      await say(j,expected);
    }
    await page.locator('#mute').click();
    await page.locator('nav a[href="#labs"]').click();
    await page.locator('#labHub .lesson').first().waitFor({state:'visible'});
    assert.equal(await page.locator('#labHub .lesson').count(),7);
    await page.locator('#labHub a[href="#frap"]').click();
    await page.locator('#curves button').filter({hasText:'慢交换'}).click();
    assert.match(await page.locator('#selection').innerText(),/慢交换/);
    assert.equal(await page.locator('#half').innerText(),'6.93');
    assert.deepEqual(errors,[]);
    console.log('PASS: wake name, model navigation, barge-in, lab comparisons and FRAP.');
  } finally { await browser.close(); }
}
run().catch(error=>{console.error(error);process.exitCode=1;});
