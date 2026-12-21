// Next 15: aborting the first request of an image leaves it hanging until the server restarts, because the
// internal response watches the visitor's socket. Same fix as Next's canary branch, not backported to 15.5.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const file = createRequire(import.meta.url).resolve('next/dist/server/image-optimizer.js');
const source = readFileSync(file, 'utf8');
const call = 'await handleRequest(mocked.req';
const fix = 'mocked.res.socket = null;';

if (!source.includes(call)) {
  console.warn('patch-next: the image optimizer of Next has changed, check whether this script is still needed');
} else if (!source.includes(fix)) {
  writeFileSync(file, source.replace(call, `${fix}\n        ${call}`));
}
