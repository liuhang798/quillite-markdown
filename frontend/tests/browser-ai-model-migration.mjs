// Browser fallback, synthetic settings only. No document or key leaves the test.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { preview } from 'vite';
import { recommendedAIModel } from '../src/ai-model-options.js';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const server = await preview({ preview: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.BROWSER_EXECUTABLE || undefined });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort());
  await page.addInitScript(() => {
    if (sessionStorage.getItem('activeAIProvider')) return;
    sessionStorage.setItem('activeAIProvider', 'openai');
    sessionStorage.setItem('aiModel:openai', 'gpt-5-mini');
    sessionStorage.setItem('aiMaskedApiKey:openai', '••••••••');
    sessionStorage.setItem('aiModel:custom', 'gpt-5-mini');
  });
  await page.goto(server.resolvedUrls.local[0]);
  const openSettings = async () => {
    await page.evaluate(async () => { await import(document.querySelector('script[type="module"][src]').src); });
    await page.locator('#moreButton').click();
    await page.locator('button[data-action="ai-settings"]').click();
    await page.locator('#aiSettingsDialog:not(.hidden)').waitFor();
  };
  await openSettings();
  const button = page.locator('#applyAIModelMigration');
  await button.waitFor();
  assert.equal(await page.locator('#aiModel').inputValue(), 'gpt-5-mini');
  const refresh = page.locator('#refreshAIModels');
  const refreshed = () => page.waitForFunction(() => !document.querySelector('#refreshAIModels').disabled);
  await page.evaluate(() => {
    const bridge = window.quilliteMarkdown;
    window.auditDiscover = bridge.discoverAIModels;
    bridge.discoverAIModels = async () => ['gpt-other'];
  });
  await refresh.click(); await refreshed();
  await page.evaluate(() => { window.quilliteMarkdown.discoverAIModels = async () => { throw Error('offline'); }; });
  await refresh.click(); await refreshed(); await button.click();
  assert.equal(await page.evaluate(() => sessionStorage.getItem('aiModel:openai')), 'gpt-5-mini');
  await page.evaluate(() => { window.quilliteMarkdown.discoverAIModels = window.auditDiscover; });
  await refresh.click(); await refreshed();

  // Make the switch commit first and the old refresh finish last.
  await page.evaluate(() => {
    const bridge = window.quilliteMarkdown, save = bridge.setDefaultAIProvider;
    bridge.setDefaultAIProvider = (...args) => new Promise(resolve => {
      window.finishSwitch = () => resolve(save(...args));
    });
    bridge.discoverAIModels = (...args) => new Promise(resolve => {
      window.finishRefresh = () => resolve(window.auditDiscover(...args));
    });
  });
  await button.click();
  await refresh.click();
  await page.evaluate(() => window.finishSwitch());
  await button.waitFor({ state:'hidden' });
  await page.evaluate(() => window.finishRefresh()); await refreshed();
  assert.equal(await page.locator('#aiModel').inputValue(), recommendedAIModel('openai'));
  await page.reload();
  await openSettings();
  assert.equal(await page.locator('#aiModel').inputValue(), recommendedAIModel('openai'));
  assert.equal(await button.isVisible(), false);
  await page.locator('#aiProvider').selectOption('custom');
  await page.waitForFunction(() => document.querySelector('#aiCustomModel').value === 'gpt-5-mini');
  assert.equal(await button.isVisible(), false);
  assert.deepEqual(errors, []);
  console.log('Browser migration passed: missing access + offline refresh, concurrent save and refresh, reload, custom gateway.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
