import { annotationColors, annotationKey, captureAnchor, decodeAnnotations, findAnchor, maxAnnotations, maxQuote } from './reading-anchors.js';
import { editNote, groupMarks, markdownNotes } from './reading-notes.js';

const legacyBlocks = 'p,li,h1,h2,h3,h4,h5,h6,.plain-text';
const blocksSelector = legacyBlocks+',td,th,pre,figcaption,summary,dt,dd,caption';
const excluded = 'button,input,textarea,select,svg,math,img,br,video,audio,[hidden],[contenteditable=true],[data-dynamic-toc],.katex,.math-inline,.math-block,.mermaid-diagram,.echarts-diagram,.reference-new-badge,.code-toolbar,.code-actions';
const legacyExcluded = 'pre,code,a,button,input,textarea,select,svg,math,img,br,video,audio,[hidden],[contenteditable=true],[data-dynamic-toc],.katex,.math-inline,.math-block,.mermaid-diagram,.echarts-diagram,.reference-new-badge';
// Each stored anchor uses the block order and boundaries from its own model.
// HTML wrappers may contain prose directly, without a paragraph child.
const model = 3;
const containers = blocksSelector+',div,section,article,aside,blockquote,details,header,footer,main,address,figure,center';
const ignored = excluded+',script,style,noscript,template,iframe,object,canvas,[aria-hidden=true],.code-header,.imported-network-notice,.qm-local-video,.qm-video-static';
const models = new Map([
  [1, [legacyBlocks,legacyExcluded]],
  [2, [blocksSelector,excluded]],
  [model, [containers,ignored]],
]);
const elementOf = node => node?.nodeType === 1 ? node : node?.parentElement;

// Lazily index paragraphs. A sentinel prevents a quote from crossing an
// excluded inline object (e.g. a formula) or a nested list item.
function documentBlocks(root, version=model) {
  const [selector,skip]=models.get(version);
  const elements=[...root.querySelectorAll(selector)];
  // The article itself owns bare inline HTML outside any other block.
  if (version===model) elements.push(root);
  return elements.filter(el => !el.closest(skip)).map(el => {
    let text, pieces;
    function index() {
      if (pieces) return;
      pieces=[]; text='';
      const walk = node => {
        if (node.nodeType===3) {
          if (node.length) { pieces.push({node,from:text.length,to:text.length+node.length}); text+=node.data; }
        } else if (node.nodeType===1) {
          if (node.matches(skip+','+selector)) text+='\0';
          else for (const child of node.childNodes) walk(child);
        }
      };
      for (const child of el.childNodes) walk(child);
    }
    return {el,tag:el.tagName,get text(){index();return text;},get pieces(){index();return pieces;}};
  });
}

function domRange(b, at, n) {
  const start=b.pieces.find(p=>p.from<=at && at<p.to), end=b.pieces.find(p=>p.from<at+n && at+n<=p.to);
  if (!start || !end) return null;
  const r=document.createRange();
  r.setStart(start.node,at-start.from); r.setEnd(end.node,at+n-end.from); return r;
}

// Do not capture the hidden body of closed details crossed by a selection.
// Do keep it in the index: existing marks must survive opening/closing it.
function inFoldedBody(node) {
  let child=node;
  for (let el=node.parentElement; el; child=el, el=el.parentElement) {
    if (el.tagName==='DETAILS' && !el.open && child!==el.querySelector(':scope > summary')) return true;
  }
  return false;
}

