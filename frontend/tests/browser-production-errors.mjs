// Fault injection on an ordinary fixture, not a large or hostile input.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';
const {chromium} = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const server = await createServer({root, server:{host:'127.0.0.1',port:0,watch:null,hmr:false},logLevel:'error',
  plugins:[{name:'simulate-marked-limit',enforce:'pre',transform(code,id) {
    const name = id.replaceAll('\\','/');
    if (name.endsWith('/renderer.js')) {
      const anchor = 'marked.parseInline(source)';
      assert.ok(code.includes(anchor));
      return code.replace(anchor, "((value) => { if (value.includes('SIMULATED_PARSER_LIMIT')) throw new RangeError('Maximum call stack size exceeded'); return marked.parseInline(value); })(source)");
    }
    if (name.endsWith('/table-designer.js')) {
      const anchor = 'export function findMarkdownTables(source, syntaxTree) {';
      assert.ok(code.includes(anchor));
      return code.replace(anchor, anchor+"\nif (source.includes('SIMULATED_PREP_LIMIT')) throw new RangeError('Maximum call stack size exceeded');\nif (source.includes('SIMULATED_OTHER_FAILURE')) throw new TypeError('unrelated failure');");
    }
    if (name.endsWith('/editor-navigation.js')) {
      const anchor = 'export function editorOutline(source) {';
      assert.ok(code.includes(anchor));
      return code.replace(anchor, anchor+"\nif (source.includes('SIMULATED_PREP_LIMIT')) { window.outlineLimitAttempts=(window.outlineLimitAttempts||0)+1; throw new RangeError('Maximum call stack size exceeded'); }");
    }
    if (!name.endsWith('/preview-source-map.js')) return;
    const call = 'lexer.lex(text)';
    assert.equal(code.split(call).length,2,'expected exactly one source-map lexer call');
    return code.replace(call, "((value) => { if (value.includes('SIMULATED_PARSER_LIMIT')) throw new RangeError('Maximum call stack size exceeded'); return lexer.lex(value); })(text)");
  }}]});
