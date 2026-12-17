import {ChangeSet} from '@codemirror/state';

function deletion(doc, changes, target) {
  const set = ChangeSet.of(changes, doc.length);
  return {changes: set, selection: {anchor: set.mapPos(target.from, 1)}};
}

// Edit the original Markdown without round-tripping through the size-limited designer.
export function editTableStructure(doc, item, index, action) {
  const cell = item?.cells?.[index], rows = item?.projection?.segments;
  if (!cell || !rows?.length || item.kind !== 'table') return null;
  const columns = item.cells.at(-1).column + 1;
  if (action === 'duplicateRow' || action === 'moveUp' || action === 'moveDown') {
    if (!cell.row) return null;
    const line = doc.lineAt(rows[cell.row + 1].from);
    const offset = cell.from - line.from;
    if (action === 'duplicateRow') {
      return {changes:{from:line.to, insert:'\n' + line.text}, selection:{anchor:line.to + 1 + offset}};
    }
    const other = cell.row + (action === 'moveUp' ? -1 : 1);
    if (other < 1 || !rows[other + 1]) return null;
    const adjacent = doc.lineAt(rows[other + 1].from);
    const [first, second] = other < cell.row ? [adjacent, line] : [line, adjacent];
    if (first.number + 1 !== second.number) return null;
    return {changes:{from:first.from, to:second.to, insert:second.text + '\n' + first.text},
      selection:{anchor:first.from + offset + (other < cell.row ? 0 : second.length + 1)}};
  }
  if (action === 'deleteRow') {
    if (!cell.row) return null;
    // Remove the preceding newline and the whole physical row, including list/quote prefixes.
    const line = doc.lineAt(rows[cell.row + 1].from);
    const target = item.cells[index + columns] ?? item.cells[index - columns];
    return deletion(doc, {from: line.from - 1, to: line.to}, target);
  }
  if (action === 'above' || action === 'below') {
    if (!cell.row && action === 'above') return null;
    const preceding = cell.row + (action === 'below' ? 1 : 0);
    const part = rows[preceding]; // physical line 1 is the header delimiter
    const at = doc.lineAt(part.from).to;
    const prefix = '\n' + item.projection.prefix;
    const insert = prefix + '|' + '  |'.repeat(columns);
    return {changes: {from: at, insert}, selection: {anchor: at + prefix.length + 3 + 3 * cell.column}};
  }
  const removing = action === 'deleteColumn';
  if (removing ? columns < 2 : action !== 'left' && action !== 'right') return null;
  const column = cell.column + Number(action === 'right');
  const changes = [];
  if (item.widths) {
    const metadata = doc.sliceString(item.from, rows[0].from);
    const match = /quillite-table-widths:\s*([\d,\s]+?)\s*-->/i.exec(metadata);
    if (!match || item.widths.length !== columns) return null;
    // The renderer already normalized missing/extra widths against the header.
    const widths = [...item.widths];
    if (removing) widths.splice(column, 1);
    else widths.splice(column, 0, widths[cell.column]);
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
    if (removing) {
      // Keep a delimiter at a newly exposed edge, even for an empty cell.
      // A single remaining column needs explicit pipes to stay a table.
      if (column === columns - 1) {
        if (columns === 2 && !leading) changes.push({from: seg.from, insert: '|'});
        changes.push({from: seg.from + pipes.at(-1) + (trailing ? 0 : 1), to: seg.from + right});
      } else {
        const start = column ? pipes[column - 1] + 1 : left;
        const end = pipes[column] + (column || leading ? 1 : 0);
        changes.push({from: seg.from + start, to: seg.from + end});
        if (columns === 2 && !trailing)
          changes.push({from: seg.from + right, insert: line.endsWith('\\') ? ' |' : '|'});
      }
      continue;
    }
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
  if (removing) return deletion(doc, changes, item.cells[index + (column === columns - 1 ? -1 : 1)]);
  return {changes, selection: {anchor}};
}
