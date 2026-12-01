import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const base = 'https://raw.githubusercontent.com/aikingtai-ctrl/jintai-history-image-library/main/history-ai/qinhan/';
const id = 'HF-20261015-0013';
const original = 'https://github.com/aikingtai-ctrl/jintai-history-image-library/releases/download/qinhan-originals-0001/' + id + '.png';
const manifest = {
  era: '秦汉', target: 8693, count: 1,
  images: { [id]: { preview: base + id + '.jpg', original, sha256: 'a'.repeat(64) } },
};
const requested = [];
const warnings = [];
let renders = 0;
const context = {
  window: {},
  document: { hidden: false, addEventListener() {} },
  list: [{}],
  render() { renders += 1; },
  setInterval() {},
  console: { warn(...args) { warnings.push(args); } },
  async fetch(url) {
    requested.push(url);
    if (url.startsWith(base + 'manifest.json')) return { ok: true, json: async () => manifest };
    return { ok: false, status: 403, json: async () => ({ message: 'API rate limit exceeded' }) };
  },
};
vm.runInNewContext(readFileSync(new URL('../qinhan-live.js', import.meta.url), 'utf8'), context);
await new Promise(setImmediate);

assert.equal(context.window.JINTAI_QINHAN_IMAGES[id]?.original, original);
assert.equal(renders, 1);
assert.equal(warnings.length, 0);
assert.ok(requested.some(url => url.startsWith(base + 'manifest.json')));
assert.ok(requested.every(url => !url.includes('api.github.com')));
console.log('qinhan raw manifest loader: PASS');
