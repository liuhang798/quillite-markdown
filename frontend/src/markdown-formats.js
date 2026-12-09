import { markdownParser } from './markdown-parser.js';
import { parser as htmlParser } from '@lezer/html';
import { escapedAt } from './math-delimiters.js';
import { mathInlineSyntax } from './math-syntax.js';
import { frontmatterRange } from './frontmatter.js';
import { scanMarkdownFormulas } from './formula-editing.js';

const footnoteDefinitionPattern = /^\[\^([^\]]+)\]:[ \t]*(.*)$/;

function replaceReferencesOutsideInlineCode(line, replaceReference) {
  // Code is excluded by parser ranges below, including multi-line/backtick
  // runs. Odd backslash counts escape a reference; pairs remain literal slashes.
  return line.replace(/\[\^([^\]]+)\]/g,(raw,label,index)=>{
    let escapes=0;for(let i=index-1;i>=0&&line[i]==='\\';i--)escapes++;
    return escapes%2?raw:replaceReference(raw,label,index);
  });
}

export function prepareFootnotes(source, inherited = null, { formulaRanges, onDefinition, referenceText } = {}) {
  source = String(source);
  if(!source.includes('[^'))return {source,markdown:source,notes:[],lineMap:null,references:[],definitions:new Map()};
  const lines = source.split('\n'), offsets = [];
  let offset = 0;
  for (const line of lines) { offsets.push(offset); offset += line.length + 1; }
  const protectedRanges = formulaRanges ? [...formulaRanges] : scanMarkdownFormulas(source);
  const metadata = frontmatterRange(source);
  if (metadata) protectedRanges.push(metadata);
  // Footnote syntax is not a CommonMark reference link. Mask just that token
  // when finding protected structures, so it cannot steal an enclosing link.
  const structure=source.replace(/\[\^[^\]\r\n]+\]/g,raw=>'x'.repeat(raw.length));
  markdownParser.parse(structure).iterate({enter(node) {
    if (['FencedCode','CodeBlock','InlineCode','HTMLTag','HTMLBlock','Image','Link','URL','LinkTitle'].includes(node.name)) {
      protectedRanges.push({from:node.from,to:node.to}); return false;
    }
  }});
  const ordered=[];
  for(const {from,to} of protectedRanges.sort((a,b)=>a.from-b.from)){
    const last=ordered.at(-1);
    if(last && last.to>=from) last.to=Math.max(last.to,to); else ordered.push({from,to});
  }
  const protectedAt = (from,to) => {
    let lo=0,hi=ordered.length;
    while(lo<hi){const mid=(lo+hi)>>>1;if(ordered[mid].to<=from)lo=mid+1;else hi=mid;}
    return lo<ordered.length && ordered[lo].from<to;
  };
  const definitions = new Map();
  const definitionRanges = new Map(), references = [];
  const contentLines = [];
  const lineMap = []; // 处理后第 n 行（0-based）对应源文档第 lineMap[n] 行（0-based）；定义行被移除
  for (let sourceIndex = 0; sourceIndex < lines.length; sourceIndex++) {
    const line = lines[sourceIndex];
    const definition = !protectedAt(offsets[sourceIndex],offsets[sourceIndex]+1) && line.match(footnoteDefinitionPattern);
    if (definition) {
      const from = offsets[sourceIndex], bodyFrom = from + line.length - definition[2].length;
      const noteLines = [definition[2].trim()];
      // Markdown footnote continuations belong to the definition, never to
      // an unrelated code block in the document body. Blank lines are included
      // only when followed by another indented continuation.
      while (sourceIndex + 1 < lines.length) {
        const next = lines[sourceIndex + 1];
        if (/^(?: {4}|\t)/.test(next)) { noteLines.push(next.replace(/^(?: {4}|\t)/, '')); sourceIndex++; }
        else if (!next.trim() && /^(?: {4}|\t)/.test(lines[sourceIndex + 2] || '')) { noteLines.push(''); sourceIndex++; }
        else break;
      }
      definitions.set(definition[1], noteLines.join('\n').trim());
      const range={label:definition[1],from,to:offsets[sourceIndex]+lines[sourceIndex].length,bodyFrom,text:noteLines.join('\n').trim()};
      definitionRanges.set(definition[1], range);
      onDefinition?.(range);
      continue;
    }
    contentLines.push(line);
    lineMap.push(sourceIndex);
  }

  if (!definitions.size && !inherited?.size) return { source, markdown: source, notes: [], lineMap: null, references, definitions: definitionRanges };

  const numbers = new Map();
  const referenceCounts = new Map();
  const referencedLabels = [];
  const markdown = contentLines.map((line,lineIndex) => {
    return replaceReferencesOutsideInlineCode(line, (raw, label, index) => {
      const from = offsets[lineMap[lineIndex]]+index, to = from+raw.length;
      if ((!definitions.has(label) && !inherited?.has(label)) || protectedAt(from,to)) return raw;
      if (!numbers.has(label)) {
        numbers.set(label, inherited?.get(label)?.number ?? numbers.size + 1);
        referencedLabels.push(label);
      }
      const number = numbers.get(label);
      const count = (referenceCounts.get(label) || 0) + 1;
      referenceCounts.set(label, count);
      references.push({from,to,label,number,text:definitions.get(label) ?? inherited?.get(label)?.text,raw});
      return referenceText ? referenceText(number) : `<sup class="footnote-ref"><a id="fnref-${number}-${count}" href="#fn-${number}">${number}</a></sup>`;
    });
  }).join('\n');

  const unreferencedLabels = [...definitions.keys()].filter(label => !numbers.has(label));
  for (const label of unreferencedLabels) {
    numbers.set(label, inherited?.get(label)?.number ?? numbers.size + 1);
    referencedLabels.push(label);
  }

  return {
    source, markdown,
    notes: referencedLabels.filter(label => definitions.has(label)).map(label => ({
      number: numbers.get(label),
      text: definitions.get(label),
      referenceCount: referenceCounts.get(label) || 0
    })),
    lineMap, references,
    definitions: new Map([...definitionRanges].map(([label,value]) => [label,{...value,number:numbers.get(label)}]))
  };
}

