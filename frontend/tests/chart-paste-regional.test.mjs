import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePastedTable, finiteNumber } from '../src/chart-data-editor.js';

const cols = [{ key: 'label' }, { key: 'value', type: 'number' }];
const rows = (...pairs) => pairs.map(([label, value]) => ({ label, value }));

test('an unambiguous header locks its own dialect before inspecting punctuation in labels', () => {
  assert.deepEqual(parsePastedTable('\r\nName,Value\r\nA;42,7\r\nB,8',cols,true), rows(['A;42',7],['B',8]));
  assert.deepEqual(parsePastedTable('"Name;\nwith ""quotes""",Value\n"A;west",5\nC\tD,8',cols,true), rows(['A;west',5],['C\tD',8]));
  assert.deepEqual(parsePastedTable('"Nome,breve";Valore\n"A,2";1,5\nB;0,25',cols,true), rows(['A,2',1.5],['B',0.25]));
  assert.deepEqual(parsePastedTable('Nome\tValore\nA;42,foo\t2,5',cols,true), rows(['A;42,foo',2.5]));
  assert.throws(() => parsePastedTable('Name,Value\nGood,9\nWrong;4,5,6',cols,true));
  assert.throws(() => parsePastedTable('Name;Value\nGood;1,5\nBad,2',cols,true));
  assert.throws(() => parsePastedTable('Name,Value\nKeep,8\n,\nNext,4',cols,true));
  assert.throws(() => parsePastedTable('Name,Value\nKeep,8\n""\nNext,4',cols,true));
});

test('semicolon CSV and Excel TSV import decimal commas as numbers, independently of the UI language', () => {
  for (const delimiter of [';', '\t']) {
    const source = [['Nome', 'Valore'], ['A', '1,5'], ['B', '-0,125'], ['C', '+2,5e-2'], ['Д', '1.25']]
      .map(row => row.join(delimiter)).join('\r\n');
    assert.deepEqual(parsePastedTable(source, cols, true), rows(['A', 1.5], ['B', -0.125], ['C', 0.025], ['Д', 1.25]));
  }
  assert.deepEqual(parsePastedTable('A;1,5', cols), rows(['A', 1.5]));
  // Import normalization must not change the grammar for stored chart data.
  assert.throws(() => finiteNumber('1,5'));
});

test('quoted delimiters, escaped quotes, newlines, decimal points and quoted decimal commas survive', () => {
  assert.deepEqual(parsePastedTable('"A;\tB","1,5"\n"C, ""D""",42.75', cols), rows(['A;\tB', 1.5], ['C, "D"', 42.75]));
  assert.deepEqual(parsePastedTable('"A,\nB";1,5\r\nC;5', cols), rows(['A,\nB', 1.5], ['C', 5]));
  assert.deepEqual(parsePastedTable('A,5.678\nB,1e3', cols), rows(['A', 5.678], ['B', 1000]));
  assert.deepEqual(parsePastedTable('A;West,"2.5"\nB,7', cols), rows(['A;West', 2.5], ['B', 7]));
  assert.throws(() => parsePastedTable('A;West,"2.5"\nB;1,234', cols));
});

test('ambiguous grouped numbers and mixed malformed data fail the whole paste', () => {
  for (const number of ['1,234', '-10,250', '1,234,567', '1.234,56', '1,234.56', '1 234,5', '2,,3']) {
    assert.throws(() => parsePastedTable('Good;2,5\nBad;' + number, cols));
  }
  for (const source of ['A;bad,5', 'A,1,5', 'A;1,5\nB,3.4', 'A;1,5\nB;3;7', 'Too;Many;Headers\nA;1,5', 'A;"1,5"oops']) {
    assert.throws(() => parsePastedTable(source, cols, source.startsWith('Too')));
  }
  assert.deepEqual(parsePastedTable('A;1234,567\nB;0,125', cols), rows(['A', 1234.567], ['B', .125]));
});

test('unquoted text with two equally valid CSV interpretations is rejected; explicit quoting disambiguates', () => {
  const textCols = [{ key: 'from' }, { key: 'to' }];
  assert.throws(() => parsePastedTable('A;B,C', textCols));
  assert.deepEqual(parsePastedTable('A;"B,C"', textCols), [{ from: 'A', to: 'B,C' }]);
  assert.deepEqual(parsePastedTable('"A;B",C', textCols), [{ from: 'A;B', to: 'C' }]);
});
