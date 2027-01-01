import fs from 'node:fs';
import path from 'node:path';
import { decodeSampleToBlob } from '@tootallnate/fsb5';
import {
  PUBLIC_DIR,
  listBanks,
  readBank,
  audioRelPath,
  getVorbisLib,
} from './lib.mjs';

const args = process.argv.slice(2);
const getArg = (name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};
const hasFlag = (name) => args.includes(`--${name}`);

const LANG_ORDER = ['ru', 'en', 'en_us', 'de', 'fr', 'it', 'sp', 'pt', 'pl', 'zh', 'jp', 'ko', 'cz', 'tr'];
const CAT_ORDER = ['ground', 'common', 'naval', 'chat', 'dialogs'];

async function main() {
  const only = getArg('only');
  const langs = getArg('lang');
  const force = hasFlag('force');
  let banks = listBanks();
  if (only) {
    const set = new Set(only.split(','));
    banks = banks.filter((b) => set.has(b.cat));
  }
  if (langs) {
    const set = new Set(langs.split(','));
    banks = banks.filter((b) => set.has(b.lang));
  }
  const rank = (b) => {
    const li = LANG_ORDER.indexOf(b.lang);
    return (li === -1 ? 100 : li) * 10 + CAT_ORDER.indexOf(b.cat);
  };
  banks.sort((a, b) => rank(a) - rank(b) || a.lang.localeCompare(b.lang));
  console.log(`Extracting ${banks.length} banks (in-process, ${force ? 'force' : 'skip existing'})`);
  const lib = getVorbisLib();
  const T0 = Date.now();
  let totalOk = 0,
    totalSkip = 0,
    totalFail = 0;
  let bankNo = 0;
  for (const b of banks) {
    bankNo++;
    const t0 = Date.now();
    let fsb;
    try {
      fsb = await readBank(b.file);
    } catch (e) {
      console.log(`[${bankNo}/${banks.length}] ${b.file}: READ ERROR ${e.message}`);
      continue;
    }
    if (!fsb) {
      console.log(`[${bankNo}/${banks.length}] ${b.file}: no FSB5`);
      continue;
    }
    const takeCount = new Map();
    let ok = 0,
      skipped = 0,
      failed = 0;
    for (const s of fsb.samples) {
      const name = s.name || `sample_${s.index}`;
      const take = takeCount.get(name) || 0;
      takeCount.set(name, take + 1);
      const dest = path.join(PUBLIC_DIR, audioRelPath(b.cat, b.lang, name, take));
      if (!force && fs.existsSync(dest) && fs.statSync(dest).size > 0) {
        skipped++;
        continue;
      }
      try {
        const r = await decodeSampleToBlob(s, fsb.header.mode, lib);
        const bytes = Buffer.from(await r.blob.arrayBuffer());
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, bytes);
        ok++;
      } catch (e) {
        failed++;
        if (failed <= 5) console.log(`  FAIL #${s.index} ${name}: ${e.message}`);
      }
    }
    totalOk += ok;
    totalSkip += skipped;
    totalFail += failed;
    const dt = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(
      `[${bankNo}/${banks.length}] ${b.cat}/${b.lang}: ok=${ok} skip=${skipped} fail=${failed} (${dt}s) | total ok=${totalOk} fail=${totalFail}`,
    );
  }
  console.log(
    `ALL DONE in ${((Date.now() - T0) / 1000).toFixed(0)}s: ok=${totalOk} skipped=${totalSkip} failed=${totalFail}`,
  );
  if (totalFail) process.exitCode = 3;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