export function renderFootnoteSection(notes, parseContent, label) {
  if (!notes.length) return '';
  const items = notes.map((note,index) => {
    const backlinks = Array.from({ length: note.referenceCount }, (_, index) =>
      `<a class="footnote-backref" href="#fnref-${note.number}-${index + 1}" aria-label="${label} ${note.number}">↩</a>`
    ).join(' ');
    const ordinal=note.number===index+1?'':` value="${note.number}"`;
    return `<li id="fn-${note.number}"${ordinal}>${parseContent(note.text)}${backlinks ? ` ${backlinks}` : ''}</li>`;
  }).join('');
  return `<section class="footnotes" aria-label="${label}"><hr><ol>${items}</ol></section>`;
}

function codeTags(raw,block,visit) {
  if(!/<\/?code(?=[\s/>])/i.test(raw))return;
  if(!block){
    const m=/^<(\/?)code(?=[\s/>])/i.exec(raw);
    if(m)visit(0,raw.length,!!m[1]);
    return;
  }
  htmlParser.parse(raw).iterate({enter(h){
    if(!/^(?:OpenTag|CloseTag|MismatchedCloseTag|SelfClosingTag)$/.test(h.name))return;
    const name=h.node.getChild('TagName');
    if(name&&raw.slice(name.from,name.to).toLowerCase()==='code')visit(h.from,h.to,h.name.endsWith('CloseTag'));
    return false;
  }});
}

// Only inspect HTML tokens, never tag-shaped text inside code fences, comments
// or attribute values. Standalone opening/closing tags can be different blocks.
export function literalHtmlCodeRanges(source, tree, excluded = () => false) {
  if(!/<code[\s/>]/i.test(source))return [];
  const ranges=[];let start=0, depth=0;
  function tag(from,to,closing){
    if(excluded(from,to))return;
    if(!closing){if(!depth)start=from;depth++;}
    else if(depth && !--depth)ranges.push({from:start,to});
  }
  tree.iterate({enter(n){
    if(n.name!=='HTMLTag' && n.name!=='HTMLBlock')return;
    const raw=source.slice(n.from,n.to);
    codeTags(raw,n.name==='HTMLBlock',(a,b,closing)=>tag(n.from+a,n.from+b,closing));
    return false;
  }});
  if(depth)ranges.push({from:start,to:source.length});
  return ranges;
}

