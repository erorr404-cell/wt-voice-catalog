import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFmodBank, extractFsb5FromBank } from '@tootallnate/fmod-bank';
import { parseFsb5, loadFmodVorbisSetupPackets } from '@tootallnate/fsb5';

export const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PROJECT_ROOT = path.resolve(__dirname, '..');
export const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');
export const DATA_DIR = path.join(PUBLIC_DIR, 'data');
export const AUDIO_DIR = path.join(PUBLIC_DIR, 'audio');

export const SOUND_DIR =
  process.env.WT_SOUND_DIR || 'D:/SteamLibrary/steamapps/common/War Thunder/sound';

export const CATS = {
  ground: { name: 'Наземная техника', short: 'Танки' },
  common: { name: 'Радио и авиация', short: 'Радио' },
  naval: { name: 'Флот', short: 'Флот' },
  chat: { name: 'Боевой чат', short: 'Чат' },
  dialogs: { name: 'Кампания и обучение', short: 'Кампания' },
};

/**
 * 10 playable nations of War Thunder and the crew voice packs that belong to them.
 * `inherit` lists categories that the game takes from another bank (same language or
 * the English fallback bank), e.g. there is no `_crew_dialogs_common_en_us` or
 * `_crew_dialogs_common_sm_ru` — those nations hear the base English/Russian radio.
 */
export const NATIONS = [
  {
    id: 'usa',
    name: 'США',
    voices: [
      {
        code: 'en_us',
        name: 'Английский (США)',
        inherit: { common: 'en', chat: 'en', dialogs: 'en' },
      },
      {
        code: 'sm_us',
        name: 'Английский (США) — альт. озвучка',
        alt: true,
        inherit: { common: 'en', chat: 'en', dialogs: 'en', naval: 'en_us' },
      },
    ],
  },
  {
    id: 'germany',
    name: 'Германия',
    voices: [
      { code: 'de', name: 'Немецкий' },
      { code: 'sm_de', name: 'Немецкий — альт. озвучка', alt: true, inherit: { common: 'de', chat: 'de', dialogs: 'de' } },
    ],
  },
  {
    id: 'ussr',
    name: 'СССР',
    voices: [
      { code: 'ru', name: 'Русский' },
      { code: 'sm_ru', name: 'Русский — альт. озвучка', alt: true, inherit: { common: 'ru', naval: 'ru', chat: 'ru', dialogs: 'ru' } },
    ],
  },
  {
    id: 'uk',
    name: 'Великобритания',
    voices: [
      { code: 'en', name: 'Английский (Великобритания)' },
      { code: 'en_au', name: 'Английский (Австралия)', subtree: 'Австралия', inherit: { common: 'en', naval: 'en', chat: 'en', dialogs: 'en' } },
      { code: 'en_za', name: 'Английский (ЮАР)', subtree: 'ЮАР', inherit: { common: 'en', naval: 'en', chat: 'en', dialogs: 'en' } },
      { code: 'hi', name: 'Хинди (Индия)', subtree: 'Индия' },
      { code: 'sm_uk', name: 'Английский (Великобритания) — альт. озвучка', alt: true, inherit: { common: 'en', naval: 'en', chat: 'en', dialogs: 'en' } },
    ],
  },
  {
    id: 'japan',
    name: 'Япония',
    voices: [
      { code: 'jp', name: 'Японский' },
      { code: 'th', name: 'Тайский (Таиланд)', subtree: 'Таиланд', inherit: { common: 'en', chat: 'en' } },
      { code: 'id', name: 'Индонезийский (Индонезия)', subtree: 'Индонезия' },
      { code: 'sm_jp', name: 'Японский — альт. озвучка', alt: true, inherit: { common: 'jp', naval: 'jp', chat: 'jp', dialogs: 'jp' } },
    ],
  },
  {
    id: 'china',
    name: 'Китай',
    voices: [
      { code: 'zh', name: 'Китайский' },
      { code: 'sm_zh', name: 'Китайский — альт. озвучка', alt: true, inherit: { common: 'zh', chat: 'zh', dialogs: 'zh' } },
    ],
  },
  {
    id: 'italy',
    name: 'Италия',
    voices: [
      { code: 'it', name: 'Итальянский' },
      { code: 'hu', name: 'Венгерский (Венгрия)', subtree: 'Венгрия' },
    ],
  },
  {
    id: 'france',
    name: 'Франция',
    voices: [
      { code: 'fr', name: 'Французский' },
      { code: 'nl', name: 'Нидерландский (Нидерланды)', subtree: 'Нидерланды' },
    ],
  },
  {
    id: 'sweden',
    name: 'Швеция',
    voices: [
      { code: 'sv', name: 'Шведский' },
      { code: 'fi', name: 'Финский (Финляндия)', subtree: 'Финляндия' },
      { code: 'nw', name: 'Норвежский (Норвегия)', subtree: 'Норвегия' },
    ],
  },
  {
    id: 'israel',
    name: 'Израиль',
    voices: [
      { code: 'he', name: 'Иврит' },
      { code: 'el', name: 'Греческий (Греция)', subtree: 'Греция' },
    ],
  },
];

