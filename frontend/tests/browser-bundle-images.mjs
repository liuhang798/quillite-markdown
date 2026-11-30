// Issue #23: use the real reader, split preview and instant editor, and require
// a decoded image rather than accepting any successful mocked bridge call.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const playwright = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.env.BUNDLE_BROWSER || 'chromium';
const server = await createServer({
  root: fileURLToPath(new URL('..', import.meta.url)),
  server: { host: '127.0.0.1', port: 0, watch: null, hmr: false }, logLevel: 'error',
  plugins: [{ name: 'bundle-image-test-only', enforce: 'pre', transform(code, id) {
    if (!id.replaceAll('\\', '/').endsWith('/src/renderer.js')) return;
    return code + '\nwindow.bundleImageUI = {state, open:displayDocument, text:editorContent, tools:documentTools};';
  } }]
});
let browser;
try {
  await server.listen();
  browser = await playwright[engine].launch({ headless: true,
    ...(engine === 'chromium' && process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {}) });
  const page = await browser.newPage({ viewport: { width: 1440, height: 2000 } });
  const errors = [], remote = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => {
    if (new URL(route.request().url()).hostname === '127.0.0.1') return route.continue();
    remote.push(route.request().url()); return route.abort();
  });
  await page.addInitScript(() => {
    localStorage.setItem('language', 'en');
    localStorage.setItem('editorPresentation', 'instant');
    localStorage.setItem('editorLayout', 'editor-only');
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => window.quilliteMarkdown && window.bundleImageUI && document.querySelector('#fileList')?.childElementCount);
  await page.evaluate(() => {
    const canvas = document.createElement('canvas'); canvas.width = 3; canvas.height = 2;
    const context = canvas.getContext('2d'); context.fillStyle = '#0a6'; context.fillRect(0, 0, 3, 2);
    const png = canvas.toDataURL('image/png');
    const svg = 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="3" height="2"><rect width="3" height="2" fill="green"/></svg>');
    const directory = '/owned/bundle-sessions/issue23/work/Document.textbundle';
    const refs = ['assets/local.png', './assets/local.png', 'assets/a%20b.png', 'assets/%E5%9B%BE.png', 'assets/extensionless-svg'];
    const content = '# Package images\n\n' + refs.map((ref, i) => `![local-${i}](${ref})`).join('\n\n')
      + '\n\n<img alt="local-html" src="assets/html.png">\n\n![remote](https://image.invalid/no-request.png)\n';
    const audit = window.bundleImageAudit = { directory, refs: [...refs, 'assets/html.png'], calls: [], content };
    Object.assign(window.quilliteMarkdown, {
      canEditFile: async () => true, reportErrorLog: async () => {},
      readImageData: async (ref, base) => {
        audit.calls.push([ref, base]);
        if (base !== directory || !audit.refs.includes(ref)) throw new Error('IMAGE_OUTSIDE_BUNDLE');
        return ref === 'assets/extensionless-svg' ? svg : png;
      },
      saveRecoverySnapshot: async () => {}, clearRecoverySnapshot: async () => {}
    });
    return bundleImageUI.open({ path: '/origin/Document.textpack', name: 'Document.textpack', directory,
      content, resourcePath: `${directory}/text.md`, packageDirectory: '/origin',
      bundleKind: 'textpack', bundleSessionId: 'issue23', bundleTextPath: 'Document.textbundle/text.md', revision: 'a'.repeat(64) });
  });
  const decoded = async selector => {
    await page.waitForFunction(selector => {
      const images = [...document.querySelectorAll(selector)];
      return images.length === 6 && images.every(img => img.complete && img.naturalWidth === 3 && img.naturalHeight === 2);
    }, selector);
  };
  await decoded('#markdownContent img[alt^="local-"]');
  assert.equal(await page.locator('#markdownContent img[alt="remote"]').getAttribute('src'), null);
  assert.deepEqual(remote, []);
  console.log('PASS ' + engine + ': bundle reader decodes relative, dot-relative, encoded and HTML local images without network consent');
  await page.locator('#editButton').click();
  await page.locator('#markdownEditor > .cm-editor').waitFor();
  // Instant widgets may stay as source while the initial selection is on a
  // block; move to the heading before asserting the remaining image widgets.
  await page.locator('#markdownEditor .cm-content').press('Control+Home');
  await decoded('#markdownEditor img[alt^="local-"]');
  assert.deepEqual(remote, []);
  await page.locator('#restoreLivePreviewButton').click();
  await decoded('#editorPreviewContent img[alt^="local-"]');
  assert.equal(await page.locator('#editorPreviewContent img[alt="remote"]').getAttribute('src'), null);
  assert.deepEqual(remote, []);
  const calls = await page.evaluate(() => bundleImageAudit.calls);
  for (const [ref, directory] of calls) {
    assert.equal(directory, '/owned/bundle-sessions/issue23/work/Document.textbundle');
    assert.ok(['assets/local.png', './assets/local.png', 'assets/a%20b.png', 'assets/%E5%9B%BE.png', 'assets/extensionless-svg', 'assets/html.png'].includes(ref));
  }
  assert.deepEqual(errors, []);
  console.log('PASS ' + engine + ': bundle instant editor and split preview decode package images using the managed resource base');
  // A responsive HTML image still has a safe local fallback. Dropping srcset
  // must not classify that fallback as a blocked remote image.
  await page.evaluate(() => bundleImageUI.open({
    ...bundleImageUI.state.currentFile, path: '/origin/responsive.textpack', name: 'responsive.textpack',
    content: '# Responsive local fallback\n\n<img alt="local-fallback" src="assets/html.png" srcset="https://image.invalid/no-srcset-request.png 2x">\n\n'
      + '<img alt="remote-primary" src="https://image.invalid/no-src-request.png" srcset="assets/html.png 2x">\n\n'
      + '<img alt="srcset-only" srcset="https://image.invalid/no-srcset-only-request.png 2x">\n'
  }));
  await page.waitForFunction(() => {
    const img = document.querySelector('#markdownContent img[alt="local-fallback"]');
    return img?.complete && img.naturalWidth === 3;
  }, null, { timeout: 5000 });
  assert.equal(await page.locator('#markdownContent img[alt="local-fallback"]').getAttribute('srcset'), null);
  assert.equal(await page.locator('#markdownContent img[alt="local-fallback"]').getAttribute('data-remote-image-blocked'), null);
  assert.equal(await page.locator('#markdownContent img[alt="remote-primary"]').getAttribute('src'), null);
  assert.equal(await page.locator('#markdownContent img[alt="remote-primary"]').getAttribute('srcset'), null);
  assert.equal(await page.locator('#markdownContent img[alt="remote-primary"]').getAttribute('data-remote-image-blocked'), 'true');
  assert.equal(await page.locator('#markdownContent img[alt="srcset-only"]').getAttribute('src'), null);
  assert.equal(await page.locator('#markdownContent img[alt="srcset-only"]').getAttribute('srcset'), null);
  assert.equal(await page.evaluate(() => bundleImageUI.state.currentFile.content.includes('https://image.invalid/no-srcset-request.png')), true);
  assert.equal(await page.evaluate(() => bundleImageAudit.calls.some(([ref]) => /^https?:/i.test(ref))), false);
  assert.deepEqual(remote, []);
  assert.deepEqual(errors, []);
  console.log('PASS ' + engine + ': responsive image local fallback decodes while remote srcset remains blocked');
  const sample='https://skillagent.bj.bcebos.com/sandbox_exports/20261125/149566a_02_主力四阶段与买点.png';
  let requests=0;
  await page.route('https://skillagent.bj.bcebos.com/**', async route=>{
    assert.equal(decodeURI(route.request().url()),sample); requests++;
    if(process.env.ISSUE23_LIVE_IMAGE==='1') return route.continue();
    return route.fulfill({contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jXxkAAAAASUVORK5CYII=','base64')});
  });
  const openSample=()=>page.evaluate(url=>bundleImageUI.open({...bundleImageUI.state.currentFile,
    path:'/origin/online.textpack',name:'online.textpack',content:'# Diagram\n\n![example]('+url+')\n\nEnd.'}),sample);
  await openSample();
  if(!await page.evaluate(()=>bundleImageUI.state.editing)) await page.locator('#editButton').click();
  await page.locator('#markdownEditor .cm-content').press('Control+Home');
  if(await page.locator('#restoreLivePreviewButton').isVisible())await page.locator('#restoreLivePreviewButton').click();
  const control=page.locator('#editorPreviewContent .bundle-image-consent button').first();
  await control.waitFor();page.once('dialog',d=>d.dismiss());await control.click();
  assert.equal(requests,0,'opening and declining consent must make zero image requests');
  page.once('dialog',d=>d.accept());await control.click();
  for(const owner of ['#editorPreviewContent','#markdownEditor','#markdownContent']) {
    if(owner==='#markdownContent')await page.locator('#editButton').click();
    await page.waitForFunction(owner=>{
      const img=document.querySelector(owner+' img[alt="example"]');
      return img && img.complete && img.naturalWidth>0;
    },owner,{timeout:8000}).catch(async error=>{throw new Error(owner+' did not decode: '+await page.locator(owner+' img[alt="example"]').evaluateAll(imgs=>JSON.stringify(imgs.map(i=>[i.hasAttribute('src'),i.complete,i.naturalWidth,i.hidden])))+' (requests='+requests+')',{cause:error});});
  }
  assert.ok(requests>0);assert.deepEqual(errors,[]);
  await openSample();
  assert.equal(await page.locator('#markdownContent img[alt=example]').getAttribute('src'),null);
  console.log('PASS '+engine+': Chinese HTTPS image stays offline until consent, then decodes in reader, split and already-open live editor');
  await page.evaluate(()=>{
    window.batchCalls=[];window.checkedPaths=[];window.failAt=0;
    Object.assign(quilliteMarkdown,{
      chooseImageFiles:async()=>['one.png','two.png','three.png'],
      importImage:async(base,name)=>'assets/'+name,
      savePastedImage:async(base,data)=>{
        const n=batchCalls.push(base);
        if(!data.startsWith('data:image/png;base64,')) throw Error('expected PNG');
        if(n===failAt)throw Error('synthetic import failure');
        return 'assets/clipboard-'+n+'.png';
      },
      checkDocumentAssets:async(base,refs)=>{checkedPaths.push([base,refs]);return [];},
      readImageData:async()=>document.createElement('canvas').toDataURL()
    });
  });
  if(!await page.evaluate(()=>bundleImageUI.state.editing))await page.locator('#editButton').click();
  await page.locator('[data-editor-presentation="source"]').click();
  const editor=page.locator('#markdownEditor .cm-content').first();
  await editor.press('Control+End');
  const before=await page.evaluate(()=>bundleImageUI.text());
  const paste=(n,mixed=false)=>editor.evaluate((el,{n,mixed})=>{
    const png=Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jXxkAAAAASUVORK5CYII='),c=>c.charCodeAt(0));
    const dt=new DataTransfer();
    if(mixed){
      dt.setData('text/plain','Opening\nCaption\nClosing');
      dt.setData('text/html','<p><strong>Opening</strong></p><img alt="first" src="https://image.invalid/one.png"><p>Caption</p><img alt="second" src="https://image.invalid/two.png"><p>Closing</p>');
    }
    for(let i=1;i<=n;i++)dt.items.add(new File([png],'shot-'+i+'.png',{type:'image/png'}));
    const ev=new Event('paste',{bubbles:true,cancelable:true});Object.defineProperty(ev,'clipboardData',{value:dt});el.dispatchEvent(ev);
    return ev.defaultPrevented;
  },{n,mixed});
  assert.ok(await paste(2,true));
  await page.waitForFunction(start=>bundleImageUI.text()!==start,before);
  const mixedContent=await page.evaluate(()=>bundleImageUI.text());
  assert.match(mixedContent.slice(before.length),/\*\*Opening\*\*\s*!\[first\]\(https:\/\/image\.invalid\/one\.png\)\s*Caption\s*!\[second\]\(https:\/\/image\.invalid\/two\.png\)\s*Closing/);
  assert.equal(await page.evaluate(()=>batchCalls.length),0,'do not import duplicate attachment representations of rich HTML images');
  await editor.press('Control+z');assert.equal(await page.evaluate(()=>bundleImageUI.text()),before);
  console.log('PASS '+engine+': formatted text, captions and both image references survive mixed paste in order, with one undo');
  assert.ok(await paste(10));
  await page.waitForFunction(()=>bundleImageUI.text().includes('assets/clipboard-10.png'));
  const inserted=await page.evaluate(()=>bundleImageUI.text().match(/assets\/clipboard-\d+\.png/g));
  assert.deepEqual(inserted,Array.from({length:10},(_,i)=>'assets/clipboard-'+(i+1)+'.png'));
  assert.ok(await page.evaluate(()=>batchCalls.every(base=>base===bundleImageUI.state.currentFile.resourcePath)));
  await page.evaluate(()=>bundleImageUI.tools.open('check'));
  await page.getByRole('button',{name:'Check document',exact:true}).click();
  await page.waitForFunction(()=>checkedPaths.length===1);
  assert.equal(await page.evaluate(()=>checkedPaths[0][0]===bundleImageUI.state.currentFile.resourcePath && checkedPaths[0][1].length===10),true);
  await page.locator('#documentToolsDialog').getByRole('button',{name:'Close',exact:true}).click();
  await editor.press('Control+z');assert.equal(await page.evaluate(()=>bundleImageUI.text()),before);
  assert.ok(await paste(33));assert.equal(await page.evaluate(()=>batchCalls.length),10);
  await page.evaluate(()=>{failAt=13;});assert.ok(await paste(6));
  await page.waitForFunction(()=>bundleImageUI.text().includes('clipboard-12.png'));
  assert.equal(await page.evaluate(()=>bundleImageUI.text().includes('clipboard-13.png')),false);
  assert.equal(await page.evaluate(()=>batchCalls.length),13);
  const imageButton=page.locator('[data-format="image"]');
  if(await imageButton.isVisible())await imageButton.click();
  else {await page.locator('#moreFormatButton').click();await page.locator('#moreFormatMenu [data-format-command="image"]:visible').click();}
  await page.locator('#pickLocalImage').click();
  await page.waitForFunction(()=>bundleImageUI.text().includes('assets/three.png'));
  assert.deepEqual(await page.evaluate(()=>bundleImageUI.text().match(/assets\/(?:one|two|three)\.png/g)),['assets/one.png','assets/two.png','assets/three.png']);
  console.log('PASS '+engine+': ten clipboard images in order, one undo, bounded batch and partial failure, native picker bridge, checker resource base');
} finally { await browser?.close(); await server.close(); }
