import { build } from 'esbuild';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outfile = resolve(here, 'dist/lunar-info-card.js');

await build({
  entryPoints: [resolve(here, 'src/lunar-info-card.js')],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  sourcemap: false,
  charset: 'utf8',
  outfile,
  loader: { '.css': 'text' },
  legalComments: 'none',
});
console.log('built', outfile);
