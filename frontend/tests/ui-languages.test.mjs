import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { interfaceLanguages, normalizeInterfacePreference, resolveInterfaceLanguage, systemLanguageLabel } from '../src/ui-languages.js';
import { traditionalLabel } from '../src/locales/zh-TW.js';
import { rtText } from '../src/reading-translation.js';
import { updateReleaseSummary } from '../src/update-reminder.js';
import { viewerFeature } from '../src/viewer-compatibility.js';
import { editorSearchPhrases } from '../src/locales/editor-search.js';
import { accentName, colorName } from '../src/locales/palette.js';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../index.html'), renderer = read('../src/renderer.js');
const start = renderer.indexOf('const translations =');
const late = renderer.indexOf("Object.assign(translations['zh-CN'],{", renderer.indexOf('function t(key'));
const end = renderer.indexOf('\n});', renderer.indexOf('Object.assign(translations.en,{', late)) + 4;
const base = vm.runInNewContext(renderer.slice(start, renderer.indexOf('function t(key', start)) + renderer.slice(late, end) + '; translations', {rtText});
const tokens = text => [...text.matchAll(/\{(\w+)\}/g)].map(m=>m[1]).sort();
test('system setting matches script and language preferences without turning them into a pinned choice', () => {
  for (const [tags,locale] of [[['pt-BR'],'pt-BR'],[['pt-PT'],'pt-BR'],[['pt'],'pt-BR'],[['ar','it-CH'],'it'],[['ru-KZ'],'ru']]) {
    assert.equal(resolveInterfaceLanguage('system',tags),locale);
    assert.equal(resolveInterfaceLanguage('en',tags),'en');
  }
  for (const [tags, expected] of [[['zh-HK'],'zh-TW'],[['zh-Hant-CN'],'zh-TW'],[['zh-Hans-TW'],'zh-CN'],[['zh-SG'],'zh-CN'],[['es-MX'],'es'],[['xx','ja-JP'],'ja'],[['de-AT'],'de'],[['ko-KR'],'ko'],[['fr-CA'],'fr'],[['invalid tag','ar'],'en'],[[],'en']]) {
    assert.equal(resolveInterfaceLanguage('system',tags), expected);
    assert.equal(resolveInterfaceLanguage('en',tags),'en');
    assert.equal(resolveInterfaceLanguage('zh-CN',tags),'zh-CN');
  }
  for (const invalid of [null,'auto','constructor','__proto__']) assert.equal(normalizeInterfacePreference(invalid),'system');
});
test('all languages use native names; system first; separate from spellcheck and AI', () => {
  assert.deepEqual([...html.matchAll(/\bdata-language="([^"]+)"/g)].map(m=>m[1]), ['system',...Object.keys(interfaceLanguages)]);
  for (const [id,name] of Object.entries(interfaceLanguages)) {
    assert.ok(html.includes(`lang="${id}">${name}</span>`));
    assert.ok(systemLanguageLabel(id));
  }
  assert.ok(!html.includes('id="firstRunLanguageDialog"'));
  assert.equal(traditionalLabel('打开文件夹，保存文档，复制链接。'),'開啟資料夾，儲存文件，複製連結。');
  assert.equal(traditionalLabel('阿里云百炼'),'阿里雲百煉');
  assert.equal(traditionalLabel('在上方插入行，在右侧插入列'),'在上方插入列，在右側插入欄');
  const update = {summaryZh:'中文版说明',summaryEn:'English notes'};
  assert.equal(updateReleaseSummary(update,'zh-TW'),update.summaryZh);
  assert.equal(updateReleaseSummary(update,'ja'),update.summaryEn);
  assert.equal(viewerFeature('image','es').label,'Tamaño o alineación de imagen');
  assert.equal(editorSearchPhrases.fr.Find,'Rechercher');
  for (const [id,find,red] of [['pt-BR','Localizar','Vermelho'],['it','Trova','Rosso'],['ru','Найти','Красный']]) {
    assert.equal(editorSearchPhrases[id].Find,find);
    assert.equal(colorName(id,'红色 3','Red 3'),red+' 3');
    for (const feature of ['image','width','highlight','math','embedded','footnote']) {
      assert.notEqual(viewerFeature(feature,id).hint,viewerFeature(feature,'en').hint);
    }
  }
  assert.equal(colorName('ja','红色 3','Red 3'),'赤 3');
  assert.equal(accentName('de','green',{en:'Fresh Green'}),'Frisches Grün');
});
for (const id of Object.keys(interfaceLanguages).filter(id=>!['en','zh-CN','zh-TW'].includes(id))) test(`bundled ${id} labels preserve source placeholders and markup safety`,async()=>{
  const pack=(await import(`../src/locales/${id}.js`)).default;
  assert.deepEqual(tokens(pack.aiDefaultModelChanged),['model','provider'],'show the actual model, not just the provider');
  assert.notEqual(pack.picGoCloudAuthRequired,pack.picGoCloudConnectionFailed);
  for (const format of ['TextPack','TextBundle']) assert.ok(pack.dropUnsupported.includes(format),format);
  assert.doesNotMatch(pack.picGoCLIEnableDescription,/\bHTTPS\b/i,'a permitted HTTP URL can also pass verification');
  for (const key of ['newDocumentButton','openDocument','interfaceLanguage','edit','preview','languageChanged']) assert.ok(pack[key],key);
  assert.deepEqual(Object.keys(base.en).filter(k=>!Object.hasOwn(pack,k)),[],'missing UI keys (including late-registered and reading translation keys)');
  assert.deepEqual(Object.keys(pack).filter(k=>!Object.hasOwn(base.en,k)),[],'unknown UI keys');
  for (const [key,value] of Object.entries(pack)) {
    assert.equal(typeof value,'string',key);
    assert.ok(value.trim(),key);
    const original=base.en[key] ?? base['zh-CN'][key];
    assert.ok(typeof original === 'string',`unknown key: ${key}`);
    assert.deepEqual(tokens(value),tokens(original),key);
    if (html.includes(`data-i18n-html="${key}"`)) {
      assert.deepEqual(value.match(/<[^>]+>/g),original.match(/<[^>]+>/g),key);
    }
  }
});
