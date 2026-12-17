// Browser regression: unchanged cells must not serialize the root document
// or write table layout attributes while another cell is being edited.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.env.PROJECTION_BROWSER || 'chromium';
const row = cells => '| ' + cells.join(' | ') + ' |';
const source = [
  '<!-- quillite-table-widths: 120, 120, 120, 120, 120, 120, 120, 120 -->',
  row(Array.from({ length: 8 }, (_, i) => 'Title ' + (i + 1))),
  row(Array.from({ length: 8 }, (_, i) => i % 2 ? ':---:' : '---:')),
  ...Array.from({ length: 11 }, (_, i) => row(Array.from({ length: 8 }, (_, j) => `Cell ${i + 1}.${j + 1}`))),
  '', 'Paragraph after the table.', '',
  ...Array.from({ length: 340 }, (_, i) => `Paragraph ${i + 1} ` + 'synthetic fixture '.repeat(17) + '\n')
].join('\n');
const server = await createServer({
  root: fileURLToPath(new URL('..', import.meta.url)),
  server: { host: '127.0.0.1', port: Number(process.env.PROJECTION_PORT) || 41764, strictPort: true, watch: null, hmr: false },
  logLevel: 'error',
  plugins: [{
    name: 'projection-perf-test-only', enforce: 'pre',
    transform(code, id) {
      if (!id.replaceAll('\\', '/').endsWith('/src/renderer.js')) return;
      return code + `
window.projectedPerf = {
  source: () => codeEditor.state.doc.toString(),
  selected: () => codeEditor.state.sliceDoc(codeEditor.state.selection.main.from, codeEditor.state.selection.main.to),
  capture: async () => {
    const { Text } = await import('@codemirror/state');
    const table = document.querySelector('#markdownEditor .cm-live-table table');
    const mutations = [];
    const observer = new MutationObserver(records => mutations.push(...records));
    observer.observe(table,{subtree:true,childList:true,attributes:true,attributeFilter:['align','style']});
    let serializations = 0;
    const original = Text.prototype.toString;
    Text.prototype.toString = function(...args) {
      if (this.length > 90000) serializations++;
      return original.apply(this,args);
    };
    const started = performance.now();
    return () => {
      const elapsed = performance.now() - started;
      mutations.push(...observer.takeRecords());
      observer.disconnect();
      Text.prototype.toString = original;
      return { serializations, elapsed,
        alignWrites:mutations.filter(record=>record.attributeName==='align').length,
        widthGroupWrites:mutations.filter(record=>record.type==='childList' && record.target===table &&
          [...record.addedNodes,...record.removedNodes].some(node=>node.nodeName==='COLGROUP')).length };
    };
  },
};`;
    },
  }],
});
let browser;
try {
  await server.listen();
  browser = await pw[engine].launch({ headless: true,
    ...(engine === 'chromium' && process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {}) });
  const page = await browser.newPage({ viewport: { width: 1450, height: 1050 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort());
  await page.addInitScript(() => {
    localStorage.setItem('language', 'en');
    localStorage.setItem('editorPresentation', 'live');
    localStorage.setItem('editorLayout', 'editor-only');
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => window.projectedPerf && window.quilliteMarkdown && document.querySelector('#fileList')?.childElementCount);
  await page.evaluate(content => Object.assign(window.quilliteMarkdown, {
    openFile: async () => ({ path:'/isolated/projection-perf.md', directory:'/isolated', name:'projection-perf.md', content, revision:'a'.repeat(64) }),
    canEditFile: async () => true,
    reportErrorLog: async () => {},
  }), source);
  await page.locator('#openFileButton').click();
  await page.locator('#markdownContent table').waitFor();
  await page.locator('#editButton').click();
  const table = page.locator('#markdownEditor .cm-live-table');
  const cell = table.locator('tbody tr').first().locator('td').first();
  await table.waitFor();
  assert.equal(await table.locator('.cm-editor').count(), 0, 'scrolling into a table must not create editors for inactive cells');
  assert.equal(await table.locator('td,th').count(), 96);
  await cell.click();
  await page.keyboard.press('End');
  await page.evaluate(async () => { window.finishProjectionPerf = await projectedPerf.capture(); });
  await page.keyboard.insertText('X');
  const expected = source.replace('Cell 1.1 |', 'Cell 1.1X |');
  await page.waitForFunction(expected => projectedPerf.source() === expected, expected);
  const metrics = await page.evaluate(() => finishProjectionPerf());
  console.log(`${engine} single-cell edit ${JSON.stringify(metrics)}`);
  assert.equal(await table.locator('.cm-editor').count(), 1, 'only the active cell needs a live editor');
  assert.equal(await cell.locator('.cm-content').innerText(), 'Cell 1.1X');
  assert.ok(metrics.serializations < 40, 'do not flatten the root Markdown once per cell');
  assert.equal(metrics.alignWrites, 0, 'unchanged alignment is not reapplied on each key');
  assert.equal(metrics.widthGroupWrites, 0, 'keep the existing width group');
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+z' : 'Control+z');
  await page.waitForFunction(expected => projectedPerf.source() === expected, source);
  await page.keyboard.press('Tab');
  assert.ok(await table.locator('tbody tr:first-child td:nth-child(2) .cm-content').evaluate(el => el === document.activeElement));
  await page.keyboard.press('End');
  await page.keyboard.insertText('Y');
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.evaluate(() => projectedPerf.source()), source.replace('Cell 1.2 |', 'Cell 1.2Y |'));
  assert.equal(await table.locator('.cm-editor').count(), 2, 'only the two visited cells are mounted');
  await table.hover();
  await table.getByRole('button', { name: 'Edit table', exact: true }).click();
  await page.locator('#tableDialog:not(.hidden)').waitFor();
  assert.equal(await page.locator('#tableRows').inputValue(), '12');
  assert.equal(await page.locator('#tableColumns').inputValue(), '8');
  await page.locator('#cancelTable').click();
  assert.equal(await page.evaluate(() => projectedPerf.source()), source.replace('Cell 1.2 |', 'Cell 1.2Y |'));
  // Both endpoints start out as rendered text. Pointer capture happens
  // before the cell's mousedown handler mounts its child editor.
  const fresh = table.locator('tbody tr').nth(1).locator('td');
  const move = async (column, offset) => {
    const box = await fresh.nth(column).boundingBox();
    await page.mouse.move(box.x + offset, box.y + box.height / 2, {steps: 6});
  };
  await move(0, 18);
  await page.mouse.down();
  await move(2, 80);
  await page.mouse.up();
  assert.match(await page.evaluate(() => projectedPerf.selected()), /\| Cell 2\.2 \|/);
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+f' : 'Control+f');
  const search = page.locator('#markdownEditor .cm-search');
  await search.locator('input[name="search"]').fill('Cell 3.4');
  await search.locator('button[name="next"]').click();
  assert.equal(await page.evaluate(() => projectedPerf.selected()), 'Cell 3.4');
  await table.locator('.cm-searchMatch').filter({hasText:'Cell 3.4'}).first().waitFor();
  assert.equal(await page.evaluate(() => projectedPerf.source()), source.replace('Cell 1.2 |', 'Cell 1.2Y |'));
  // Matching every row should not convert every cell into a CodeMirror.
  const editorsBefore = await table.locator('.cm-editor').count();
  await search.locator('input[name="search"]').fill('Cell');
  await search.locator('button[name="next"]').click();
  await page.waitForFunction(() => document.querySelectorAll('#markdownEditor td .cm-searchMatch').length === 88);
  assert.ok(await table.locator('.cm-editor').count() <= editorsBefore + 1);
  await search.locator('button[name="close"]').click();
  await table.locator('.cm-searchMatch').first().waitFor({state:'detached'});
  assert.ok(await table.locator('.cm-editor').count() <= editorsBefore + 1);

  // A single pointer move skips the entire middle row. It must still
  // look selected if Delete will remove its contents.
  const rows = table.locator('tbody tr');
  const drag = async (rowIndex, column, x) => {
    const box = await rows.nth(rowIndex).locator('td').nth(column).boundingBox();
    await page.mouse.move(box.x + x, box.y + box.height / 2);
  };
  const original = await page.evaluate(() => projectedPerf.source());
  await drag(4, 0, 15);
  await page.mouse.down();
  await drag(6, 2, 94);
  await page.mouse.up();
  const middle = rows.nth(5);
  assert.match(await page.evaluate(() => projectedPerf.selected()), /Cell 6\.1 .*Cell 6\.8/);
  assert.equal(await middle.locator('td.cm-live-cell-selected').count(), 8);
  assert.ok(await middle.locator('td').evaluateAll(cells => cells.every(cell => getComputedStyle(cell).boxShadow !== 'none')));
  await page.keyboard.press('Delete');
  assert.ok(!(await page.evaluate(() => projectedPerf.source())).includes('Cell 6.'));
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+z' : 'Control+z');
  assert.equal(await page.evaluate(() => projectedPerf.source()), original);
  await rows.nth(3).locator('td').first().click();
  assert.equal(await table.locator('.cm-live-cell-selected').count(), 0);
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.httpServer.closeAllConnections?.();
  await new Promise(resolve => server.httpServer.close(resolve));
}
