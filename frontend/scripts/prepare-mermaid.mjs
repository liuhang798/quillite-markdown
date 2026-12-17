import { writeFile, mkdir } from 'node:fs/promises';
import { patchSankeyUnicode } from './mermaid-sankey-unicode.mjs';
import { patchMermaidSVGEntities } from './mermaid-svg-entities.mjs';
import { patchMermaidThemeDerivation } from './mermaid-theme-derivation.mjs';
import { patchMermaidC4Spacing } from './mermaid-c4-spacing.mjs';
import { patchMermaidC4Dynamic } from './mermaid-c4-dynamic.mjs';
import { patchMermaidC4Colors } from './mermaid-c4-colors.mjs';
import { build } from 'esbuild';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const frontendRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// Rebuild core imports against our audited lockfile. Upstream's ready-made IIFE
// embeds its own DOMPurify/KaTeX copies, which npm overrides cannot update.
const result = await build({
  stdin: { contents: "import mermaid from 'mermaid/dist/mermaid.core.mjs'; globalThis.mermaid = mermaid;", resolveDir: frontendRoot },
  bundle: true, format: 'iife', platform: 'browser', minify: true,
  keepNames: true, write: false, metafile: true,
});
const inputs = Object.keys(result.metafile.inputs).map(path => path.replaceAll('\\', '/'));
for (const dependency of ['dompurify', 'katex']) {
  if (!inputs.some(path => path.includes('node_modules/' + dependency + '/')))
    throw new Error('Mermaid must use the locked ' + dependency + ' dependency.');
}
const bundle = result.outputFiles[0].text;
const target = resolve(frontendRoot, 'public', 'vendor', 'mermaid.min.js');

await mkdir(dirname(target), { recursive: true });
await writeFile(target, patchMermaidC4Colors(patchMermaidC4Dynamic(patchMermaidC4Spacing(patchMermaidThemeDerivation(patchMermaidSVGEntities(patchSankeyUnicode(bundle)))))));
