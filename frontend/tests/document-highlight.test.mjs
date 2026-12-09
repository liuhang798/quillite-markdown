import test from 'node:test';
import assert from 'node:assert/strict';
import {EditorState,EditorSelection} from '@codemirror/state';
import {documentHighlightEdit} from '../src/document-highlight.js';
import {Marked,marked} from 'marked';
import {prepareFootnotes,highlightExtension,protectLiteralCodeHighlights} from '../src/markdown-formats.js';
import {cjkStrongToken} from '../src/cjk-strong.js';
import {mathInlineSyntax} from '../src/math-syntax.js';
import {undo,history} from '@codemirror/commands';
import {buildLivePlan} from '../src/editor-live-preview.js';
const apply=s=>{const e=documentHighlightEdit(s,'highlight');return e?s.update(e).state:s;};
const all=doc=>EditorState.create({doc,selection:EditorSelection.range(doc.length,0)});
const select=(doc,word,caret=false)=>{
  const at=doc.indexOf(word);assert.notEqual(at,-1);
  return EditorState.create({doc,selection:{anchor:at,head:caret?at:at+word.length}});
};
const reader=new Marked({gfm:true,extensions:[cjkStrongToken,highlightExtension],hooks:{processAllTokens:protectLiteralCodeHighlights}});
test('HTML code bodies survive quoted > and standalone code tags across paragraphs',()=>{
  for(const code of ['<code title="a > b">==keep==</code>', '<code>\n\n==keep==\n\n</code>',
    '<div>\n<CODE data-x="a > b">\n\n==keep==\n\n</CODE>\n</div>']){
    const doc=code+'\n\n正常正文';
    for(const caret of [true,false])assert.equal(documentHighlightEdit(select(doc,'keep',caret),'h'),null);
    assert.equal(apply(select(doc,'正常正文')).doc.toString(),doc.replace('正常正文','<mark>正常正文</mark>'));
    assert.ok(!buildLivePlan(doc).marks.some(m=>m.className==='cm-live-highlight'));
    const html=reader.parse(code+'\n\n外部 ==正常高亮==');
    assert.ok(html.includes('==keep=='));assert.match(html,/<mark[^>]*>正常高亮<\/mark>/);
  }
  for(const decoy of ['<!-- <code> -->','<div title="<code>">ok</div>','\x60<code>\x60']){
    const doc=decoy+'\n\n正文';assert.ok(apply(select(doc,'正文')).doc.toString().endsWith('<mark>正文</mark>'));
  }
});
test('partial or complete highlights preserve reader emphasis and undo to exact Markdown',()=>{
  for(const doc of ['这份**合同**有效','这份*合同*有效','前***合同***后','前**合同（租期）**后','A**合同**Z'])
    for(const word of ['合','同','合同',...(doc.includes('租')?['同（租','合同（租期）']:[])]){
      let s=EditorState.create({doc,selection:select(doc,word).selection,extensions:[history()]});
      const expected=reader.parse(doc),e=documentHighlightEdit(s,'h');assert.ok(e);s=s.update(e).state;
      const html=reader.parse(s.doc.toString());assert.match(html,/<mark>/);
      assert.equal(html.replace(/<\/?mark>/g,''),expected,doc+' / '+word);
      assert.ok(undo({state:s,dispatch:tr=>s=tr.state}));assert.equal(s.doc.toString(),doc);
    }
});
test('a compact reference label can toggle twice without losing its identity',()=>{
  for(const ref of ['[指南]','[指南][]']){
    const doc='见 '+ref+'。\n\n[指南]: /guide',s=select(doc,'指南');
    const painted=apply(s);assert.equal(painted.doc.toString(),doc.replace(ref,'<mark>'+ref+'</mark>'));
    assert.equal(apply(painted).doc.toString(),doc);
    assert.match(reader.parse(painted.doc.toString()),/<a href="\/guide">指南<\/a>/);
  }
});
test('highlighting literal identifier delimiters cannot turn them into emphasis',()=>{
  for(const doc of ['A_x_B','前_甲乙_。','前__甲乙__后']){
    const word=doc.slice(doc.indexOf('_'),doc.lastIndexOf('_')+1);
    let s=EditorState.create({doc,selection:select(doc,word).selection,extensions:[history()]});
    s=s.update(documentHighlightEdit(s,'h')).state;
    assert.equal(reader.parse(s.doc.toString()).replace(/<\/?mark>/g,''),reader.parse(doc));
    assert.ok(undo({state:s,dispatch:tr=>s=tr.state}));assert.equal(s.doc.toString(),doc);
  }
});
test('legacy marks span soft breaks only inside one prose block',()=>{
  const doc='==第一行\n第二行==';
  assert.match(reader.parse(doc),/<mark[^>]*>第一行\n第二行<\/mark>/);
  assert.ok(buildLivePlan(doc).marks.some(m=>m.className==='cm-live-highlight'&&m.from===0&&m.to===doc.length));
  const cleared=apply(select(doc,'第二行')).doc.toString();
  assert.equal(cleared,'<mark>第一行\n</mark>第二行');
  assert.ok(!buildLivePlan('==第一行\n\n第二行==').marks.some(m=>m.className==='cm-live-highlight'));
});
test('a literal equality sign inside a code span or a formula cannot close a legacy mark',()=>{
  const md=new Marked({extensions:[highlightExtension,{...mathInlineSyntax,renderer(t){return '<i>'+t.text+'</i>';}}]});
  for(const [atom,html] of [['\x60a==b\x60','<code>a==b</code>'],['$a==b$','<i>a==b</i>'],
    ['<code title="a > b">==</code>','<code title="a > b">==</code>'],
    ['[资料](/k==v "a==b")','<a href="/k==v" title="a==b">资料</a>']]){
    const doc='==前文\n'+atom+' 后文==';
    assert.equal(md.parse(doc),'<p><mark class="markdown-highlight">前文\n'+html+' 后文</mark></p>\n');
    assert.ok(buildLivePlan(doc).marks.some(m=>m.className==='cm-live-highlight'&&m.from===0&&m.to===doc.length));
    assert.ok(apply(select(doc,'后文')).doc.toString().includes(atom));
  }
});
test('a caret or selection cannot toggle syntax inside opaque content',()=>{
  for(const doc of ['$a==b==c$', '---\ntitle: "==b=="\n---\n\n正文',
    '普通 <code>==b==</code> 正文','<mark>`==b==`</mark>',
    'before <code>literal\n\n==b==</code> after','[正文](/go "==b==")']){
    for(const caret of [true,false]){
      const s=select(doc,'b==',caret);
      assert.equal(documentHighlightEdit(s,'x'),null,doc);
    }
  }
  const mixed='公式 $a==b==c$ 和 ==正文==';
  assert.equal(apply(select(mixed,'正文',true)).doc.toString(),mixed.replace('==正文==','正文'));
});
test('reference identity and footnotes survive a selection through surrounding prose',()=>{
  const defs='\n\n[指南]: /guide\n[资料]: /docs\n[^1]: 注释';
  const prose='见 [指南]、[指南][]、[说明][资料] 与 [^1]。';
  const result=apply(select(prose+defs,prose)).doc.toString();
  assert.ok(result.includes('<mark>见</mark>'));
  assert.ok(result.endsWith(defs));assert.ok(result.includes('[^1]'));
  for(const doc of [prose+defs,result]){
    const prepared=prepareFootnotes(doc,null,{referenceText:n=>'〔'+n+'〕'});
    assert.deepEqual(prepared.references.map(r=>[r.label,r.text]),[['1','注释']]);
    assert.deepEqual([...marked.parse(prepared.markdown).matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]),['/guide','/guide','/docs']);
  }
  assert.equal(documentHighlightEdit(select(prose+defs,'^1'),'x'),null);
});
test('unavailable formula scan cannot mutate math in a large document',()=>{
  const src='a'.repeat(2*1024*1024)+'\n\n$x+1$';
  for(const caret of [true,false])assert.equal(documentHighlightEdit(select(src,'x+1',caret),'x'),null);
});
test('partially removing either highlight format preserves bold and remaining highlight',()=>{
  for(const [left,right] of [['==','=='],['<mark>','</mark>']]){
    for(const [inside,selected] of [['重要','重要'],['前重要后','重要']]){
      const source=left+'**'+inside+'** 说明'+right;
      const result=apply(select(source,selected)).doc.toString(),html=marked.parse(result);
      assert.equal(html.replace(/<\/?mark>/g,''),marked.parse('**'+inside+'** 说明'));
      assert.match(html,/<mark>[^<]*说明<\/mark>/);
      assert.doesNotMatch(html,/<mark>[^<]*重要/);
      if(inside.startsWith('前'))assert.match(html,/<strong><mark>前<\/mark>重要<mark>后<\/mark><\/strong>/);
    }
  }
});
test('clearing adjacent words does not insert tags inside a retained code element, formula or reference',()=>{
  for(const atom of ['<code>==keep==</code>','$a==b==c$','[指南][]','`==keep==`']){
    const src='<mark>one '+atom+' two</mark>\n\n[指南]: /guide';
    const result=apply(select(src,'one')).doc.toString();
    assert.equal(result,'one<mark> '+atom+' two</mark>\n\n[指南]: /guide');
  }
});
test('multiline document highlights toggle together without touching Markdown structure',()=>{
  const doc='# Title\n\n- first  \n- [x] second\n\n> third\n> fourth\n\n`hidden`\n\n```js\nconst untouched = 2\n```';
  const s=apply(all(doc));
  assert.equal(s.doc.toString(),doc.replace(/Title|first|second|third|fourth/g,'<mark>$&</mark>'));
  assert.ok(s.selection.main.anchor>s.selection.main.head);
  assert.equal(apply(s).doc.toString(),doc);
});
test('old, mixed and partial highlights; protected code and markup',()=>{
  for(const x of ['==old==','<mark>old</mark>'])assert.equal(apply(all(x)).doc.toString(),'old');
  assert.equal(apply(all('==old== and new')).doc.toString(),'==old== <mark>and new</mark>');
  const partial=EditorState.create({doc:'<mark>abcd</mark>',selection:{anchor:7,head:9}});
  assert.equal(apply(partial).doc.toString(),'<mark>a</mark>bc<mark>d</mark>');
  assert.equal(apply(EditorState.create({doc:'==a bc d==',selection:{anchor:4,head:6}})).doc.toString(),'<mark>a </mark>bc<mark> d</mark>');
  const doc='---\ntitle: Example\n---\n\n[link](https://example.test) and `code`';
  assert.equal(apply(all(doc)).doc.toString(),doc.replace('link','<mark>link</mark>').replace('and','<mark>and</mark>'));
});
test('painting a highlight across blocks adds only missing marks',()=>{
  const s=all('==old==\n\n- new');
  const edit=documentHighlightEdit(s,'',{addOnly:true}), after=s.update(edit).state;
  assert.equal(after.doc.toString(),'==old==\n\n- <mark>new</mark>');
  assert.equal(documentHighlightEdit(after,'',{addOnly:true}),null);
});
