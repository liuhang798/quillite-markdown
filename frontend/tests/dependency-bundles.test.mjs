import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

// Audit what is shipped, including dependencies embedded inside the diagram bundle.
test('prepared Mermaid contains the current sanitizer and formula engine', async () => {
 await promisify(execFile)(process.execPath, [fileURLToPath(new URL('../scripts/prepare-mermaid.mjs', import.meta.url))]);
 const bundle=await readFile(new URL('../public/vendor/mermaid.min.js',import.meta.url),'utf8');
 const purifier=JSON.parse(await readFile(new URL('../node_modules/dompurify/package.json',import.meta.url),'utf8'));
 const math=JSON.parse(await readFile(new URL('../node_modules/katex/package.json',import.meta.url),'utf8'));
 assert.ok(bundle.includes('version="'+purifier.version+'"'), 'embedded sanitizer must match the audited lockfile');
 assert.ok(bundle.includes('="'+math.version+'"'), 'embedded math engine must match the audited lockfile');
 assert.doesNotMatch(bundle,/[=:]"(?:3\.4\.\d+|0\.16\.\d+)"/);
 assert.ok(bundle.includes('globalThis.mermaid='));
});

test('release tools are pinned and unverified downloads cannot execute', async () => {
 for (const name of ['release.yml','macos-ime-test.yml']) {
  const source=await readFile(new URL('../../.github/workflows/'+name,import.meta.url),'utf8');
  for (const use of source.matchAll(/uses:\s*([^\s#]+)/g)) assert.match(use[1],/@[a-f0-9]{40}$/);
  assert.match(source,/permissions:\n  contents: read/);
 }
 const release=await readFile(new URL('../../.github/workflows/release.yml',import.meta.url),'utf8');
 assert.match(release,/  release:\n    permissions:\n      contents: write/);
 const start=release.indexOf('curl -L --fail -o appimagetool.AppImage');
 const check=release.indexOf('sha256sum --check --strict',start);
 const execute=release.indexOf('./appimagetool.AppImage --appimage-extract-and-run',start);
 assert.ok(start>=0 && check>start && execute>check);
 assert.match(release.slice(start,check),/[a-f0-9]{64}  appimagetool.AppImage/);
 const config=JSON.parse(await readFile(new URL('../../wails.json',import.meta.url),'utf8'));
 assert.equal(config['frontend:install'],'npm ci');
});
