import test from 'node:test';
import assert from 'node:assert/strict';
import {EditorState} from '@codemirror/state';
import {markdownParser} from '../src/markdown-parser.js';
import {findMarkdownTables,tableProjection} from '../src/table-designer.js';
import {tableCellRanges} from '../src/live-editable-block.js';
import {insertTableStructure} from '../src/table-structure.js';
import {marked} from 'marked';
function plan(source,r,c,action){
  const state=EditorState.create({doc:source}), root=markdownParser.parse(source);
  let node;root.iterate({enter(n){if(n.name==='Table')node=n.node;}});
  const projection=tableProjection(source,node), model=findMarkdownTables(source)[0];
  const cells=tableCellRanges(projection.text);
  const spec=insertTableStructure(state.doc,{kind:'table',projection,cells,from:model.from,widths:model.hasWidthMetadata?model.model.widths:null},
    cells.findIndex(x=>x.row===r&&x.column===c),action);
  return spec?state.update(spec).state:null;
}
test('insert in a large table without losing widths, alignments or escaped cell content',()=>{
  const rows=Array.from({length:140},(_,i)=>`| ${i} | a\\|b ![x](pic.png) |`);
  const src=['<!-- quillite-table-widths: 180, 300 -->','| X | Y |','| :--- | ---: |',...rows].join('\n');
  const s=plan(src,70,1,'below');
  assert.equal(s.doc.toString(),src.replace(rows[69],rows[69]+'\n|  |  |'));
  assert.equal(s.selection.main.head,s.doc.toString().indexOf('|  |  |')+6);
  const t=plan(src,70,1,'left').doc.toString();
  assert.ok(t.includes('180, 300, 300'));assert.ok(t.includes('| :--- | --- | ---: |'));
  assert.equal(findMarkdownTables(t)[0].model.cells[70][2],findMarkdownTables(src)[0].model.cells[70][1]);
  assert.equal(plan(src,0,0,'above'),null);
});
test('quoted, optional outer pipes and header-only tables',()=>{
  for(const source of ['> A | B\n> :--- | ---:\n> a | b','A | B\n--- | ---']){
    for(const [column,action] of [[0,'left'],[1,'right']]){
      const s=plan(source,0,column,action);
      assert.deepEqual(findMarkdownTables(s.doc.toString())[0].model.cells[0],column?['A','B','']:['','A','B']);
      assert.equal(s.doc.sliceString(s.selection.main.head,s.selection.main.head+1),'|');
    }
    assert.deepEqual(findMarkdownTables(plan(source,0,1,'below').doc.toString())[0].model.cells[1],['','']);
  }
});
test('append after a Windows path without interpreting the new delimiter as an escape',()=>{
  for(const tail of ['C:\\','C:\\docs\\','C:\\\\']){
    const src='A | B\n--- | ---\nrow | '+tail;
    const state=plan(src,1,1,'right'), result=state.doc.toString();
    assert.deepEqual(findMarkdownTables(result)[0].model.cells[1],
      [...findMarkdownTables(src)[0].model.cells[1],'']);
    assert.ok(marked.parse(result).includes(marked.parse(src).match(/<td>row<\/td>\s*(<td>.*?<\/td>)/)[1]));
    const at=state.selection.main.head;
    assert.deepEqual(findMarkdownTables(state.update({changes:{from:at,insert:'NEW'}}).state.doc.toString())[0].model.cells[1].slice(-1),['NEW']);
  }
});
test('insert using effective column widths for manually edited metadata',()=>{
  for(const [metadata,effective] of [['180, 300',[180,300,220]],['180, 300, 250, 400',[180,300,250]]]){
    const src='<!-- quillite-table-widths: '+metadata+' -->\n| A | B | C |\n| --- | --- | --- |\n| x | y | z |';
    const result=plan(src,1,2,'right').doc.toString();
    assert.deepEqual(findMarkdownTables(result)[0].model.widths,[...effective,effective[2]]);
    assert.deepEqual(findMarkdownTables(result)[0].model.cells[1],['x','y','z','']);
  }
});
