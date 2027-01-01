const $ = (id) => document.getElementById(id);

const state = {
  index: null,
  lang: 'ru',
  cat: null,
  role: 'all',
  q: '',
  langData: null,
  loading: false,
  cache: new Map(),
  deploy: null, // { audioBase } when hosted (audio streamed from packed chunks)
  audioMaps: new Map(), // voice code -> { "cat/file.ogg": [chunk, offset, length] }
  blobCache: new Map(), // audio path -> object URL
};

const view = { items: [] };

const player = {
  itemIdx: -1,
  item: null,
  vi: -1,
  queue: false,
  blobUrl: null,
};

const audio = $('audio');

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function plural(n, one, few, many) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
  return many;
}

function fmtNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function fmtDur(ms) {
  const totalSec = Math.max(0, ms / 1000);
  if (totalSec < 60) {
    const v = totalSec.toFixed(1);
    return `${v.replace('.', ',')} с`;
  }
  const m = Math.floor(totalSec / 60);
  const s = Math.round(totalSec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function fmtClock(sec) {
  if (!isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (t.hidden = true), 1600);
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function queryTokens() {
  return state.q
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function highlight(text, tokens) {
  let html = esc(text);
  if (!tokens.length) return html;
  const parts = [...new Set(tokens.map((t) => esc(t)))].sort((a, b) => b.length - a.length);
  try {
    const re = new RegExp('(' + parts.map(escapeRegExp).join('|') + ')', 'gi');
    html = html.replace(re, '<mark>$1</mark>');
  } catch (_) {
    /* ignore bad regex */
  }
  return html;
}

function allVoices() {
  return state.index.nations.flatMap((n) => n.voices.map((v) => ({ ...v, nationId: n.id, nationName: n.name })));
}

function langIndexEntry(code) {
  for (const n of state.index.nations) {
    const v = n.voices.find((x) => x.code === code);
    if (v) return v;
  }
  return null;
}

function currentCatIndex() {
  const entry = langIndexEntry(state.lang);
  return entry ? entry.cats.find((c) => c.id === state.cat) : null;
}

/* ------------------------------------------------------------------ data */

async function loadLang(code) {
  if (state.cache.has(code)) return state.cache.get(code);
  const res = await fetch(`data/lang_${code}.json`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  state.cache.set(code, data);
  return data;
}

async function loadDeployConfig() {
  try {
    const res = await fetch('data/deploy.json', { cache: 'no-store' });
    if (!res.ok) return null;
    const cfg = await res.json();
    return cfg && cfg.audioBase ? cfg : null;
  } catch (_) {
    return null;
  }
}

// Load the per-voice offset maps for every audio path used by the given catalog
// (own voice plus inherited categories such as English radio for the USA).
async function ensureAudioMaps(data) {
  if (!state.deploy) return;
  const codes = new Set();
  for (const c of Object.values(data.cats || {})) {
    for (const it of c.items) {
      for (const v of it.variants) {
        const m = /^audio\/([a-z_]+)\//.exec(v[1]);
        if (m) codes.add(m[1]);
      }
    }
  }
  await Promise.all(
    [...codes].map(async (code) => {
      if (state.audioMaps.has(code)) return;
      const res = await fetch(`data/audio_${code}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} (audio_${code}.json)`);
      state.audioMaps.set(code, await res.json());
    }),
  );
}

function cacheBlob(path, url) {
  if (state.blobCache.has(path)) {
    const old = state.blobCache.get(path);
    state.blobCache.delete(path);
    if (old !== player.blobUrl) URL.revokeObjectURL(old);
  }
  state.blobCache.set(path, url);
  while (state.blobCache.size > 80) {
    let evicted = false;
    for (const [k, u] of state.blobCache) {
      if (u === player.blobUrl) continue;
      state.blobCache.delete(k);
      URL.revokeObjectURL(u);
      evicted = true;
      break;
    }
    if (!evicted) break;
  }
}

async function resolveAudioUrl(path) {
  if (!state.deploy) return path; // local mode: plain static files next to the site
  if (state.blobCache.has(path)) {
    const u = state.blobCache.get(path);
    state.blobCache.delete(path);
    state.blobCache.set(path, u);
    return u;
  }
  const m = /^audio\/([a-z_]+)\/(.+)$/.exec(path);
  if (!m) throw new Error('неизвестный путь ' + path);
  const map = state.audioMaps.get(m[1]);
  const ent = map && map[m[2]];
  if (!ent) throw new Error('нет в аудио-манифесте: ' + path);
  const [chunk, off, len] = ent;
  const chunkName = `audio-${String(chunk).padStart(3, '0')}.bin`;
  const url = `${state.deploy.audioBase.replace(/\/+$/, '')}/${chunkName}`;
  const res = await fetch(url, { headers: { Range: `bytes=${off}-${off + len - 1}` } });
  let bytes;
  if (res.status === 206) {
    bytes = await res.arrayBuffer();
  } else if (res.status === 200) {
    // Host ignored Range: slice the requested file out of the full chunk.
    const full = await res.arrayBuffer();
    bytes = full.slice(off, off + len);
  } else {
    throw new Error('HTTP ' + res.status);
  }
  if (bytes.byteLength !== len) throw new Error(`размер не совпал (${bytes.byteLength} вместо ${len})`);
  const blobUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/ogg' }));
  cacheBlob(path, blobUrl);
  return blobUrl;
}

function readHash() {
  const raw = location.hash.replace(/^#/, '');
  const p = new URLSearchParams(raw);
  const out = {};
  if (p.get('lang')) out.lang = p.get('lang');
  if (p.get('cat')) out.cat = p.get('cat');
  if (p.get('role')) out.role = p.get('role');
  if (p.get('q')) out.q = p.get('q');
  return out;
}

function writeHash() {
  const p = new URLSearchParams();
  p.set('lang', state.lang);
  if (state.cat) p.set('cat', state.cat);
  if (state.role && state.role !== 'all') p.set('role', state.role);
  if (state.q) p.set('q', state.q);
  history.replaceState(null, '', '#' + p.toString());
}

/* --------------------------------------------------------------- rendering */

function renderLangSelect() {
  const sel = $('lang');
  sel.innerHTML = state.index.nations
    .map((n) => {
      const opts = n.voices
        .map(
          (v) =>
            `<option value="${esc(v.code)}">${esc(v.name)}${v.subtree ? ' — подветка' : ''}${
              v.alt ? ' (альт.)' : ''
            } — ${fmtNum(v.items)} фраз · ${fmtNum(v.variants)} аудио</option>`,
        )
        .join('');
      return `<optgroup label="${esc(n.name)}">${opts}</optgroup>`;
    })
    .join('');
  sel.value = state.lang;
}

function renderTabs() {
  const entry = langIndexEntry(state.lang);
  const available = new Map((entry?.cats || []).map((c) => [c.id, c]));
  $('tabs').innerHTML = state.index.categories
    .map((c) => {
      const info = available.get(c.id);
      const disabled = !info;
      return `<button class="tab${c.id === state.cat ? ' active' : ''}" data-cat="${esc(c.id)}" ${
        disabled ? 'disabled' : ''
      }>${esc(c.name)}${
        info ? `<span class="cnt">${fmtNum(info.items)}</span>` : '<span class="cnt">нет</span>'
      }</button>`;
    })
    .join('');
}

function renderRoles() {
  const catInfo = currentCatIndex();
  const roles = catInfo?.roles || [];
  const el = $('roles');
  if (!roles.length) {
    el.innerHTML = '';
    el.hidden = true;
    return;
  }
  el.hidden = false;
  const total = catInfo.items;
  el.innerHTML =
    `<button class="chip${state.role === 'all' ? ' active' : ''}" data-role="all">Все<span class="cnt">${fmtNum(
      total,
    )}</span></button>` +
    roles
      .map(
        (r) =>
          `<button class="chip${state.role === r.id ? ' active' : ''}" data-role="${esc(r.id)}">${esc(
            r.name,
          )}<span class="cnt">${fmtNum(r.count)}</span></button>`,
      )
      .join('');
}

function filterItems() {
  const cat = state.langData?.cats?.[state.cat];
  if (!cat) return [];
  const tokens = queryTokens();
  return cat.items.filter((it) => {
    if (state.role !== 'all' && it.role !== state.role) return false;
    if (!tokens.length) return true;
    const hay = (it.label + ' ' + it.key + ' ' + (it.search || '')).toLowerCase();
    return tokens.every((t) => hay.includes(t));
  });
}

function renderList() {
  const listEl = $('list');
  if (state.loading || !state.langData) {
    listEl.innerHTML = `<div class="empty">Загрузка каталога…</div>`;
    $('meta').textContent = '';
    return;
  }
  const cat = state.langData.cats?.[state.cat];
  const totalItems = cat ? cat.items.length : 0;
  view.items = filterItems();
  const tokens = queryTokens();
  const shownVariants = view.items.reduce((a, it) => a + it.variants.length, 0);
  const totalVariants = cat ? cat.items.reduce((a, it) => a + it.variants.length, 0) : 0;
  $('meta').innerHTML = `Показано <b>${fmtNum(view.items.length)}</b> из <b>${fmtNum(
    totalItems,
  )}</b> ${plural(totalItems, 'фразы', 'фраз', 'фраз')} · <b>${fmtNum(
    shownVariants,
  )}</b> из <b>${fmtNum(totalVariants)}</b> ${plural(totalVariants, 'аудиофайла', 'аудиофайлов', 'аудиофайлов')}`;

  if (!view.items.length) {
    listEl.innerHTML = `<div class="empty"><b>Ничего не найдено</b>Попробуйте изменить запрос или сбросить фильтры. Можно искать и по-русски, и по-английски, и транслитом (например, «ogon»).</div>`;
    return;
  }

  const html = view.items
    .map((it, idx) => {
      const rolePrefix = it.label.includes(': ') ? it.label.slice(0, it.label.indexOf(': ') + 1) : '';
      const rest = rolePrefix ? it.label.slice(rolePrefix.length + 1) : it.label;
      const labelHtml = (rolePrefix ? `<span class="role">${highlight(rolePrefix, tokens)}</span> ` : '') + highlight(rest, tokens);
      const n = it.variants.length;
      const buttons = it.variants
        .map((v, i) => {
          const tag = v[4] ? `<span class="tag">${esc(v[4])}</span>` : '';
          return `<button class="vbtn" data-i="${i}" title="${esc(v[0])}"><span class="ico">▶</span><span class="num">${i + 1}</span><span class="dur">${fmtDur(
            v[2],
          )}</span>${tag}</button>`;
        })
        .join('');
      return `<article class="card" data-idx="${idx}">
  <div class="card-head">
    <div class="card-title">
      <div class="card-label">${labelHtml}</div>
      <div class="card-key" title="Нажмите, чтобы скопировать ключ">${highlight(it.key, tokens)}</div>
    </div>
    <div class="card-actions">
      <span class="badge" title="Количество аудиовариантов">${n} ${plural(n, 'дубль', 'дубля', 'дублей')}</span>
      <button class="play-all" title="Проиграть все варианты подряд">▶ Все</button>
    </div>
  </div>
  <div class="variants">${buttons}</div>
</article>`;
    })
    .join('');
  listEl.innerHTML = html;
  restorePlayingHighlight();
}

function renderAll() {
  renderTabs();
  renderRoles();
  renderList();
}

/* ----------------------------------------------------------------- player */

function currentVariant() {
  if (!player.item) return null;
  return player.item.variants[player.vi] || null;
}

function updatePlayerUI() {
  const v = currentVariant();
  if (!v) return;
  $('player').hidden = false;
  $('p-label').textContent = player.item.label;
  $('p-key').textContent = v[0];
  $('p-dl').href = player.blobUrl || v[1];
  $('p-dl').download = v[0] + '.ogg';
  const n = player.item.variants.length;
  $('p-prev').disabled = player.vi <= 0;
  $('p-next').disabled = player.vi >= n - 1;
  $('p-dur').textContent = fmtClock(v[2] / 1000);
  $('p-cur').textContent = '0:00';
  $('p-fill').style.width = '0%';
  $('p-play').textContent = audio.paused ? '▶' : '⏸';
  restorePlayingHighlight();
}

function restorePlayingHighlight() {
  document.querySelectorAll('.card.current').forEach((el) => el.classList.remove('current'));
  document.querySelectorAll('.vbtn.active').forEach((el) => el.classList.remove('active'));
  if (player.itemIdx < 0 || !player.item) return;
  const card = document.querySelector(`.card[data-idx="${player.itemIdx}"]`);
  if (!card) return;
  card.classList.add('current');
  const btn = card.querySelector(`.vbtn[data-i="${player.vi}"]`);
  if (btn) btn.classList.add('active');
}

async function playVariant(itemIdx, vi, queue) {
  const item = view.items[itemIdx];
  if (!item) return;
  const v = item.variants[vi];
  if (!v) return;
  player.itemIdx = itemIdx;
  player.item = item;
  player.vi = vi;
  player.queue = !!queue;
  audio.pause();
  let src;
  try {
    src = await resolveAudioUrl(v[1]);
  } catch (e) {
    toast('Не удалось загрузить аудио: ' + e.message);
    return;
  }
  // The user may have clicked another phrase while the file was loading.
  if (player.item !== item || player.vi !== vi) return;
  player.blobUrl = src;
  audio.src = src;
  audio.playbackRate = parseFloat($('p-speed').value) || 1;
  const p = audio.play();
  updatePlayerUI();
  if (p && p.catch) p.catch((e) => toast('Не удалось воспроизвести файл: ' + e.message));
}

function stopPlayer() {
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  player.itemIdx = -1;
  player.item = null;
  player.vi = -1;
  player.queue = false;
  player.blobUrl = null;
  $('player').hidden = true;
  document.querySelectorAll('.card.current').forEach((el) => el.classList.remove('current'));
  document.querySelectorAll('.vbtn.active').forEach((el) => el.classList.remove('active'));
}

function wirePlayer() {
  $('p-play').addEventListener('click', () => {
    if (!player.item) return;
    if (audio.paused) {
      if (!audio.src) playVariant(player.itemIdx, player.vi, player.queue);
      else audio.play().catch((e) => toast('Ошибка: ' + e.message));
    } else {
      audio.pause();
    }
  });
  $('p-prev').addEventListener('click', () => {
    if (player.item && player.vi > 0) playVariant(player.itemIdx, player.vi - 1, player.queue);
  });
  $('p-next').addEventListener('click', () => {
    if (player.item && player.vi < player.item.variants.length - 1)
      playVariant(player.itemIdx, player.vi + 1, player.queue);
  });
  $('p-close').addEventListener('click', stopPlayer);
  $('p-speed').addEventListener('change', () => {
    audio.playbackRate = parseFloat($('p-speed').value) || 1;
  });
  $('p-bar').addEventListener('click', (e) => {
    const v = currentVariant();
    if (!v) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : v[2] / 1000;
    audio.currentTime = ratio * dur;
  });

  audio.addEventListener('play', () => {
    $('p-play').textContent = '⏸';
    restorePlayingHighlight();
  });
  audio.addEventListener('pause', () => {
    $('p-play').textContent = '▶';
  });
  audio.addEventListener('loadedmetadata', () => {
    if (isFinite(audio.duration) && audio.duration > 0) $('p-dur').textContent = fmtClock(audio.duration);
  });
  audio.addEventListener('timeupdate', () => {
    const v = currentVariant();
    if (!v) return;
    const dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : v[2] / 1000;
    $('p-cur').textContent = fmtClock(audio.currentTime);
    $('p-fill').style.width = `${Math.min(100, (audio.currentTime / dur) * 100)}%`;
  });
  audio.addEventListener('ended', () => {
    $('p-fill').style.width = '100%';
    if (player.queue && player.item && player.vi < player.item.variants.length - 1) {
      playVariant(player.itemIdx, player.vi + 1, true);
    } else {
      $('p-play').textContent = '▶';
    }
  });
  audio.addEventListener('error', () => {
    if (audio.getAttribute('src')) toast('Аудиофайл не найден или не читается');
  });
}

/* ----------------------------------------------------------------- events */

function wireList() {
  $('list').addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const idx = parseInt(card.dataset.idx, 10);
    const item = view.items[idx];
    if (!item) return;
    const keyEl = e.target.closest('.card-key');
    if (keyEl) {
      const key = item.key;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(key).then(
          () => toast('Ключ скопирован: ' + key),
          () => toast('Не удалось скопировать'),
        );
      }
      return;
    }
    const allBtn = e.target.closest('.play-all');
    if (allBtn) {
      playVariant(idx, 0, true);
      return;
    }
    const vbtn = e.target.closest('.vbtn');
    if (vbtn) {
      const vi = parseInt(vbtn.dataset.i, 10);
      playVariant(idx, vi, false);
    }
  });
}

function wireControls() {
  $('lang').addEventListener('change', async (e) => {
    await switchLang(e.target.value, null);
  });
  $('tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn || btn.disabled) return;
    const cat = btn.dataset.cat;
    if (cat === state.cat) return;
    state.cat = cat;
    state.role = 'all';
    renderAll();
    writeHash();
  });
  $('roles').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.role = chip.dataset.role;
    renderRoles();
    renderList();
    writeHash();
  });
  let timer = null;
  $('search').addEventListener('input', (e) => {
    clearTimeout(timer);
    const val = e.target.value;
    timer = setTimeout(() => {
      state.q = val.trim();
      renderList();
      writeHash();
    }, 120);
  });
  $('clear').addEventListener('click', () => {
    state.q = '';
    state.role = 'all';
    $('search').value = '';
    renderRoles();
    renderList();
    writeHash();
  });
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.code === 'Space' && player.item) {
      e.preventDefault();
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    }
  });
}

