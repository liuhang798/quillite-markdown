// Offline release-bundle smoke. No real document, account, or installation is used.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {preview} from 'vite';
const playwright = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.env.TABLE_BROWSER || 'chromium';
const server = await preview({preview:{host:'127.0.0.1',port:0},logLevel:'error'});
let browser;
try {
  browser = await playwright[engine].launch({headless:true,...(engine === 'chromium' && process.env.BROWSER_EXECUTABLE ? {executablePath:process.env.BROWSER_EXECUTABLE} : {})});
  const page = await browser.newPage({locale:'fr-CA',viewport:{width:1280,height:900}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
  await page.addInitScript(() => {
    localStorage.setItem('editorPresentation','live');
    localStorage.setItem('editorLayout','editor-only');
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => window.quilliteMarkdown && document.querySelector('#fileList')?.childElementCount);
  const row = values => '| ' + values.join(' | ') + ' |';
  const table = (n,m) => [row(Array(m).fill('Field')), row(Array(m).fill('---')),
    ...Array.from({length:n-1},(_,i)=> row(Array.from({length:m},(_,j)=> 'Item '+i+'.'+j)))].join('\n');
  const content = ['Intro\n\n'.repeat(60), ...Array(3).fill(table(12,8)), 'End\n\n'.repeat(60)].join('\n\n');
  await page.evaluate(content => {
    window.quilliteMarkdown.openFile=async()=>({path:'Scroll.md',name:'Scroll.md',directory:'.',content});
  },content);
  await page.locator('#openFileButton').click();
  await page.locator('#markdownContent table').first().waitFor();
  async function measure(edit) {
    const pane=page.locator(edit?'#markdownEditor > .cm-editor > .cm-scroller':'.reader-pane');
    await page.waitForTimeout(400);
    await pane.hover();
    await pane.evaluate(p=>{
      const sample=window.sample={peak:0,far:0,seen:false,maxGap:0,slow:0};
      let t=performance.now();
      const frame=()=>{
        const now=performance.now();
        if(now-t>50) sample.slow++;
        sample.maxGap=Math.max(sample.maxGap,Math.round(now-t));t=now;
        sample.far=Math.max(p.scrollTop,sample.far);
        sample.peak=Math.max(sample.peak,p.querySelectorAll('.cm-live-table .cm-editor').length);
        if([...p.querySelectorAll('table')].some(table=>table.getBoundingClientRect().bottom>200 && table.getBoundingClientRect().top<innerHeight))sample.seen=true;
        window.handle=requestAnimationFrame(frame);
      };
      frame();
    });
    for(const direction of [1,-1]) for(let i=0;i<38;i++)await page.mouse.wheel(0,direction*240);
    await page.waitForTimeout(150);
    return page.evaluate(()=>{cancelAnimationFrame(window.handle);return window.sample;});
  }
  const reader=await measure(false);
  await page.locator('#editButton').click();
  await page.locator('[data-editor-presentation="live"]').click();
  await page.locator('#markdownEditor > .cm-editor > .cm-scroller').waitFor();
  const live=await measure(true);
  console.log(engine,JSON.stringify({reader,live}));
  assert.ok(reader.seen && live.seen);
  assert.ok(live.far > 3000, 'scroll into the table region');
  // Wall-clock timings vary with load; guard the source of repeated stalls.
  assert.equal(live.peak, 0, 'passive scrolling should not mount one editor per cell');
  assert.deepEqual(errors,[]);
} finally {
  await browser?.close();
  await server.close();
}
