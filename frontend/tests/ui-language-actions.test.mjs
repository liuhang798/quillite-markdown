import assert from 'node:assert/strict';
import test from 'node:test';
import { interfaceLanguages } from '../src/ui-languages.js';
import { TABLE_LIMITS } from '../src/table-designer.js';
import { TABLE_CLIPBOARD_LIMIT } from '../src/table-clipboard.js';

// These are safety properties of the localized text, not exact copy snapshots.
// A local API key deletion must not be presented as revoking a provider key;
// a PicGo Cloud token stored on this device is still sent to authenticate.
const meanings = {
  ja: [/送信/, /失効しません/, /指示/],
  ko: [/전송/, /폐기되지 않/, /지시/],
  es: [/se envía a PicGo Cloud/, /no se revocará/i, /instrucciones/],
  fr: [/transmis à PicGo Cloud/, /ne sera pas révoquée/, /consignes/],
  de: [/an PicGo Cloud gesendet/, /nicht widerrufen/, /Anweisung/],
  'pt-BR': [/enviado ao PicGo Cloud/, /não será revogada/, /instruções/],
  it: [/trasmesso a PicGo Cloud/, /non verrà revocata/, /istruzioni/],
  ru: [/передаётся в PicGo Cloud/, /отозван не будет/, /задания/],
};
const bundled = Object.keys(interfaceLanguages).filter(id => !['zh-CN','zh-TW','en'].includes(id));
for (const id of bundled) test(id + ': accurate network, deletion and attachment disclosures', async () => {
  const {default: labels} = await import(`../src/locales/${id}.js`);
  const [auth, notRevoked, instruction] = meanings[id];
  assert.match(labels.picGoCloudSetupHint, auth);
  assert.match(labels.aiDeleteKeyConfirm, notRevoked);
  assert.match(labels.aiNeedCloudConsent, instruction);
  for (const type of ['PNG','JPG','WebP']) assert.ok(labels.feedbackImagesHint.includes(type));
  const sizes = /([0-9]+)\s*(?:MiB|Mio|МиБ)/g;
  assert.deepEqual([...labels.feedbackImagesHint.matchAll(sizes)].map(match => match[1]), ['5','15']);
  assert.match(labels.feedbackImagesHint.replace(sizes, ''), /5(?!\d)/, 'five attachments');
  assert.ok(labels.tablePasteLimit.includes(String(TABLE_LIMITS.maxRows)));
  assert.ok(labels.tablePasteLimit.includes(String(TABLE_LIMITS.maxColumns)));
  const compact = labels.tablePasteLimit.replace(/[\s.,]/g,'').replaceAll('50万', '500000').replaceAll('50만','500000');
  assert.ok(compact.includes(String(TABLE_CLIPBOARD_LIMIT)));
});

test('local selection actions are not described as editing files or clearing a selection', async () => {
  const [{default: es}, {default: fr}, {default: ja}] = await Promise.all(
    ['es','fr','ja'].map(id => import(`../src/locales/${id}.js`)));
  assert.match(es.recentClearSelected, /elementos seleccionados.*Recientes/);
  assert.match(fr.videoReplaceLocal, /[Cc]hoisir.*autre fichier/);
  assert.match(ja.readingTime, /\{words\}\s*文字/);
  assert.match(ja.readingTime, /空白を除く/);
});
