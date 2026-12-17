import {restoreReadingPosition} from './reading-position.js';

const storageKey = 'quillite.reading-positions.v1';
const pathKey = path => document.documentElement.dataset.platform === 'windows'
  ? path.replaceAll('\\','/').toLowerCase() : path;
const valid = point => point && typeof point.path==='string' && Number.isFinite(point.scrollTop) &&
  Number.isFinite(point.offset) && Number.isSafeInteger(point.line);

// Only explicit jumps are visits. Wheel/scroll events update the resume
// checkpoint without growing the session-only back/forward stacks.
export function readingTrail(same, changed) {
  const back=[], forward=[];
  let busy=false;
  const refresh=()=>changed(!busy && !!back.length,!busy && !!forward.length);
  function push(stack,point) {
    if (!point) return;
    const last=stack.at(-1);
    if (last && same(point.path,last.path) && point.revision===last.revision &&
        Math.abs(last.scrollTop-point.scrollTop)<2) return;
    stack.push(point);
    if (stack.length>100) stack.shift();
  }
  return {
    refresh,
    visit(origin) {
      if (!origin) return;
      push(back,origin);
      forward.length=0;
      refresh();
    },
    rename(from,to) {
      for (const point of [...back,...forward]) if (same(point.path,from)) point.path=to;
    },
    async go(previous, origin, restore) {
      const from=previous?back:forward, to=previous?forward:back;
      if (busy || !from.length || !origin) return;
      const target=from.at(-1);
      busy=true;
      refresh();
      try {
        const status=await restore(target);
        if (target!==from.at(-1)) return;
        if (status==='missing') from.pop();
        else if (status===true) { from.pop(); push(to,origin); }
      } finally { busy=false; refresh(); }
    }
  };
}

// Sample one visible block. No quote, document contents or DOM reference
// is retained by either storage or session history.
export function readingMemory(reader, content, current) {
  let timer, cached;
  function entries() {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved.filter(valid).slice(0,100) : [];
  }
  window.addEventListener('storage',e=>{ if (!e.key || e.key===storageKey) cached=null; });
  function capture() {
    const doc=current();
    if (!doc?.path || doc.draft || doc.referenceKind || !reader.clientHeight) return null;
    const rect=reader.getBoundingClientRect();
    const block=document.elementsFromPoint(rect.left+rect.width/2,rect.top+8)
      .find(el=>el.dataset.line && content.contains(el));
    const bounds=block?.getBoundingClientRect();
    const offset=bounds ? bounds.top-rect.top : 0;
    const scrollTop=reader.scrollTop;
    const percent=Math.min(100,Math.round(100*scrollTop/Math.max(1,reader.scrollHeight-reader.clientHeight)));
    return {path:doc.path,revision:doc.revision || '',line:Number(block?.dataset.line)||0,offset,scrollTop,percent,
      ...(offset<0 && bounds.height>0 ? {fraction:Math.min(1,-offset/bounds.height)} : {})};
  }
  function save() {
    clearTimeout(timer);
    const point=capture();
    if (!point?.revision) return;
    try {
      const path=pathKey(point.path);
      const list=entries().filter(x=>x.path!==path);
      if (point.scrollTop>1) list.unshift({...point,path});
      if (list.length) localStorage.setItem(storageKey,JSON.stringify(list.slice(0,100)));
      else localStorage.removeItem(storageKey);
      cached=null;
    } catch { /* Optional storage must not prevent opening a document. */ }
  }
  reader.addEventListener('scroll',()=>{
    clearTimeout(timer);
    if (current()) timer=setTimeout(save,350);
  },{passive:true});
  window.addEventListener('pagehide',save);
  window.addEventListener('blur',save);
  return {
    save, capture,
    rename(request, receipt) {
      // A Save As or a different revision must not inherit the old checkpoint.
      if (!request.path || !request.revision || !receipt?.path ||
          receipt.replacedPath!==request.path || receipt.revision!==request.revision) return;
      const from=pathKey(request.path), to=pathKey(receipt.path);
      if (from===to) return;
      try {
        const list=entries();
        const point=list.find(x=>x.path===from && x.revision===request.revision);
        if (!point) return;
        const rest=list.filter(x=>x.path!==from && x.path!==to);
        localStorage.setItem(storageKey,JSON.stringify([{...point,path:to},...rest]));
        cached=null;
      } catch { /* The native rename already succeeded. */ }
    },
    percent(path) {
      try {
        cached ??= new Map(entries().map(x=>[x.path,x.percent]));
        const value=cached.get(pathKey(path));
        return Number.isFinite(value) && value>0 && value<=100 ? value : 0;
      } catch { return 0; }
    },
    restore(doc,isCurrent,explicit) {
      clearTimeout(timer);
      let point;
      try {
        const saved=explicit || entries().find(x=>x.path===pathKey(doc.path));
        if (!doc.draft && doc.revision && valid(saved) && saved.revision===doc.revision) point=saved;
      } catch { /* First visit. */ }
      return restoreReadingPosition(reader,content,point,isCurrent);
    }
  };
}
