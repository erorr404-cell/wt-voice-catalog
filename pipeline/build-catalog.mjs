import fs from 'node:fs';
import path from 'node:path';
import {
  DATA_DIR,
  CATS,
  NATIONS,
  VOICES,
  VOICE_BY_CODE,
  ROLE_NAMES,
  SOUND_DIR,
  listBanks,
  readBank,
  conceptOf,
  roleOf,
  audioRelPath,
  sortLangCodes,
} from './lib.mjs';
import { labelFor, translit } from './labels.mjs';

const MOOD_RU = { low: 'спокойно', med: 'средне', high: 'эмоционально' };

function roleOrder(cat) {
  return Object.keys(ROLE_NAMES[cat] || {});
}

function buildLangData(lang, banks) {
  const cats = {};
  for (const b of banks) {
    if (!cats[b.cat]) cats[b.cat] = { items: [], variants: 0 };
    const conceptMap = new Map(); // concept -> { variants: [...] }
    const takeCount = new Map();
    for (const s of b.fsb.samples) {
      const name = s.name || `sample_${s.index}`;
      const concept = conceptOf(b.cat, name);
      const take = takeCount.get(name) || 0;
      takeCount.set(name, take + 1);
      if (!conceptMap.has(concept)) conceptMap.set(concept, []);
      const durMs = Math.round((s.numSamples / (s.frequency || 48000)) * 1000);
      let tag = '';
      if (b.cat === 'chat') {
        const m = name.match(/_v(\d+)_r(\d+)_t(\d+)(?:_mood_(\w+))?$/);
        if (m) tag = m[4] ? MOOD_RU[m[4]] || m[4] : `тон ${m[3]}`;
      } else if (take > 0) {
        tag = `дубль ${take + 1}`;
      }
      conceptMap.get(concept).push([
        name,
        audioRelPath(b.cat, b.lang, name, take),
        durMs,
        s.data ? s.data.length : 0,
        tag,
      ]);
    }
    const order = roleOrder(b.cat);
    for (const [concept, variants] of conceptMap) {
      const role = roleOf(b.cat, concept);
      const label = labelFor(b.cat, concept);
      cats[b.cat].items.push({
        role,
        key: concept,
        label,
        search: translit(label).toLowerCase(),
        variants,
      });
      cats[b.cat].variants += variants.length;
    }
    cats[b.cat].items.sort((x, y) => {
      const rx = order.indexOf(x.role);
      const ry = order.indexOf(y.role);
      const ox = rx === -1 ? 999 : rx;
      const oy = ry === -1 ? 999 : ry;
      if (ox !== oy) return ox - oy;
      const c = x.label.localeCompare(y.label, 'ru', { numeric: true });
      return c !== 0 ? c : x.key.localeCompare(y.key);
    });
  }
  return cats;
}

