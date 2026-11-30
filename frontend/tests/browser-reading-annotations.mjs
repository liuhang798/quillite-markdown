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
    await page.waitForFunction(()=>document.querySelector('#markdownContent h1'));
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
  await page.mouse.click(...pt);await menu.waitFor();await menu.locator('[data-color=mint]').click();
  assert.equal(await markCount('mint'),1);assert.equal(await markCount('yellow'),0);
  await page.evaluate(()=>{const ps=document.querySelectorAll('#markdownContent p'),r=document.createRange();
    r.setStart(ps[0].firstChild,1);r.setEnd(ps[1].firstChild,2);
    getSelection().removeAllRanges();getSelection().addRange(r);ps[0].dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true}));});
  await menu.getByRole('button',{name:'Translate selection',exact:true}).waitFor();
  assert.equal(await menu.getByRole('button').count(),1,'cross-paragraph selection offers translation only, never highlight actions');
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
  console.log('PASS',engine,': add, click/recolor/remove, read-only package, heading dot, search, reload, private export/print, ambiguous quote and manual re-anchor');
} finally {await browser?.close();await server.close();}