export const VOICES = NATIONS.flatMap((n) =>
  n.voices.map((v) => ({ ...v, nationId: n.id, nationName: n.name, inherit: v.inherit || {} })),
);
export const VOICE_BY_CODE = new Map(VOICES.map((v) => [v.code, v]));
export const LANG_NAMES = Object.fromEntries(VOICES.map((v) => [v.code, v.name]));

/** Languages that have a `_dialogs_<lang>.assets.bank` (campaign/tutorial/streak voice-over). */
export const DIALOG_LANGS = ['ru', 'en', 'de', 'fr', 'it', 'jp', 'zh', 'hu'];

/**
 * Banks that only contain a byte-identical copy of the English audio
 * (verified by comparing FSB5 sample hashes with the `en` banks).
 * Those categories fall back to the English bank via `inherit`.
 */
const COPY_BANKS = new Set(['chat:th', 'common:th']);

export const ROLE_NAMES = {
  ground: {
    chief: 'Старший командир',
    commander: 'Командир',
    driver: 'Механик-водитель',
    gunner: 'Наводчик',
    loader: 'Заряжающий',
    artillery: 'Артиллерия',
    aviation: 'Авиация',
  },
  naval: {
    commander: 'Командир',
    officer: 'Офицер',
    sailor: 'Матрос',
  },
  common: {
    radio: 'Радиокоманды',
    pilot: 'Пилот (оповещения)',
    mission: 'Задание и бой',
    numbers: 'Числа и дистанции',
  },
  chat: {},
  dialogs: {
    campaign: 'Кампания',
    tutorial: 'Обучение',
    streak: 'Серии убийств',
    radio: 'Радио',
    other: 'Прочее',
  },
};

/** List all bank files that belong to the kept nations' voice packs. */
export function listBanks() {
  const out = [];
  if (!fs.existsSync(SOUND_DIR)) return out;
  const dialogSet = new Set(DIALOG_LANGS.filter((c) => VOICE_BY_CODE.has(c)));
  for (const f of fs.readdirSync(SOUND_DIR).sort()) {
    let m = f.match(/^_crew_dialogs_(common|ground|naval)_([a-z_]+)\.assets\.bank$/);
    if (m) {
      if (VOICE_BY_CODE.has(m[2]) && !COPY_BANKS.has(`${m[1]}:${m[2]}`))
        out.push({ file: f, cat: m[1], lang: m[2] });
      continue;
    }
    m = f.match(/^dialogs_chat_([a-z]+)\.assets\.bank$/);
    if (m) {
      if (VOICE_BY_CODE.has(m[1]) && !COPY_BANKS.has(`chat:${m[1]}`))
        out.push({ file: f, cat: 'chat', lang: m[1] });
      continue;
    }
    m = f.match(/^_dialogs_([a-z]+)\.assets\.bank$/);
    if (m) {
      if (dialogSet.has(m[1])) out.push({ file: f, cat: 'dialogs', lang: m[1] });
      continue;
    }
  }
  return out;
}