/* ------------------------------------------------------------------- init */

async function switchLang(code, wantedCat) {
  if (!langIndexEntry(code)) return;
  state.lang = code;
  state.loading = true;
  state.langData = null;
  renderTabs();
  renderRoles();
  renderList();
  try {
    const data = await loadLang(code);
    if (state.deploy) {
      try {
        await ensureAudioMaps(data);
      } catch (e) {
        toast('Аудио-манифест недоступен: ' + e.message);
      }
    }
    state.langData = data;
    state.loading = false;
    const cats = Object.keys(data.cats);
    const hash = readHash();
    const cat = wantedCat || hash.cat;
    if (cat && data.cats[cat]) state.cat = cat;
    else if (!state.cat || !data.cats[state.cat]) state.cat = cats[0];
    // validate role
    const catInfo = currentCatIndex();
    if (state.role !== 'all' && !(catInfo?.roles || []).some((r) => r.id === state.role)) {
      state.role = 'all';
    }
    renderLangSelect();
    renderAll();
    writeHash();
  } catch (e) {
    state.loading = false;
    $('list').innerHTML = `<div class="empty"><b>Не удалось загрузить язык «${esc(
      code,
    )}»</b>${esc(e.message)}. Убедитесь, что каталог собран: <code>npm run catalog</code>.</div>`;
  }
}

