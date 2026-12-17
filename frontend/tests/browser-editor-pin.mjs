// Use the real editor and recent-file UI; only native file selection is simulated.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const engine = process.env.OUTLINE_BROWSER || 'chromium';
const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const server = await createServer({
  root: fileURLToPath(new URL('..', import.meta.url)),
  server: {host:'127.0.0.1', port:0, watch:null, hmr:false}, logLevel:'error',
  plugins: [{name:'editor-outline-test', enforce:'pre', transform(code, id) {
    if (id.replaceAll('\\','/').endsWith('/src/renderer.js')) {
      return code + '\nwindow.outlineTest={editor:()=>codeEditor, indexed:()=>outlineDocument===codeEditor.state.doc, replaceEditorContent};';
    }
  }}],
});
let browser;
try {
  await server.listen();
  browser = await pw[engine].launch({headless:true, ...(engine==='chromium' ? {executablePath:process.env.BROWSER_EXECUTABLE} : {})});
  const page = await browser.newPage({viewport:{width:1500,height:850},locale:'zh-CN'});
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', e=>errors.push(e.message));
  await page.route('**/*', r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  const at = s=>page.locator(s);
  const open = async () => {
    await page.goto(server.resolvedUrls.local[0]);
    await page.waitForFunction(()=>window.outlineTest && window.quilliteMarkdown && document.querySelector('#fileList')?.childElementCount);
    await page.evaluate(()=>{
      const content=Array.from({length:64},(_,n)=>'## Section '+n+'\n\nBody '+n+'\n\n').join('');
      window.quilliteMarkdown.openFile=async()=>({name:'long.md',path:'/sample/long.md',directory:'/sample',revision:'v1',content});
      window.quilliteMarkdown.canEditFile=async()=>true;
    });
    await at('#openFileButton').click();
    await at('#markdownContent h2').first().waitFor();
  };
  const pin=at('#pinEditorToc'), trigger=at('#compactTocButton'), divider=at('#tocResizer'), panel=at('#tocPanel');
  const active = name=>page.waitForFunction(name=>document.querySelector('#toc a.active')?.textContent.trim()===name,name);
  const checkDocked=async()=>{
    await divider.waitFor();
    assert.equal(await pin.getAttribute('aria-pressed'),'true');
    assert.ok(await trigger.isHidden() && await at('#compactTocBackdrop').isHidden());
    // Returning from a collapsed reader transitions the panel from zero width.
    // Measure both panes in the same frame after the layout transition.
    const layout=await panel.evaluate(async el=>{
      const initial=el.getBoundingClientRect().width;
      await Promise.allSettled(el.getAnimations().map(animation=>animation.finished));
      const dock=el.getBoundingClientRect();
      return {initial, width:dock.width, overlap:document.querySelector('#editorView').getBoundingClientRect().right-dock.left};
    });
    if (layout.initial<120) console.log('Dock width after transition',layout.initial,layout.width);
    assert.ok(layout.overlap<=1 && layout.width>=120, JSON.stringify(layout));
  };
  await open();
  assert.ok(await pin.isHidden());
  await at('#closeCompactToc').click();
  await at('#editButton').click();
  await at('[data-editor-presentation="live"]').click();
  await trigger.click();
  await pin.click();
  await checkDocked();
  const before=await panel.boundingBox();
  const handle=await divider.boundingBox();
  await page.mouse.move(handle.x+handle.width/2,handle.y+90);
  await page.mouse.down();
  await page.mouse.move(handle.x+handle.width/2-55,handle.y+90,{steps:5});
  await page.mouse.up();
  const width=(await panel.boundingBox()).width;
  assert.ok(width>before.width+45);
  for (const mode of ['live','source']) {
    await at('[data-editor-presentation="'+mode+'"]').click();
    await checkDocked();
    await at('#tocSearchInput').fill('Section 35');
    await at('#toc a').filter({hasText:'Section 35'}).click();
    await active('Section 35');
    assert.ok(await page.evaluate(()=>outlineTest.editor().hasFocus));
    await at('#clearTocSearch').click();
    await page.evaluate(()=>outlineTest.editor().scrollDOM.scrollTop=0);
    await active('Section 0');
    await page.evaluate(()=>{
      const view=outlineTest.editor();
      view.dispatch({selection:{anchor:view.state.doc.line(11).from}});
    });
    await active('Section 2');
    assert.equal(await page.evaluate(()=>outlineTest.editor().scrollDOM.scrollTop),0);
    await page.evaluate(()=>outlineTest.editor().scrollDOM.scrollTop=15);
    await active('Section 0');
    await checkDocked();
  }
  console.log('PASS',engine,'pin, resize, jump, focus and section tracking');
  await open();
  await at('#editButton').click();
  await checkDocked();
  assert.ok(Math.abs((await panel.boundingBox()).width-width)<2);
  await page.setViewportSize({width:1080,height:800});
  await trigger.waitFor();
  assert.ok(await divider.isHidden());
  await trigger.click();
  await at('#toc a').first().click();
  assert.equal(await trigger.getAttribute('aria-expanded'),'false');
  const change = text=>page.evaluate(text=>{
    const view=outlineTest.editor();
    view.dispatch({changes:{from:0,to:view.state.doc.line(1).to,insert:'## '+text}});
    view.scrollDOM.scrollTop=60;
  },text);
  await change('Edited while closed');
  await page.waitForTimeout(450);
  assert.equal(await page.evaluate(()=>outlineTest.indexed()),false);
  await page.setViewportSize({width:1500,height:850});
  await checkDocked();
  await at('#toc a').filter({hasText:'Edited while closed'}).waitFor();
  await change('Edited while pinned');
  await at('#toc a').filter({hasText:'Edited while pinned'}).waitFor();
  // Click the still-visible item within the 300 ms outline refresh delay.
  // The new heading has the same title and ordinal as the old target.
  const body=await page.evaluate(()=>{
    const view=outlineTest.editor();
    const link=[...document.querySelectorAll('#toc a')].find(a=>a.textContent==='Section 35');
    const insert='## Section 35\n\nInserted body\n\n';
    const pos=view.state.doc.line(141).from;
    view.dispatch({changes:{from:pos,insert}});
    view.dispatch({changes:{from:0,insert:'\n'}});
    link.click();
    return view.state.doc.line(view.state.doc.lineAt(view.state.selection.main.head).number+2).text;
  });
  assert.equal(body,'Body 35');
  await page.evaluate(()=>outlineTest.replaceEditorContent('## Refreshed\n\n## Duplicate\n\n## Duplicate\n',true));
  await at('#toc a').filter({hasText:'Refreshed'}).waitFor();
  assert.equal(await page.evaluate(()=>{
    const view=outlineTest.editor(), link=document.querySelectorAll('#toc a')[1];
    view.dispatch({changes:{from:view.state.doc.line(3).from,to:view.state.doc.line(5).from},selection:{anchor:0}});
    link.click();
    return view.state.selection.main.head;
  }),0);
  console.log('PASS',engine,'pending outline click follows the original heading');
  await at('#exitEditButton').click();
  await trigger.waitFor();
  assert.ok(await pin.isHidden());
  assert.equal(await page.evaluate(()=>localStorage.getItem('tocPanelCollapsed')),'true');
  await at('#editButton').click();
  await checkDocked();
  await pin.click();
  await trigger.waitFor();
  assert.ok(await divider.isHidden());
  assert.equal(await page.evaluate(()=>localStorage.getItem('editorTocPinned')),'false');
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,'reload, narrow fallback, deferred refresh, independent reader settings and unpin');
} finally { await browser?.close(); await server.close(); }
