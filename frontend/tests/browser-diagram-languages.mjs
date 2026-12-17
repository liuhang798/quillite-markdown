// Offline release-bundle smoke. No real document, account, or installation is used.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {preview} from 'vite';
import ja from '../src/locales/ja.js';
import {interfaceLanguages} from '../src/ui-languages.js';
const playwright = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.env.UI_LANGUAGE_BROWSER || 'chromium';
const server = await preview({preview:{host:'127.0.0.1',port:0},logLevel:'error'});
let browser;
try {
  browser = await playwright[engine].launch({headless:true,...(engine === 'chromium' && process.env.BROWSER_EXECUTABLE ? {executablePath:process.env.BROWSER_EXECUTABLE} : {})});
  const page = await browser.newPage({locale:'fr-CA',viewport:{width:1280,height:900}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
  page.setDefaultTimeout(10000);
  const switchSystem = async language => {
    await page.evaluate(tag => {
      Object.defineProperty(navigator, 'languages', {configurable:true, get:()=>[tag]});
      window.dispatchEvent(new Event('languagechange'));
    }, language);
    await page.waitForFunction(tag => document.documentElement.lang === tag, language);
  };
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => document.documentElement.lang === 'fr' && localStorage.getItem('language') === 'system');
  await page.evaluate(() => {
    window.quilliteMarkdown.openFile = async () => ({path:'Fixture.md', name:'Fixture.md', directory:'.', content:'# Snapshot\n\nRead-only sample'});
    window.quilliteMarkdown.showInFolder = async () => {throw Error('Simulated folder failure');};
    window.quilliteMarkdown.saveFile = async () => {throw Error('DOCUMENT_SAFE_SAVE_ACCESS');};
  });
  await page.locator('#openFileButton').click();
  await page.locator('#markdownContent h1').filter({hasText:'Snapshot'}).waitFor();
  await page.locator('#editButton').click();
  const editor = page.locator('.cm-content[contenteditable="true"]').first();
  await editor.waitFor();
  const original = await editor.innerText();
  await page.locator('[data-format="diagram-builder"]').first().evaluate(el => el.click());
  await page.locator('#diagramDialog:not(.hidden)').waitFor();
  const flow = page.locator('#diagramTemplateList [data-diagram-template="flowchart"]');
  await flow.click();
  const source = page.locator('#diagramSource');
  if (!await source.isVisible()) await page.locator('#flowchartSourceMode').click();
  const draft = 'flowchart LR\n  A[Test] --> B[Draft]';
  await source.fill(draft);
  const search = page.locator('#diagramSearch');
  const queries = {'zh-CN':'流程图','zh-TW':'流程圖',en:'Flowchart',ja:'フローチャート',ko:'순서도',
    es:'diagrama de flujo',fr:'organigramme',de:'Flussdiagramm','pt-BR':'fluxograma',it:'diagramma di flusso',ru:'блок-схема'};
  for (const lang of Object.keys(interfaceLanguages)) {
    await switchSystem(lang);
    await search.fill(queries[lang]);
    await flow.waitFor();
    const title = await page.locator('#diagramTemplateName').textContent();
    assert.ok(title.toLowerCase().includes(queries[lang].toLowerCase()), lang + ': ' + title);
    assert.ok((await flow.textContent()).includes(title));
    assert.equal(await source.inputValue(), draft, lang);
    await search.fill('Flowchart');
    await flow.waitFor();
  }
  await page.locator('#cancelDiagram').click();
  assert.equal(await editor.innerText(), original);
  await switchSystem('ja');
  await page.locator('#editorDocumentLocation').evaluate(el => el.click());
  await page.locator('#toast[data-kind="error"]:not(.hidden)').waitFor();
  assert.equal(await page.locator('#toastMessage').innerText(), ja.recentRevealFailed);
  await editor.click();
  await page.keyboard.insertText('User edit');
  await page.locator('#saveButton').evaluate(el => el.click());
  await page.locator('#toast[data-kind="warning"]:not(.hidden)').waitFor();
  assert.equal(await page.locator('#toastMessage').innerText(), ja.safeSaveCopy);
  assert.ok((await editor.innerText()).includes('User edit'));
  await page.evaluate(() => {
    window.quilliteMarkdown.loginPicGoCloud = async () => ({connected:true, user:'fixture'});
    window.quilliteMarkdown.testPicGoCloud = async () => {throw Error('PICGO_CLOUD_CHECK_FAILED');};
  });
  await page.locator('#openImageUploadSettings').evaluate(el => el.click());
  await page.locator('[name="imageUploadMode"][value="picgo-cloud"]').evaluate(el => el.click());
  await page.locator('#loginPicGoCloud').click();
  const check = page.locator('#testPicGoCloud');
  const status = page.locator('#picGoCloudStatus');
  await check.click();
  await status.filter({hasText: ja.picGoCloudConnectionFailed}).waitFor();
  assert.ok(await check.isEnabled());
  await page.evaluate(() => {
    window.quilliteMarkdown.testPicGoCloud = async () => {throw 'PICGO_CLOUD_AUTH_REQUIRED';};
  });
  await check.click();
  await status.filter({hasText: ja.picGoCloudAuthRequired}).waitFor();
  assert.deepEqual(errors, []);
  console.log(engine + ': diagrams, draft preservation, folder, safe-save and PicGo warnings passed');
} finally {
  await browser?.close();
  await server.close();
}
