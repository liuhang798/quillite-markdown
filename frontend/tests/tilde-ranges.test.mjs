import test from 'node:test';
import assert from 'node:assert/strict';
import { createDocumentMarkdown } from '../src/document-markdown.js';
import { largeHeadingTokenizer } from '../src/marked-large-heading.js';
import { buildLivePlan } from '../src/editor-live-preview.js';
import { markdownToPlainText } from '../src/rich-clipboard.js';

const reader = createDocumentMarkdown();
reader.use({ gfm: true, breaks: true, tokenizer: { lheading: largeHeadingTokenizer } });
const strikes = text => buildLivePlan(text).marks
  .filter(mark => mark.className === 'cm-live-strike')
  .map(mark => text.slice(mark.from, mark.to));

test('single tildes stay literal in one paragraph, including across a soft break', () => {
  for (const text of ['0~200', '0~200，300~400', '0~200\n300~400', '0～200，300～400', '~文字~']) {
    assert.equal(reader.parse(text).trim(), '<p>' + text.replace('\n', '<br>') + '</p>');
    assert.deepEqual(strikes(text), []);
    assert.equal(markdownToPlainText(text), text);
  }
});

test('ranges around real strikethrough preserve both markers and editor offsets', () => {
  const text = '0~200 ~~删除~~ 300~400';
  assert.equal(reader.parseInline(text), '0~200 <del>删除</del> 300~400');
  assert.deepEqual(strikes(text), ['~~删除~~']);
  assert.equal(markdownToPlainText(text), '0~200 删除 300~400');
  assert.equal(reader.parseInline('~~**旧值**~~'), '<del><strong>旧值</strong></del>');
});

test('a numeric range never steals delimiters from a strike, even without spaces', () => {
  for (const [text, expected] of [
    ['~~0~200~~', ['0~200']],
    ['0~200，~~旧值~~，300~400', ['旧值']],
    ['~~0~200~~，~~300~400~~', ['0~200', '300~400']],
    ['0~200~~原价~~300~400', ['原价']],
    ['`~~0~200~~` 0~200，300~400', []],
  ]) {
    assert.deepEqual(strikes(text), expected.map(s => '~~' + s + '~~'));
    assert.deepEqual([...reader.parseInline(text).matchAll(/<del>(.*?)<\/del>/g)].map(m => m[1]), expected);
  }
  assert.ok(buildLivePlan('H<sub>2</sub>O').marks.some(m => m.className === 'cm-live-sub'));
});

test('table cells, links, escapes and code keep their original tilde semantics', () => {
  const table = reader.parse('| 范围 | 说明 |\n| --- | --- |\n| 0~200、300~400 | ~~旧值~~ |');
  assert.match(table, /<td>0~200、300~400<\/td>/);
  assert.match(table, /<td><del>旧值<\/del><\/td>/);
  assert.equal(reader.parseInline('[0~200、300~400](https://example.org/~a/~b)'),
    '<a href="https://example.org/~a/~b">0~200、300~400</a>');
  assert.equal(reader.parseInline('\\~\\~示例\\~\\~'), '~~示例~~');
  assert.equal(reader.parseInline('`~~示例~~`'), '<code>~~示例~~</code>');
  assert.match(reader.parse('~~~\n~~示例~~\n~~~'), /<pre><code>~~示例~~\n<\/code><\/pre>/);
});