async function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(SOUND_DIR)) {
    console.error('Sound dir not found:', SOUND_DIR);
    process.exit(1);
  }
  const banks = listBanks();
  console.log(`Found ${banks.length} dialog banks in ${SOUND_DIR}`);

  // parse all banks (sequentially to keep memory low)
  const parsed = [];
  for (const b of banks) {
    process.stdout.write(`  parsing ${b.file} ... `);
    try {
      const fsb = await readBank(b.file);
      if (!fsb) {
        console.log('no FSB5, skipped');
        continue;
      }
      b.fsb = fsb;
      parsed.push(b);
      console.log(`${fsb.samples.length} samples (${fsb.header.modeName})`);
    } catch (e) {
      console.log('ERROR', e.message);
    }
  }

  const byLang = new Map();
  for (const b of parsed) {
    if (!byLang.has(b.lang)) byLang.set(b.lang, []);
    byLang.get(b.lang).push(b);
  }

  // Own categories per voice code (what is physically present in that voice's banks).
  const ownCats = new Map();
  for (const lang of sortLangCodes([...byLang.keys()])) {
    ownCats.set(lang, buildLangData(lang, byLang.get(lang)));
  }

  // Resolve inherited categories (radio/chat/naval/dialogs taken from another bank).
  const finalCats = new Map();
  for (const v of VOICES) {
    const cats = {};
    for (const [catId, c] of Object.entries(ownCats.get(v.code) || {})) {
      cats[catId] = { items: c.items, variants: c.variants };
    }
    for (const [catId, srcCode] of Object.entries(v.inherit)) {
      // Prefer already-resolved categories of the source voice (so chains like
      // sm_ru -> ru -> en infantry keep both the Russian narrator and shared soldier bank).
      const src = finalCats.get(srcCode) || ownCats.get(srcCode);
      if (!src || !src[catId] || !src[catId].items.length) continue;
      if (!cats[catId]) {
        cats[catId] = { items: src[catId].items, variants: src[catId].variants, from: srcCode };
        continue;
      }
      // Own bank exists (e.g. Russian narrator for infantry): add roles that the
      // own bank does not cover from the shared source (English soldier voices).
      const ownRoles = new Set(cats[catId].items.map((i) => i.role));
      const extra = src[catId].items.filter((i) => !ownRoles.has(i.role));
      if (extra.length) {
        const extraVariants = extra.reduce((a, i) => a + i.variants.length, 0);
        cats[catId] = {
          items: [...cats[catId].items, ...extra],
          variants: cats[catId].variants + extraVariants,
          from: srcCode,
        };
      }
    }
    finalCats.set(v.code, cats);
  }

  // Write per-voice JSON files and build the index grouped by nation.
  const keptFiles = new Set();
  const indexNations = [];
  let totalItems = 0;
  let totalVariants = 0;
  let totalVoices = 0;
  for (const nation of NATIONS) {
    const idxVoices = [];
    let nationItems = 0;
    let nationVariants = 0;
    for (const v of VOICES.filter((x) => x.nationId === nation.id)) {
      const cats = finalCats.get(v.code);
      const langData = { code: v.code, name: v.name, nation: nation.name, cats: {} };
      const idxCats = [];
      let items = 0;
      let variants = 0;
      for (const catId of Object.keys(CATS)) {
        const c = cats[catId];
        if (!c || !c.items.length) continue;
        langData.cats[catId] = {
          name: CATS[catId].name,
          items: c.items,
          ...(c.from ? { from: c.from } : {}),
        };
        const roles = [];
        for (const role of roleOrder(catId)) {
          const n = c.items.filter((i) => i.role === role).length;
          if (n) roles.push({ id: role, name: ROLE_NAMES[catId][role], count: n });
        }
        idxCats.push({
          id: catId,
          name: CATS[catId].name,
          items: c.items.length,
          variants: c.variants,
          roles,
          ...(c.from ? { from: c.from } : {}),
        });
        items += c.items.length;
        variants += c.variants;
      }
      const fileName = `lang_${v.code}.json`;
      fs.writeFileSync(path.join(DATA_DIR, fileName), JSON.stringify(langData), 'utf8');
      keptFiles.add(fileName);
      idxVoices.push({
        code: v.code,
        name: v.name,
        alt: !!v.alt,
        subtree: v.subtree || null,
        items,
        variants,
        cats: idxCats,
      });
      nationItems += items;
      nationVariants += variants;
      totalItems += items;
      totalVariants += variants;
      totalVoices++;
      console.log(`  wrote ${fileName}: ${items} phrases, ${variants} samples`);
    }
    indexNations.push({
      id: nation.id,
      name: nation.name,
      items: nationItems,
      variants: nationVariants,
      voices: idxVoices,
    });
  }

  // Remove stale language JSON files from earlier catalog versions.
  const stale = fs
    .readdirSync(DATA_DIR)
    .filter((f) => /^lang_[a-z_]+\.json$/.test(f) && !keptFiles.has(f));
  for (const f of stale) fs.unlinkSync(path.join(DATA_DIR, f));
  if (stale.length) console.log(`  removed stale: ${stale.join(', ')}`);

  const index = {
    generatedAt: new Date().toISOString(),
    gameSoundDir: SOUND_DIR,
    categories: Object.entries(CATS).map(([id, c]) => ({ id, name: c.name, short: c.short })),
    totals: {
      nations: indexNations.length,
      voices: totalVoices,
      phrases: totalItems,
      samples: totalVariants,
    },
    nations: indexNations,
  };
  fs.writeFileSync(path.join(DATA_DIR, 'index.json'), JSON.stringify(index, null, 1), 'utf8');
  console.log(
    `DONE: ${indexNations.length} nations, ${totalVoices} voices, ${totalItems} phrases, ${totalVariants} audio samples`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
