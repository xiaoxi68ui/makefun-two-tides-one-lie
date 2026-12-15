// Shared harness: load the classic browser scripts (in index.html order)
// into a vm context with no DOM, so pure logic runs headlessly in node.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'game', 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
if (srcs.length < 30) throw new Error('expected 30+ game scripts, found ' + srcs.length);

const context = vm.createContext({ console, Math, JSON, URLSearchParams });
context.globalThis = context;
for (const src of srcs) {
  const code = readFileSync(join(root, 'game', src), 'utf8');
  vm.runInContext(code, context, { filename: src });
}
export const TT = context.TT;
if (!TT) throw new Error('TT namespace missing after loading scripts');

let passed = 0;
let failed = 0;
export function check(name, cond, detail) {
  if (cond) { passed++; }
  else { failed++; console.error('FAIL:', name, detail ?? ''); }
}
export function report(suite) {
  console.log(`${suite}: ${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
  return passed;
}
