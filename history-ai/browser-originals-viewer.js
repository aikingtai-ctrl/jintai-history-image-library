/* Native-original viewer for the 87,386-entry prompt browser.
 * Preview images are labeled as previews; the original action always opens a
 * PNG URL from a provenance manifest. Missing IDs never receive that action.
 */
(() => {
  'use strict';
  const DIRECT_FILES = [
    'browser-originals-manifest.js', 'gemini-originals-manifest.js', 'three-manifest.js',
    'architecture-gpt-manifest.js', 'architecture-manifest.js',
    'people-manifest.js', 'southern-song-manifest.js',
    'southern-song-gpt-manifest.js', 'minguo-folk16-manifest.js',
    'xiongnu-manifest.js', 'specials-400-manifest.js',
    'shanhaijing-gpt-manifest.js', 'shanhaijing-originals-manifest.js',
    'myth-originals-manifest.js',
    'page26-originals-manifest.js', 'page25-originals-manifest.js', 'page24-originals-manifest.js',
    'page23-originals-manifest.js', 'page22-originals-manifest.js',
    'page21-originals-manifest.js', 'page20-originals-manifest.js',
    'page19-originals-manifest.js', 'qing-manifest.js',
    'gpt-image-manifest.js', 'yuanming-manifest.js',
    'gemini-originals-manifest.js'
  ];
  const MAPS = [
    'JINTAI_QINHAN_IMAGES', 'JINTAI_BROWSER_IMAGES', 'JINTAI_GEMINI_IMAGES', 'JINTAI_THREE_IMAGES',
    'JINTAI_ARCH_GPT_IMAGES', 'JINTAI_ARCH_IMAGES',
    'JINTAI_PEOPLE_IMAGES', 'JINTAI_SHANHAIJING_GPT_IMAGES',
    'JINTAI_SOUTHERN_SONG_IMAGES', 'JINTAI_MINGUO_FOLK16_IMAGES',
    'JINTAI_SPECIAL_IMAGES',
    'JINTAI_SHANHAIJING_IMAGES', 'JINTAI_MYTH_IMAGES',
    'JINTAI_PAGE26_IMAGES', 'JINTAI_PAGE25_IMAGES', 'JINTAI_PAGE24_IMAGES',
    'JINTAI_PAGE23_IMAGES', 'JINTAI_PAGE22_IMAGES',
    'JINTAI_PAGE21_IMAGES', 'JINTAI_PAGE20_IMAGES',
    'JINTAI_PAGE19_IMAGES', 'JINTAI_QING_IMAGES',
    'JINTAI_GPT_IMAGES', 'JINTAI_YUANMING_IMAGES',
    'JINTAI_SONG_IMAGES', 'JINTAI_XIONGNU_IMAGES', 'JINTAI_GEMINI_IMAGES'
  ];
  const DIR_RE = /^[A-Za-z0-9_-]+$/;
  const PNG_RE = /^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\.png$/i;
  const qinhanBase = 'https://raw.githubusercontent.com/aikingtai-ctrl/jintai-history-image-library/main/history-ai/qinhan/';
  const qinhanRelease = 'https://github.com/aikingtai-ctrl/jintai-history-image-library/releases/download/';
  const style = document.createElement('style');
  style.textContent = `
    .jt-original-preview{display:block;max-width:100%;max-height:280px;object-fit:contain;border-radius:7px;background:#f7f5f0}
    /* Browser original open triangle, v1 */
    .jt-original-frame{position:relative;display:inline-block;max-width:100%;min-width:36px;min-height:36px;line-height:0;background:#f7f5f0;border-radius:7px}
    .jt-original-frame .jt-original-preview{display:block}
    .jt-original-open{position:absolute;right:10px;bottom:10px;z-index:2;width:26px;height:26px;display:grid;place-items:center;padding:0;border:0;border-radius:6px;background:rgba(12,25,21,.82);color:#fff;cursor:pointer;text-decoration:none}
    .jt-original-open::after{content:"";width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent;border-left:7px solid currentColor;transform:translateX(1px)}
    .jt-original-open:hover,.jt-original-open:focus-visible{background:rgba(12,25,21,.96)}
    .jt-original-tools{display:flex;gap:10px;align-items:center;flex-wrap:wrap;color:#59645e;font-size:12.5pt}
    .jt-original-tools button,.jt-original-tools a{font:inherit;cursor:pointer;border:1px solid #176148;color:#176148;background:#fff;border-radius:7px;padding:5px 10px;text-decoration:none}
    .jt-original-tools button:hover,.jt-original-tools a:hover{background:#e6f1ec}
    .jt-original-missing{color:#756b5e;font-size:12.5pt}
    .jt-modal-original{display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap;border:1px solid #e2ded3;padding:10px;border-radius:9px;margin:8px 0 14px}
    .jt-modal-original img{max-width:220px;max-height:180px;object-fit:contain;border-radius:5px;background:#f7f5f0}
  `;
  document.head.appendChild(style);

  let tunnelPromise;
  function galleryBase() {
    if (location.hostname.endsWith('.trycloudflare.com') ||
        (location.port === '18890' && ['127.0.0.1', 'localhost', '172.16.0.32'].includes(location.hostname))) {
      return Promise.resolve(location.origin);
    }
    if (!tunnelPromise) {
      tunnelPromise = fetch('https://aikingtai-ctrl.github.io/jintai-domestic-portal/tunnel.json?t=' + Date.now(), {cache:'no-store'})
        .then(r => { if (!r.ok) throw Error('原图网关不可用'); return r.json(); })
        .then(data => {
          if (!/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/i.test(data.tunnel_url || '')) throw Error('原图网关地址无效');
          return data.tunnel_url;
        });
    }
    return tunnelPromise;
  }

  function isMetadataHeld(id) {
    return window.JINTAI_GPT_2000_CORRECTIONS?.[id]?.action === 'metadata_hold';
  }
  function validOriginalPngInfo(info) {
    if (!info || !/^[a-f0-9]{64}$/i.test(info.sha256 || '')) return false;
    const trustedPngUrl = /^https:\/\/raw\.githubusercontent\.com\//i.test(info.original || '') ||
      /^https:\/\/[a-z0-9-]+\.trycloudflare\.com\//i.test(info.original || '') ||
      /^https:\/\/aikingtai-ctrl\.github\.io\/jintai-history-image-library\/history-ai\/page21-museum-originals\//i.test(info.original || '');
    return (trustedPngUrl && /\.png(?:[?#]|$)/i.test(info.original || '')) ||
      (DIR_RE.test(info.original_dir || '') && PNG_RE.test(info.filename || ''));
  }
  function validQinhanOriginalInfo(id, info) {
    if (!info || !/^[A-Z0-9-]+$/.test(id) || !/^[a-f0-9]{64}$/i.test(info.sha256 || '')) return false;
    const filename = id + '.png';
    const releasePath = info.original?.startsWith(qinhanRelease) ? info.original.slice(qinhanRelease.length) : '';
    const trustedOriginal = info.original === qinhanBase + filename ||
      (/^qinhan-originals-\d{4}\/[A-Z0-9-]+\.png$/.test(releasePath) && releasePath.endsWith('/' + filename));
    return info.filename === filename &&
      info.preview === qinhanBase + id + '-' + info.sha256.slice(0, 12) + '.jpg' && trustedOriginal;
  }
  function originalInfo(id) {
    if (isMetadataHeld(id)) return null;
    const selectedSha = window.JINTAI_GPT_2000_SELECTED_EXTERNAL_SHA?.[id];
    const arch = window.JINTAI_ARCH_GPT_IMAGES?.[id];
    if (!selectedSha && validOriginalPngInfo(arch)) return arch;
    const gpt = window.JINTAI_GPT_IMAGES?.[id];
    if (validOriginalPngInfo(gpt)) return gpt;
    if (selectedSha) {
      for (const candidate of [
        window.JINTAI_BROWSER_IMAGES?.[id],
        window.JINTAI_PEOPLE_IMAGES?.[id],
        window.JINTAI_ARCH_GPT_IMAGES?.[id]
      ]) {
        if (candidate?.sha256 === selectedSha && validOriginalPngInfo(candidate)) return candidate;
      }
      return null;
    }
    for (const name of MAPS) {
      if (name === 'JINTAI_XIONGNU_IMAGES' && window.JINTAI_XIONGNU_VISUAL_ACCEPTED !== true) continue;
      const info = window[name]?.[id];
      if (name === 'JINTAI_QINHAN_IMAGES') { if (validQinhanOriginalInfo(id, info)) return info; continue; }
      if (validOriginalPngInfo(info)) return info;
    }
    return null;
  }

  function museumJpegInfo(id) {
    if (isMetadataHeld(id)) return null;
    for (const name of MAPS) {
      const info = window[name]?.[id];
      if (info?.method === 'museum_open_access_original' &&
          /^[a-f0-9]{64}$/i.test(info.sha256 || '') &&
          (/^https:\/\/raw\.githubusercontent\.com\//i.test(info.original || '') ||
           /^https:\/\/aikingtai-ctrl\.github\.io\/jintai-history-image-library\/history-ai\/page22-museum-originals\/[A-Za-z0-9-]+\.jpe?g(?:[?#]|$)/i.test(info.original || '')) &&
          /\.jpe?g(?:[?#]|$)/i.test(info.original)) return info;
    }
    return null;
  }
  function versionedGalleryUrl(base, route, info, filename) {
    const digest = info?.sha256 || '';
    const version = /^[a-f0-9]{64}$/i.test(digest) ? '?v=' + digest : '';
    return base + '/' + route + '/' + encodeURIComponent(info.original_dir) + '/' + encodeURIComponent(filename) + version;
  }
  async function originalUrl(info) {
    if (info.original) return info.original;
    return versionedGalleryUrl(await galleryBase(), 'original-pngs', info, info.filename);
  }
  async function previewUrl(info) {
    if (info.preview && /^https:\/\//i.test(info.preview)) return info.preview;
    if (info.preview && /^data:image\//i.test(info.preview)) return info.preview;
    if (info.preview_filename && DIR_RE.test(info.original_dir || '')) {
      return versionedGalleryUrl(await galleryBase(), 'gallery-previews', info, info.preview_filename);
    }
    return '';
  }
  function openOriginal(event, id) {
    event.stopPropagation();
    const info = originalInfo(id);
    if (!info) return;
    const tab = window.open('about:blank', '_blank');
    if (!tab) return;
    tab.opener = null;
    tab.document.body.textContent = '正在打开原生 PNG…';
    originalUrl(info).then(url => tab.location.replace(url))
      .catch(() => { tab.document.body.textContent = '原图入口暂不可用，请稍后重试。'; });
  }
  window.browserOriginalInfo = originalInfo;
  window.browserOriginalUrl = originalUrl;

  function addPreview(container, info, alt) {
    const frame = document.createElement('div');
    frame.className = 'jt-original-frame';
    const image = document.createElement('img');
    image.className = 'jt-original-preview';
    image.loading = 'lazy';
    image.alt = alt + '的网页预览图';
    image.onerror = () => { image.hidden = true; };
    previewUrl(info).then(url => { if (url) image.src = url; else image.hidden = true; })
      .catch(() => { image.hidden = true; });
    frame.appendChild(image);
    container.appendChild(frame);
  }
  function originalActionLabel(info, groupMain) {
    if (groupMain) return '查看十态组主图原生 PNG';
    if (info.method === 'museum_open_access_original') {
      if (info.original && info.original === info.source_image && info.original_sha256 === info.sha256) return '查看馆藏原图';
      return /\.jpe?g$/i.test(info.filename || '') ? '查看馆藏 JPEG 浏览版' : '查看馆藏 PNG 版';
    }
    if (/\bGPT[\s-]*Image\b/i.test([info.source, info.model].filter(Boolean).join(' '))) return '查看 GPT Image 原生图';
    return '查看或下载原图 PNG';
  }
  function addControls(container, id, info) {
    const line = document.createElement('div');
    line.className = 'jt-original-tools';
    const groupMain = info.coverage_scope === 'group_main_only_not_all_ten_variants';
    const label = document.createElement('span');
    label.textContent = (groupMain ? '十态组主图预览 · 原生 PNG ' : '网页预览 · 原生 PNG ') + (info.width || '?') + '×' + (info.height || '?');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'jt-original-open';
    const actionLabel = originalActionLabel(info, groupMain);
    button.setAttribute('aria-label', actionLabel);
    button.title = actionLabel;
    button.addEventListener('click', event => openOriginal(event, id));
    container.querySelector('.jt-original-frame').appendChild(button);
    line.appendChild(label);
    container.appendChild(line);
  }
  function addMuseumControls(container, info) {
    const line = document.createElement('div');
    line.className = 'jt-original-tools';
    const label = document.createElement('span');
    label.textContent = '馆藏高清 JPEG 浏览版 · ' + (info.width || '?') + '×' + (info.height || '?');
    const view = document.createElement('a');
    view.className = 'jt-original-open';
    view.href = info.original;
    view.target = '_blank';
    view.rel = 'noopener';
    view.setAttribute('aria-label', '查看 JPEG 浏览版');
    view.title = '查看 JPEG 浏览版';
    container.querySelector('.jt-original-frame').appendChild(view);
    line.appendChild(label);
    if (/^https:\/\/(?:www\.)?clevelandart\.org\/art\//i.test(info.source || '')) {
      const source = document.createElement('a');
      source.href = info.source;
      source.target = '_blank';
      source.rel = 'noopener';
      source.textContent = '查看馆藏原件来源';
      line.appendChild(source);
    }
    container.appendChild(line);
  }

  function updateCards() {
    if (typeof filtered === 'undefined' || typeof state === 'undefined') return;
    const slice = filtered.slice((state.page - 1) * PAGE, state.page * PAGE);
    document.querySelectorAll('#grid .card').forEach((card, i) => {
      const row = slice[i];
      if (!row) return;
      const info = originalInfo(row.id);
      const block = document.createElement('div');
      block.className = 'jt-card-original';
      block.addEventListener('click', event => event.stopPropagation());
      if (info) {
        addPreview(block, info, row.title);
        addControls(block, row.id, info);
      } else if (museumJpegInfo(row.id)) {
        const museum = museumJpegInfo(row.id);
        block.classList.add('jt-original-museum');
        addPreview(block, museum, row.title);
        addMuseumControls(block, museum);
      } else {
        const missing = document.createElement('span');
        missing.className = 'jt-original-missing';
        missing.textContent = isMetadataHeld(row.id) ? '旧版主图暂缓展示' : '主图未生成';
        block.appendChild(missing);
      }
      const desc = card.querySelector('.desc');
      card.insertBefore(block, desc);
    });
  }
  function updateModal() {
    const body = document.querySelector('#modal .modal-body');
    if (!body || typeof curItem === 'undefined' || !curItem) return;
    body.querySelector('.jt-modal-original')?.remove();
    const info = originalInfo(curItem.id);
    const block = document.createElement('div');
    block.className = 'jt-modal-original';
    if (info) {
      addPreview(block, info, curItem.title);
      addControls(block, curItem.id, info);
    } else if (museumJpegInfo(curItem.id)) {
      const museum = museumJpegInfo(curItem.id);
      block.classList.add('jt-original-museum');
      addPreview(block, museum, curItem.title);
      addMuseumControls(block, museum);
    } else {
      block.textContent = isMetadataHeld(curItem.id) ? '旧版主图暂缓展示，待来源与图片验收。' : '该条目尚无已验收的主图 PNG。';
    }
    body.insertBefore(block, document.getElementById('mTabs'));
  }

  const priorRender = render;
  render = function() { priorRender(); updateCards(); };
  const priorOpenModal = openModal;
  openModal = async function(i) { await priorOpenModal(i); updateModal(); };
  updateCards();

  function loadManifest(file) {
    const script = document.createElement('script');
    script.src = 'history-ai/' + file + '?t=' + Date.now();
    script.onload = () => {
      if (file === 'southern-song-manifest.js' || file === 'southern-song-gpt-manifest.js') {
        const incoming = window.JINTAI_SOUTHERN_SONG_IMAGES || {};
        const merged = window.__JT_BROWSER_SONG_IMAGES || {};
        const ranks = window.__JT_BROWSER_SONG_RANKS || {};
        const rank = file === 'southern-song-gpt-manifest.js' ? 2 : 1;
        for (const [id, info] of Object.entries(incoming)) {
          if ((ranks[id] || 0) <= rank) { merged[id] = info; ranks[id] = rank; }
        }
        window.__JT_BROWSER_SONG_IMAGES = merged;
        window.__JT_BROWSER_SONG_RANKS = ranks;
        window.JINTAI_SOUTHERN_SONG_IMAGES = merged;
      }
      if (typeof render === 'function') render();
      if (document.querySelector('#modal.open')) updateModal();
    };
    const tunnelFallback = () => {
      galleryBase().then(base => {
        const fallback = document.createElement('script');
        fallback.src = base + '/jintai-history-image-library/history-ai/' + encodeURIComponent(file) + '?t=' + Date.now();
        fallback.onload = script.onload;
        document.head.appendChild(fallback);
      }).catch(() => {});
    };
    script.onerror = () => {
      if (file !== 'qing-manifest.js') { tunnelFallback(); return; }
      const raw = document.createElement('script');
      raw.src = 'https://raw.githubusercontent.com/aikingtai-ctrl/jintai-history-image-library/main/history-ai/qing-manifest.js?t=' + Date.now();
      raw.onload = script.onload;
      raw.onerror = tunnelFallback;
      document.head.appendChild(raw);
    };
    if (file === 'southern-song-gpt-manifest.js') {
      // Accepted complete snapshot first; live may add newer accepted IDs afterward.
      script.src = 'https://aikingtai-ctrl.github.io/jintai-history-image-library/history-ai/southern-song-gpt-manifest.js?v=beb806c641ec1efbe2fdc74ce2012b7a146388041cac05a76efe329777385a4b';
      const loadLive = () => galleryBase().then(base => {
        const live = document.createElement('script');
        live.src = base + '/jintai-history-image-library/history-ai/' + encodeURIComponent(file) + '?t=' + Date.now();
        live.onload = script.onload;
        document.head.appendChild(live);
      }).catch(() => {});
      script.onerror = loadLive;
      script.addEventListener('load', loadLive, {once:true});
      document.head.appendChild(script);
    } else if (file === 'myth-originals-manifest.js') {
      galleryBase().then(base => {
        const live = document.createElement('script');
        live.src = base + '/jintai-history-image-library/history-ai/' + encodeURIComponent(file) + '?t=' + Date.now();
        live.onload = script.onload;
        live.onerror = () => document.head.appendChild(script);
        document.head.appendChild(live);
      }).catch(() => document.head.appendChild(script));
    } else {
      document.head.appendChild(script);
    }
  }
  DIRECT_FILES.filter(file => file !== 'xiongnu-manifest.js' ||
    window.JINTAI_XIONGNU_VISUAL_ACCEPTED === true).forEach(loadManifest);

  // The homepage uses this live, validated Qinhan PNG map before older maps.
  let qinhanLoading = false;
  async function syncQinhanImages() {
    if (qinhanLoading || document.hidden) return;
    qinhanLoading = true;
    try {
      const response = await fetch(qinhanBase + 'manifest.json?t=' + Date.now(), {cache:'no-store'});
      if (!response.ok) throw Error('Qinhan manifest unavailable');
      const data = await response.json();
      if (data.era !== '秦汉' || data.target !== 8693 || !data.images) throw Error('Invalid Qinhan manifest');
      const images = Object.create(null);
      for (const [id, info] of Object.entries(data.images)) {
        if (!/^[A-Z0-9-]+$/.test(id) || !info.preview?.startsWith(qinhanBase) ||
            !info.preview.endsWith('.jpg') ||
            !(info.original?.startsWith(qinhanBase) || info.original?.startsWith(qinhanRelease)) ||
            !info.original.endsWith('.png') || !validQinhanOriginalInfo(id, info)) continue;
        images[id] = info;
      }
      if (Object.keys(images).length !== data.count) throw Error('Qinhan count mismatch');
      const current = window.JINTAI_QINHAN_IMAGES || {};
      if (Object.keys(current).length === data.count && Object.entries(images).every(([id, info]) =>
        current[id]?.sha256 === info.sha256 && current[id]?.preview === info.preview && current[id]?.original === info.original)) return;
      window.JINTAI_QINHAN_IMAGES = images;
      render();
      if (document.querySelector('#modal.open')) updateModal();
    } catch (error) { console.warn('秦汉原图清单暂不可用', error); }
    finally { qinhanLoading = false; }
  }
  syncQinhanImages();
  setInterval(syncQinhanImages, 90000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncQinhanImages(); });

  fetch('https://raw.githubusercontent.com/aikingtai-ctrl/jintai-history-image-library/codex/song-originals-png-20261123/manifest.json', {cache:'no-store'})
    .then(r => { if (!r.ok) throw Error('Song manifest unavailable'); return r.json(); })
    .then(data => {
      if (data.era !== '宋辽金西夏' || data.target !== 11163 || !data.images) throw Error('Song manifest invalid');
      window.JINTAI_SONG_IMAGES = data.images;
      render();
    }).catch(() => {});
})();
