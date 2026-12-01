import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const base = 'https://raw.githubusercontent.com/aikingtai-ctrl/jintai-history-image-library/';
const branch = base + 'codex/song-originals-png-20261123/';
const fallbackSha = '340ae3e6fb2a85a12577dff03d9e6aaf707dded2';
const id = 'HF-20261015-0063';
const start = html.indexOf(`  const base='${branch}';`);
assert(start >= 0, 'Song loader missing');
const open = html.lastIndexOf('<script>', start);
const close = html.indexOf('</script>', start);
const source = html.slice(open + '<script>'.length, close);
const manifest = {
  era: '宋辽金西夏', target: 11163, revision: '1812-ea3b48caf394',
  images: { [id]: { preview: branch + 'previews/' + id + '.jpg',
                   original: branch + 'images/' + id + '.png', sha256: 'a'.repeat(64) } },
};

async function scenario(apiSha) {
  const requested = [];
  let interval;
  let now = 100000;
  const context = {
    window: {}, document: { hidden: false, addEventListener() {} },
    list: [{}], render() {}, setInterval(fn) { interval = fn; },
    Date: { now: () => now }, console: { warn() {} },
    async fetch(url) {
      requested.push(url);
      if (url.includes('api.github.com')) return apiSha
        ? { ok: true, json: async () => ({ object: { sha: apiSha } }) }
        : { ok: false, status: 403, json: async () => ({ message: 'API rate limit exceeded' }) };
      return { ok: true, json: async () => manifest };
    },
  };
  vm.runInNewContext(source, context);
  await new Promise(setImmediate);
  const pinned = base + (apiSha || fallbackSha) + '/';
  assert.equal(context.window.JINTAI_SONG_IMAGES[id]?.original, pinned + 'images/' + id + '.png');
  assert.equal(context.window.JINTAI_SONG_IMAGES[id]?.preview, pinned + 'previews/' + id + '.jpg');
  assert.ok(requested.includes(pinned + 'manifest.json'));
  assert.ok(!requested.includes(branch + 'manifest.json'));
  if (apiSha) {
    const before = requested.length;
    apiSha = null;
    now += 90000;
    interval();
    await new Promise(setImmediate);
    assert.equal(context.window.JINTAI_SONG_IMAGES[id]?.original, pinned + 'images/' + id + '.png');
    assert.equal(requested.length, before + 1, 'API failure must not reload an older fallback manifest');
  }
}

await scenario(null);
await scenario('b'.repeat(40));
console.log('Song immutable fallback: PASS');
