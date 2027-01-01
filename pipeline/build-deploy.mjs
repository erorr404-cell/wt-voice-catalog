// Build the static site for GitHub Pages: UI + JSON catalog + offset maps, without the
// `audio/` directory. Audio is streamed from chunk archives by Range requests.
// Output goes to docs/ (published from the main branch by GitHub Pages).
// Reads the audio chunk base URL from deploy.config.json.
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT_ROOT, PUBLIC_DIR, DATA_DIR } from './lib.mjs';

const DIST = path.join(PROJECT_ROOT, 'docs');
const cfgPath = path.join(PROJECT_ROOT, 'deploy.config.json');

function main() {
  if (!fs.existsSync(cfgPath)) {
    console.error('Missing deploy.config.json (expected {"audioBase": "https://.../packs"}).');
    process.exit(1);
  }
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  if (!cfg.audioBase) {
    console.error('deploy.config.json: audioBase is empty');
    process.exit(1);
  }
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, 'data'), { recursive: true });

  for (const f of ['index.html', 'style.css', 'app.js', 'manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png']) {
    const src = fs.existsSync(path.join(PUBLIC_DIR, f)) ? path.join(PUBLIC_DIR, f) : path.join(DIST, f);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(DIST, f));
  }
  fs.writeFileSync(path.join(DIST, '.nojekyll'), '');

  let n = 0;
  let bytes = 0;
  for (const f of fs.readdirSync(DATA_DIR).sort()) {
    if (!f.endsWith('.json')) continue;
    if (f === 'deploy.json') continue;
    const src = path.join(DATA_DIR, f);
    fs.copyFileSync(src, path.join(DIST, 'data', f));
    bytes += fs.statSync(src).size;
    n++;
  }
  if (!fs.existsSync(path.join(DATA_DIR, 'index.json'))) {
    console.error('Missing public/data/index.json — run `npm run catalog` first.');
    process.exit(1);
  }
  const audioMaps = fs.readdirSync(DATA_DIR).filter((f) => /^audio_.+\.json$/.test(f));
  if (!audioMaps.length) {
    console.warn('Warning: no audio_<code>.json offset maps found — run `node pipeline/pack-audio.mjs` first.');
  }

  fs.writeFileSync(
    path.join(DIST, 'data', 'deploy.json'),
    JSON.stringify({ audioBase: cfg.audioBase.replace(/\/+$/, ''), builtAt: new Date().toISOString() }),
    'utf8',
  );
  console.log(`DONE: docs/ built with ${n} JSON files (${(bytes / 1048576).toFixed(1)} MiB), audioBase=${cfg.audioBase}`);
}

main();

