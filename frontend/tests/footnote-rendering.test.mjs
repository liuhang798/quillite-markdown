import test from 'node:test';
import assert from 'node:assert/strict';
import {marked,Marked} from 'marked';
import {prepareFootnotes,highlightExtension,protectLiteralCodeHighlights} from '../src/markdown-formats.js';
import {renderPreparedFootnotes} from '../src/footnote-rendering.js';
import {createPreviewSourceMap} from '../src/preview-source-map.js';
const render=source=>renderPreparedFootnotes(prepareFootnotes(source),marked,'Footnotes');
test('literal code survives token hooks in the primary reader, alongside pane and footnotes',()=>{
  const parser=new Marked({extensions:[highlightExtension],hooks:{processAllTokens:protectLiteralCodeHighlights}});
  parser.Lexer=marked.Lexer; parser.Renderer=marked.Renderer;
  const sample='<code>\n\n==body literal==\n\n</code>';
  const note='Text[^n].\n\n[^n]: <code>\n\n    ==note literal==\n\n    </code>\n\n    ==note highlight== [ref]\n\n[ref]: https://example.com/shared';
  for(const withNote of [false,true]) for(const mapped of [false,true]){
    const prepared=prepareFootnotes(sample+'\n\n==body highlight=='+(withNote?'\n\n'+note:''));
    const map=mapped?createPreviewSourceMap(parser,prepared.lineMap):null;
    const html=renderPreparedFootnotes(prepared,parser,'Footnotes',map?.parse);
    assert.ok(html.includes('==body literal=='));
    const highlights=Array.from(html.matchAll(/<mark\b[^>]*>([\s\S]*?)<\/mark>/g),m=>m[1].replace(/<[^>]*>/g,''));
    assert.deepEqual(highlights,withNote?['body highlight','note highlight']:['body highlight']);
    if(withNote){
      assert.ok(html.includes('==note literal=='));
      assert.ok(html.includes('href="https://example.com/shared"'));
    }
  }
});
for(const [form,token] of [['full','[Text][ref]'],['collapsed','[ref][]'],['shortcut','[ref]']])test(`footnote ${form} link/image inherits the document definition before inline lexing`,()=>{
  const html=render(`Text[^n]\n\n[^n]: ${token}\n    \n    !${token}\n\n[ref]: https://example.com/image.png "Shared"`);
  assert.match(html,/<a href="https:\/\/example.com\/image.png" title="Shared">/);assert.match(html,/<img src="https:\/\/example.com\/image.png"/);
});
test('root first-wins definitions, escaped labels, and note-local fallback are stable',()=>{
  const html=render('Text[^n]\n\n[^n]: [one][A&amp;B] [local]\n    \n    [local]: https://example.com/local\n\n[A&amp;B]: https://example.com/first\n[A&amp;B]: https://example.com/second');
  assert.match(html,/href="https:\/\/example.com\/first"/);assert.match(html,/href="https:\/\/example.com\/local"/);assert.doesNotMatch(html,/example.com\/second/);
});
test('shared definition dictionaries cannot leak from one document to the next',()=>{
  render('Text[^n]\n\n[^n]: [ref]\n\n[ref]: https://example.com/private');
  const html=render('Text[^n]\n\n[^n]: [ref] ![ref]');assert.doesNotMatch(html,/example.com\/private/);assert.match(html,/\[ref\] !\[ref\]/);
});
test('footnote references in inline/fenced code stay literal and custom Markdown extensions remain active',()=>{
  marked.use({extensions:[highlightExtension]});
  const html=render('Text[^n]\n\n[^n]: `[ref]` ==Highlighted==\n    \n    ```md\n    [ref]\n    ```\n\n[ref]: https://example.com/one');
  assert.match(html,/<code>\[ref\]<\/code>/);assert.match(html,/<pre><code class="language-md">\[ref\]/);assert.match(html,/<mark class="markdown-highlight">Highlighted<\/mark>/);assert.doesNotMatch(html,/href="https:\/\/example.com/);
});
