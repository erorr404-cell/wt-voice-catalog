// Pack all extracted OGG files into a few large chunk archives so the site can be
// hosted on free static hosting (GitHub Pages + a data repo, CDN with Range support).
//
// Output:
//   pack-out/packs/audio-NNN.bin   – concatenated OGG files (~45 MiB each)
//   pack-out/packs/manifest.json   – chunk list and totals
//   public/data/audio_<code>.json  – per-voice offset map: "cat/file.ogg": [chunk, offset, length]
//
// Usage: node pipeline/pack-audio.mjs [--target-mb=45] [--out=pack-out]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { AUDIO_DIR, DATA_DIR, PROJECT_ROOT } from './lib.mjs';

const args = process.argv.slice(2);
const arg = (name, def) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : def;
};
const TARGET_BYTES = Math.round(parseFloat(arg('target-mb', '45')) * 1024 * 1024);
const OUT_DIR = path.resolve(PROJECT_ROOT, arg('out', 'pack-out'));
const PACKS_DIR = path.join(OUT_DIR, 'packs');

function walk(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, base, out);
    else if (e.isFile()) out.push({ rel: path.relative(base, p).replace(/\\/g, '/'), abs: p, size: fs.statSync(p).size });
  }
  return out;
}

function main() {
  if (!fs.existsSync(AUDIO_DIR)) {
    console.error('Audio dir not found:', AUDIO_DIR, '— run `npm run build` first.');
    process.exit(1);
  }
  const files = walk(AUDIO_DIR);
  if (!files.length) {
    console.error('No audio files found in', AUDIO_DIR);
    process.exit(1);
  }
  fs.rmSync(PACKS_DIR, { recursive: true, force: true });
  fs.mkdirSync(PACKS_DIR, { recursive: true });

  const maps = new Map(); // code -> { "cat/file.ogg": [chunk, offset, len] }
  const chunks = [];
  let bufParts = [];
  let bufBytes = 0;
  let bufFiles = 0;
  let totalBytes = 0;

  const flush = () => {
    if (!bufParts.length) return;
    const idx = chunks.length;
    const name = `audio-${String(idx).padStart(3, '0')}.bin`;
    const data = Buffer.concat(bufParts, bufBytes);
    fs.writeFileSync(path.join(PACKS_DIR, name), data);
    const sha256 = crypto.createHash('sha256').update(data).digest('hex');
    chunks.push({ index: idx, name, bytes: data.length, files: bufFiles, sha256 });
    console.log(`  ${name}: ${(data.length / 1048576).toFixed(1)} MiB, ${bufFiles} files`);
    bufParts = [];
    bufBytes = 0;
    bufFiles = 0;
  };

  for (const f of files) {
    if (bufBytes > 0 && bufBytes + f.size > TARGET_BYTES) flush();
    const chunkIdx = chunks.length;
    const relKey = f.rel;
    const slash = relKey.indexOf('/');
    const code = slash === -1 ? '' : relKey.slice(0, slash);
    const key = slash === -1 ? relKey : relKey.slice(slash + 1);
    const data = fs.readFileSync(f.abs);
    if (!maps.has(code)) maps.set(code, {});
    maps.get(code)[key] = [chunkIdx, bufBytes, data.length];
    bufParts.push(data);
    bufBytes += data.length;
    bufFiles++;
    totalBytes += data.length;
  }
  flush();

  // Per-voice offset maps for the site.
  for (const [code, map] of [...maps].sort((a, b) => a[0].localeCompare(b[0]))) {
    const dest = path.join(DATA_DIR, `audio_${code}.json`);
    fs.writeFileSync(dest, JSON.stringify(map), 'utf8');
  }

  const manifest = {
    format: 1,
    totalFiles: files.length,
    totalBytes,
    chunkCount: chunks.length,
    chunks,
  };
  fs.writeFileSync(path.join(PACKS_DIR, 'manifest.json'), JSON.stringify(manifest, null, 1), 'utf8');
  console.log(
    `DONE: ${files.length} files, ${(totalBytes / 1073741824).toFixed(2)} GiB in ${chunks.length} chunks -> ${PACKS_DIR}`,
  );
}

main();
