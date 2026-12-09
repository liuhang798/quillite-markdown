// Hold a local preview operation at a deterministic boundary. No network images or native disk writes.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';

const {chromium} = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const server = await createServer({
  root: fileURLToPath(new URL('..', import.meta.url)), server:{host:'127.0.0.1',port:0,hmr:false,watch:null}, logLevel:'error',
  plugins:[{name:'local-file-and-image-timing',enforce:'pre',transform(code,id){
    const path=id.replaceAll('\\','/');
    if(path.endsWith('/src/main.js')){
      const original="onOpenFile: callback => desktopRuntime ? EventsOn('file:open-from-main', callback) : () => {}";
      assert.ok(code.includes(original));
      return code.replace(original,"onOpenFile: callback => { window.openFixture=callback; return () => {}; }");
    }
    if(path.endsWith('/src/renderer.js')){
      const original='async function waitForPreviewImages(container, timeout = 3000) {';
      assert.ok(code.includes(original));
      return code.replace(original,original+' if (window.fixtureImage) await window.fixtureImage();');
    }
  }}]
});
let browser;
try {
  await server.listen();
  browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE || undefined});
  const page=await browser.newPage({viewport:{width:1500,height:1000}});
  await page.route(/^https?:/,r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(()=>typeof window.openFixture==='function');
  const open=async (name,body=name)=>{
    await page.evaluate(async ([name,body])=>window.openFixture({name:name+'.md',path:'C:/fixtures/'+name+'.md',directory:'C:/fixtures',content:'# '+body,revision:body}),[name,body]);
    await page.waitForFunction(body=>document.querySelector('#markdownContent h1')?.textContent===body,body);
  };
  await open('Alpha');
  await page.evaluate(()=>{
    window.reads=[];
    window.quilliteMarkdown.readFile=path=>{
      window.reads.push(path.split('/').pop());
      if(path.endsWith('/Alpha.md')) return new Promise(done=>{window.finishRead=()=>done({path,content:'# Old Alpha'});});
      return Promise.resolve({path,name:'Gamma.md',directory:'C:/fixtures',content:'# Gamma on disk',revision:'new'});
    };
    window.dispatchEvent(new Event('focus'));
  });
  await page.waitForFunction(()=>typeof window.finishRead==='function');
  await open('Beta'); await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
  await open('Gamma'); await page.evaluate(()=>{for(let i=0;i<5;i++)window.dispatchEvent(new Event('focus'));window.finishRead();});
  await page.waitForFunction(()=>document.querySelector('#markdownContent h1')?.textContent==='Gamma on disk');
  assert.deepEqual(await page.evaluate(()=>window.reads),['Alpha.md','Gamma.md']);
  await page.evaluate(()=>{
    window.writes=[];
    for(const name of ['exportHTML','exportPlainHTML','exportDOCX','exportPDF']){
      window.quilliteMarkdown[name]=async (path,title,html)=>{window.writes.push({name,path,title,html});return 'fixture-output';};
    }
  });
  for(const [format,bridge] of [['docx','exportDOCX'],['html','exportHTML'],['html-plain','exportPlainHTML'],['pdf','exportPDF']]){
    await open('Alpha');
    await page.evaluate(()=>{window.writes=[];window.releaseImage=null;window.fixtureImage=()=>new Promise(done=>{window.releaseImage=done;});});
    await page.locator('#documentExportButton').click();
    await page.locator('[data-export-format="'+format+'"]').click();
    await page.locator('#confirmExportCenter').click();
    await page.waitForFunction(()=>typeof window.releaseImage==='function');
    // Also test re-opening exactly the same path with a new document session.
    await open(format==='html'?'Alpha':'Beta','Replacement');
    await page.evaluate(()=>{window.fixtureImage=null;window.releaseImage();});
    await page.waitForFunction(()=>!document.querySelector('#confirmExportCenter').disabled);
    assert.equal(await page.evaluate(()=>window.writes.length),0,format+' must cancel before the bridge');
    // An intentional new export must work normally.
    await page.locator('#confirmExportCenter').click();
    await page.waitForFunction(()=>window.writes.length===1);
    const [w]=await page.evaluate(()=>window.writes);
    assert.equal(w.name,bridge);assert.ok(w.path.endsWith('/'+w.title));assert.ok(w.html.includes('Replacement'));
    await page.waitForFunction(()=>document.querySelector('#exportCenterDialog').classList.contains('hidden'));
  }
  console.log('PASS: coalesced refresh, stale exports cancelled, deliberate re-export in four formats.');
} finally { await browser?.close(); await server.close(); }
