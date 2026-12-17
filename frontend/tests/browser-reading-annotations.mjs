// Drive the real preview and HTML export, isolate the WebView profile and mock
// native document I/O. No user's document or saved annotations are accessed.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine=process.env.ANNOTATION_BROWSER || 'chromium';
const server=await createServer({root:fileURLToPath(new URL('..',import.meta.url)),server:{host:'127.0.0.1',port:0,hmr:false,watch:null},logLevel:'error',
  plugins:[{name:'annotation-audit',enforce:'pre',transform(code,id){if(id.replaceAll('\\','/').endsWith('/src/renderer.js'))
    return code+'\nwindow.audit={open:d=>displayDocument(d,{addToLibrary:false}), html:()=>cleanRenderedHTMLForExport(els.content),state,search:performSearch,clear:closeSearch};';}}]});
let browser;
try {
  await server.listen();
  browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
  const page=await browser.newPage({viewport:{width:1440,height:960}}), errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await page.addInitScript(()=>localStorage.setItem('language','en'));
  await page.goto(server.resolvedUrls.local[0]);
  const path='/test/A.textpack', text='# First\n\nRead **this text** here.\n\n## Last\n\nDo not change this file.';
  const load=async(content=text,revision='r1',p=path)=>{
    await page.waitForFunction(()=>window.audit && window.quilliteMarkdown && document.querySelector('#fileList')?.childElementCount);
    await page.evaluate(([path,content,revision])=>audit.open({path,content,revision,name:'test',directory:'/test',readOnly:true,
      ...(path.endsWith('.textpack')?{bundleKind:'textpack',bundleSessionId:'audit'}:{})}),[p,content,revision]);
    await page.waitForFunction(()=>document.querySelector('#markdownContent h1, #markdownContent .plain-text'));
  };
  const markCount=color=>page.evaluate(c=>CSS.highlights.get('quillite-reading-'+c)?.size||0,color);
  const menu=page.locator('#readingMarkMenu');
  const select=async(selector,from,to)=>{
    const pt=await page.locator('#markdownContent '+selector).first().evaluate((el,[a,b])=>{
      const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,pos=0;const r=document.createRange();
      while(n=w.nextNode()){
        if(a>=pos && a<pos+n.length) r.setStart(n,a-pos);
        if(b>pos && b<=pos+n.length){r.setEnd(n,b-pos);break;}pos+=n.length;
      }
      const s=getSelection();s.removeAllRanges();s.addRange(r);
      const box=r.getClientRects()[0];return [box.left+box.width/2,box.top+box.height/2];
    },[from,to]);
    await page.mouse.click(...pt,{button:'right'});await menu.waitFor();return pt;
  };
  await load();
  const baseline=await page.evaluate(()=>audit.html());
  const pt=await select('p',0,14);
  await menu.locator('[data-color=yellow]').click();
  assert.equal(await markCount('yellow'),1);
  await page.locator('#showMarks').click();
  assert.equal(await page.locator('#markResults .mark-jump').count(),1);
  assert.ok(await page.locator('#markResults .mark-jump').evaluate(el=>getComputedStyle(el).getPropertyValue('--reading-dot').trim()));
  await page.locator('#markFilter').fill('not found');
  assert.equal(await page.locator('#markResults .mark-jump').count(),0);
  await page.locator('#markFilter').fill('text');
  await page.locator('#markColor').selectOption('mint');
  assert.equal(await page.locator('#markResults .mark-jump').count(),0);
  await page.locator('#markColor').selectOption('yellow');
  await page.locator('#markResults .mark-jump').click();
  assert.equal(await page.evaluate(()=>CSS.highlights.get('mark-jump')?.size),1);
  await page.locator('#showOutline').click();
  await page.locator('#toc').waitFor();
  await page.mouse.click(...pt);await menu.waitFor();await menu.locator('[data-color=mint]').click();
  assert.equal(await markCount('mint'),1);assert.equal(await markCount('yellow'),0);
  await page.evaluate(()=>{const ps=document.querySelectorAll('#markdownContent p'),r=document.createRange();
    r.setStart(ps[0].firstChild,1);r.setEnd(ps[1].firstChild,2);
    getSelection().removeAllRanges();getSelection().addRange(r);ps[0].dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true}));});
  await menu.getByRole('button',{name:'Translate selection',exact:true}).waitFor();
  assert.equal(await menu.getByRole('button').count(),1,'partial overlap must not alter existing marks');
  assert.match(await menu.textContent(),/overlaps a highlight/);
  assert.equal(await markCount('mint'),1);
  await page.keyboard.press('Escape');
  await page.evaluate(()=>getSelection().removeAllRanges());
  const headingPoint=await select('h1',0,5);
  const swatches=menu.locator('.reading-mark-colors [data-color]');
  const palette=await swatches.evaluateAll(bs=>bs.map(b=>({id:b.dataset.color,label:b.textContent,
    top:b.offsetTop,dot:getComputedStyle(b,'::before').backgroundColor})));
  assert.deepEqual(palette.map(p=>p.label),['Yellow','Green','Violet','Cobalt','Orange','Cerise','Cyan','Graphite']);
  assert.equal(new Set(palette.map(p=>p.dot)).size,8);
  assert.equal(palette.filter(p=>p.top===palette[0].top).length,4);
  assert.equal(new Set(palette.map(p=>p.top)).size,2);
  // Guard against regressing to eight almost-identical pastels, not just identical RGB values.
  const linear=css=>css.match(/[\d.]+/g).map(Number).map(n=>n/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  const luminance=([r,g,b])=>.2126*r+.7152*g+.0722*b;
  const oklab=([r,g,b])=>{
    const l=Math.cbrt(.41222147*r+.53633254*g+.05144599*b), m=Math.cbrt(.21190350*r+.68069955*g+.10739696*b), s=Math.cbrt(.08830246*r+.28171884*g+.62997871*b);
    return [.210454*l+.793618*m-.004072*s,1.977998*l-2.428592*m+.450594*s,.025904*l+.782772*m-.808676*s];
  };
  const seen={light:[],dark:[]};
  for(const {id,dot:swatchColor} of palette) {
    await menu.locator('[data-color='+id+']').click();
    assert.equal(await markCount(id),id==='mint'?2:1);
    const headingDot=page.locator('#toc [data-reading-dot='+id+']');
    assert.equal(await headingDot.evaluate(el=>getComputedStyle(el,'::after').backgroundColor),swatchColor);
    const styles=await page.evaluate(id=>{
      const root=document.documentElement,old=root.dataset.colorMode,h=document.querySelector('#markdownContent h1');
      try {return ['light','dark'].map(mode=>{
        root.dataset.colorMode=mode;
        const hl=getComputedStyle(h,'::highlight(quillite-reading-'+id+')');
        const dot=getComputedStyle(document.querySelector('.reading-mark-colors [data-color='+id+']'),'::before');
        return {mode,bg:hl.backgroundColor,fg:hl.color,dot:dot.backgroundColor,size:dot.width,
          toc:getComputedStyle(document.querySelector('#toc [data-reading-dot='+id+']'),'::after').backgroundColor};
      });} finally {if(old===undefined)delete root.dataset.colorMode;else root.dataset.colorMode=old;}
    },id);
    assert.notEqual(styles[0].bg,styles[1].bg);
    for(const {mode,bg,fg,dot,toc,size} of styles) {
      assert.equal(toc,dot);assert.equal(size,'12px');
      for(const color of [bg,fg,dot])assert.match(color,/^rgb\(/);
      const lum=[luminance(linear(bg)),luminance(linear(fg))].sort((a,b)=>a-b);
      assert.ok((lum[1]+.05)/(lum[0]+.05)>=4.5,mode+' readable text: '+id);
      const pair=[oklab(linear(dot)),oklab(linear(bg))];
      for(const prev of seen[mode])pair.forEach((v,i)=>{
        assert.ok(Math.hypot(...v.map((x,k)=>x-prev[i][k]))>=[.10,.075][i],mode+' colors too similar: '+id);
      });
      seen[mode].push(pair);
    }
    await page.mouse.click(...headingPoint);await menu.waitFor();
    assert.equal(await menu.locator('[aria-pressed=true]').getAttribute('data-color'),id);
  }
  await page.reload();await load();assert.equal(await markCount('slate'),1);
  await select('h1',0,5);await menu.locator('[data-color=purple]').click();
  assert.equal(await page.locator('#toc [data-reading-dot=purple]').count(),1);
  const dot=page.locator('#toc [data-reading-dot=purple]');
  assert.equal(await dot.evaluate(a=>getComputedStyle(a).display),'flex');
  assert.equal(await dot.evaluate(a=>getComputedStyle(a,'::after').width),'8px');
  await page.emulateMedia({media:'print'});
  assert.equal(await dot.evaluate(a=>getComputedStyle(a,'::after').display),'none');
  await page.emulateMedia({media:'screen'});
  assert.equal(await page.evaluate(()=>audit.state.currentFile.content),text);
  assert.equal(await page.evaluate(()=>audit.state.dirty),false);
  assert.equal(await page.evaluate(()=>audit.html()),baseline);
  await menu.waitFor({state:'hidden'});
  const headingRange=await page.evaluate(()=>{const b=[...CSS.highlights.get('quillite-reading-purple')][0].getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];});
  await page.mouse.click(...headingRange);await menu.waitFor();
  await page.evaluate(()=>{window.originalStorageSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith('quillite.reading-marks.'))throw new Error('quota');return window.originalStorageSet.call(this,k,v);};});
  await menu.locator('[data-color=yellow]').click();assert.equal(await markCount('purple'),1);assert.equal(await markCount('yellow'),0);
  await page.evaluate(()=>Storage.prototype.setItem=window.originalStorageSet);
  await page.evaluate(()=>{document.querySelector('#searchInput').value='this';audit.search();});
  await page.waitForFunction(()=>[...CSS.highlights.get('quillite-reading-mint')][0].toString()==='Read this text');
  await page.evaluate(()=>audit.clear());
  await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
  assert.equal(await markCount('mint'),0);
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  assert.equal(await markCount('mint'),1);
  await load(text,'r1','/test/B.md');assert.equal(await markCount('mint'),0);
  await page.reload();await load();assert.equal(await markCount('mint'),1);assert.equal(await markCount('purple'),1);
  const dup=text.replace('## Last','Read **this text** here.\n\n## Last');
  await load(dup,'r2');
  const issues=page.locator('#readingMarkIssues');await issues.waitFor();
  assert.equal(await markCount('mint'),0);
  await issues.locator('summary').click();
  await issues.locator('p').filter({hasText:'Read this text'}).getByRole('button',{name:'Re-anchor',exact:true}).click();
  await select('p:last-child',0,6);await menu.getByRole('button',{name:'Move highlight here'}).click();
  assert.equal(await markCount('mint'),1);
  const p=await page.evaluate(()=>{getSelection().removeAllRanges();const b=[...CSS.highlights.get('quillite-reading-mint')][0].getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];});
  await page.mouse.click(...p);await menu.waitFor();await menu.getByRole('button',{name:'Remove highlight'}).click();
  assert.equal(await markCount('mint'),0);
  assert.equal(await page.evaluate(()=>audit.state.currentFile.content),dup);assert.deepEqual(errors,[]);
  // The lease example: select backwards from part of clause 2 into clause 1.
  const lease='# 租赁合同\n\n1. 租赁期限自 **签字日** 起算。\n2. 租期届满前申请。\n3. 交还房屋。\n\n下一段。\n\n最后一段含有 `code`。';
  const leasePath='/test/lease.md', reopen=()=>load(lease,'lease-r1',leasePath);
  await reopen();
  const exportBefore=await page.evaluate(()=>audit.html());
  const cross=async(a,offsetA,b,offsetB,backwards=false)=>{
    await page.locator('#markdownContent '+a).first().scrollIntoViewIfNeeded();
    const pt=await page.evaluate(([a,i,b,j,backwards])=>{
      const node=selector=>document.querySelector('#markdownContent '+selector).firstChild;
      const start=node(a),end=node(b),s=getSelection();
      if(backwards)s.setBaseAndExtent(end,j,start,i);else s.setBaseAndExtent(start,i,end,j);
      const box=s.getRangeAt(0).getClientRects()[0];return [box.left+box.width/2,box.top+box.height/2];
    },[a,offsetA,b,offsetB,backwards]);
    await page.mouse.click(...pt,{button:'right'});await menu.waitFor();
  };
  const quotes=color=>page.evaluate(c=>Array.from(CSS.highlights.get('quillite-reading-'+c)||[],r=>r.toString()),color);
  await cross('li:nth-child(1)',4,'li:nth-child(2)',4,true);
  await menu.getByRole('button',{name:'Translate selection',exact:true}).waitFor();
  assert.match(await menu.textContent(),/2 passages/);
  // A failed batch write must not leave even the first highlight behind.
  await page.evaluate(()=>{window.markSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith('quillite.reading-marks.'))throw Error('quota');return window.markSet.call(this,k,v);};});
  await menu.locator('[data-color=blue]').click();
  assert.equal(await markCount('blue'),0);
  await page.evaluate(()=>Storage.prototype.setItem=window.markSet);
  await cross('li:nth-child(1)',4,'li:nth-child(2)',4,true);
  await menu.locator('[data-color=blue]').click();
  const leaseQuotes=['自 签字日 起算。','租期届满'];
  assert.deepEqual(await quotes('blue'),leaseQuotes);
  await page.reload();await reopen();assert.deepEqual(await quotes('blue'),leaseQuotes);
  // Exact existing segments are recolored, not duplicated; then recolor/remove just one.
  await cross('li:nth-child(1)',4,'li:nth-child(2)',4);
  await menu.locator('[data-color=purple]').click();assert.deepEqual(await quotes('purple'),leaseQuotes);
  await select('li:nth-child(2)',0,4);await menu.locator('[data-color=teal]').click();
  await select('li:nth-child(2)',0,4);await menu.getByRole('button',{name:'Remove highlight'}).click();
  assert.deepEqual(await quotes('purple'),[leaseQuotes[0]]);assert.equal(await markCount('teal'),0);
  await cross('li:nth-child(2)',4,'p',2);
  await menu.locator('[data-color=orange]').click();
  assert.deepEqual(await quotes('orange'),['前申请。','交还房屋。','下一']);
  await cross('p',2,'p:last-child code',2);
  assert.equal(await menu.locator('[data-color]').count(),8);
  await menu.getByRole('button',{name:'Translate selection',exact:true}).waitFor();
  assert.equal(await page.evaluate(()=>audit.state.currentFile.content),lease);
  assert.equal(await page.evaluate(()=>audit.state.dirty),false);
  assert.equal(await page.evaluate(()=>audit.html()),exportBefore);
  // Nested items have their own anchors, never duplicate the parent's text.
  await load('# Nested\n\n1. Parent A\n   - Child B\n2. Next C','nested','/test/nested.md');
  await cross('ol > li',3,'ol > li:nth-child(2)',4);
  await menu.locator('[data-color=mint]').click();
  assert.deepEqual(await quotes('mint'),['ent A','Child B','Next']);
  const many='# Limits\n\n'+Array.from({length:201},(_,i)=>'1. row '+i).join('\n');
  await load(many,'limits','/test/limits.md');
  await cross('li',0,'li:nth-child(201)',7);
  assert.equal(await menu.locator('[data-color]').count(),0);
  assert.match(await menu.textContent(),/up to 200 passages/);await page.keyboard.press('Escape');
  await cross('li',0,'li:nth-child(199)',7);
  assert.equal(await menu.locator('[data-color]').count(),8,await menu.textContent());
  await menu.locator('[data-color=yellow]').click();assert.equal(await markCount('yellow'),199);
  await cross('li:nth-child(199)',0,'li:nth-child(201)',7);
  await menu.locator('[data-color=mint]').click();
  assert.equal(await markCount('yellow'),199);assert.equal(await markCount('mint'),0);
  await cross('li:nth-child(199)',0,'li:nth-child(200)',7);
  await menu.locator('[data-color=mint]').click();
  assert.equal(await markCount('yellow'),198);assert.equal(await markCount('mint'),2);
  for (const [file,selector,content] of [
    ['/test/note.txt','.plain-text','one\ntwo\nthree'],
    ['/test/code.md','pre code','# Example\n\n```text\none\ntwo\nthree\n```'],
  ]) {
    await load(content,'r1',file);
    await select(selector,0,7);
    await menu.locator('[data-color=blue]').click();
    assert.equal(await markCount('blue'),1);
    await load(text,'r1','/test/blank.md');
    await load(content,'r1',file);
    assert.equal(await page.evaluate(()=>[...CSS.highlights.get('quillite-reading-blue')][0].toString()),'one\ntwo');
  }
  console.log('PASS',engine,': multiline TXT and fenced code marks survive reopening');
  // Select actual rendered blocks, including HTML containers that have no <p>.
  // The document also contains text which must never become a private excerpt.
  const mixedPath='/test/selection.md';
  const mixed=['# Guide',
    '<div align="center">合同<strong>编号</strong>与<a href="#guide">链接</a></div>',
    '<details><summary>概要</summary>隐藏正文</details>',
    '<details open><summary>展开</summary>说明 <code>orderId</code></details>',
    '| 字段 | 预期结果 |\n| --- | --- |\n| `query` | 为**字符串**，解析一次 $x+1$ 得到 [原卡片](#guide) |',
    '```text\ncode only\n```',
    '```mermaid\ngraph TD\n  A-->B\n```',
    '末尾。'].join('\n\n');
  // A failed chart must neither consume its neighbours nor hold up export.
  await page.route('**/vendor/mermaid.min.js',route=>route.abort(),{times:1});
  await load(mixed,'mixed-1',mixedPath);
  await page.locator('#markdownContent .mermaid-error').waitFor({state:'attached',timeout:10000});
  const selectBlocks=async(first,last)=>{
    await page.evaluate(([first,last])=>{
      const root=document.querySelector('#markdownContent'), start=root.querySelector(first), end=root.querySelector(last);
      const range=document.createRange();
      range.setStart(start,0);
      range.setEnd(end,end.childNodes.length);
      const selection=getSelection();
      selection.removeAllRanges();selection.addRange(range);
      start.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true}));
    },[first,last]);
    assert.equal(await menu.locator('[data-color]').count(),8,await menu.textContent());
  };
  assert.equal(await page.locator('#markdownContent td .math-inline').count(),1);
  await selectBlocks('div[align]', 'p:last-child');
  await menu.locator('[data-color=rose]').click();
  const wanted=['合同编号与链接','概要','展开','说明 orderId','字段','预期结果','query','为字符串，解析一次','得到 原卡片','code only','末尾。'];
  assert.deepEqual((await quotes('rose')).map(q=>q.trim()),wanted);
  assert.equal(await page.evaluate(()=>audit.state.currentFile.content),mixed);
  assert.equal(await page.evaluate(()=>audit.state.dirty),false);
  await load(text,'r1','/test/blank.md');
  await load(mixed,'mixed-1',mixedPath);
  await page.locator('#markdownContent .mermaid-diagram[data-mermaid-rendered=true] svg').first().waitFor({state:'attached',timeout:15000});
  assert.deepEqual((await quotes('rose')).map(q=>q.trim()),wanted);
  console.log('PASS',engine,': HTML, folded details, table, link, code, formula and chart in a single selection');
  // v1 ignored tables and treated code/links as opaque. v2 added table
  // cells. Keep both numbering systems when an HTML block precedes them.
  const oldPath='/test/old.md';
  const prior=['# History','<div align="center">new note</div>',
    '| Key | Value |\n| --- | --- |\n| foo | bar |','Before `query` and [link](#history) old text.'].join('\n\n');
  const key=await page.evaluate(async path=>{
    const {annotationKey,captureAnchor}=await import('/src/reading-anchors.js');
    const key=annotationKey(path,document.documentElement.dataset.platform==='windows');
    const h={tag:'H1',text:'History'};
    const legacy=[h,{tag:'P',text:'Before \0 and \0 old text.'}];
    const v2=[h,{tag:'TH',text:'Key'},{tag:'TH',text:'Value'},{tag:'TD',text:'foo'},{tag:'TD',text:'bar'},
      {tag:'P',text:'Before query and link old text.'}];
    localStorage.setItem(key,JSON.stringify([
      {...captureAnchor(legacy,1,legacy[1].text.indexOf('old'),'old text','v'),color:'mint',id:'old'},
      {...captureAnchor(v2,4,0,'bar','v'),model:2,color:'blue',id:'table',note:'Private note'}
    ]));
    return key;
  },oldPath);
  await load(prior,'v',oldPath);
  const original=await page.evaluate(()=>audit.html());
  assert.deepEqual(await quotes('mint'),['old text']);
  assert.deepEqual(await quotes('blue'),['bar']);
  await selectBlocks('div[align]','div[align]');
  await menu.locator('[data-color=orange]').click();
  await page.reload();await load(prior,'v',oldPath);
  assert.deepEqual(await quotes('mint'),['old text']);
  assert.deepEqual(await quotes('blue'),['bar']);
  assert.deepEqual(await quotes('orange'),['new note']);
  assert.deepEqual(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).map(i=>[i.model??1,i.note??'']),key),
    [[1,''],[2,'Private note'],[3,'']]);
  assert.equal(await page.evaluate(()=>audit.html()),original);
  console.log('PASS',engine,': v1/v2 and new highlights and notes coexist after reload, unchanged ordinary HTML');
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,': backward cross-item partial selection, inline emphasis, independent local anchors, write failure, reload, batch recolor, individual remove, multi-paragraph selection and private export');
  console.log('PASS',engine,': add, click/recolor/remove, read-only package, heading dot, search, reload, private export/print, ambiguous quote and manual re-anchor');
} finally {await browser?.close();await server.close();}