async function init() {
  wirePlayer();
  wireList();
  wireControls();
  try {
    const res = await fetch('data/index.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.index = await res.json();
    state.deploy = await loadDeployConfig();
  } catch (e) {
    $('stats').textContent = 'Каталог не найден';
    $('list').innerHTML = `<div class="empty"><b>Не удалось загрузить каталог</b>${esc(
      e.message,
    )}. Сначала соберите его: <code>npm run build</code>, затем запустите <code>npm run serve</code> и откройте <code>http://localhost:8123</code>.</div>`;
    return;
  }
  const { totals } = state.index;
  $('stats').textContent = `${fmtNum(totals.nations)} ${plural(
    totals.nations,
    'нация',
    'нации',
    'наций',
  )} · ${fmtNum(totals.voices)} ${plural(totals.voices, 'озвучка', 'озвучки', 'озвучек')} · ${fmtNum(
    totals.phrases,
  )} ${plural(totals.phrases, 'фраза', 'фразы', 'фраз')} · ${fmtNum(totals.samples)} ${plural(
    totals.samples,
    'аудиофайл',
    'аудиофайла',
    'аудиофайлов',
  )}`;

  const hash = readHash();
  const preferred = hash.lang && langIndexEntry(hash.lang) ? hash.lang : 'ru';
  const startLang = langIndexEntry(preferred) ? preferred : allVoices()[0].code;
  state.role = hash.role || 'all';
  state.q = hash.q || '';
  $('search').value = state.q;
  state.lang = startLang;
  await switchLang(startLang, hash.cat || null);
}

init();
