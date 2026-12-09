import test from 'node:test';
import assert from 'node:assert/strict';
import {Marked} from 'marked';
import {EditorState} from '@codemirror/state';
import {alignedParagraphRenderer, paragraphAlignmentEdits} from '../src/paragraph-layout.js';
import {buildLivePlan} from '../src/editor-live-preview.js';
import {FORMULA_SCAN_DOCUMENT_LIMIT} from '../src/formula-editing.js';

const reader = new Marked({renderer:{paragraph:alignedParagraphRenderer}});
const apply = (source, align, ranges = [{from:0,to:source.length}]) => {
  const state = EditorState.create({doc:source});
  return state.update({changes:paragraphAlignmentEdits(source,ranges,align)}).newDoc.toString();
};
const marker = align => '<span data-quillite-align="'+align+'"></span>';

test('a blank line inside display math never authorizes a paragraph edit, even at the scan limit', () => {
  const prefix = '$$\nx+y\n\nz+w\n$$\n\nAfter';
  const caret = [{from:prefix.indexOf('z+w'),to:prefix.indexOf('z+w')}];
  const large = prefix.padEnd(FORMULA_SCAN_DOCUMENT_LIMIT,'x');
  let warnings = 0;
  const options = {onUncertain:()=>warnings++};
  assert.deepEqual(paragraphAlignmentEdits(prefix,caret,'center',options),[]);
  assert.equal(warnings,0);
  assert.deepEqual(paragraphAlignmentEdits(large,caret,'center',options),[]);
  assert.equal(warnings,1);
  assert.deepEqual(paragraphAlignmentEdits(large,[{from:0,to:large.length}],'right',options),[]);
  assert.equal(warnings,2,'an uncertain mixed selection must not be partially applied');
  assert.equal(apply(prefix,'center'),prefix.replace('After',marker('center')+'After'));
  const plain = 'Costs $10. Inline $x+y$ stays intact.\n\n'.padEnd(FORMULA_SCAN_DOCUMENT_LIMIT,'x');
  assert.deepEqual(paragraphAlignmentEdits(plain,[{from:0,to:0}],'left',options),
    [{from:0,to:0,insert:marker('left')}]);
  assert.equal(warnings,2,'large ordinary prose still supports alignment');
});

test('bulk alignment preserves Markdown and skips non-prose; clearing is lossless', () => {
  const blocks = ['---\nname: sample\n---','# Heading','**Opening** with [link](./notes.md)\nsoft break',
    '> quotation','- first\n- second','| A | B |\n| --- | --- |\n| a | b |',
    '```js\nconst x = 1;\n```','    indented code','$$\nx^2\n$$','[TOC]','![photo](img.png)',
    '![photo](img.png) and [more](page.md)','Footnote[^a].','[^a]: definition\n    continued','Signature'];
  const original = blocks.join('\n\n');
  const indexes = [2,11,12,14];
  const changed = apply(original,'center');
  assert.equal(changed, blocks.map((s,i)=>indexes.includes(i)?marker('center')+s:s).join('\n\n'));
  assert.equal(apply(changed,'center'),changed);
  assert.equal(apply(apply(changed,'right'),'clear'),original);
  assert.equal(apply(original,'invalid'),original);
  assert.match(reader.parse(changed), /<p align="center"><strong>Opening<\/strong> with <a href="\.\/notes.md">link<\/a>/);
  const plan=buildLivePlan(changed), start=changed.indexOf(marker('center'));
  assert.ok(plan.hides.some(h=>h.from===start && h.to===start+marker('center').length));
  assert.ok(plan.lines.some(l=>l.from===changed.indexOf('soft break') && l.className==='cm-paragraph-center'));
});

test('caret, selection boundary and distinct cursors target only their paragraphs', () => {
  const original='Alpha\n\nBeta\n\nGamma', beta=original.indexOf('Beta');
  assert.equal(apply(original,'left',[{from:0,to:beta}]),marker('left')+original);
  assert.equal(apply(original,'right',[{from:6,to:6}]),original);
  assert.equal(apply(original,'right',[{from:5,to:5},{from:original.length,to:original.length}]),
    marker('right')+'Alpha\n\nBeta\n\n'+marker('right')+'Gamma');
  assert.equal(apply(original,'center',[{from:beta,to:beta}]),'Alpha\n\n'+marker('center')+'Beta\n\nGamma');
  assert.doesNotMatch(reader.parse('Literal `'+marker('right')+'`.'), /<p align=/);
  assert.doesNotMatch(reader.parse('Before '+marker('right')+'after.'), /<p align=/);
  const indented='   **Hello**';
  const aligned=apply(indented,'right',[{from:0,to:0}]);
  assert.match(reader.parse(aligned), /<p align="right"> {3}<strong>Hello<\/strong>/);
  assert.equal(apply(aligned,'clear'),indented);
  assert.equal(apply(marker('right'),'clear'),'');
  const structured='<details><summary>More</summary>\n\nInner prose\n\n</details>\n\n<svg viewBox="0 0 10 10">\n\nexample\n\n</svg>';
  assert.equal(apply(structured,'center'),structured);
});