// Project selected text onto its nearest block. Inline formatting stays
// together; objects and nested blocks always separate adjacent runs.
function selectedParts(range, root) {
  const common=range.commonAncestorContainer, parts=[];
  if (!root.contains(common) || elementOf(common)?.closest(ignored) || inFoldedBody(common)) return null;
  let problem='', split=false;
  function visit(node) {
    if (node.nodeType===1) {
      if (node.matches(containers)) split=true;
      return;
    }
    const from=node===range.startContainer?range.startOffset:0;
    const to=node===range.endContainer?range.endOffset:node.length;
    if (from>=to) return;
    const el=node.parentElement?.closest(containers) || root;
    let part=parts.at(-1);
    if (split || !part || part.el!==el) {
      // Formatting whitespace between rows/items is not another passage.
      if (!/\S/.test(node.substringData(from,to-from))) return;
      split=false;
      if (parts.length>=maxAnnotations) {problem='annoTooMany';return;}
      parts.push(part={el,node,from,quote:''});
    }
    if (part.quote.length+to-from>maxQuote) {problem='annoTooLong';return;}
    part.quote+=node.substringData(from,to-from);
  }
  if (common.nodeType===3) visit(common);
  else {
    // nextNode yields elements as well as text so a rejected/oversized
    // selection can stop immediately, without walking the rest of the tree.
    const walker=document.createTreeWalker(common,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
      acceptNode(n) {
        if (!range.intersectsNode(n)) return NodeFilter.FILTER_REJECT;
        if ((n.nodeType===1 && n.matches(ignored)) ||
            (n.parentElement?.tagName==='DETAILS' && inFoldedBody(n))) {
          split=true;
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    for (let n; !problem && (n=walker.nextNode());) visit(n);
  }
  const kept=parts.filter(p=>p.quote.trim());
  return problem || !kept.length ? {problem:problem || 'annoMixed'} : {parts:kept};
}

export function installReadingAnnotations({root,toc,view,panel,menu,current,t,notify,translate,onMarksChange,beforeJump}) {
  const supported=!!(globalThis.CSS?.highlights && typeof Highlight==='function');
  let key='', revision='', snapshot=null, items=[], storageError=false;
  let ranges=[], orphans=[], target=null, relocating='', printing=false;
  // Ordinary saved documents have a native SHA revision. Unsaved previews
  // only receive a transient identity: never carry positional trust across sessions.
  let transient={};
  function version(doc) {
    if (!doc) return '';
    if (doc.revision) return doc.revision;
    if (transient.content!==doc.content || transient.session!==doc.session) transient={content:doc.content,session:doc.session,id:'preview:'+randomID()};
    return transient.id;
  }
  function randomID() {return [...crypto.getRandomValues(new Uint32Array(4))].join('-');}
  const localKey=doc=>annotationKey(doc?.path,document.documentElement.dataset.platform==='windows');
  const registryName=color=>'quillite-reading-'+color;
  function close() {menu.hidden=true; target=null;}
  function read() {
    try {snapshot=key?localStorage.getItem(key):null; items=decodeAnnotations(snapshot); storageError=false;}
    catch {items=[]; storageError=true;}
  }
  function write(next) {
    if (!key || localKey(current())!==key) {close();return;}
    let raw;
    try {
      if (storageError || localStorage.getItem(key)!==snapshot) throw new Error();
      raw=next.length?JSON.stringify(next):null;
      if (raw) localStorage.setItem(key,raw); else localStorage.removeItem(key);
    } catch {
      close(); read(); paint(); notify(t('annoStoreError'),'warning'); return;
    }
    items=next; snapshot=raw; relocating=''; close(); paint();
    return true;
  }
  function syncDots() {
    const colors=new Map();
    for (const {el,item} of ranges) if (el.id && /^H[1-6]$/.test(el.tagName) && !colors.has(el.id)) colors.set(el.id,item.color);
    for (const link of toc.querySelectorAll(colors.size?'a[data-target]':'a[data-reading-dot]')) {
      const color=colors.get(link.dataset.target);
      if (color) link.dataset.readingDot=color; else delete link.dataset.readingDot;
    }
  }
  const button=(label,action)=>{
    const b=document.createElement('button'); b.type='button'; b.textContent=label; b.addEventListener('click',action); return b;
  };
  function orphanPanel() {
    panel.hidden=!orphans.length;
    const body=panel.querySelector('div'); body.replaceChildren();
    if (!orphans.length) {panel.open=false;relocating='';return;}
    panel.querySelector('summary').textContent=t('annoUnplaced',{count:orphans.length});
    for (const item of orphans) {
      const row=document.createElement('p'), label=document.createElement('span');
      label.textContent=item.quote; label.title=item.quote;
      row.append(label,button(t(relocating===item.id?'annoCancel':'annoRelocate'),()=>{
        relocating=relocating===item.id?'':item.id;
        if (relocating) notify(t('annoChoose'),'info');
        orphanPanel();
      }),button(t('annoRemove'),()=>write(items.filter(i=>i.id!==item.id))));
      body.append(row);
    }
  }
  const sidebar = toc.closest('aside');
  const tab = sidebar.querySelector('#showMarks'), outline = sidebar.querySelector('#showOutline');
  const list = sidebar.querySelector('#readerMarks'), filter = list.querySelector('input');
  const colors = list.querySelector('select'), results = list.querySelector('#markResults');
  const copy=list.querySelector('#copyExcerpts'), exportButton=list.querySelector('#exportNotes');
  const checked=new Set();
  const entries=()=>groupMarks(root,ranges,orphans,t);
  function note(item) {
    const identity=key, session=current()?.session, before=snapshot;
    close();
    editNote(item,t,value=>{
      if (identity!==key || session!==current()?.session || before!==snapshot) {
        notify(t('annoStoreError'),'warning');
        return false;
      }
      return write(items.map(saved=>saved.id===item.id ? {...saved,note:value} : saved));
    });
  }
  copy.onclick=async()=>{
    const quotes=entries().filter(e=>checked.has(e.item.id)).map(e=>e.item.quote);
    if (!quotes.length) return;
    try { await navigator.clipboard.writeText(quotes.join('\n\n')); notify(t('copied'),'success'); }
    catch { notify(t('clipboardCopyFailed'),'warning'); }
  };
  exportButton.onclick=async()=>{
    const path=current()?.path;
    if (!path || key!==localKey(current()) || !items.length) return;
    exportButton.disabled=true;
    try {
      const notes=markdownNotes(path.split(/[\\/]/).at(-1),entries(),t);
      const file=await window.quilliteMarkdown.saveReadingNotes(path,notes);
      if (file?.path) notify(t('saveDone')+' · '+file.path,'success');
    } catch { notify(t('exportFailed'),'error'); }
    finally { exportButton.disabled=false; }
  };
  function selectList(open) {
    sidebar.classList.toggle('show-marks',open);
    list.hidden = !open;
    tab.setAttribute('aria-pressed', String(open));
    outline.setAttribute('aria-pressed', String(!open));
    if (open) drawList();
    else results.replaceChildren();
  }
  function drawList() {
    const query = filter.value.trim().toLowerCase();
    let previous;
    for (const id of checked) if (!items.some(item=>item.id===id)) checked.delete(id);
    copy.disabled=!checked.size;
    results.replaceChildren();
    for (const {item,range,title,group} of entries()) {
      if ((colors.value && item.color!==colors.value) ||
          ![item.quote,item.note || '',title].some(value=>value.toLowerCase().includes(query))) continue;
      if (group!==previous) {
        const heading=document.createElement('h4');
        heading.textContent=title;
        results.append(heading);
        previous=group;
      }
      const row = button('', () => {
        if (!range) {
          beforeJump();
          panel.open = true;
          (panel.querySelectorAll('p')[orphans.indexOf(item)] || panel).scrollIntoView({block:'center'});
          return;
        }
        if (!root.contains(range.startContainer)) { refresh(); return; }
        beforeJump();
        const reader = root.closest('.reader-pane');
        for (let el = elementOf(range.startContainer).closest('details'); el; el=el.parentElement.closest('details')) el.open=true;
        elementOf(range.startContainer).scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});
        reader.scrollTo({top:reader.scrollTop+range.getBoundingClientRect().top-reader.getBoundingClientRect().top-reader.clientHeight/3,behavior:'instant'});
        const flash = new Highlight(range);
        CSS.highlights.set('mark-jump',flash);
        setTimeout(()=>{ if (CSS.highlights.get('mark-jump')===flash) CSS.highlights.delete('mark-jump'); },1800);
      });
      row.dataset.readingDot = item.color;
      row.className='mark-jump';
      const label = document.createElement('small');
      label.textContent = t('anno_'+item.color) + (range ? '' : ' · ' + t('annoRelocate'));
      const quote = document.createElement('span');
      quote.textContent = item.quote;
      row.append(label,quote);
      if (item.note) {
        const remark=document.createElement('span');
        remark.className='mark-remark';
        remark.textContent=item.note;
        row.append(remark);
      }
      const entry=document.createElement('div'), check=document.createElement('input');
      entry.className='mark-entry';
      check.type='checkbox';
      check.checked=checked.has(item.id);
      check.setAttribute('aria-label',t('copyExcerpts')+' · '+item.quote.slice(0,64));
      check.onchange=()=>{
        if (check.checked) checked.add(item.id); else checked.delete(item.id);
        copy.disabled=!checked.size;
      };
      const edit=button('✎',()=>note(item));
      edit.className='mark-note';
      edit.title=t('noteLabel'); edit.setAttribute('aria-label',edit.title);
      entry.append(check,row,edit);
      results.append(entry);
    }
    if (!results.childElementCount) results.textContent=t('noMarks');
  }
  function updateList() {
    const hidden = !items.length || !supported || !key;
    const changed = tab.hidden !== hidden;
    tab.hidden = hidden;
    tab.textContent = t('markTab') + ' ' + items.length;
    if (hidden) selectList(false);
    else {
      const previous = colors.value;
      colors.replaceChildren(new Option(t('allColors'),''),
        ...annotationColors.map(c=>new Option(t('anno_'+c),c)));
      colors.value=previous;
      if (!list.hidden) drawList();
    }
    if (changed) onMarksChange();
  }
  tab.onclick = () => selectList(true);
  outline.onclick = () => selectList(false);
  filter.oninput = colors.onchange = ()=>{ checked.clear(); drawList(); };
  function paint() {
    trackText(Boolean(key && supported && items.length));
    ranges=[]; orphans=[];
    if (supported) for (const c of annotationColors) CSS.highlights.delete(registryName(c));
    if (key && items.length && supported) {
      const indexes=new Map();
      const groups=new Map();
      for (const item of items) {
        const version=item.model ?? 1;
        if (!models.has(version)) {orphans.push(item);continue;}
        if (!indexes.has(version)) indexes.set(version,documentBlocks(root,version));
        const blocks=indexes.get(version);
        const pos=findAnchor(blocks,item,revision);
        const block=pos && blocks[pos.block], range=block && domRange(block,pos.at,item.quote.length);
        if (!range) {orphans.push(item);continue;}
        ranges.push({el:block.el,at:pos.at,range,item});
        if (!groups.has(item.color)) groups.set(item.color,new Highlight());
        groups.get(item.color).add(range);
      }
      if (!printing) for (const [color,highlight] of groups) CSS.highlights.set(registryName(color),highlight);
    }
    syncDots(); orphanPanel(); updateList();
  }
  function refresh() {
    const doc=current(), next=localKey(doc);
    if (next!==key) {
      key=next;relocating='';transient={};panel.open=false;read();
      checked.clear(); filter.value=''; colors.value=''; selectList(false);
      globalThis.CSS?.highlights?.delete('mark-jump');
    }
    revision=version(doc);
    close(); paint();
  }
  function selected(range) {
    const result=selectedParts(range,root);
    if (!result || result.problem) return result;
    if (!result.parts.length) return null;
    const blocks=documentBlocks(root), indexes=new Map(blocks.map((b,i)=>[b.el,i])), segments=[];
    for (const [index,part] of result.parts.entries()) {
      const {el,node,from}=part;
      // Renderers can leave a structural newline on the parent item's text
      // beside a nested list. Keep actual spaces and inline line breaks.
      const leading=index ? (/^[\r\n]+/.exec(part.quote)?.[0].length || 0) : 0;
      let quote=part.quote.slice(leading);
      if (index<result.parts.length-1) quote=quote.replace(/[\r\n]+$/,'');
      const block=indexes.get(el), p=blocks[block]?.pieces.find(p=>p.node===node);
      if (!p) return {problem:'annoMixed'};
      const at=p.from+from+leading;
      const selectedRange=domRange(blocks[block],at,quote.length);
      if (!selectedRange) return {problem:'annoMixed'};
      const intersect=ranges.find(r=>r.range.compareBoundaryPoints(Range.END_TO_START,selectedRange)<0 &&
        r.range.compareBoundaryPoints(Range.START_TO_END,selectedRange)>0);
      if (intersect && (intersect.range.compareBoundaryPoints(Range.START_TO_START,selectedRange)!==0 ||
          intersect.range.compareBoundaryPoints(Range.END_TO_END,selectedRange)!==0)) return {problem:'annoOverlap'};
      const anchor=captureAnchor(blocks,block,at,quote,revision);
      if (!anchor) return {problem:'annoMixed'};
      segments.push({anchor:{...anchor,model},item:intersect?.item});
    }
    if (relocating && segments.length>1) return {problem:'annoRelocateSingle'};
    return {segments,item:segments.length===1?segments[0].item:null,range,text:window.getSelection().toString()};
  }
  function hit(e) {
    return ranges.find(r=>r.el.contains(e.target) && [...r.range.getClientRects()].some(b=>e.clientX>=b.left && e.clientX<=b.right && e.clientY>=b.top && e.clientY<=b.bottom));
  }
  function open(e,found,extra=null) {
    if (!found) return;
    e.preventDefault();e.stopPropagation();
    if (!supported || storageError || found.problem) {notify(t(found.problem || (!supported?'annoUnsupported':'annoStoreError'),{count:maxAnnotations,max:maxQuote}),'warning');return;}
    target={...found,key,revision,session:current()?.session};
    menu.replaceChildren();
    const title=document.createElement('strong'); title.textContent=t('annoTitle'); menu.append(title);
    const hint=document.createElement('small'); hint.textContent=found.segments?.length>1?t('annoMulti',{count:found.segments.length}):t('annoPrivate'); menu.append(hint);
    const controls=document.createElement('div'); controls.className='reading-mark-colors'; menu.append(controls);
    const action=fn=>()=>{
      const doc=current();
      if (!target || target.key!==localKey(doc) || target.revision!==version(doc) || target.session!==doc?.session || !root.contains(target.range.commonAncestorContainer)) {close();return;}
      fn(target);
    };
    if (relocating && found.segments?.length===1 && !found.item) {
      menu.append(button(t('annoPlace'),action(v=>write(items.map(i=>i.id===relocating?{...i,...v.segments[0].anchor}:i)))));
    } else for (const color of annotationColors) {
      const b=button(t('anno_'+color),action(v=>{
        const segments=v.segments||[v], existing=new Set(segments.filter(s=>s.item).map(s=>s.item.id));
        if (items.length+segments.length-existing.size>maxAnnotations) {close();notify(t('annoLimit',{count:maxAnnotations}),'warning');return;}
        write([...items.map(i=>existing.has(i.id)?{...i,color}:i),
          ...segments.filter(s=>!s.item).map(s=>({...s.anchor,id:randomID(),color}))]);
        window.getSelection()?.removeAllRanges();
      }));
      b.dataset.color=color; b.setAttribute('aria-pressed',String(found.item?.color===color)); controls.append(b);
    }
    if (found.item) menu.append(button(t('noteLabel'),action(v=>note(v.item))),
      button(t('annoRemove'),action(v=>write(items.filter(i=>i.id!==v.item.id)))));
    menu.append(button(t('copyAsPlainText'),action(async v=>{
      const text=v.text ?? v.item.quote; close();
      try {await navigator.clipboard.writeText(text);} catch {notify(t('clipboardCopyFailed'),'warning');}
    })));
    if(extra) menu.append(extra);
    position(e,found.range.getBoundingClientRect());
  }
  function position(e,origin) {
    menu.hidden=false;
    const rect=menu.getBoundingClientRect();
    const x=e.clientX || origin.left, y=e.clientY || origin.bottom;
    menu.style.left=Math.max(4,Math.min(x,innerWidth-rect.width-6))+'px';
    menu.style.top=Math.max(4,Math.min(y,innerHeight-rect.height-6))+'px';
    menu.querySelector('button')?.focus({preventScroll:true});
  }
  root.addEventListener('contextmenu',e=>{
    if (!current()) return;
    const sel=window.getSelection();
    if (sel && !sel.isCollapsed && sel.rangeCount && !sel.getRangeAt(0).intersectsNode(e.target)) return;
    const selectedRange=sel && !sel.isCollapsed && sel.rangeCount ? sel.getRangeAt(0) : null;
    if(selectedRange && (!root.contains(selectedRange.startContainer) || !root.contains(selectedRange.endContainer)))return;
    const range=selectedRange?.cloneRange(), session=current()?.session;
    const line=Number(elementOf(e.target)?.closest('[data-line]')?.dataset.line);
    const found=key && key===localKey(current()) && (range?selected(range):hit(e));
    const extra=translate && (range || (line && !elementOf(e.target)?.closest(excluded))) ? button(t(range?'rtSelection':'rtTranslateHere'),()=>{
      close();if(current()?.session===session && (!range || root.contains(range.startContainer)))translate(range,line);
    }) : null;
    if(extra && range)extra.title=t('rtSelectionHint');
    if(found && (!extra || (supported && !storageError && !found.problem))) open(e,found,extra);
    else if(extra){
      e.preventDefault();e.stopPropagation();menu.replaceChildren();
      if(found?.problem){const hint=document.createElement('small');hint.textContent=t(found.problem,{count:maxAnnotations,max:maxQuote});menu.append(hint);}
      menu.append(extra);position(e,e.target.getBoundingClientRect());
    }
  });
  root.addEventListener('click',e=>{
    if (!key || !window.getSelection()?.isCollapsed || e.ctrlKey || e.metaKey || e.shiftKey) return;
    open(e,hit(e));
  });
  document.addEventListener('pointerdown',e=>{if (!menu.contains(e.target)) close();},true);
  document.addEventListener('keydown',e=>{if(!menu.hidden && e.key==='Escape'){e.preventDefault();close();}},true);
  view.addEventListener('scroll',close,true);
  window.addEventListener('resize',close);
  window.addEventListener('beforeprint',()=>{
    printing=true;
    close();
    if (!supported) return;
    CSS.highlights.delete('mark-jump');
    CSS.highlights.delete('library-hit');
    for (const c of annotationColors) CSS.highlights.delete(registryName(c));
  });
  window.addEventListener('afterprint',()=>{printing=false;refresh();});
  window.addEventListener('storage',e=>{if(key && (e.key===key || e.key===null)){read();refresh();}});
  new MutationObserver(refresh).observe(root,{childList:true});
  // Search replaces text nodes in-place. Don't observe thousands of syntax
  // highlighting or chart mutations on documents without any private marks.
  const textObserver=new MutationObserver(changes=>{
    if (changes.some(m=>m.target!==root && !elementOf(m.target)?.closest(excluded))) refresh();
  });
  let trackingText=false;
  function trackText(on) {
    if (on===trackingText) return;
    trackingText=on;
    if (on) textObserver.observe(root,{childList:true,subtree:true,characterData:true});
    else textObserver.disconnect();
  }
  new MutationObserver(refresh).observe(view,{attributes:true,attributeFilter:['class']});
  new MutationObserver(syncDots).observe(toc,{childList:true});
  refresh();
}
