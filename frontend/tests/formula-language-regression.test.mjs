import test from 'node:test';
import assert from 'node:assert/strict';
import { FORMULA_TEMPLATES, FORMULA_DISCIPLINES, formulaCatalogName, registerFormulaNames, searchFormulaTemplates, buildFormulaExpression } from '../src/formula-templates.js';
import { documentSourceCharacterCount } from '../src/document-performance.js';
import { traditionalLabel } from '../src/locales/zh-TW.js';

const cases = {
  'zh-CN':'积分', 'zh-TW':'積分', en:'Integral', ja:'積分', ko:'적분', es:'fracción',
  fr:'integrale', de:'Integral', 'pt-BR':'fração', it:'integrale', ru:'интеграл',
};
for (const [language, term] of Object.entries(cases)) test(language + ': formula names are both visible and searchable', async () => {
  const templatesAndGroups = [...FORMULA_TEMPLATES, ...FORMULA_DISCIPLINES];
  if (!['zh-CN','zh-TW','en'].includes(language)) {
    const {formulaNames} = await import('../src/locales/' + language + '.js');
    assert.deepEqual(Object.keys(formulaNames).sort(), templatesAndGroups.map(item => item.id).sort());
    registerFormulaNames(language, formulaNames);
  }
  for (const item of FORMULA_TEMPLATES) {
    const name = formulaCatalogName(item.id, item.name, language);
    assert.ok(name.trim() && searchFormulaTemplates('all', name, language).includes(item), item.id);
  }
  const id = ['es','pt-BR'].includes(language) ? 'fraction' : 'integral';
  assert.ok(searchFormulaTemplates('all', term, language).some(t => t.id === id));
  const [fraction] = searchFormulaTemplates('all', '\\frac', language);
  assert.equal(fraction.id, 'fraction');
  assert.match(buildFormulaExpression(fraction), /\\frac/);
});

test('Taiwan UI distinguishes verification results, transport and document conflicts', () => {
  assert.equal(traditionalLabel('验证通过，检查已通过，完整性校验未通过。'), '驗證通過，檢查已通過，完整性校驗未通過。');
  assert.equal(traditionalLabel('已通过 CLI 登录，文档发生冲突。'), '已透過 CLI 登入，文件發生衝突。');
});

test('Japanese source count excludes whitespace and counts Unicode code points including plain text', () => {
  for (const text of ['', '日本語', 'Hello かな\n💡　7', '\r\n\t', 'C'.repeat(100_000) + '𠮷']) {
    assert.equal(documentSourceCharacterCount(text), [...text].filter(ch => !/\s/u.test(ch)).length);
  }
});