/** Parse a bank file and return the parsed FSB5 sample list. */
export async function readBank(file) {
  const buf = fs.readFileSync(path.join(SOUND_DIR, file));
  const blob = new Blob([buf]);
  const parsed = await parseFmodBank(blob);
  const res = await extractFsb5FromBank(parsed, blob);
  if (!res) return null;
  return parseFsb5(res.fsb5);
}

let _setupLib = null;
export function getVorbisLib() {
  if (_setupLib) return _setupLib;
  const asset = path.join(
    PROJECT_ROOT,
    'node_modules/@tootallnate/fsb5/assets/fmod_vorbis_setup_packets.bin',
  );
  const b = fs.readFileSync(asset);
  _setupLib = loadFmodVorbisSetupPackets(new Uint8Array(b.buffer, b.byteOffset, b.byteLength));
  return _setupLib;
}

/** Concept (phrase) that several FSB5 samples belong to. */
export function conceptOf(cat, name) {
  if (cat === 'chat') {
    return name
      .replace(/^[a-z]{2,3}_/, '')
      .replace(/_v\d+_r\d+_t\d+(?:_mood_(?:low|med|high))?$/, '');
  }
  if (cat === 'common') {
    if (/_v\d+$/.test(name)) return name.replace(/_v\d+$/, '');
    return name.replace(/_\d+_\d+$/, '');
  }
  if (cat === 'dialogs') {
    // every named line is its own phrase; identical names become takes
    return name;
  }
  return name.replace(/_v\d+(_\d+)?$/, '');
}

export function roleOf(cat, concept) {
  const c = concept.replace(/^voice_message_/, '');
  if (cat === 'ground') {
    if (/^artillery([_0-9A-J]|$)/.test(c)) return 'artillery';
    for (const r of ['chief', 'commander', 'driver', 'gunner', 'loader', 'aviation']) {
      if (c === r || c.startsWith(r + '_')) return r;
    }
    return '';
  }
  if (cat === 'naval') {
    for (const r of ['commander', 'officer', 'sailor']) {
      if (c === r || c.startsWith(r + '_')) return r;
    }
    return '';
  }
  if (cat === 'common') {
    if (c.startsWith('pilot_') || c === 'pilot') return 'pilot';
    if (c.startsWith('base_') || c.startsWith('mission_') || c === 'mission_complete_fx')
      return 'mission';
    if (/^\d+_(m|ft)$/.test(c)) return 'numbers';
    return 'radio';
  }
  if (cat === 'dialogs') {
    if (/^(streak_voiceover_|critical_hit|double_kill|triple_kill|godlike)/.test(c)) return 'streak';
    if (/^tutorial/i.test(c)) return 'tutorial';
    if (/^player_chat_/.test(c)) return 'radio';
    if (
      /^(vr_hc_|coral_mis|corS_mission|cors_mission|wake_?mis|wakeIs_mission|wakeis_mission|jpn_|us_|midway_|guadal_|hon_|mb_|sh_com)/i.test(
        c,
      )
    )
      return 'campaign';
    return 'other';
  }
  return '';
}

export function sanitize(s) {
  return String(s).replace(/[^A-Za-z0-9_.-]/g, '_');
}

export function audioRelPath(cat, lang, key, take) {
  return `audio/${lang}/${cat}/${sanitize(key)}__${take}.ogg`;
}

/** Order of voice codes for deterministic output (nations order, main voice first). */
export function sortLangCodes(codes) {
  const order = VOICES.map((v) => v.code);
  return [...codes].sort((a, b) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    return a.localeCompare(b);
  });
}
