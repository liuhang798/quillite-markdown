import { annotationColors, annotationKey, captureAnchor, decodeAnnotations, findAnchor, maxAnnotations, maxQuote } from './reading-anchors.js';

const blocksSelector = 'p,li,h1,h2,h3,h4,h5,h6,.plain-text';
const excluded = 'pre,code,a,button,input,textarea,select,svg,math,img,br,video,audio,[hidden],[contenteditable=true],[data-dynamic-toc],.katex,.math-inline,.math-block,.mermaid-diagram,.echarts-diagram,.reference-new-badge';
const elementOf = node => node?.nodeType === 1 ? node : node?.parentElement;

// Lazily index paragraphs. A sentinel prevents a quote from crossing an
// excluded inline object (e.g. a formula) or a nested list item.
function documentBlocks(root) {
  return [...root.querySelectorAll(blocksSelector)].filter(el => !el.closest(excluded)).map(el => {
    let text, pieces;
    function index() {
      if (pieces) return;
      pieces=[]; text='';
      const walk = node => {
        if (node.nodeType===3) {
          if (node.length) { pieces.push({node,from:text.length,to:text.length+node.length}); text+=node.data; }
        } else if (node.nodeType===1) {
          if (node.matches(excluded+','+blocksSelector)) text+='\0';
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

// Project the selected DOM text onto its nearest paragraph/list item. Inline
// formatting stays together; an outer list item never owns its children's text.
function selectedParts(range, root) {
  const common=range.commonAncestorContainer, parts=[];
  if (!root.contains(common) || elementOf(common)?.closest(excluded)) return null;
  let problem='';
  function visit(node) {
    if (node.nodeType===1) {
      if (node.matches(excluded)) problem='annoMixed';
      return;
    }
    const from=node===range.startContainer?range.startOffset:0;
    const to=node===range.endContainer?range.endOffset:node.length;
    if (from>=to) return;
    const el=node.parentElement?.closest(blocksSelector);
    if (!el || !root.contains(el)) {
      if (/\S/.test(node.substringData(from,to-from))) problem='annoMixed';
      return;
    }
    let part=parts.at(-1);
    if (!part || part.el!==el) {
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
      acceptNode:n=>range.intersectsNode(n)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT
    });
    for (let n; !problem && (n=walker.nextNode());) visit(n);
  }
  return problem?{problem}:{parts:parts.filter(p=>p.quote.trim())};
}

export function installReadingAnnotations({root,toc,view,panel,menu,current,t,notify,translate}) {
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
  function paint() {
    trackText(Boolean(key && supported && items.length));
    ranges=[]; orphans=[];
    if (supported) for (const c of annotationColors) CSS.highlights.delete(registryName(c));
    if (key && items.length && supported) {
      const blocks=documentBlocks(root), groups=new Map();
      for (const item of items) {
        const pos=findAnchor(blocks,item,revision);
        const block=pos && blocks[pos.block], range=block && domRange(block,pos.at,item.quote.length);
        if (!range) {orphans.push(item);continue;}
        ranges.push({el:block.el,at:pos.at,range,item});
        if (!groups.has(item.color)) groups.set(item.color,new Highlight());
        groups.get(item.color).add(range);
      }
      if (!printing) for (const [color,highlight] of groups) CSS.highlights.set(registryName(color),highlight);
    }
    syncDots(); orphanPanel();
  }
  function refresh() {
    const doc=current(), next=localKey(doc);
    if (next!==key) {key=next;relocating='';transient={};panel.open=false;read();}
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
      if (!p || (el.matches('.plain-text') && /[\r\n]/.test(quote))) return {problem:'annoMixed'};
      const at=p.from+from+leading;
      const intersect=ranges.find(r=>r.el===el && r.at<at+quote.length && at<r.at+r.item.quote.length);
      if (intersect && !(intersect.at===at && intersect.item.quote===quote)) return {problem:'annoOverlap'};
      const anchor=captureAnchor(blocks,block,at,quote,revision);
      if (!anchor) return {problem:'annoMixed'};
      segments.push({anchor,item:intersect?.item});
    }
    if (relocating && segments.length>1) return {problem:'annoRelocateSingle'};
    return {segments,item:segments.length===1?segments[0].item:null,range,text:window.getSelection().toString()};
  }
  function hit(e) {
    const el=elementOf(e.target)?.closest(blocksSelector);
    return el && ranges.find(r=>r.el===el && [...r.range.getClientRects()].some(b=>e.clientX>=b.left && e.clientX<=b.right && e.clientY>=b.top && e.clientY<=b.bottom));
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
    if (found.item) menu.append(button(t('annoRemove'),action(v=>write(items.filter(i=>i.id!==v.item.id)))));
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
  window.addEventListener('beforeprint',()=>{printing=true;close();if(supported) for(const c of annotationColors) CSS.highlights.delete(registryName(c));});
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
