import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LARGE_DOCUMENT_CHARS,
  VERY_LARGE_DOCUMENT_CHARS,
  documentHasDiagrams,
  documentWordCount,
  documentSourceCharacterCount,
  documentPerformanceProfile
} from '../src/document-performance.js';

test('streamed word count preserves multilingual and CJK boundary semantics', () => {
  const oldCount = text => (text.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length
    + (text.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, ' ').match(/[\p{L}\p{N}]+/gu) || []).length;
  for (const text of ['', '中文 English123 混合a中b', 'é\u0301 الف ب русский 😀 𠮷 abc',
    Array.from({length: 65536}, (_, i) => String.fromCharCode(i)).join(''), '中'.repeat(100_000), 'A'.repeat(10_000_000)]) {
    assert.equal(documentWordCount(text), oldCount(text));
  }
});

test('embedded images do not inflate reading minutes or source character counts', () => {
  const image = 'data:image/png;base64,' + 'ab+/'.repeat(4096);
  const text = '正文\n\n![](' + image + ')';
  assert.equal(documentWordCount(text), 2);
  assert.equal(documentSourceCharacterCount(text), '正文![]()'.length);
  for (const wrap of [
    url => '![示意图](' + url + ' "Title")',
    url => '<img src="' + url + '" alt="示意图" width="50%">',
    url => '![示意图][photo]\n\n[photo]: <' + url + '>',
    url => '| ![图](' + url + ') | ![图二](' + url + ') |'
  ]) {
    const input = url => '前文 💡\n' + wrap(url) + '\nAfter 𠮷';
    for (const count of [documentWordCount, documentSourceCharacterCount]) {
      assert.equal(count(input(image)), count(input('')));
      assert.equal(count(input('DATA:IMAGE/SVG+XML;charset=utf-8;BASE64,YQ==')), count(input('')));
    }
  }
});

test('only image data is skipped, not nearby prose, plain base64 or other data URLs', () => {
  const url = 'data:image/jpeg;base64,/9j/AA==';
  const prose = 'Next line + / and 中文';
  const original = '[photo]: ' + url + '\n' + prose;
  for (const count of [documentWordCount, documentSourceCharacterCount]) {
    assert.equal(count(original), count('[photo]: \n' + prose));
    assert.equal(count('<img src="data:image/png;base64,YWJj\r\nZA==">'), count('<img src="">'));
  }
  for (const plain of ['data:text/plain;base64,ab+/cd', 'data:image/png;base64,', 'ab+/cd', 'data:image/svg+xml,%3Csvg%3E']) {
    assert.equal(documentWordCount(plain), plain.match(/[a-z0-9]+/gi).length);
    assert.equal(documentSourceCharacterCount(plain), plain.length);
  }
});

test('normal documents keep responsive live features', () => {
  const profile = documentPerformanceProfile(LARGE_DOCUMENT_CHARS - 1);
  assert.equal(profile.level, 'normal');
  assert.equal(profile.previewDelay, 90);
  assert.equal(profile.liveSpellcheck, true);
  assert.equal(profile.deferContentSync, false);
});

test('large documents defer full-buffer work and disable full spell scans', () => {
  const large = documentPerformanceProfile(LARGE_DOCUMENT_CHARS);
  const veryLarge = documentPerformanceProfile(VERY_LARGE_DOCUMENT_CHARS, true);
  assert.equal(large.level, 'large');
  assert.equal(large.liveSpellcheck, false);
  assert.equal(large.deferContentSync, true);
  assert.equal(veryLarge.level, 'very-large');
  assert.equal(veryLarge.previewDelay, 900);
  assert.ok(veryLarge.recoveryDelay > large.recoveryDelay);
});

test('diagram detection covers Mermaid and ECharts fences', () => {
  assert.equal(documentHasDiagrams('# title\n```mermaid\ngraph TD\n```'), true);
  assert.equal(documentHasDiagrams('```echarts\n{}\n```'), true);
  assert.equal(documentHasDiagrams('`mermaid` is only inline text'), false);
});