let browser;
try {
  await server.listen();
  browser = await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE || undefined});
  const page = await browser.newPage();
  const errors = [], remote = [];
  page.on('pageerror', e=>errors.push(e.stack || e.message));
  await page.route(/^https?:/, r=>{
    if (new URL(r.request().url()).hostname === '127.0.0.1') return r.continue();
    remote.push(r.request().url()); return r.abort();
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.evaluate(()=>import('/src/main.js'));
  const original = '# SIMULATED_PARSER_LIMIT\n\n完整原文 <b>不是加粗</b>\n\n## Other **heading**\n';
  await page.evaluate(original=>{
    let index = 0;
    window.quilliteMarkdown.openFile = async () => {
      const bodies = [original, '# Normal document', '# SIMULATED_PREP_LIMIT', '# Last document'];
      const path = 'fixture-' + index + '.md';
      return {path,name:path,directory:'.',revision:'a'.repeat(64),content:bodies[index++]};
    };
  }, original);
  await page.locator('#openFileButton').click();
  const reader = page.locator('#markdownContent');
  await reader.locator('[data-source-fallback]').waitFor();
  assert.equal(await reader.locator('.plain-text').textContent(),original);
  assert.ok(await reader.evaluate(async el => (await import('/src/render-recovery.js')).hasSourceFallback(el)));
  assert.equal(await reader.locator('b').count(),0);
  assert.ok(await page.locator('#editButton').isEnabled());
  await page.locator('#editButton').click();
  await page.waitForFunction(()=>document.querySelector('#toc')?.textContent.includes('SIMULATED_PARSER_LIMIT') &&
    document.querySelector('#toc')?.textContent.includes('Other heading'),{},{timeout:5000});
  assert.equal(await page.locator('#markdownEditor > .cm-editor').evaluate(async el=>(await import('/node_modules/@codemirror/view/dist/index.js')).EditorView.findFromDOM(el).state.doc.toString()),original);
  await page.locator('#editButton').click();
  await page.locator('#openFileButton').click();
  await reader.locator('h1').waitFor();
  assert.equal(await reader.locator('h1').textContent(),'Normal document');
  assert.equal(await reader.locator('[data-source-fallback]').count(),0);
  assert.equal(await reader.evaluate(async el => {
    el.firstElementChild.dataset.sourceFallback='true';
    return (await import('/src/render-recovery.js')).hasSourceFallback(el);
  }),false);
  const result = await page.evaluate(async()=>{
    const {rasterizeClipboardSvg} = await import('/src/clipboard-svg.js');
    const file = body=>new File([body],'drawing.svg',{type:'image/svg+xml'});
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 8"><rect width="16" height="8" fill="#ff0000"/></svg>';
    const png = await rasterizeClipboardSvg(file(svg));
    const bitmap = await createImageBitmap(png);
    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap,0,0);
    const result = [png.type,bitmap.width,bitmap.height,[...ctx.getImageData(3,3,1,1).data]];
    bitmap.close();
    for (const source of [svg.replace('16 8','9000 9000'), '<svg xmlns="http://www.w3.org/2000/svg"><image href="https://example.invalid/asset"/></svg>']) {
      try { await rasterizeClipboardSvg(file(source)); result.push('unexpected success'); }
      catch (error) { result.push(error.message); }
    }
    return result;
  });
  assert.deepEqual(result,['image/png',16,8,[255,0,0,255],...Array(2).fill('unsupported clipboard image type: image/svg+xml')]);
  await page.locator('#editButton').click();
  const field = page.locator('#markdownEditor > .cm-editor > .cm-scroller > .cm-content');
  await field.focus();
  await page.keyboard.press('Control+End');
  await field.evaluate(el=>{
    window.savedPng='';
    window.quilliteMarkdown.pathForFile=()=>'';
    window.quilliteMarkdown.savePastedImage=async (_path,data)=>{window.savedPng=data;return 'assets/drawing.png';};
    const transfer=new DataTransfer();
    transfer.items.add(new File(['<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><circle cx="4" cy="4" r="3"/></svg>'],'drawing.svg',{type:'image/svg+xml'}));
    el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:transfer,bubbles:true,cancelable:true}));
  });
  await page.waitForFunction(()=>window.savedPng.startsWith('data:image/png;base64,'));
  const read = () => field.evaluate(async el=>(await import('/node_modules/@codemirror/view/dist/index.js')).EditorView.findFromDOM(el).state.doc.toString());
  assert.match(await read(),/assets\/drawing\.png/);
  await page.keyboard.press('Control+z');
  assert.equal(await read(),'# Normal document');
  // Hold just the clipboard read, then switch documents before bytes are ready.
  // A stale write is a real disk side effect even if the editor drops the result.
  await field.evaluate(el=>{
    const Original=window.FileReader;
    window.FileReader=class extends Original {
      readAsDataURL(file) {
        window.finishDelayedRead=()=>{window.FileReader=Original; super.readAsDataURL(file);};
        this.addEventListener('loadend',()=>{window.delayedReadEnded=true;});
      }
    };
    window.staleWrites=0;
    window.quilliteMarkdown.savePastedImage=async()=>{window.staleWrites++;return 'assets/stale.png';};
    const transfer=new DataTransfer();
    transfer.items.add(new File(['fixture'],'delayed.png',{type:'image/png'}));
    el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:transfer,bubbles:true,cancelable:true}));
  });
  await page.waitForFunction(()=>!!window.finishDelayedRead);
  await page.locator('#openFileButton').click();
  await reader.locator('[data-source-fallback]').waitFor({timeout:5000});
  assert.equal(await reader.locator('.plain-text').textContent(),'# SIMULATED_PREP_LIMIT');
  await page.evaluate(()=>window.finishDelayedRead());
  await page.waitForFunction(()=>window.delayedReadEnded);
  assert.equal(await page.evaluate(()=>window.staleWrites),0);
  await page.locator('#editButton').click();
  await page.waitForFunction(()=>document.querySelector('#tocEmpty').dataset.i18n==='tocParserLimit',{}, {timeout:5000})
    .catch(async error=>{throw new Error('Outline fallback: '+JSON.stringify({errors,ui:await page.locator('#tocEmpty').textContent(),attempts:await page.evaluate(()=>window.outlineLimitAttempts||0)}), {cause:error});});
  assert.equal(await read(),'# SIMULATED_PREP_LIMIT');
  await page.locator('#markdownEditor .cm-live-source-notice').waitFor();
  const unrelated=await page.evaluate(async()=>{
    const {buildLivePlan}=await import('/src/editor-live-preview.js');
    try { buildLivePlan('SIMULATED_OTHER_FAILURE'); } catch (error) { return error.name; }
    return '';
  });
  assert.equal(unrelated,'TypeError');
  assert.equal(await page.locator('#toc a').count(),0);
  const attempts=await page.evaluate(()=>window.outlineLimitAttempts);
  await field.focus();
  await page.keyboard.press('Control+End');
  assert.equal(await page.evaluate(()=>window.outlineLimitAttempts),attempts);
  await page.keyboard.press('Control+a');
  await page.keyboard.insertText('# Recovered heading');
  // Reopening the editor outline must use the new document, not a cached failure.
  await page.locator('#editButton').click();
  await page.locator('#editButton').click();
  await page.waitForFunction(()=>document.querySelector('#toc')?.textContent.includes('Recovered heading'));
  assert.equal(await page.locator('#markdownEditor .cm-live-source-notice').count(),0);
  page.once('dialog', dialog=>dialog.accept());
  await page.locator('#openFileButton').click();
  await reader.locator('h1').waitFor();
  assert.equal(await reader.locator('h1').textContent(),'Last document');
  await page.locator('#editButton').click();
  await field.focus();
  await page.evaluate(()=>{
    const file={path:'fixture-3.md',name:'fixture-3.md',directory:'.',revision:'a'.repeat(64),content:'# Last document'};
    window.quilliteMarkdown.readFile=()=>new Promise(resolve=>{window.finishRefresh=()=>resolve({...file});});
    window.quilliteMarkdown.saveFile=async(path, content)=>{window.savedBuffer=content;return {...file,path,content,revision:'b'.repeat(64)};};
    window.dispatchEvent(new Event('focus'));
  });
  await page.waitForFunction(()=>!!window.finishRefresh);
  await page.keyboard.press('Control+End');
  await page.keyboard.insertText(' saved');
  await page.locator('#saveButton').click();
  await page.waitForFunction(()=>window.savedBuffer==='# Last document saved' && /^(文档已保存|Document saved)$/.test(document.querySelector('#toastMessage').textContent));
  await page.evaluate(async()=>{window.finishRefresh();await new Promise(resolve=>setTimeout(resolve,0));});
  assert.equal(await read(),'# Last document saved');
  await field.focus();
  await page.keyboard.press('Control+z');
  assert.equal(await read(),'# Last document');
  assert.ok(!remote.some(s=>s.includes('example.invalid')));
  assert.deepEqual(errors,[]);
  console.log('PASS: reader and outline recovery, paste safety, and stale refresh preserves saved edits and undo.');
} finally { await browser?.close(); await server.close(); }
