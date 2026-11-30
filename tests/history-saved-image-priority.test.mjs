import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const window = {};
for (const file of ['history-ai/manifest.js', 'history-ai/gpt-image-manifest.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), { window });
}
const saved = window.JINTAI_AI_IMAGES;
const gpt = window.JINTAI_GPT_IMAGES;
assert.equal(Object.keys(saved).length, 1998);
const overlap = Object.keys(gpt).filter(id => saved[id]);
assert.ok(overlap.length > 0, 'the redraw regression needs an overlapping image');

const homepage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const homepageCode = ['histOriginalInfo', 'histPreview', 'histThumb'].map(name => {
  const code = homepage.match(new RegExp(`^function ${name}\\(id\\)\\{[^\\r\\n]+`, 'm'))?.[0];
  assert.ok(code, `homepage: ${name}`);
  return code;
}).join('\n');
const home = vm.runInNewContext(`${homepageCode}\n({histOriginalInfo,histPreview,histThumb})`, { window });
for (const [id, url] of Object.entries(saved)) {
  assert.equal(home.histOriginalInfo(id), null, `homepage high-resolution switch: ${id}`);
  assert.equal(home.histPreview(id), url, `homepage preview: ${id}`);
  assert.equal(home.histThumb(id), url, `homepage thumbnail: ${id}`);
}

const checked = new Set();
for (const [page, dataFile] of [
  ['history-batch.html', 'history-ai/gallery-data.js'],
  ['history-batch-1001-2000.html', 'history-ai/gallery-data-batch2.js'],
]) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  const rowsWindow = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, dataFile), 'utf8'), { window: rowsWindow });
  const functions = ['gpt', 'previewSrc'].map(name => {
    const code = html.match(new RegExp(`^function ${name}\\(r\\)\\{[^\\r\\n]+`, 'm'))?.[0];
    assert.ok(code, `${page}: ${name}`);
    return code;
  }).join('\n');
  const { gpt: batchGpt, previewSrc } = vm.runInNewContext(`${functions}\n({gpt,previewSrc})`, {
    window,
    histImgSrc: value => /^https?:/.test(value) ? value : `https://raw.githubusercontent.com/aikingtai-ctrl/jintai-history-image-library/main/${value}`,
  });
  for (const row of rowsWindow.HISTORY_BATCH) {
    if (saved[row.id]) {
      assert.equal(batchGpt(row), null, `${page}: redraw selected for ${row.id}`);
      assert.equal(previewSrc(row), saved[row.id], `${page}: ${row.id}`);
      checked.add(row.id);
    } else if (gpt[row.id]) {
      assert.equal(previewSrc(row), gpt[row.id].preview, `${page}: generated-only ${row.id}`);
    }
  }
}
assert.equal(checked.size, 1998);
console.log(`Saved JPEG stayed first for ${checked.size} records, including ${overlap.length} GPT redraw overlaps.`);
