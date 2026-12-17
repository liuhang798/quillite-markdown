// Search the current text again: disk may have changed since the sidebar scan.
function matcher(query) {
  if (!query || query.length > 1024) return null;
  return new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'iu');
}

function snippet(text, index) {
  const before = text.slice(Math.max(0,index-20),index).split(/[\r\n]/).at(-1);
  const after = text.slice(index,index+96).split(/[\r\n]/)[0];
  return ([...before].slice(-10).join('')+[...after].slice(0,48).join('')).trim();
}

// Match indices are recomputed from the open snapshot, never sent across the
// bridge: Go scans bytes while the editor uses UTF-16 positions.
export function liveHits(text, query, limit=101) {
  const re=matcher(query);
  if (!re) return [];
  const hits=[];
  let line=1, cursor=0, columnIndex=0;
  for (const hit of text.matchAll(new RegExp(re.source,'giu'))) {
    for (;cursor<hit.index;cursor++) if (text.charCodeAt(cursor)===10) {line++; columnIndex=0;}
    hits.push({line,text:snippet(text,hit.index),index:hit.index,length:hit[0].length,columnIndex:columnIndex++});
    if (hits.length>=limit) break;
  }
  return hits;
}

export function resolveHit(hits, saved, ordinal) {
  const direct=hits[ordinal];
  if (!saved) return direct;
  if (direct?.line===saved.line && direct.text===saved.text) return direct;
  const same=hits.filter(hit=>hit.text===saved.text);
  if (same.length===1) return same[0];
  return hits.length===1 ? hits[0] : null;
}

export function locateVisibleHit(content, reader, query, hit, ordinal, sourceTarget) {
  const re=matcher(query);
  if (!re) return false;
  const pattern=new RegExp(re.source,'giu');
  const table=sourceTarget?.closest('table');
  let scope=sourceTarget || content, skip=hit.columnIndex;
  if (table) {
    const line=Number(table.dataset.line);
    scope=table.rows[hit.line===line ? 0 : hit.line-line-1] || scope;
  }
  // A renderer may map only the beginning of a multi-line block.
  if (!sourceTarget || (!table && Number(sourceTarget.dataset.line)!==hit.line)) {
    scope=content;
    skip=ordinal;
  }
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (node.parentElement.closest('script,style,svg,math,button,[hidden],.katex-mathml')) continue;
    pattern.lastIndex=0;
    for (let found; (found=pattern.exec(node.data));) {
      if (skip-- > 0) continue;
      const range=new Range();
      range.setStart(node,found.index);
      range.setEnd(node,found.index+found[0].length);
      for (let el=node.parentElement.closest('details'); el; el=el.parentElement.closest('details')) el.open=true;
      if (!range.getClientRects().length) continue;
      node.parentElement.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
      reader.scrollTo({top:reader.scrollTop+range.getBoundingClientRect().top-reader.getBoundingClientRect().top-reader.clientHeight/2,behavior:'instant'});
      if (globalThis.CSS?.highlights && typeof Highlight==='function') {
        const highlight=new Highlight(range);
        CSS.highlights.set('library-hit',highlight);
        setTimeout(()=>{if (CSS.highlights.get('library-hit')===highlight) CSS.highlights.delete('library-hit');},4000);
      } else {
        const selection=getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      return true;
    }
  }
  return false;
}
