import {EditorSelection} from '@codemirror/state';
import {markdownParser} from './markdown-parser.js';
import {frontmatterRange} from './frontmatter.js';
import {scanMarkdownFormulas} from './formula-editing.js';
import {literalHtmlCodeRanges,legacyHighlightPairs,prepareFootnotes} from './markdown-formats.js';

const open = '<mark>', close = '</mark>';
const prose = /^(Paragraph|Task|TableCell|(?:ATX|Setext)Heading[1-6])$/;
const formatted = /^(Emphasis|StrongEmphasis|Strikethrough|Link)$/;
const firstAfter = (items, pos) => {
  let lo=0, hi=items.length;
  while(lo<hi){const mid=(lo+hi)>>>1;if(items[mid].to<=pos)lo=mid+1;else hi=mid;}
  return lo;
};

function mergedRanges(ranges) {
  const result=[];
  for(const {from,to} of ranges.filter(Boolean).sort((a,b)=>a.from-b.from)){
    if(result.length && from<=result.at(-1).to)result.at(-1).to=Math.max(result.at(-1).to,to);
    else result.push({from,to});
  }
  return result;
}
const intersects=(ranges,from,to)=>(ranges[firstAfter(ranges,from)]?.from??Infinity)<to;

// A shortcut/collapsed reference takes its identity from the visible label.
// Wrap the entire reference; never inject HTML into its lookup key.
function compactReference(n,src){
  return n.name==='Link' && (n.lastChild?.name==='LinkMark' && src[n.lastChild.from]===']'
    || n.lastChild?.name==='LinkLabel' && n.lastChild.to-n.lastChild.from===2);
}

// For partially cleared rich text keep complete syntax nodes intact. Where
// a cut crosses emphasis or a link, wrap only the retained visible children,
// never half of a Markdown delimiter or a destination.
function retainedFragments(root,src,from,to,opaque) {
  const result=[];
  function add(a,b){
    if(a>=b)return;
    if(result.at(-1)?.to===a)result.at(-1).to=b;else result.push({from:a,to:b});
  }
  function walk(parent,a,b,depth){
    let at=a;
    for(let n=parent.firstChild;n&&n.from<b;n=n.nextSibling){
      if(n.to<=a)continue;
      add(at,Math.min(n.from,b));
      const f=Math.max(a,n.from),t=Math.min(b,n.to);
      if(!/^(EmphasisMark|StrikethroughMark|LinkMark|LinkTitle|LinkLabel|URL|HTMLTag)$/.test(n.name)){
        if(f===n.from&&t===n.to)add(f,t);
        else if(depth<64&&formatted.test(n.name)&&!compactReference(n,src))walk(n,f,t,depth+1);
      }
      at=t;
    }
    add(at,b);
  }
  walk(root,from,to,0);
  const atoms=[];
  for(let i=firstAfter(opaque,from);i<opaque.length&&opaque[i].from<to;i++){
    const p=opaque[i];
    // Merge across the internal syntax of complete opaque atoms. Their
    // original bytes stay inside one highlight, never split by new tags.
    if(from<=p.from&&p.to<=to)atoms.push(p);
  }
  return atoms.length?mergedRanges([...result,...atoms]):result;
}

