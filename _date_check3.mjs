import { readFileSync } from 'fs';
const src = readFileSync('src/data/articles.ts', 'utf8');
const i = src.indexOf("slug: 'build-saas-mvp-8-weeks'");
const j = src.indexOf('metaDescription', i);
const after = src.slice(j + 'metaDescription:'.length);
const q = after.indexOf("'");
let k = q + 1, buf = '';
while (k < after.length) {
  if (after[k] === '\\') { buf += after[k] + after[k + 1]; k += 2; continue; }
  if (after[k] === "'") break;
  buf += after[k]; k += 1;
}
console.log('raw value length:', buf.length);
console.log('raw value:', JSON.stringify(buf));
