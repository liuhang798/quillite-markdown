import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {interfaceLanguages} from '../src/ui-languages.js';

const renderer = readFileSync(new URL('../src/renderer.js', import.meta.url), 'utf8');
const between = (start, end) => {
  const a = renderer.indexOf(start), b = renderer.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a);
  return renderer.slice(a, b);
};
const source = between('function aiErrorMessage(', 'const aiProviderConfigs')
  + between('function aiOperationErrorMessage(', 'async function openAIDocumentReview(');
const classify = t => vm.runInNewContext(source + '\naiOperationErrorMessage', {t, diagnosticErrorMessage: String});

test('diagnostics reports the actual failure without claiming review or remote key revocation', () => {
  const message = classify(x => x);
  for (const [input,key] of [
    ['AI_MODEL_UNAVAILABLE: model not found (HTTP 404)', 'aiModelUnavailableHint'],
    ['AI service returned HTTP 503: Service temporarily unavailable', 'aiServiceUnavailableHint'],
    ['An API key is required', 'aiKeyRequired'],
    ['AI service returned HTTP 401: Unauthorized', 'aiDiagnosticAuthError'],
    ['AI service returned HTTP 404: Not Found', 'aiDiagnosticNotFoundError'],
    ['dial tcp: lookup example.test: no such host', 'aiNetworkUnreachable'],
    ['context deadline exceeded', 'aiRequestTimeout'],
    ['the AI service returned an unreadable response (text/html)', 'aiUnreadableReply'],
    ['the AI service returned an unsupported message format', 'aiUnreadableReply'],
    ['the AI service returned no choices', 'aiEmptyReplyHint'],
  ]) assert.equal(message(input,'diagnostics'),key,input);
  for (const specific of ['unable to read the API key from the system credential store: permission denied','certificate file not found']) {
    assert.equal(message(specific,'diagnostics'),specific,'retain an unrecognized cause verbatim');
  }
  assert.equal(message('the AI model did not return a usable document review','review'),'aiIncompleteReplyHint');
  assert.equal(message('the AI model did not return a usable document review','diagnostics'),'the AI model did not return a usable document review');
  assert.match(between('function renderAIDiagnostics(', 'function clearAIModelAutoLoad('),/aiOperationErrorMessage\(rawMessage, 'diagnostics'\)/);
  assert.match(renderer,/aiOperationErrorMessage\(error, 'review'\)/);
});

test('known diagnostic and review errors use the chosen language, not English fallbacks', async () => {
  for (const id of Object.keys(interfaceLanguages).filter(id => !['en','zh-CN','zh-TW'].includes(id))) {
    const labels = (await import(`../src/locales/${id}.js`)).default;
    const message = classify(k => { assert.ok(labels[k], id + ': ' + k); return labels[k]; });
    for (const operation of ['diagnostics','review']) {
      assert.equal(message('context deadline exceeded',operation),labels.aiRequestTimeout);
      assert.equal(message('the AI service returned an unreadable response',operation),labels.aiUnreadableReply);
      assert.equal(message('An API key is required',operation),labels.aiKeyRequired);
    }
  }
});

test('changing interface language redraws only the visible diagnostic snapshot, without retesting or editing input', () => {
  const result = {success:false, checks:[{code:'chat',status:'error',message:'context deadline exceeded'}]};
  const node = () => ({textContent:'', value:'',classList:{
    hidden: false, contains() {return this.hidden;}, add() {this.hidden=true;}
  },replaceChildren() {}});
  const els = Object.fromEntries(['aiSettingsDialog','aiDiagnostics','aiSettingsStatus','aiDiagnosticsSummary','aiDiagnosticChecks','aiProvider','aiAPIKey'].map(k=>[k,node()]));
  els.aiProvider.value = 'provider-A';
  els.aiAPIKey.value = 'synthetic-unsaved-input';
  els.aiSettingsStatus.textContent = 'en:aiConnectionFailed';
  const renders = [];
  const ctx = vm.createContext({els, visibleAIDiagnostics:{result,provider:'provider-A',model:'model-A',statusText:els.aiSettingsStatus.textContent},
    aiDiagnosticGeneration:1, pendingAIDiagnosticStatus:'', t:k=>'fr:'+k, normalizeAIProvider:x=>x,selectedAIModel:()=> 'model-A',
    renderAIDiagnostics:data=>renders.push(data),
    window:{quilliteMarkdown:{diagnoseAIProvider(){assert.fail('a language change must not issue a provider request');}}}});
  vm.runInContext(between('function clearAIDiagnostics()', 'function renderAIDiagnostics('),ctx);
  ctx.refreshVisibleAIDiagnostics();
  assert.deepEqual(renders,[result]);
  assert.equal(els.aiSettingsStatus.textContent,'fr:aiConnectionFailed');
  assert.equal(els.aiAPIKey.value,'synthetic-unsaved-input');
  els.aiSettingsStatus.textContent = 'a newer status from another action';
  els.aiSettingsDialog.classList.hidden = true;
  ctx.refreshVisibleAIDiagnostics();
  assert.equal(renders.length,1);
  els.aiSettingsDialog.classList.hidden = false;
  els.aiProvider.value = 'provider-B';
  ctx.refreshVisibleAIDiagnostics();
  assert.equal(renders.length,1);
  assert.equal(ctx.visibleAIDiagnostics,null);
  assert.equal(els.aiSettingsStatus.textContent,'a newer status from another action');
  assert.ok(els.aiDiagnostics.classList.hidden);
  ctx.pendingAIDiagnosticStatus = els.aiSettingsStatus.textContent = 'en:aiTestingConnection';
  ctx.refreshVisibleAIDiagnostics();
  assert.equal(els.aiSettingsStatus.textContent,'fr:aiTestingConnection');
  assert.equal(renders.length,1);
});
