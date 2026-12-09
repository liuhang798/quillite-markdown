// Real application regression; external requests and desktop writes are disabled.
// PLAYWRIGHT_MODULE and BROWSER_EXECUTABLE may point to existing local runtimes.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import assert from 'node:assert/strict';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const server = await createServer({
  root: fileURLToPath(new URL('..', import.meta.url)),
  server: { host: '127.0.0.1', port: 0, hmr: false, watch: null }, logLevel: 'error',
  plugins: [{
    name: 'typography-test', enforce: 'pre',
    transform(code, id) {
      if (id.replaceAll('\\', '/').endsWith('/src/renderer.js')) return code + '\nwindow.typographyTest={open:displayDocument,toggle:toggleEditor,settings:openTypographySettings,exportHTML:renderedHTMLForExport,state,get editor(){return codeEditor}};';
    }
  }]
});
let browser;
try {
  await server.listen();
  browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE });
  const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort());
  await page.goto(server.resolvedUrls.local[0] + 'tests/fixtures/app-drag-audit.html');
  const app = page.frameLocator('iframe');
  await app.locator('body').evaluate(async () => {
    await import('/src/main.js');
    window.quilliteMarkdown.canEditFile = async () => true;
    await typographyTest.open({ path: 'C:\\Test\\排版.md', name: '排版.md', directory: 'C:\\Test',
      content: '# 排版测试\n\n普通正文 `inline code` 测试。\n下一行正文。\n\n> 引用正文。\n\n```js\nconst x = 1;\n```\n\n末尾正文。' });
    await typographyTest.toggle();
  });
  await app.locator('.cm-live-inline-code').waitFor();
  if (await app.locator('#restoreLivePreviewButton').isVisible()) await app.locator('#restoreLivePreviewButton').click();
  await app.locator('#editorPreviewContent code').first().waitFor();
  const original = await app.locator('body').evaluate(() => typographyTest.editor.state.doc.toString());
  const editor = app.locator('#markdownEditor');
  const preview = app.locator('#editorPreviewContent');
  const align = app.locator('#paragraphAlignSelect'), menu=app.locator('#paragraphAlignMenu');
  const command = async name => {
    await align.click();
    await menu.locator('[role="option"][data-value="'+name+'"]').click();
  };
  await app.locator('#hideLivePreviewButton').click();
  await page.setViewportSize({width:1920,height:950});
  const chart=app.locator('[data-format="diagram-builder"]'), hardBreak=app.locator('[data-format="hard-break"]');
  await hardBreak.waitFor();
  const [before,trigger,after]=await Promise.all([chart.boundingBox(),align.boundingBox(),hardBreak.boundingBox()]);
  assert.ok(before.x+before.width <= trigger.x+1 && trigger.x+trigger.width <= after.x+1);
  await align.focus();
  await page.keyboard.press('Enter');
  assert.deepEqual(await menu.getByRole('option').allTextContents(),['左对齐','居中','右对齐','清除段落对齐']);
  assert.match(await menu.locator('small').innerText(), /默认方式对齐/);
  await page.keyboard.press('End');
  assert.equal(await menu.locator(':focus').getAttribute('data-value'),'clear');
  if (process.env.TYPOGRAPHY_SCREENSHOT_DIR) {
    const box=await menu.boundingBox();
    await page.screenshot({path:join(process.env.TYPOGRAPHY_SCREENSHOT_DIR,'paragraph-align-toolbar.png'),
      clip:{x:before.x-15,y:trigger.y-4,width:Math.max(box.width+trigger.x-before.x+30,320),height:box.height+trigger.height+25}});
  }
  await page.keyboard.press('Escape');
  assert.equal(await align.getAttribute('aria-expanded'),'false');
  await app.locator('#textColorButton').click();
  await app.locator('#textColorViewerHint').waitFor({state:'visible'});
  assert.match(await app.locator('#textColorViewerHint').innerText(),/默认颜色/);
  await align.click();
  await page.keyboard.press('Escape');
  assert.equal(await app.locator('body').evaluate(()=>typographyTest.editor.state.doc.toString()),original);
  assert.equal(await app.locator('#overflowFormatOptions [data-format-command^="paragraph:"]').count(),0);
  await page.setViewportSize({width:1400,height:950});
  await app.locator('#restoreLivePreviewButton').click();
  await app.locator('body').evaluate(() => {
    const v=typographyTest.editor;
    v.dispatch({selection:{anchor:0,head:v.state.doc.length}});
  });
  await command('center');
  await preview.locator('p[align="center"]').first().waitFor();
  assert.equal(await preview.locator('p[align="center"]').count(),2);
  assert.equal(await editor.locator('.cm-paragraph-center').first().evaluate(el=>getComputedStyle(el).textAlign),'center');
  const exported=await app.locator('body').evaluate(()=>typographyTest.exportHTML());
  assert.match(exported,/<p[^>]*align="center"/);
  assert.doesNotMatch(exported,/data-quillite-align/);
  await app.locator('#editorUndoButton').click();
  assert.equal(await app.locator('body').evaluate(()=>typographyTest.editor.state.doc.toString()),original);
  await command('right');
  await preview.locator('p[align="right"]').first().waitFor();
  // Only if the main control no longer fits, offer the same commands under More.
  const bar=app.locator('#editorFormatBar');
  await bar.evaluate(el=>el.style.width='175px');
  await align.waitFor({state:'hidden'});
  await app.locator('#moreFormatButton').click();
  const overflow=app.locator('#overflowFormatOptions');
  assert.equal(await overflow.locator('[data-format-command^="paragraph:"]').count(),4);
  assert.match(await overflow.locator('small').innerText(),/默认方式对齐/);
  await overflow.locator('[data-format-command="paragraph:clear"]').click();
  await bar.evaluate(el=>el.style.removeProperty('width'));
  await align.waitFor();
  assert.equal(await app.locator('body').evaluate(()=>typographyTest.editor.state.doc.toString()),original);
  console.log('PASS multi-paragraph alignment in live, preview and export; undo and clear restore source');
  await app.locator('body').evaluate((_,pos) => typographyTest.editor.dispatch({selection:{anchor:pos}}),original.indexOf('普通正文'));
  await command('left');
  await page.keyboard.insertText('A');
  assert.match(await app.locator('body').evaluate(()=>typographyTest.editor.state.doc.toString()),
    /<span data-quillite-align="left"><\/span>A普通正文/);
  await app.locator('#editorUndoButton').click();
  await app.locator('#editorUndoButton').click();
  assert.equal(await app.locator('body').evaluate(()=>typographyTest.editor.state.doc.toString()),original);
  for (const theme of ['light', 'dark']) {
    const currentMode = await app.locator('html').getAttribute('data-color-mode');
    if (currentMode !== theme) await app.locator('#colorModeButton').click();
    assert.equal(await app.locator('html').getAttribute('data-color-mode'), theme);
    await app.locator('body').evaluate(() => typographyTest.settings());
    await app.locator('#bodyFirstLineIndent').selectOption('two');
    const size = el => parseFloat(getComputedStyle(el).textIndent) / parseFloat(getComputedStyle(el).fontSize);
    assert.equal(await editor.locator('.cm-prose-first').first().evaluate(size),2);
    // Undo queues a split-preview replacement. Read a connected paragraph
    // rather than a locator handle that may detach during style measurement.
    await page.frames().find(f=>f.parentFrame()).waitForFunction(()=>{
      const p=document.querySelector('#editorPreviewContent p');
      if(!p)return false;
      const style=getComputedStyle(p);return parseFloat(style.textIndent)/parseFloat(style.fontSize)===2;
    });
    assert.equal(await preview.locator('blockquote p').evaluate(size),0);
    const gaps=[], liveGaps=[];
    for (const gap of ['compact','standard','loose']) {
      await app.locator('#bodyParagraphSpacing').selectOption(gap);
      gaps.push(await preview.locator('p').first().evaluate(el=>parseFloat(getComputedStyle(el).marginBottom)));
      liveGaps.push(await editor.locator('.cm-prose-gap').first().evaluate(el=>parseFloat(getComputedStyle(el).lineHeight)));
    }
    assert.ok(gaps[0]<gaps[1] && gaps[1]<gaps[2],JSON.stringify(gaps));
    assert.ok(liveGaps[0]<liveGaps[1] && liveGaps[1]<liveGaps[2],JSON.stringify(liveGaps));
    for (const [preset, factor] of Object.entries({ compact: 1.5, standard: 1.86, relaxed: 2, loose: 2.25 })) {
      await app.locator('#bodyLineSpacing').selectOption(preset);
      const result = await app.locator('body').evaluate(() => {
        const reader = document.querySelector('#editorPreviewContent');
        const code = reader.querySelector('p code');
        const live = document.querySelector('.cm-live-inline-code');
        const ratio = el => { const s = getComputedStyle(el); return parseFloat(s.lineHeight) / parseFloat(s.fontSize); };
        return {
          reader: ratio(reader), live: ratio(live.closest('.cm-line')),
          readerBg: getComputedStyle(code).backgroundColor, liveBg: getComputedStyle(live).backgroundColor,
          readerColor: getComputedStyle(code).color, liveColor: getComputedStyle(live).color,
          liveChildColors: [...live.querySelectorAll('span')].map(el => getComputedStyle(el).color),
          source: typographyTest.editor.state.doc.toString(),
          saved: typographyTest.state.bodyTypography.lineSpacing
        };
      });
      assert.ok(Math.abs(result.reader - factor) < .01, JSON.stringify(result));
      assert.ok(Math.abs(result.live - factor) < .01, JSON.stringify(result));
      assert.equal(result.readerBg, result.liveBg);
      assert.notEqual(result.readerBg, 'rgba(0, 0, 0, 0)');
      assert.equal(result.readerColor, result.liveColor);
      assert.ok(result.liveChildColors.every(color => color === result.readerColor));
      assert.equal(result.source, original);
      assert.equal(result.saved, 'standard', 'preview must not persist');
    }
    if (process.env.TYPOGRAPHY_SCREENSHOT_DIR) {
      await page.screenshot({ path: join(process.env.TYPOGRAPHY_SCREENSHOT_DIR, `typography-${theme}.png`) });
    }
    await app.locator('#cancelTypography').click();
    assert.equal(await editor.locator('.cm-prose-first').first().evaluate(size),0);
    assert.equal(await app.locator('html').evaluate(el => el.style.getPropertyValue('--body-line-height')), '1.86');
    console.log(`PASS ${theme}: four spacing presets, inline code colors, no document mutation, cancel restores`);
  }
  await app.locator('body').evaluate(() => typographyTest.settings());
  await app.locator('#bodyLineSpacing').selectOption('relaxed');
  await app.locator('#bodyStyle').selectOption('book');
  await app.locator('#bodyFirstLineIndent').selectOption('two');
  await app.locator('#bodyParagraphSpacing').selectOption('loose');
  await app.locator('#saveTypography').click();
  await app.locator('#typographyDialog').waitFor({ state: 'hidden' });
  const saved = await app.locator('body').evaluate(() => JSON.parse(localStorage.getItem('bodyTypography')));
  assert.equal(saved.lineSpacing, 'relaxed');
  assert.equal(saved.chineseFont, 'songti');
  assert.equal(saved.firstLineIndent, 'two');
  assert.equal(saved.paragraphSpacing, 'loose');
  await page.reload();
  await app.locator('body').evaluate(async () => { await import('/src/main.js'); });
  await app.locator('body').evaluate(() => typographyTest.settings());
  assert.equal(await app.locator('#bodyLineSpacing').inputValue(), 'relaxed');
  assert.equal(await app.locator('#bodyFirstLineIndent').inputValue(), 'two');
  assert.equal(await app.locator('#bodyParagraphSpacing').inputValue(), 'loose');
  await app.locator('#resetTypography').click();
  assert.equal(await app.locator('#bodyFirstLineIndent').inputValue(), 'none');
  assert.equal(await app.locator('#bodyParagraphSpacing').inputValue(), 'standard');
  console.log('PASS save and reload preserve independent line spacing');
} finally {
  await browser?.close();
  await server.close();
}
