// Browser integration with a synthetic file bridge and a fresh, offline profile.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';
const engine=process.env.WORKFLOW_BROWSER || 'chromium';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright');
const server=await createServer({root:fileURLToPath(new URL('..',import.meta.url)),server:{host:'127.0.0.1',port:0,watch:null,hmr:false},logLevel:'error',
  plugins:[{name:'offline-workflows',enforce:'pre',transform(code,id){
    if(id.replaceAll('\\','/').endsWith('/src/renderer.js'))return code+'\nwindow.audit={state,displayDocument,renderFileList,documentTools,openRenameDocument};';
  }}]});
let browser;
try {
  await server.listen();
  browser=await pw[engine].launch({headless:true,...(engine==='chromium' ? {executablePath:process.env.BROWSER_EXECUTABLE}: {})});
  const page=await browser.newPage({viewport:{width:1320,height:850},locale:'zh-CN'}), errors=[];
  page.setDefaultTimeout(9000);
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(()=>window.audit && window.quilliteMarkdown && document.querySelector('#fileList')?.childElementCount);
  await page.evaluate(()=>{
    const content='# Chapter\n\n'+Array.from({length:150},(_,i)=>'Paragraph '+i+(i===88?' orderId':'')).join('\n\n');
    const docs=['first.md','orderId.md','other.md'].map((name,i)=>({name,path:'/sample/'+name,revision:'r'+i,directory:'/sample',content:i?'# Other':content}));
    const {state,displayDocument,renderFileList}=audit;
    state.root='/sample';
    state.recentFiles=state.files=docs;
    state.sidebarMode='recent';
    const api=window.quilliteMarkdown;
    api.openRecentFile=async path=>docs.find(d=>d.path===path);
    api.searchLibraryFiles=async()=>({paths:[docs[0].path],snippets:{[docs[0].path]:'88 orderId <img src=x>'},skipped:0});
    api.libraryExcerpts=async()=>({hits:[{path:docs[0].path,rows:[{line:179,text:'88 orderId <img src=x>'}]}]});
    api.inspectRenameReferences=async()=>({references:[{file:'<img src=x>.md',line:2}],partial:true});
    api.inspectBundleStorage=async()=>({used:1200,limit:2048,count:1,max:64,workspaces:[{source:'/sample/test.textpack',size:1200,updated:'2026-12-16'}]});
    api.getRecoveryBackup=async()=>({path:'/sample/test.textpack',name:'test.textpack',content:'test',bundleSessionId:'id'});
    api.saveBundleCopy=async(...params)=>{window.copyParams=params;return {path:'copy.textpack'};};
    api.listRecoveryArchives=api.listDocumentVersions=async()=>[];
    window.showDoc=i=>displayDocument({...docs[i]},{addToLibrary:false});
    showDoc(2);
    renderFileList();
  });
  const reader=page.locator('.reader-pane'), search=page.locator('#librarySearchInput');
  await search.fill('orderId');
  const excerpt=page.locator('.library-excerpt').first();
  await excerpt.waitFor();
  assert.equal(await page.locator('#fileList .file-title-line strong').first().textContent(),'orderId');
  assert.equal(await excerpt.locator('img').count(),0);
  await excerpt.click();
  await page.waitForFunction(()=>CSS.highlights.get('library-hit')?.size===1);
  const y=await reader.evaluate(el=>el.scrollTop);
  assert.ok(y>1200);
  await search.fill('');
  await page.evaluate(()=>showDoc(1));
  assert.equal(await reader.evaluate(el=>el.scrollTop),0);
  await page.evaluate(()=>showDoc(0));
  await page.waitForFunction(y=>Math.abs(document.querySelector('.reader-pane').scrollTop-y)<5,y);
  assert.ok(!await page.evaluate(()=>localStorage.getItem('quillite.reading-positions.v1').includes('Paragraph')));
  console.log('PASS snippet, ranking, navigation and reading memory');
  await page.evaluate(()=>audit.openRenameDocument());
  await page.locator('#renameImpact li').waitFor();
  assert.equal(await page.locator('#renameImpact img').count(),0);
  assert.match(await page.locator('#renameImpact li').textContent(),/md:2/);
  await page.locator('#cancelRenameDocument').click();
  await page.evaluate(()=>{
    window.quilliteMarkdown.renameDocument=async(path,name,revision)=>({
      ...audit.state.currentFile, path:'/sample/'+name,name,replacedPath:path,revision
    });
  });
  await page.locator('#editButton').click();
  await page.locator('#renameDocumentButton').click();
  await page.locator('#renameDocumentName').fill('renamed.md');
  await page.locator('#confirmRenameDocument').click();
  await page.locator('#renameDocumentDialog').waitFor({state:'hidden'});
  assert.deepEqual(await page.evaluate(()=>{
    const memory=audit.state.readingMemory;
    return [memory.percent('/sample/first.md'),memory.percent('/sample/renamed.md')>0];
  }),[0,true]);
  await page.evaluate(()=>{
    const renamed={...audit.state.currentFile};
    showDoc(1);
    audit.displayDocument(renamed,{addToLibrary:false});
  });
  await page.waitForFunction(y=>Math.abs(document.querySelector('.reader-pane').scrollTop-y)<5,y);
  console.log('PASS rename retains saved position before leaving the editor');
  await page.evaluate(()=>audit.documentTools.open());
  const tools=page.locator('#documentToolsDialog');
  await tools.locator('nav button').nth(2).click();
  await tools.locator('section button').filter({hasText:/恢复空间|Package recovery storage/}).click();
  await tools.locator('progress').waitFor();
  assert.match(await tools.textContent(),/test.textpack/);
  await tools.locator('section button').filter({hasText:/读取恢复|Load recovery/}).click();
  const backup=tools.locator('details').last();
  await backup.locator('summary').click();
  await backup.locator('button').click();
  assert.deepEqual(await page.evaluate(()=>window.copyParams),['/sample/test.textpack','test','id']);
  assert.match(await tools.textContent(), /copy\.textpack/);
  await page.keyboard.press('Escape');
  console.log('PASS rename references and package storage, complete backup');
  await page.evaluate(()=>{
    const content=['| A | B | C |','| --- | --- | --- |',...Array.from({length:200},(_,i)=>'| product '+i+' | value | text |')].join('\n');
    audit.displayDocument({name:'long.md',path:'/sample/long.md',directory:'/sample',revision:'long',content},{addToLibrary:false});
  });
  await page.locator('#editButton').click();
  await page.locator('[data-editor-presentation="live"]').click();
  await page.setViewportSize({width:935,height:700});
  const editor=page.locator('#markdownEditor > .cm-editor');
  const root=editor.locator('.cm-live-table').first();
  await root.waitFor();
  await page.locator('#moreFormatButton').click();
  assert.ok(await page.locator('#overflowFormatOptions .popover-label').count()>=2);
  await page.keyboard.press('Escape');
  const scroller=editor.locator('> .cm-scroller');
  await scroller.evaluate(el=>el.scrollTop=2100);
  await root.locator('thead.is-pinned').waitFor();
  const tableBox=await root.locator('thead').boundingBox(), paneBox=await scroller.boundingBox();
  assert.ok(Math.abs(tableBox.y-paneBox.y)<4, JSON.stringify({tableBox,paneBox}));
  assert.equal(await root.locator('.cm-editor').count(),0);
  await page.mouse.click(tableBox.x+30,tableBox.y+120);
  await page.waitForFunction(()=>parseFloat(document.querySelector('.cm-live-table table').style.getPropertyValue('--column-w'))>0);
  for (let i=0;i<9;i++) await page.keyboard.press('Shift+Tab');
  await page.waitForFunction(()=>{
    const cell=document.activeElement.closest('td');
    const header=cell?.closest('table').tHead;
    return cell && cell.getBoundingClientRect().top >= header.getBoundingClientRect().bottom-2;
  });
  assert.deepEqual(errors,[]);
  console.log('PASS grouped formats, pinned table header, active column and lazy cells',engine);
  await scroller.evaluate(el=>el.scrollTop=0);
  const menu=page.locator('#editorClipboardMenu');
  const row=root.locator('tbody tr').nth(1);
  const openRowMenu=async()=>{
    await row.locator('td').last().click({button:'right'});
    await menu.locator('[data-table-action="below"]').waitFor();
  };
  await openRowMenu();
  const other=row.locator('td').first();
  await other.click();
  assert.equal(await menu.isVisible(),false,'a different cell must dismiss the table menu');
  await other.locator('.cm-content:focus').waitFor();
  assert.equal(await root.locator('tbody tr').count(),200);
  await openRowMenu();
  await scroller.click({position:{x:4,y:80}});
  assert.equal(await menu.isVisible(),false,'a click in the editor gutter must dismiss the menu');
  await openRowMenu();
  await page.keyboard.press('Escape');
  await menu.waitFor({state:'hidden'});
  await openRowMenu();
  await menu.locator('[data-table-action="below"]').click();
  await menu.waitFor({state:'hidden'});
  await root.locator('tbody tr').nth(200).waitFor({state:'attached'});
  assert.equal(await root.locator('tbody tr').count(),201);
  assert.deepEqual(errors,[]);
  console.log('PASS outside cell click dismisses table menu and preserves editing, Escape and insert',engine);
} finally {
  await browser?.close();
  await server.close();
}