// A blank line resets Marked's inline lexer, but does not close an actual
// HTML code element. Restore only our own highlight tokens there. Keep raw
// source, line mapping and the normal HTML sanitizer unchanged.
export function protectLiteralCodeHighlights(blocks) {
  function group(tokens,initial=0) {
    let depth=initial;
    function visit(t){
      if(!depth && (!t.raw || !/<code[\s/>]/i.test(t.raw)))return;
      if(t.type==='html'){
        codeTags(t.raw,t.block,(_a,_b,close)=>{depth=Math.max(0,depth+(close?-1:1));});
      }else if(depth && t.type==='highlight'){
        t.type='text';t.text=t.raw;t.escaped=false;delete t.tokens;
      }else if(t.type==='table'){
        for(const row of [t.header,...t.rows])for(const cell of row)group(cell.tokens,depth);
      }else if(t.items){
        for(const item of t.items)group(item.tokens,depth);
      }else if(t.type==='blockquote')group(t.tokens,depth);
      else if(t.tokens)for(const child of t.tokens)visit(child);
    }
    for(const t of tokens)visit(t);
  }
  group(blocks);return blocks;
}

// Caller supplies one prose block and its syntax exclusions. A soft break
// is not the end of a paragraph; neither delimiter may be inside an atom.
export function* legacyHighlightPairs(raw, eligible) {
  let opening=-1;
  for(const match of raw.matchAll(/==/g)){
    const at=match.index;
    if(escapedAt(raw,at)||!eligible(at))continue;
    if(opening>=0&&at>opening+2&&/\S/.test(raw[at-1])){
      yield {from:opening,to:at+2};opening=-1;
    }else if(opening<0&&/\S/.test(raw[at+2]||''))opening=at;
  }
}

export const highlightExtension = {
  name: 'highlight',
  level: 'inline',
  start(source) {
    return source.indexOf('==');
  },
  tokenizer(source) {
    if(this.lexer.state.inRawBlock || !/^==(?=\S)/.test(source) || source.indexOf('==',2)<0)return;
    // Source is one inline Markdown context. Consume code spans, real HTML
    // tags and math as atoms: '==' inside any of them is not a closing mark.
    const tokens=this.lexer.tokenizer, next=/==|\x60+|\\\(|\$|<|!?\[/g;
    next.lastIndex=2;
    let code=0,m;
    while((m=next.exec(source))){
      const at=m.index, symbol=m[0];
      if(!code&&escapedAt(source,at))continue;
      if(symbol==='<'){
        const rest=source.slice(at),tag=tokens.rules.inline.tag.exec(rest)||tokens.rules.inline.autolink.exec(rest);
        if(tag){
          if(/^<code(?=[\s/>])/i.test(tag[0]))code++;
          else if(/^<\/code\s*>$/i.test(tag[0])&&code)code--;
          next.lastIndex=at+tag[0].length;
        }
      }else if(!code&&symbol.endsWith('[')){
        // Skip a complete link/image, including reference IDs and titles.
        // Do not tokenize its label twice or change the lexer's link state.
        const rest=source.slice(at),rules=tokens.rules.inline;
        const link=rules.link.exec(rest)||rules.reflink.exec(rest);
        if(link)next.lastIndex=at+link[0].length;
      }else if(!code){
        if(symbol==='=='&&at>2&&/\S/.test(source[at-1])){
          const text=source.slice(2,at);
          return {type:'highlight',raw:source.slice(0,at+2),text,tokens:this.lexer.inlineTokens(text)};
        }
        if(symbol!=='=='){
          const rest=source.slice(at);
          const atom=symbol[0]==='\x60'?tokens.codespan(rest):mathInlineSyntax.tokenizer(rest);
          if(atom)next.lastIndex=at+atom.raw.length;
        }
      }
    }
  },
  renderer(token) {
    return `<mark class="markdown-highlight">${this.parser.parseInline(token.tokens)}</mark>`;
  }
};

export function nextFootnoteNumber(source) {
  let maximum = 0;
  for (const match of String(source).matchAll(/\[\^(\d+)\]/g)) maximum = Math.max(maximum, Number(match[1]));
  return maximum + 1;
}

export function escapeMarkdownText(value) {
  return String(value).replace(/([\\`*_[\]{}()#+\-.!>|])/g, '\\$1');
}
