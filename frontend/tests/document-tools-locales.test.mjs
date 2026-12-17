import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { documentToolText as label } from '../src/locales/document-tools.js';
import { createDocumentTools } from '../src/document-tools.js';
import { BUILTIN_TEMPLATES, diagnosticSummary } from '../src/document-tools-core.js';

const full = ['pt-BR', 'it', 'ru'];
const allTranslatedActions = ['ja','ko','es','fr','de',...full];
test('file safeguards, on-disk actions and diagnostics are not English fallbacks', () => {
  for (const key of ["working","operationIncomplete","inputRetained","inputFailed","previewTruncated","optionsChanged","sessionChanged","savingBlocked","documentStatus","conflictPending","unsaved","clean","reviewConflict","noConflict","openBackups","loadHistory","saveRecovery","copySaved","noRecovery","preservedDraft","saveDraft","draftLoaded","recoveryLoaded","saveHistory","noHistory","searchHint","templateHint","saveTemplate","templateSaved","createDocument","diagnosticsHint","exportReport","exported"]) {
    for (const lang of allTranslatedActions) {
      const value = label(lang,key);
      assert.ok(value && value !== label('en',key),lang+':'+key);
      assert.deepEqual(value.match(/\{\{?\w+\}?\}/g),label('en',key).match(/\{\{?\w+\}?\}/g));
    }
  }
  assert.match(label('zh-TW','inconsistentColumns'),/欄數/);
  assert.match(label('zh-TW','diagnosticsHint'),/不會上傳/);
});
test('all document-tool surfaces have translations in the three additional languages', () => {
  const src = readFileSync(new URL('../src/document-tools.js', import.meta.url), 'utf8');
  const keys = new Set([...src.matchAll(/\btext\('(\w+)'/g)].map(match => match[1]));
  for (const key of ['tabCheck', 'tabSearch', 'tabSafety', 'tabTemplates', 'tabDiagnostics', ...BUILTIN_TEMPLATES.map(t => t.id)]) keys.add(key);
  for (const key of keys) {
    assert.ok(label('en', key), key);
    for (const lang of full) {
      const value = label(lang, key);
      assert.ok(value, lang + ':' + key);
      assert.notEqual(value, label('en', key), lang + ':' + key);
      assert.deepEqual(value.match(/\{\{?\w+\}?\}/g) ?? [], label('en', key).match(/\{\{?\w+\}?\}/g) ?? []);
    }
  }
  assert.equal(label('pt-BR', '__proto__'), '');
});

const warnings = {
  'zh-CN': /历史.*冲突/, 'zh-TW': /歷史.*衝突/, en: /history.*conflict/i,
  ja: /履歴.*競合/, ko: /기록.*충돌/, es: /historial.*conflicto/,
  fr: /historique.*conflit/, de: /Verlauf.*Konflikt/,
  'pt-BR': /histórico.*conflito/, it: /cronologia.*conflitto/, ru: /истории.*конфликт/,
};
test('disk-write confirmation names the history safeguard, conflicts and exact selected count in each language', () => {
  for (const [lang, pattern] of Object.entries(warnings)) {
    for (const count of [1, 2, 28]) {
      const value = label(lang, 'replaceConfirm', count);
      assert.match(value, pattern, lang);
      assert.deepEqual(value.match(/\d+/g), [String(count)], lang);
      assert.ok(!value.includes('{count}'));
    }
  }
});

// Exercise the production handlers without a WebView, browser dialog or filesystem.
class Element {
  constructor(tag, text = '') { this.tag = tag; this.textContent = text; this.value = ''; this.childNodes = []; this.handlers = new Map(); }
  append(...nodes) { this.childNodes.push(...nodes); }
  replaceChildren(...nodes) { this.childNodes = nodes; }
  setAttribute() {}
  removeAttribute() {}
  addEventListener(type, fn) { this.handlers.set(type, fn); }
  emit(type) { return this.handlers.get(type)?.({}); }
  get isConnected() { return true; }
  showModal() { this.open = true; }
  close() { this.open = false; }
  querySelectorAll(selector) {
    const children = this.childNodes.flatMap(n => [n, ...n.querySelectorAll('*')]);
    if (selector === '*') return children;
    if (selector === 'input[type=checkbox]:checked') return children.filter(n => n.type === 'checkbox' && n.checked);
    return children.filter(n => selector.split(',').includes(n.tag));
  }
}
function fixture(t, lang, api, storage = []) {
  const content = 'Résumé – 不要翻译正文', path = 'D:/资料/原文.md', root = 'D:/资料', body = new Element('body');
  const globals = { document: { body, createElement: tag => new Element(tag), createTextNode: s => new Element('#text', s), documentElement: { dataset: { platform: 'windows' } } },
    window: {}, localStorage: { getItem: () => JSON.stringify(storage) } };
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
    t.after(() => previous ? Object.defineProperty(globalThis, key, previous) : delete globalThis[key]);
  }
  const context = { session: 12, language: lang, path, root, content, dirty: true };
  const tool = createDocumentTools({ api, context: () => context, language: () => lang });
  const click = key => {
    const button = body.querySelectorAll('button').find(n => n.textContent === label(lang, key));
    assert.ok(button && !button.disabled, key);
    return button.emit('click');
  };
  return { tool, body, click, context };
}
for (const lang of allTranslatedActions) {
  test(lang + ': batch replacement cancels without writes and sends only checked original paths', async t => {
    const paths = ['D:/资料/Before.md', 'D:/资料/Antes.md', 'D:/资料/история.md'];
    const calls = [], prompts = [], sample = 'Before/之前 {{title}}';
    const changes = paths.map(path => ({ path, relativePath: path.split('/').at(-1), count: 7, before: sample, after: 'After/之后' }));
    const { tool, body, click } = fixture(t, lang, {
      previewWorkspaceReplace: async () => ({ token: 'raw-plan-token', changes, skipped: 0, limited: false }),
      applyWorkspaceReplace: async (...args) => { calls.push(args); return [{ status: 'saved', path: paths[2] }]; },
    });
    let approve = false;
    window.confirm = message => { prompts.push(message); return approve; };
    tool.open('search');
    await click('previewReplace');
    const details = body.querySelectorAll('details');
    assert.equal(details.length, 3);
    details[1].open = true; details[1].emit('toggle');
    assert.equal(details[1].querySelectorAll('pre')[0].textContent, sample);
    await click('replaceChecked');
    assert.deepEqual(prompts, []);
    const checks = body.querySelectorAll('input').filter(n => n.type === 'checkbox');
    checks[1].checked = true;
    await click('replaceChecked');
    assert.deepEqual(calls, []);
    assert.ok(!body.querySelectorAll('p').some(p => p.textContent === label(lang, 'working')), 'cancellation must not leave a pending indicator');
    checks[2].checked = true; approve = true;
    await click('replaceChecked');
    assert.deepEqual(prompts, [label(lang, 'replaceConfirm', 1), label(lang, 'replaceConfirm', 2)]);
    assert.deepEqual(calls, [['raw-plan-token', paths.slice(1)]]);
  });

  test(lang + ': templates, recovery content and diagnostic report fields are not translated or written automatically', async t => {
    const template = { id: 'mine', name: 'Before/原名', content: 'Résumé {{date}} {{title}}' };
    const sample = { name: '原文件名.md', content: 'Vídeo – исходник', path: 'D:/资料/恢复.md', updatedAt: '2026-01-01' };
    const writes = [];
    const { tool, body, click, context } = fixture(t, lang, {
      getRecoveryBackup: async () => sample, listRecoveryArchives: async () => [], listDocumentVersions: async () => [],
      saveConflictCopy: async (...args) => { writes.push(args); return { path: 'D:/cópia.md' }; },
      saveDiagnosticReport: async report => { writes.push(report); return 'D:/отчёт.json'; },
    }, [template]);
    tool.open('templates');
    const select = body.querySelectorAll('select')[0], options = select.querySelectorAll('option');
    assert.equal(options[0].textContent, label(lang, BUILTIN_TEMPLATES[0].id));
    assert.equal(options.at(-1).textContent, template.name);
    select.value = options.at(-1).value; select.emit('change');
    assert.equal(body.querySelectorAll('textarea')[0].value, template.content);
    assert.equal(body.querySelectorAll('input')[0].value, template.name);
    tool.open('safety');
    await click('loadHistory');
    assert.equal(body.querySelectorAll('pre')[0].textContent, sample.content);
    assert.deepEqual(writes, []);
    await click('saveRecovery');
    assert.deepEqual(writes, [[sample.path, sample.content]]);
    tool.open('diagnostics');
    const report = diagnosticSummary({ ...context, platform: 'windows' });
    assert.deepEqual(JSON.parse(body.querySelectorAll('pre')[0].textContent), report);
    assert.equal(writes.length, 1);
    await click('exportReport');
    assert.deepEqual(writes[1], report);
  });
}