// Inline Markdown cannot span arbitrary blocks. Plan edits on prose runs;
// list prefixes, table pipes, link destinations, code and formulas stay literal.
export function documentHighlightEdit(state, placeholder, {addOnly=false,onUncertain}={}) {
  const src=state.doc.toString(), selected=state.selection.ranges;
  const lo=selected[0].from, hi=selected.at(-1).to;
  let formulas;
  try {formulas=scanMarkdownFormulas(src,{strict:true});}
  catch {onUncertain?.();return null;} // Unknown coverage is not an empty set.
  const opaque=[frontmatterRange(src),...formulas];
  if(src.includes('[^')&&src.includes(']:')){
    const notes=prepareFootnotes(src,null,{formulaRanges:formulas,onDefinition:({from,to})=>opaque.push({from,to})});
    for(const {from,to} of notes.references)opaque.push({from,to});
  }
  const runs=[], spans=[], refs=[], starts=new Map(), ends=new Map();
  function shell(n,body,end){
    const s={from:n.from,to:n.to,body,end};
    starts.set(body,s);ends.set(end,s);return s;
  }
  // The visible text of a reference or emphasis is the same formatting
  // target in both directions, including through nested *** delimiters.
  function wholeEdges(from,to){
    for(;;){
      const left=starts.get(from),right=ends.get(to);
      if(left&&to>=left.end){from=left.from;continue;}
      if(right&&from<=right.body){to=right.to;continue;}
      return {from,to};
    }
  }
  const tree=markdownParser.parse(src);
  const base=mergedRanges(opaque);
  const protectedRanges=mergedRanges([...base,...literalHtmlCodeRanges(src,tree,(from,to)=>intersects(base,from,to))]);
  function visit(node) {
    const pieces=[], tags=[];
    function walk(parent,depth=0) {
      if(depth>64)return; // Deeply nested syntax is not a safe formatting target.
      let at=parent.from;
      for(let n=parent.firstChild;n;n=n.nextSibling){
        if(at<n.from)pieces.push({from:at,to:n.from});
        if(n.name==='Link' && src.startsWith('[^',n.from)){/* footnote identity */}
        else if(compactReference(n,src)){
          if(!intersects(protectedRanges,n.from,n.to))
            refs.push(shell(n,n.from+1,n.lastChild.name==='LinkLabel'?n.lastChild.from-1:n.to-1));
        } else if(formatted.test(n.name)){
          if(n.firstChild?.name==='EmphasisMark'&&n.lastChild?.name==='EmphasisMark')
            shell(n,n.firstChild.to,n.lastChild.from);
          walk(n,depth+1);
        }
        else if(n.name==='HTMLTag'){
          const tag=src.slice(n.from,n.to).toLowerCase();
          if((tag===open||tag===close)&&!intersects(protectedRanges,n.from,n.to))tags.push({from:n.from,to:n.to,tag});
        }
        at=n.to;
      }
      if(at<parent.to)pieces.push({from:at,to:parent.to});
    }
    walk(node);
    const html=[];let start=null;
    for(const tag of tags){
      if(tag.tag===open)start=tag;
      else if(start){html.push({from:start.from,body:start.to,end:tag.from,to:tag.to,node});start=null;}
    }
    const containsPair=pos=>{const p=pieces[firstAfter(pieces,pos)];return p&&p.from<=pos&&p.to>=pos+2;};
    const raw=src.slice(node.from,node.to);
    for(const pair of html)spans.push(pair);
    for(const pair of legacyHighlightPairs(raw,offset=>{
      const at=node.from+offset;
      return containsPair(at)&&!intersects(protectedRanges,at,at+2)&&!intersects(html,at,at+2);
    })){
      const from=node.from+pair.from,to=node.from+pair.to;
      if(!intersects(html,from,to))spans.push({from,body:from+2,end:to-2,to,node});
    }
    for(const piece of pieces){
      let at=piece.from;
      for(let i=firstAfter(protectedRanges,at); i<protectedRanges.length&&protectedRanges[i].from<piece.to;i++){
        const skip=protectedRanges[i];
        if(at<skip.from)runs.push({from:at,to:skip.from});
        at=Math.max(at,skip.to);
      }
      if(at<piece.to)runs.push({from:at,to:piece.to});
    }
  }
  tree.iterate({from:lo,to:hi,enter(ref){
    if(prose.test(ref.name)){visit(ref.node);return false;}
  }});
  spans.sort((a,b)=>a.from-b.from);
  const plain=[], marked=new Set(), cursors=new Map();
  for(const sel of selected){
    if(sel.empty){
      if(addOnly)continue;
      const at=sel.from, line=state.doc.lineAt(at);
      if(intersects(protectedRanges,at,at+1)||refs.some(r=>r.from<at&&at<r.to))continue;
      let n=tree.resolveInner(at,-1), unsafe=false;
      for(;n;n=n.parent)if(/^(FencedCode|CodeBlock|InlineCode|HTMLBlock|CommentBlock|LinkReference|TableDelimiter|URL|LinkTitle|LinkLabel|HTMLTag)$/.test(n.name)&&n.from<at&&at<n.to){unsafe=true;break;}
      if(unsafe || (line.text.trim() && !runs.some(p=>p.from<=at&&at<=p.to)))continue;
      const pair=spans.find(s=>s.body<=at&&at<=s.end);
      if(pair)marked.add(pair);
      else cursors.set(at,placeholder);
      continue;
    }
    for(let i=firstAfter(refs,sel.from);i<refs.length&&refs[i].from<sel.to;i++){
      const r=refs[i];
      if(sel.from>r.body||sel.to<r.end)continue;
      const span=spans[firstAfter(spans,r.from)];
      if(span&&span.body<=r.from&&r.to<=span.end)marked.add(span);
      else plain.push(r);
    }
    for(let i=firstAfter(runs,sel.from);i<runs.length&&runs[i].from<sel.to;i++){
      const from=Math.max(sel.from,runs[i].from),to=Math.min(sel.to,runs[i].to);
      let at=from;
      function add(a,b){
        for(const line of src.slice(a,b).split('\n')){
          const body=line.trim(), f=a+line.length-line.trimStart().length;
          if(body)plain.push({from:f,to:f+body.length});
          a+=line.length+1;
        }
      }
      for(let j=firstAfter(spans,at);j<spans.length&&spans[j].from<to;j++){
        const s=spans[j];if(at<s.from)add(at,s.from);
        if(Math.min(to,s.end)>Math.max(from,s.body))marked.add(s);
        at=Math.max(at,s.to);
      }
      if(at<to)add(at,to);
    }
  }
  const specs=[], normalize=new Map(),literalEscapes=new Set();
  // In “前**文字**后”, inserting '<' or '>' next to a delimiter changes
  // CommonMark flanking. Whole text uses an outer mark. For a partial edit
  // in such a run, preserve its meaning with explicit strong/em tags.
  function preserveEmphasis(pos){
    const chain=[];
    for(let n=tree.resolveInner(pos,1);n;n=n.parent){
      if(/^(StrongEmphasis|Emphasis)$/.test(n.name)&&n.from<pos&&pos<n.to&&
        n.firstChild?.name==='EmphasisMark'&&n.lastChild?.name==='EmphasisMark')chain.push(n);
    }
    if(!chain.some(n=>/[\p{L}\p{N}\p{M}]/u.test(src[n.from-1]||'')||/[\p{L}\p{N}\p{M}]/u.test(src[n.to]||'')))return;
    for(const n of chain)normalize.set(n.from,n);
  }
  function wrap(p){
    const {from,to}=wholeEdges(p.from,p.to);
    preserveEmphasis(from);preserveEmphasis(to);
    specs.push({from,insert:open},{from:to,insert:close});
    // Moving a word-internal literal delimiter next to an HTML tag can
    // activate Markdown emphasis (e.g. A_x_B). Keep those characters visible.
    function preserveLiteral(at,step){
      const ch=src[at];if(ch!=='_'&&ch!=='*')return;
      for(;at>=from&&at<to&&src[at]===ch;at+=step){
        const r=runs[firstAfter(runs,at)];
        if(!r||r.from>at)break; // Never escape real Markdown syntax.
        literalEscapes.add(at);
      }
    }
    if(/[\p{L}\p{N}\p{M}]/u.test(src[from-1]||''))preserveLiteral(from,1);
    if(/[\p{L}\p{N}\p{M}]/u.test(src[to]||''))preserveLiteral(to-1,-1);
  }
  if(plain.length||cursors.size){
    for(const p of plain)wrap(p);
    for(const [at,word] of cursors){preserveEmphasis(at);specs.push({from:at,insert:open+word+close});}
  }else if(!addOnly)for(const s of marked){
    // A caret toggles the existing highlight. A selection clears only its
    // portion; original Markdown is never serialized back from rendered HTML.
    const cuts=selected.filter(r=>!r.empty&&r.from<s.end&&r.to>s.body).map(r=>wholeEdges(r.from,r.to));
    const whole=!cuts.length||cuts.some(r=>r.from<=s.body&&r.to>=s.end);
    if(!whole){
      const keep=(from,to)=>{
        if(from>=to)return;
        for(const p of retainedFragments(s.node,src,from,to,protectedRanges))wrap(p);
      };
      let at=s.body;
      specs.push({from:s.from,to:s.body,insert:''});
      for(const cut of cuts){
        let a=Math.max(s.body,cut.from),b=Math.min(s.end,cut.to);
        // A drag can start or end inside a formula or reference. Never put
        // the new <mark> boundary inside that opaque source.
        for(const ranges of [protectedRanges,refs]){
          const left=ranges[firstAfter(ranges,a)],right=ranges[firstAfter(ranges,b)];
          if(left?.from<a)a=left.to;
          if(right?.from<b)b=right.from;
        }
        if(a<b){keep(at,a);at=b;}
      }
      keep(at,s.end);
      specs.push({from:s.end,to:s.to,insert:''});
    }else specs.push({from:s.from,to:s.body,insert:''},{from:s.end,to:s.to,insert:''});
  }
  if(!specs.length)return null;
  for(const at of literalEscapes)specs.push({from:at,insert:'\\'});
  for(const n of normalize.values()){
    const a=n.firstChild,b=n.lastChild,tag=n.name==='StrongEmphasis'?'strong':'em';
    if(intersects(protectedRanges,a.from,a.to)||intersects(protectedRanges,b.from,b.to)){onUncertain?.();return null;}
    specs.push({from:a.from,to:a.to,insert:'<'+tag+'>'},{from:b.from,to:b.to,insert:'</'+tag+'>'});
  }
  const changes=state.changes(specs.sort((a,b)=>a.from-b.from));
  const ranges=selected.map(r=>{
    if(cursors.has(r.from)&&r.empty){
      const start=changes.mapPos(r.from,-1)+open.length;
      return EditorSelection.range(start,start+placeholder.length);
    }
    if(r.empty)return EditorSelection.cursor(changes.mapPos(r.head));
    const a=changes.mapPos(r.from,1), b=changes.mapPos(r.to,-1);
    return r.anchor>r.head?EditorSelection.range(b,a):EditorSelection.range(a,b);
  });
  return {changes,selection:EditorSelection.create(ranges,state.selection.mainIndex),
    formatEnds:selected.map(r=>r.empty?null:changes.mapPos(r.to,1))};
}
