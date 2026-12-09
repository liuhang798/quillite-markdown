import {markdownParser} from './markdown-parser.js';
import {frontmatterRange} from './frontmatter.js';
import {scanMarkdownFormulas} from './formula-editing.js';
import {prepareFootnotes} from './markdown-formats.js';
import {structuredHtmlBlocks} from './html-block-editing.js';
import {svgBlockEnd} from './document-svg.js';

// An empty inline span does not wrap the prose: other Markdown renderers can
// ignore the marker and still parse emphasis, links and line breaks normally.
const prefix = /^<span data-quillite-align="(left|center|right)"><\/span>/;
export const alignmentPrefix = text => prefix.exec(text);
export function ordinaryParagraph(raw, node) {
  const body = raw.replace(prefix, '').trim();
  if (!body || /^(?:\[toc\]$|\[\^[^\]]+\]:|\$\$|\\\[|<(?:video|audio|picture|svg)\b)/i.test(body)) return false;
  // Inspect parser ranges rather than consuming everything between the first
  // "![" and last ")": images may be followed by genuine prose and links.
  if (/^(?:!\[|<img\b)/i.test(body) && node) {
    let end = raw.indexOf(body);
    for (let item = node.firstChild; item; item = item.nextSibling) {
      if (item.to <= node.from + end) continue;
      if (raw.slice(end, item.from - node.from).trim()) return true;
      if (item.name !== 'Image' && !(item.name === 'HTMLTag' && /^<img\b/i.test(raw.slice(item.from - node.from)))) return true;
      end = item.to - node.from;
    }
    return Boolean(raw.slice(end).trim());
  }
  return true;
}

export function alignedParagraphRenderer(token) {
  // CommonMark permits up to three leading spaces. Lezer starts the node
  // after them; Marked keeps them as a separate text token. Keep both views
  // consistent without consuming author whitespace when clearing the marker.
  const tokens = token.tokens || [];
  const i = tokens[0]?.type === 'text' && /^ {1,3}$/.test(tokens[0].raw) ? 1 : 0;
  const match = alignmentPrefix(i ? token.text.slice(tokens[0].raw.length) : token.text);
  if (!match || tokens[i]?.type !== 'html' || tokens[i+1]?.type !== 'html' ||
      tokens[i].raw + tokens[i+1].raw !== match[0]) return false;
  return '<p align="' + match[1] + '">' + this.parser.parseInline([...tokens.slice(0,i), ...tokens.slice(i+2)]) + '</p>\n';
}

// Work on top-level syntax nodes, not individual lines or arbitrary selected
// substrings. Fences, lists, quotations, headings and table cells stay intact.
export function paragraphAlignmentEdits(source, ranges, align, {onUncertain} = {}) {
  if (!['left','center','right','clear'].includes(align)) return [];
  const hasFootnotes = source.includes('[^');
  const hasHtmlBlocks = /<(?:details|div)\b/i.test(source);
  let formulas = [];
  // Inline math cannot cross a paragraph boundary. Only footnotes and HTML
  // containers need its ranges; a price or an inline equation alone is safe.
  if (hasFootnotes || hasHtmlBlocks || source.includes('$$') || source.includes('\\[')) {
    try { formulas = scanMarkdownFormulas(source, {strict:true}); }
    catch { onUncertain?.(); return []; } // An incomplete scan cannot authorize a source edit.
  }
  const tree = markdownParser.parse(source);
  const metadata = frontmatterRange(source);
  const protectedRanges = [
    ...formulas.filter(f => f.mode !== 'inline'),
    ...(hasFootnotes ? prepareFootnotes(source, null, {formulaRanges: formulas}).definitions.values() : []),
    ...(metadata ? [metadata] : [])
  ];
  if (hasHtmlBlocks) {
    protectedRanges.push(...structuredHtmlBlocks(source, [...protectedRanges, ...formulas]));
  }
  protectedRanges.sort((a,b) => a.from-b.from);
  const edits = [];
  let k = 0, svgEnd = -1;
  for (let node = tree.topNode.firstChild; node; node = node.nextSibling) {
    const {from, to} = node;
    if (from < svgEnd) continue;
    if ((node.name === 'HTMLBlock' || node.name === 'Paragraph') && /^<svg[\s/>]/i.test(source.slice(from,from+5))) {
      svgEnd = svgBlockEnd(source,from);
      if (svgEnd > from) continue;
    }
    if (node.name !== 'Paragraph') continue;
    while (k < protectedRanges.length && protectedRanges[k].to <= from) k++;
    if (protectedRanges[k]?.from < to) continue;
    const lineFrom = source.lastIndexOf('\n', from-1)+1;
    if (!ranges.some(r => r.from === r.to ? lineFrom <= r.from && r.from <= to : lineFrom < r.to && r.from < to)) continue;
    const raw = source.slice(from,to), marker = alignmentPrefix(raw);
    if ((marker?.[1] ?? 'clear') === align || (!ordinaryParagraph(raw,node) && !(marker && align === 'clear'))) continue;
    edits.push({from, to: from+(marker?.[0].length || 0), insert: align === 'clear' ? '' : '<span data-quillite-align="'+align+'"></span>'});
  }
  return edits;
}
