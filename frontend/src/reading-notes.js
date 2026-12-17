import { annotationKey, decodeAnnotations, maxNote } from './reading-anchors.js';

// Only a confirmed, revision-preserving rename can transfer private data.
// Never merge with a different document's records at the destination.
export function migrateReadingNotes(request, receipt, windows, store = localStorage) {
  const oldKey = annotationKey(request.path, windows);
  const newKey = annotationKey(receipt?.path, windows);
  if (!oldKey || !newKey || oldKey === newKey || !request.revision ||
      request.revision !== receipt.revision || receipt.replacedPath !== request.path) return;
  const data = store.getItem(oldKey);
  if (!data) return;
  decodeAnnotations(data);
  if (store.getItem(newKey) !== null) throw new Error('NOTES_TARGET_EXISTS');
  store.setItem(newKey,data);
  if (store.getItem(newKey) === data && store.getItem(oldKey) === data) store.removeItem(oldKey);
}

// Preserve literal text rather than creating executable HTML, links or embedded images.
const entities = {'<':'&lt;', '>':'&gt;', '&':'&amp;'};
const literal = s => s.replace(/[!-/:-@[-`{-~]/g,c=>entities[c] || '\\'+c).replace(/\r\n?|\n/g,'\n> ');
export function markdownNotes(name, entries, t) {
  const lines=['# '+literal(name.replace(/[\r\n]+/g,' '))+' · '+t('noteTitle'),''];
  let section;
  for (const {item,group,title} of entries) {
    if (section !== group) {
      lines.push('## '+literal(title.replace(/\s+/g,' ')), '');
      section=group;
    }
    lines.push('**'+t('anno_'+item.color)+'**', '', '> '+literal(item.quote), '');
    if (item.note) lines.push('> **'+t('noteLabel')+'** · '+literal(item.note), '');
  }
  return lines.join('\n');
}

export function groupMarks(root, ranges, orphans, t) {
  const headings = [...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h=>!h.closest('[data-dynamic-toc]'));
  const ordered = [...ranges].sort((a,b)=>a.range.compareBoundaryPoints(Range.START_TO_START,b.range));
  let i=0;
  const entries = ordered.map(entry=>{
    while (i<headings.length && (headings[i]===entry.el ||
      (headings[i].compareDocumentPosition(entry.el) & Node.DOCUMENT_POSITION_FOLLOWING))) i++;
    return {...entry,group:i,title:headings[i-1]?.textContent.trim() || t('noteStart')};
  });
  return entries.concat(orphans.map(item=>({item,group:-1,title:t('noteUnplaced')})));
}

export function editNote(item,t,save) {
  const dialog=document.createElement('dialog');
  dialog.className='reading-note-dialog';
  const title=document.createElement('strong'), quote=document.createElement('blockquote');
  title.textContent=t('noteLabel');
  quote.textContent=item.quote;
  const input=document.createElement('textarea');
  input.maxLength=maxNote;
  input.value=item.note || '';
  input.placeholder=t('notePlaceholder');
  input.setAttribute('aria-label',title.textContent);
  dialog.setAttribute('aria-label',title.textContent);
  const footer=document.createElement('footer');
  const cancel=document.createElement('button'), submit=document.createElement('button');
  cancel.textContent=t('cancel'); submit.textContent=t('save');
  cancel.onclick=()=>dialog.close();
  submit.onclick=()=>{ if (save(input.value.trim())) dialog.close(); };
  footer.append(cancel,submit);
  dialog.append(title,quote,input,footer);
  dialog.addEventListener('keydown',event=>{
    event.stopPropagation();
    if ((event.ctrlKey || event.metaKey) && !event.isComposing && (event.key==='Enter' || event.key.toLowerCase()==='s')) {
      event.preventDefault();
      submit.click();
    }
  });
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  dialog.showModal();
  input.focus();
}
