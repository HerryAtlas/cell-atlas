// Run against the live VoiceDock host. PLAYWRIGHT_MODULE and DOCK_TEST_BROWSER are optional.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const browser = await chromium.launch(process.env.DOCK_TEST_BROWSER
    ? { executablePath: process.env.DOCK_TEST_BROWSER }
    : { channel: 'msedge' });
  try {
    for (const width of [1440, 390]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      const origin = process.env.DOCK_TEST_ORIGIN || 'http://127.0.0.1:18764';
      await page.goto(origin + '/#slides/3/66');
      const field = page.getByRole('textbox', { name: '文字提问' });
      const send = page.getByRole('button', { name: '发送' });
      const hint = page.locator('#questionHint');
      await page.getByRole('link', { name: 'VoiceDock' }).click();
      assert.ok(await field.evaluate(el => document.activeElement === el));
      assert.equal(await send.isDisabled(), true);
      await field.fill('  ');
      await field.press('Enter');
      assert.equal(await send.isDisabled(), true);
      await field.fill('');
      const ime = await page.context().newCDPSession(page);
      const lines = page.locator('#thread p');
      await ime.send('Input.imeSetComposition', {
        text: 'na jia beng', selectionStart: 10, selectionEnd: 10
      });
      assert.equal(await field.inputValue(), 'na jia beng');
      assert.equal(await send.isDisabled(), true);
      assert.match(await hint.innerText(), /正在选词/);
      // Emulate the IME's processed Enter while the browser has active preedit text.
      await ime.send('Input.dispatchKeyEvent', {
        type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 229
      });
      await ime.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter' });
      assert.equal(await lines.count(), 0);
      await ime.send('Input.insertText', { text: '钠钾泵' });
      assert.equal(await field.inputValue(), '钠钾泵');
      assert.equal(await send.isEnabled(), true);
      assert.match(await hint.innerText(), /回车发送/);
      await ime.send('Input.imeSetComposition', {
        text: 'wei', selectionStart: 3, selectionEnd: 3
      });
      await page.reload();
      assert.equal(await field.inputValue(), '钠钾泵');
      await field.press('End');
      await page.keyboard.insertText('为什么需要 ATP？');
      const question = '钠钾泵为什么需要 ATP？';
      assert.equal(await field.inputValue(), question);
      const other = await context.newPage();
      await other.goto(page.url());
      assert.equal(await other.getByRole('textbox', { name: '文字提问' }).inputValue(), '');
      await other.close();
      await page.bringToFront();
      await page.reload();
      assert.equal(await field.inputValue(), question);
      assert.equal(await send.isEnabled(), true);
      assert.equal(await lines.count(), 0);
      await field.press('Enter');
      await lines.filter({ hasText: '三个钠离子' }).waitFor();
      assert.equal(await lines.count(), 2);
      assert.match(await lines.first().innerText(), /钠钾泵为什么需要 ATP？/);
      assert.equal(await field.inputValue(), '');
      assert.equal(await send.isDisabled(), true);
      await field.fill(question);
      await field.press('Enter');
      await lines.nth(3).waitFor();
      const transcript = () => lines.evaluateAll(nodes => nodes.map(p => ({
        text: p.textContent, href: p.querySelector('a')?.getAttribute('href') ?? null
      })));
      const before = await transcript();
      assert.equal(before.length, 4);
      assert.deepEqual(before.slice(0,2), before.slice(2));
      assert.equal(before[1].href, null);
      const posts = [];
      page.on('request', req => { if (req.method() === 'POST') posts.push(req.url()); });
      const popup = page.waitForEvent('popup');
      await page.getByRole('link', { name: /在新标签页核对/ }).click();
      const sourcePage = await popup;
      assert.equal(new URL(sourcePage.url()).pathname, '/slides/3/66.jpg');
      await sourcePage.close();
      assert.deepEqual(await transcript(), before);
      await page.reload();
      assert.deepEqual(await transcript(), before);
      assert.equal(await field.inputValue(), '');
      assert.equal(await send.isDisabled(), true);
      assert.deepEqual(posts, []);
      await field.fill('打开');
      await field.press('Shift+Enter');
      await page.keyboard.insertText('那一页');
      assert.equal(await field.inputValue(), '打开\n那一页');
      assert.equal(await lines.count(), 4);
      await field.fill('打开那一页');
      await send.click();
      await lines.filter({ hasText: '已打开第三章' }).waitFor();
      assert.equal(await lines.count(), 6);
      assert.ok(await field.evaluate(el => document.activeElement === el));
      await page.reload();
      assert.equal(await field.inputValue(), '');
      await field.fill(question);
      await field.fill('');
      await page.reload();
      assert.equal(await field.inputValue(), '');
      console.log(width, 'Committed draft restored after reload; tab isolation, IME, single send, reply and draft clearing passed');
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
