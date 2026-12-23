// Offline release-bundle smoke. No real document, account, or installation is used.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {preview} from 'vite';
import {traditionalLabel} from '../src/locales/zh-TW.js';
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
  const url=server.resolvedUrls.local[0];
  const ready = locale => page.waitForFunction(l=>document.documentElement.lang===l && document.querySelector('#moreMenu [data-language][aria-checked="true"]')?.dataset.language===localStorage.getItem('language'),locale);
  const choose = async locale => {
    if (!await page.locator('#moreMenu').isVisible()) await page.locator('#moreButton').click();
    await page.locator('[data-settings-submenu="language"]').click();
    await page.locator(`#moreMenu [data-language="${locale}"]`).click();
  };
  await page.goto(url);
  await ready('fr');
  assert.equal(await page.evaluate(()=>localStorage.getItem('language')),'system');
  await choose('es'); await ready('es');
  // Reopen the saved preference: the transient "language changed" toast
  // otherwise overlays the lower items when the viewport shrinks.
  await page.reload(); await ready('es');
  const languageMenu = page.locator('[data-settings-submenu-panel="language"]');
  const languageTrigger = page.locator('[data-settings-submenu="language"]');
  const languages = ['system', ...Object.keys(interfaceLanguages)];
  const openLanguageMenu = async () => {
    if (!await page.locator('#moreMenu').isVisible()) await page.locator('#moreButton').click();
    await languageTrigger.press('ArrowRight');
    await page.waitForFunction(()=>document.activeElement?.matches('[data-language][aria-checked="true"]'));
  };
  const resizeMenu = async height => {
    await page.setViewportSize({width:1280,height});
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    await openLanguageMenu();
  };
  const menuLayout = () => languageMenu.evaluate(menu=>{
    const panel = menu.getBoundingClientRect();
    const options = [...menu.querySelectorAll('[data-language]')];
    const visible = options.filter(option=>{
      const rect = option.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2);
      return rect.top >= panel.top-1 && rect.bottom <= panel.bottom+1 && option.contains(hit);
    });
    return {scrollRange:menu.scrollHeight-menu.clientHeight, visible:visible.map(o=>o.dataset.language),
      inViewport:panel.top>=0 && panel.bottom<=window.innerHeight+1};
  });
  for (const height of [900,520,300,900]) {
    await resizeMenu(height);
    const {scrollRange,visible,inViewport} = await menuLayout();
    assert.ok(inViewport,`language menu extends outside the ${height}px viewport`);
    if (height!==300) {
      assert.ok(scrollRange<=1,`unnecessary ${scrollRange}px of language-menu scrolling at ${height}px`);
      assert.deepEqual(visible,languages,`every option should be visible and hit-testable at ${height}px without scrolling`);
    } else {
      assert.ok(scrollRange>0,'a genuinely short window should allow scrolling');
      const last = languageMenu.locator('[data-language]').last();
      for (let n=0;n<languages.length && !await last.evaluate(el=>el===document.activeElement);n++) await page.keyboard.press('Tab');
      assert.ok(await last.evaluate(el=>el===document.activeElement),'keyboard navigation must reach the last language');
      assert.ok((await menuLayout()).visible.includes(languages.at(-1)),'the last focused item must scroll fully into view');
      await page.keyboard.press('Enter'); await ready(languages.at(-1));
      await page.reload(); await ready(languages.at(-1));
    }
  }
  await choose('system'); await ready('fr');
  const target = page.locator('#aiTargetLanguage');
  await target.evaluate(el=>{el.selectedIndex=2;});
  const initialAI = await target.inputValue();
  const expectedNew={en:'New document','zh-CN':'新建文档','zh-TW':traditionalLabel('新建文档')};
  for (const id of Object.keys(interfaceLanguages).filter(id=>!(id in expectedNew))) expectedNew[id]=(await import(`../src/locales/${id}.js`)).default.newDocumentButton;
  const labels = page.locator('#newFileButton [data-i18n]');
  for (const id of Object.keys(interfaceLanguages)) {
    await choose(id); await ready(id);
    assert.equal((await labels.textContent()).trim().toLowerCase(),expectedNew[id].toLowerCase());
    assert.equal(await target.inputValue(),initialAI);
    assert.equal(await target.locator('option:checked').getAttribute('data-language-tag'),'en');
    if (['pt-BR','it','ru'].includes(id)) {
      const expectedName = await page.evaluate(l=>new Intl.DisplayNames(l,{type:'language'}).of('en'),id);
      assert.ok((await target.locator('option:checked').textContent()).includes(expectedName));
    }
    assert.equal(await page.locator('#moreMenu [data-language][aria-checked="true"]').count(),1);
  }
  await page.reload(); await ready('ru');
  // An explicit selection stays pinned even when the OS locale changes.
  await page.evaluate(()=>{ Object.defineProperty(navigator,'languages',{configurable:true,get:()=>['zh-HK']});window.dispatchEvent(new Event('languagechange')); });
  assert.equal(await page.locator('html').getAttribute('lang'),'ru');
  await choose('system'); await ready('zh-TW');
  for (const [hint,locale] of [['de-AT','de'],['it-CH','it'],['ru-KZ','ru'],['pt-PT','pt-BR']]) {
    await page.evaluate(tag=>{Object.defineProperty(navigator,'languages',{configurable:true,get:()=>[tag]});window.dispatchEvent(new Event('languagechange'));},hint);
    await ready(locale);
  }
  await page.evaluate(()=>{window.quilliteMarkdown.openFile=async()=>({path:'Fixture.md', name:'Fixture.md', directory:'.',content:'# Snapshot\n\nRead-only sample'});});
  await page.locator('#openFileButton').click();
  await page.locator('#markdownContent h1').filter({hasText:'Snapshot'}).waitFor();
  // A mounted native player is a stateful DOM element. No external media URL
  // is necessary to verify that a locale switch does not tear down playback.
  await page.evaluate(()=>{
    const root=document.querySelector('#markdownContent');
    const player=document.createElement('video');player.className='qm-local-video__player';root.append(player);
    window.fixturePlayer=player;
    const note=document.createElement('span');note.id='fixtureUserContent';note.dataset.i18n='appName';note.textContent='Leave this text alone';root.append(note);
  });
  await choose('es'); await ready('es');
  assert.ok(await page.evaluate(()=>window.fixturePlayer.isConnected));
  assert.equal(await page.locator('#fixtureUserContent').textContent(),'Leave this text alone');
  await choose('ja'); await ready('ja');
  const sourceCount = [...'# Snapshot\n\nRead-only sample'].filter(ch=>!/\s/u.test(ch)).length;
  assert.ok((await page.locator('#readingTime').textContent()).includes(sourceCount + ' 文字'));
  // Use a real, non-uniform PNG so treating its Base64 as words would add minutes.
  await page.evaluate(()=>{
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d'), pixels = ctx.createImageData(128,128);
    crypto.getRandomValues(pixels.data);
    ctx.putImageData(pixels,0,0);
    const content = '正文\n\n![示意图](' + canvas.toDataURL() + ')';
    window.quilliteMarkdown.openFile = async()=>({path:'Photo.md',name:'Photo.md',directory:'.',content});
  });
  await page.locator('#openFileButton').click();
  await page.waitForFunction(()=>document.querySelector('#markdownContent img[alt="示意图"]')?.naturalWidth===128);
  const readingTime = page.locator('#readingTime');
  assert.match(await readingTime.textContent(), /約 1 分 .* 10 文字/);
  await choose('en'); await ready('en');
  assert.equal(await readingTime.textContent(),'About 1 min · Words: 5');
  await choose('zh-CN'); await ready('zh-CN');
  assert.match(await readingTime.textContent(), /约 1 分钟 .* 10 个字符/);
  await page.locator('#newFileButton').click();
  const editor=page.locator('.cm-content[contenteditable="true"]').first();
  await editor.click(); await page.keyboard.insertText('原始 Markdown $& {name} — unchanged');
  const before=await editor.innerText();
  await choose('system'); await ready('pt-BR');
  await page.locator('[data-format="formula-builder"]').first().evaluate(el=>el.click());
  await page.locator('#formulaDialog:not(.hidden)').waitFor();
  const changeSystem = async (tag,id) => {
    await page.evaluate(tag=>{ Object.defineProperty(navigator,'languages',{configurable:true,get:()=>[tag]});window.dispatchEvent(new Event('languagechange')); },tag);
    await ready(id);
  };
  await changeSystem('ja-JP','ja');
  await page.locator('#formulaSearch').fill('積分');
  await page.locator('[data-formula-template="integral"]').click();
  assert.equal(await page.locator('#formulaTemplateName').textContent(),'定積分');
  await page.locator('#formulaAdvanced > summary').click();
  const draft = '$$\\int_a^b g(t)\\,dt$$';
  await page.locator('#formulaMarkdownSource').fill(draft);
  await changeSystem('fr-FR','fr');
  assert.equal(await page.locator('#formulaTemplateName').textContent(),'Intégrale définie');
  assert.equal(await page.locator('#formulaMarkdownSource').inputValue(),draft);
  await page.locator('#formulaSearch').fill('integrale');
  assert.equal(await page.locator('[data-formula-template="integral"]').count(),1);
  await page.locator('#cancelFormula').click();
  await choose('ja'); await ready('ja');
  assert.equal(await editor.innerText(),before);
  await page.evaluate(()=>{window.quilliteMarkdown.setLanguage=async()=>{window.languageWriteFailed=true;throw Error('synthetic write failure');};});
  await choose('de');
  await page.waitForFunction(()=>window.languageWriteFailed && document.querySelector('#toast[data-kind="error"]:not(.hidden)'));
  assert.equal(await page.evaluate(()=>localStorage.getItem('language')),'ja');
  assert.equal(await editor.innerText(),before);
  // A successful but superseded write must be reflected if the next write fails.
  await page.evaluate(()=>{
    window.quilliteMarkdown.setLanguage=async pref=>{
      if(pref === 'ko') return new Promise(resolve=>{window.finishLanguageWrite=resolve;});
      throw Error('synthetic second write failure');
    };
    document.querySelector('[data-language="ko"]').click();
  });
  await page.waitForFunction(()=>typeof window.finishLanguageWrite==='function');
  await page.evaluate(()=>{document.querySelector('[data-language="en"]').click();window.finishLanguageWrite();});
  await ready('ko');
  assert.equal(await editor.innerText(),before);
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,':',Object.keys(interfaceLanguages).length,'languages, persisted choice, live OS changes, unsaved Markdown, independent AI target, failed preference write.');
} finally {await browser?.close();await server.close();}
