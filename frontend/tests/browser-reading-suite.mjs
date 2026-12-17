// Synthetic local documents only. Exercise the production renderer and real DOM
// selections; mock only Wails native file dialogs and the platform clipboard.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine=process.env.READER_BROWSER || 'chromium';
const server=await createServer({root:fileURLToPath(new URL('..',import.meta.url)),server:{host:'127.0.0.1',port:0,hmr:false,watch:null},logLevel:'error',
  plugins:[{name:'reader-audit',enforce:'pre',transform(code,id){
    if(id.replaceAll('\\','/').endsWith('/src/renderer.js'))return code+'\nwindow.audit={state,displayDocument,renderFileList,setSidebarMode,editor:()=>codeEditor,exportHTML:()=>cleanRenderedHTMLForExport(els.content),openRenameDocument};';
  }}]});
let browser;
try {
  await server.listen();
  browser=await pw[engine].launch({headless:true,...(engine==='chromium'?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
  const page=await browser.newPage({viewport:{width:1500,height:860},locale:'en-US'}), errors=[];
  page.setDefaultTimeout(7200);
  page.on('pageerror',e=>{errors.push(e.message);console.error('page error',e.message);});
  await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(()=>window.audit && window.quilliteMarkdown && document.querySelector('#fileList')?.childElementCount);
  await page.evaluate(()=>{
    const encode=(name,content)=>({name,path:'/local/'+name,directory:'/local',content,revision:'r1'});
    const gap=Array.from({length:62},(_,i)=>'Line '+i).join('\n\n');
    const body=['# First','A plain paragraph.','[Open data](data.md#actual)','## Requirements',
      '| Name | Expected |\n| --- | --- |\n| simple | 为字符串，解析一次即得到原卡片。 |\n| code | `query` 为字符串，解析一次即得到原卡片。 |',
      gap,'## More','A note with `query` and [link](https://invalid.test).',gap,'## Last','The end.'].join('\n\n');
    const data=['# Data','orderId intro',gap,'## Actual','| key | value |\n| --- | --- |\n| aa | orderId FIRST |\n| bb | orderId SECOND |',gap].join('\n\n');
    const docs=[encode('spec.md',body),encode('data.md',data),encode('orderId.md','# Other'),encode('copy.md',body)];
    const {state,displayDocument,renderFileList}=audit;
    state.root='/local';
    state.recentFiles=state.files=docs;
    state.sidebarMode='recent'; state.explorerFiles=docs;
    window.docs=docs;
    const api=window.quilliteMarkdown;
    window.scans=[]; window.details=[];
    api.openRecentFile=async path=>({...docs.find(d=>d.path===path)});
    api.searchLibraryFiles=async(mode,root,q,paths)=>{
      scans.push({mode,root,q,paths});
      return {paths:paths.filter(p=>docs.find(d=>d.path===p)?.content.toLowerCase().includes(q)),skipped:0};
    };
    api.libraryExcerpts=async(mode,root,q,paths,expand)=>{
      details.push({mode,root,q,paths,expand});
      const {liveHits}=await import('/src/library-hit.js');
      return {hits:paths.map(path=>({path,rows:liveHits(docs.find(d=>d.path===path).content,q,expand?101:2)}))};
    };
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async s=>{window.copied=s;}}});
    api.saveReadingNotes=async(path,notes)=>{window.exported={path,notes};return {path:'notes.md'};};
    window.openDoc=i=>displayDocument({...docs[i]},{addToLibrary:false});
    openDoc(0);
    renderFileList();
  });
  const by=selector=>page.locator(selector);
  const mark=async(selector,piece,color)=>{
    const el=by('#markdownContent '+selector).first();
    await el.scrollIntoViewIfNeeded();
    const [x,y]=await el.evaluate((el,text)=>{
      const all=document.createTreeWalker(el,NodeFilter.SHOW_TEXT), range=new Range();
      const start=el.textContent.indexOf(text), end=start+text.length;
      if (start<0) throw Error(text);
      let i=0;
      for (let n;(n=all.nextNode());i+=n.length) {
        if (start>=i && start<i+n.length) range.setStart(n,start-i);
        if (end>i && end<=i+n.length) {range.setEnd(n,end-i);break;}
      }
      const s=getSelection(); s.removeAllRanges(); s.addRange(range);
      const b=range.getClientRects()[0];return [b.left+b.width/2,b.top+b.height/2];
    },piece);
    await page.mouse.click(x,y,{button:'right'});
    await by('#readingMarkMenu [data-color='+color+']').click();
  };
  const reader=by('.reader-pane'), pos=()=>reader.evaluate(e=>e.scrollTop);
  const at=async y=>{
    try { await page.waitForFunction(y=>Math.abs(document.querySelector('.reader-pane').scrollTop-y)<6,y); }
    catch { throw new Error('Expected '+y+', got '+await pos()+'; '+JSON.stringify(await page.evaluate(()=>audit.state.readingMemory.capture()))); }
  };
  const baseline=await page.evaluate(()=>audit.exportHTML());
  await mark('p','plain','yellow');
  await mark('tbody tr:nth-child(2) td:nth-child(2)','串，解析一次','mint');
  await mark('p:has(code)','query and link','rose');
  await by('#showMarks').click();
  const jump=by('#markResults .mark-jump');
  assert.equal(await jump.count(),3);
  assert.equal(await by('#markResults h4').count(),3);
  await by('#markResults .mark-note').nth(2).click();
  await by('.reading-note-dialog textarea').fill('PRIVATE <img src=x> [secret](abc)');
  await by('.reading-note-dialog footer button').last().click();
  await by('#markFilter').fill('PRIVATE');
  assert.equal(await jump.count(),1);
  assert.equal(await by('#markResults img').count(),0);
  await by('#markFilter').fill('');
  const checks=by('#markResults input[type=checkbox]');
  await checks.nth(0).check(); await checks.nth(2).check();
  await by('#copyExcerpts').click();
  assert.equal(await page.evaluate(()=>window.copied),'plain\n\nquery and link');
  await by('#exportNotes').click();
  const exported=await page.evaluate(()=>window.exported);
  assert.match(exported.notes,/## First[\s\S]*## Requirements[\s\S]*## More[\s\S]*PRIVATE/);
  assert.ok(!exported.notes.includes('<img'));
  assert.ok(await page.evaluate(async raw=>{
    const {marked}=await import('/node_modules/marked/lib/marked.esm.js');
    const tpl=document.createElement('template');
    tpl.innerHTML=marked.parse(raw);
    return !tpl.content.querySelector('img,a') && tpl.content.textContent.includes('PRIVATE <img src=x> [secret](abc)');
  },exported.notes));
  assert.equal(await page.evaluate(()=>audit.exportHTML()),baseline);
  assert.ok(await page.evaluate(()=>audit.state.currentFile.content===docs[0].content&&!audit.state.dirty));
  await page.evaluate(()=>openDoc(3));
  await by('#showMarks').waitFor({state:'hidden'});
  await page.evaluate(()=>openDoc(0));
  await by('#showMarks').click();
  await by('#markColor').selectOption('rose');
  assert.equal(await jump.count(),1);
  assert.match(await jump.textContent(),/PRIVATE/);
  await reader.evaluate(el=>el.scrollTo({top:0,behavior:'instant'}));
  await page.mouse.move(650,500);await page.mouse.wheel(0,60);
  await page.waitForFunction(()=>document.querySelector('.reader-pane').scrollTop>0);
  const beforeJump=await pos();
  await jump.click();
  const target=await pos();
  assert.ok(target>1000);
  await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
  assert.equal(await page.evaluate(()=>CSS.highlights.has('mark-jump')),false);
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  await by('#readingBack').click();await at(beforeJump);
  await by('#readingForward').click();await at(target);
  console.log('PASS notes: table, code/link, three sections, copy, export, privacy, reopen, filter, jumps');
  await by('#showOutline').click();
  const headingTop=await by('#markdownContent h1').evaluate(h=>{const r=h.closest('.reader-pane');return Math.max(0,r.scrollTop+h.getBoundingClientRect().top-r.getBoundingClientRect().top-28);});
  await by('#toc a').first().click();
  await at(headingTop);
  await page.keyboard.press('Alt+ArrowLeft');
  await at(target);
  await page.keyboard.press('Alt+ArrowRight');
  await at(headingTop);
  assert.equal(await by('#readingForward').isDisabled(),true);
  await page.mouse.move(650,500);await page.mouse.wheel(0,450);
  await page.waitForFunction(()=>document.querySelector('.reader-pane').scrollTop>250);
  const origin=await pos();
  const input=by('#librarySearchInput');
  await input.fill('orderId');
  const preview=by('.library-excerpt').first();
  await preview.waitFor();
  assert.deepEqual(await by('#fileList strong').allTextContents(),['orderId','data']);
  assert.match(await preview.textContent(),/3.*orderId/);
  await by('.excerpt-more').click();
  const hits=by('.excerpt-list .library-excerpt');
  await hits.last().waitFor();
  assert.equal(await hits.count(),3);
  await hits.last().click();
  await page.waitForFunction(()=>CSS.highlights.get('library-hit')?.size===1);
  assert.equal(await page.evaluate(()=>[...CSS.highlights.get('library-hit')][0].startContainer.parentElement.closest('td')?.textContent.trim()),'orderId SECOND');
  const matchPos=await pos();
  assert.ok(matchPos>900);
  await by('#readingBack').click();
  await at(origin);
  assert.equal(await input.inputValue(),'orderId');
  await by('#readingForward').click();
  await at(matchPos);
  await by('#readingBack').click(); await at(origin);
  await preview.waitFor();
  await by('#toggleExcerpts').click();
  await preview.waitFor({state:'hidden'});
  await by('#searchInFolder').click();
  assert.equal(await input.inputValue(),'orderId');
  assert.equal(await page.evaluate(()=>audit.state.sidebarMode),'explorer');
  await by('#toggleExcerpts').click();
  await preview.waitFor();
  await by('#fileList .file-item').last().click();
  await at(matchPos);
  assert.equal(await page.evaluate(()=>CSS.highlights.has('library-hit')),false);
  console.log('PASS search: file vs excerpt, all hits, exact table row, folder scope, toggle, reading trail');
  await input.fill('');
  await page.evaluate(()=>openDoc(0));
  const link=by('#markdownContent a').filter({hasText:'Open data'});
  await link.scrollIntoViewIfNeeded();
  const linkOrigin=await pos();
  await link.click();
  await page.waitForFunction(()=>audit.state.currentFile.path===docs[1].path && document.querySelector('.reader-pane').scrollTop>900);
  await by('#readingBack').click();
  await page.waitForFunction(()=>audit.state.currentFile.path===docs[0].path);
  await at(linkOrigin);
  await mark('thead tr',(await by('#markdownContent thead tr').first().textContent()).trim(),'blue');
  await by('#showMarks').click();
  assert.equal(await jump.count(),5);
  await page.evaluate(()=>{
    docs[0]={...docs[0],revision:'r2',content:'# Revised\n\n'+Array(100).fill('Other text').join('\n\n')};
    openDoc(1);
    openDoc(0);
  });
  await at(0);
  await by('#readingMarkIssues').waitFor();
  assert.equal(await by('#readingMarkIssues p').count(),5);
  console.log('PASS fragment back, cross-cell selection, stale progress and unplaced notes');
  await page.evaluate(()=>{
    for(let i=0;i<80;i++) docs.push({name:i+'.md',directory:'/local',path:'/local/'+i+'.md',content:'deepneedle '+i,revision:'r1'});
    audit.state.explorerFiles=docs;
    audit.state.files=docs.slice();
    audit.renderFileList();
  });
  await input.fill('deepneedle');
  await preview.waitFor();
  const list=by('#fileList');
  await list.evaluate(el=>el.scrollTop=3000);
  const result=by('.library-excerpt').nth(2);
  await result.waitFor();
  const listTop=await list.evaluate(el=>el.scrollTop);
  assert.ok(listTop>2000);
  await result.click();
  await page.waitForFunction(()=>audit.state.currentFile.content.startsWith('deepneedle') && !audit.state.librarySearch.pending);
  await by('#readingBack').click();
  await page.waitForFunction(()=>audit.state.currentFile.path===docs[0].path && !audit.state.librarySearch.pending);
  assert.equal(await input.inputValue(),'deepneedle');
  assert.ok(Math.abs(await list.evaluate(el=>el.scrollTop)-listTop)<4);
  console.log('PASS long result list keeps query and scroll after opening and returning');
  await input.fill('');
  await page.evaluate(()=>openDoc(1));
  await by('#editButton').click();
  await page.waitForFunction(()=>audit.state.editing && audit.editor());
  await page.evaluate(()=>{
    const editor=audit.editor();
    editor.dispatch({changes:{from:0,to:editor.state.doc.length,insert:'# Draft\n\nOnly unsaved value'}});
  });
  await input.fill('unsaved');
  await preview.waitFor();
  assert.match(await preview.textContent(),/unsaved/i);
  assert.ok(await page.evaluate(()=>!scans.at(-1).paths.includes('/local/data.md')));
  await preview.click();
  assert.equal(await page.evaluate(()=>audit.editor().state.sliceDoc(audit.editor().state.selection.main.from,audit.editor().state.selection.main.to)),'unsaved');
  await input.fill('orderId');
  await page.waitForFunction(()=>!audit.state.librarySearch.pending);
  assert.deepEqual(await by('#fileList strong').allTextContents(),['orderId']);
  assert.deepEqual(errors,[]);
  console.log('PASS unsaved buffer overrides disk, editor selection and no stale hits',engine);
} finally {
  await browser?.close();
  await server.close();
}
