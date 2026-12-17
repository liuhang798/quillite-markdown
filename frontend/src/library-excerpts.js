import { liveHits } from './library-hit.js';

export function installExcerpts({list, search, draft, open, t, notify, api, redraw}) {
  let frame=0, pending=false, generation=0;
  const cache=new Map();
  const key='quillite.search.excerpts';
  try { search.hideExcerpts=localStorage.getItem(key)==='off'; } catch {}
  const toggle=document.querySelector('#toggleExcerpts');
  toggle.setAttribute('aria-pressed',String(!search.hideExcerpts));
  toggle.onclick=()=>{
    search.hideExcerpts=!search.hideExcerpts;
    toggle.setAttribute('aria-pressed',String(!search.hideExcerpts));
    try { localStorage.setItem(key,search.hideExcerpts?'off':'on'); } catch {}
    generation++;
    cache.clear();
    redraw();
  };
  const el=(tag,text,cls)=>{
    const node=document.createElement(tag);
    node.className=cls;
    node.textContent=text;
    return node;
  };
  const popup=document.createElement('dialog');
  popup.className='excerpt-list';
  popup.addEventListener('close',()=>popup.replaceChildren());
  popup.addEventListener('keydown',e=>e.stopPropagation());
  document.body.append(popup);
  function rowsFor(path,expand) {
    const current=draft(path);
    if (!current) return null;
    return liveHits(current.text,search.plan.query,expand?101:2).map(hit=>({...hit,dirty:current.dirty}));
  }
  async function fetchRows(paths,expand=false) {
    const {mode,root,query}=search.scope;
    const data=await api.libraryExcerpts(mode,root,query,paths,expand);
    return new Map((data.hits||[]).map(file=>[file.path,file.rows]));
  }
  function link(path,hit,index,query) {
    const label=(hit.dirty?t('unsaved')+' · ':'')+t('hitLine',{line:hit.line})+' · ';
    const button=el('button',label,'library-excerpt');
    button.type='button';
    button.title=label+hit.text;
    const begin=hit.text.toLowerCase().indexOf(query.toLowerCase());
    if (begin<0) button.append(hit.text);
    else button.append(hit.text.slice(0,begin),el('mark',hit.text.slice(begin,begin+query.length),''),
      hit.text.slice(begin+query.length));
    button.onclick=()=>{
      if (popup.open) popup.close();
      open(path,query,hit,index);
    };
    return button;
  }
  async function expand(path,request,query) {
    const heading=el('header','','');
    const close=el('button','×','');
    close.type='button'; close.setAttribute('aria-label',t('cancel')); close.onclick=()=>popup.close();
    heading.append(el('strong',path.split(/[\\/]/).at(-1),''),close);
    popup.replaceChildren(heading,el('p',t('librarySearching'),''));
    popup.showModal();
    try {
      const hits=rowsFor(path,true) || (await fetchRows([path],true)).get(path);
      if (!popup.open || heading.parentNode!==popup || request!==search.request) return;
      popup.lastChild.remove();
      if (!hits?.length) popup.append(el('p',t('hitChanged'),''));
      else {
        hits.slice(0,100).forEach((hit,index)=>popup.append(link(path,hit,index,query)));
        if (hits.length>100) popup.append(el('p',t('hitLimit'),''));
      }
    } catch {
      if (heading.parentNode===popup) popup.lastChild.textContent=t('librarySearchFailed');
    }
  }
  function schedule() {
    if (!frame && search.plan && !search.hideExcerpts) frame=requestAnimationFrame(paint);
  }
  async function paint() {
    frame=0;
    if (!search.plan || search.hideExcerpts) return;
    const {request,scope}=search;
    const viewport=list.getBoundingClientRect(), paths=[];
    for (const slot of list.querySelectorAll('.file-excerpts:empty')) {
      const rect=slot.getBoundingClientRect();
      if (rect.bottom<viewport.top || rect.top>viewport.bottom) continue;
      const path=decodeURIComponent(slot.parentElement.dataset.path);
      const hits=search.draftHits?.get(path) ?? cache.get(path);
      if (!hits) {
        if (paths.length<24) paths.push(path);
        continue;
      }
      if (!hits.length) {slot.textContent=t('hitChanged');continue;}
      slot.append(link(path,hits[0],0,scope.query));
      if (hits.length>1) {
        const more=el('button','…','excerpt-more');
        more.type='button'; more.title=t('moreHits'); more.setAttribute('aria-label',more.title);
        more.onclick=()=>expand(path,request,scope.query);
        slot.append(more);
      }
    }
    if (pending || !paths.length || search.pending) return;
    pending=true;
    const token=generation;
    try {
      const data=await fetchRows(paths);
      if (token!==generation) return;
      for (const path of paths) cache.set(path,data.get(path)||[]);
    } catch {
      if (token===generation) {
        for (const path of paths) cache.set(path,[]);
        notify(t('librarySearchFailed'),'warning');
      }
    } finally {
      pending=false;
      schedule();
    }
  }
  list.addEventListener('scroll',schedule,{passive:true});
  new ResizeObserver(schedule).observe(list);
  new MutationObserver(schedule).observe(list,{childList:true,subtree:true});
  return { reset() {
    generation++;
    cache.clear();
    if (popup.open) popup.close();
  }};
}
