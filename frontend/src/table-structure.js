// Work in the original Markdown. Only insert delimiters/cells; never round-trip
// existing rows through the size-limited table designer or an HTML renderer.
export function insertTableStructure(doc, item, index, action) {
  const cell = item?.cells?.[index], rows = item?.projection?.segments;
  if (!cell || !rows?.length || item.kind !== 'table') return null;
  const columns = item.cells.at(-1).column + 1;
  if (action === 'above' || action === 'below') {
    if (!cell.row && action === 'above') return null;
    const preceding = cell.row + (action === 'below' ? 1 : 0);
    const part = rows[preceding]; // physical line 1 is the header delimiter
    const at = doc.lineAt(part.from).to;
    const prefix = '\n' + item.projection.prefix;
    const insert = prefix + '|' + '  |'.repeat(columns);
    return {changes: {from: at, insert}, selection: {anchor: at + prefix.length + 3 + 3 * cell.column}};
  }
  if (action !== 'left' && action !== 'right') return null;
  const column = cell.column + Number(action === 'right');
  const changes = [];
  if (item.widths) {
    const metadata = doc.sliceString(item.from, rows[0].from);
    const match = /quillite-table-widths:\s*([\d,\s]+?)\s*-->/i.exec(metadata);
    if (!match || item.widths.length !== columns) return null;
    // The renderer already normalized missing/extra widths against the header.
    const widths = [...item.widths];
    widths.splice(column, 0, widths[cell.column]);
    const from = item.from + match.index + match[0].indexOf(match[1], match[0].indexOf(':') + 1);
    changes.push({from, to: from + match[1].length, insert: widths.join(', ')});
  }
  let delta = changes.reduce((n, c) => n + c.insert.length - (c.to - c.from), 0), anchor;
  for (let r = 0; r < rows.length; r++) {
    const seg = rows[r], line = doc.sliceString(seg.from, seg.to).replace(/\n$/, '');
    const pipes = [];
    for (const match of line.matchAll(/(\\*)\|/g))
      if (!(match[1].length % 2)) pipes.push(match.index + match[1].length);
    const leading = pipes.length && !line.slice(0, pipes[0]).trim();
    const left = leading ? pipes.shift() + 1 : 0;
    const trailing = pipes.length && !line.slice(pipes.at(-1) + 1).trim();
    const right = trailing ? pipes.pop() : line.length;
    if (pipes.length !== columns - 1) return null;
    const token = r === 1 ? ' --- ' : '  ';
    const append = column === columns;
    const at = seg.from + (append ? right : column ? pipes[column-1] + 1 : left);
    // With optional outer pipes, a cell-ending backslash must remain data.
    const prefix = append && !trailing && line.endsWith('\\') ? ' |'
      : append || (!leading && !column) ? '|' : '';
    const insert = prefix + token + (append && trailing ? '' : '|');
    if (r === (cell.row ? cell.row + 1 : 0)) anchor = at + delta + prefix.length + token.length;
    changes.push({from: at, insert}); delta += insert.length;
  }
  return {changes, selection: {anchor}};
}
