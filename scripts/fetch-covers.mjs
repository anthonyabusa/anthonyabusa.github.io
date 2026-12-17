// Self-host the /library covers.
//
//   node scripts/fetch-covers.mjs           download what is missing, build the served files
//   node scripts/fetch-covers.mjs --check   report only: how many books have a local cover
//   node scripts/fetch-covers.mjs --rebuild write every served file again from the kept originals
//
// Reads every `cover:` URL in src/content/library/*.md that points at Open
// Library or Apple, downloads each one ONCE, and writes two WebP files per
// cover into public/library-covers/, sized to fill a 2:3 shelf tile 200px and
// 340px wide (the two steps of the shelf srcset; never upscaled). A cover whose
// original is larger than that (Apple's) gets a third file, about 400px wide,
// for its /library/<book>/ page.
// src/data/library-covers.json maps the cover URL to those files and the tile
// width each one fills. BookCard reads that map and
// falls back to the hotlinked URL for any book that is not in it, so a newly
// synced book shows its cover before this script has been run for it.
//
// scripts/sync-library.sh runs it after every sync and commits the new files
// with the books, so a new book does not hotlink. It can be run by hand too.
// Exit code 1 when a cover could not be fetched (the sync treats that as a
// warning, not a failure). The site build never fetches anything.
//
// Polite by design: one request at a time, about one a second, a User-Agent
// that names the site, retries with backoff. A cover whose served files and map
// entry already exist is skipped without a request. Originals are kept in
// scripts/.covers-cache/ (git-ignored) so the served files can be rebuilt at
// other sizes without downloading again.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'src/content/library');
const OUT = path.join(ROOT, 'public/library-covers');
const CACHE = path.join(ROOT, 'scripts/.covers-cache');
const MAP = path.join(ROOT, 'src/data/library-covers.json');
const WIDTHS = [200, 340];
// The book page shows the whole cover 200px wide, so a 2x desktop wants 400px.
// The hotlink it replaced was Apple's 600x600 box; the page file is never
// smaller than that box gave, and at least DETAIL_W wide when the original is.
const DETAIL_W = 400;
const DETAIL_BOX = 600;
const QUALITY = 80;
const UA = 'anthonyabusa.com-cover-fetch/1.0 (+https://anthonyabusa.com/library/; one-time download of book covers for a personal reading list)';
const PACE_MS = 1100;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Stable file name for a cover URL, and the largest file the host will serve.
function plan(url) {
  const ol = /^https:\/\/covers\.openlibrary\.org\/b\/(\w+)\/([\w-]+)-[SML]\.jpg$/.exec(url);
  // default=false: a missing cover answers 404 instead of a blank placeholder image.
  if (ol) return { key: `ol-${ol[1]}-${ol[2]}`.toLowerCase(), source: `https://covers.openlibrary.org/b/${ol[1]}/${ol[2]}-L.jpg?default=false` };
  const mz = /^(https:\/\/[\w-]+\.mzstatic\.com\/image\/thumb\/.+\/)\d+x\d+bb\.jpg$/.exec(url);
  if (mz) {
    const parts = mz[1].split('/').filter(Boolean);
    const name = parts.at(-1).replace(/\.[a-z.]+$/i, '').replace(/[^\w-]/g, '');
    return { key: `ab-${name}-${parts.at(-2).slice(0, 8)}`.toLowerCase(), source: `${mz[1]}680x1020bb.jpg` };
  }
  return null;
}

function libraryCovers() {
  const out = [];
  for (const f of fs.readdirSync(CONTENT).filter((n) => n.endsWith('.md') && !n.startsWith('_')).sort()) {
    const m = /^cover:\s*"?(https?:\/\/[^"\s]+)"?\s*$/m.exec(fs.readFileSync(path.join(CONTENT, f), 'utf8'));
    if (m) out.push({ book: f.replace(/\.md$/, ''), url: m[1] });
  }
  return out;
}

async function download(source) {
  let lastErr;
  for (let attempt = 0; attempt < 5; attempt++) {
    if (attempt) await sleep(2000 * 2 ** (attempt - 1)); // 2, 4, 8, 16 s
    try {
      const res = await fetch(source, { headers: { 'user-agent': UA, accept: 'image/*' }, signal: AbortSignal.timeout(60000) });
      if (res.status === 404) throw Object.assign(new Error('404 (no cover at the source)'), { final: true });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const meta = await sharp(buf).metadata(); // throws when the body is not an image
      if (!meta.width || meta.width < 60) throw Object.assign(new Error(`placeholder image (${meta.width}px wide)`), { final: true });
      return buf;
    } catch (e) {
      lastErr = e;
      if (e.final) break;
    }
  }
  throw lastErr;
}

// The shelf tile is 2:3 and crops the cover to fill it, so a file is sized to
// FILL a tile of the step's width: a squarish cover is kept wider than the step
// so its height still reaches. Nothing is enlarged: a small original is written
// at its own size, and the 200 step is dropped when it would be nearly the same
// file. `w` is the widest 2:3 tile the file fills without stretching; that is
// the honest number for the srcset, and equals the pixel width for any cover
// that is 2:3 or taller.
async function build(buf, key) {
  const { width, height } = await sharp(buf).metadata();
  const files = [];
  for (const step of WIDTHS) {
    const scale = Math.min(1, Math.max(step / width, (step * 1.5) / height));
    if (step !== WIDTHS.at(-1) && scale > 0.9) continue;
    const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
    const file = `${key}-${step}.webp`;
    await sharp(buf).resize({ width: w, height: h, fit: 'fill' }).webp({ quality: QUALITY, effort: 6 }).toFile(path.join(OUT, file));
    files.push({ file, w: Math.floor(Math.min(w, h / 1.5)) });
  }
  // Book-page file: only when the original holds more pixels than the largest
  // shelf file (today the Apple covers; an Open Library original is already
  // served whole). `page: true` keeps it out of the shelf srcset; `w` is its
  // real pixel width.
  const scale = Math.min(1, Math.max(DETAIL_W / width, Math.min(DETAIL_BOX / width, DETAIL_BOX / height)));
  const shelfScale = Math.min(1, Math.max(WIDTHS.at(-1) / width, (WIDTHS.at(-1) * 1.5) / height));
  if (scale > shelfScale * 1.02) {
    // Rounded up, width first and the height from it, so the file is never a
    // pixel under the one Apple cut and the page shows no fewer rows of it.
    const w = Math.ceil(width * scale);
    const h = Math.ceil((w * height) / width);
    const file = `${key}-${DETAIL_W}.webp`;
    await sharp(buf).resize({ width: w, height: h, fit: 'fill' }).webp({ quality: QUALITY, effort: 6 }).toFile(path.join(OUT, file));
    files.push({ file, w, page: true });
  }
  return files;
}

const check = process.argv.includes('--check');
const rebuild = process.argv.includes('--rebuild');
const covers = libraryCovers();
const map = fs.existsSync(MAP) ? JSON.parse(fs.readFileSync(MAP, 'utf8')) : {};
const have = (url) => map[url] && map[url].every((f) => fs.existsSync(path.join(OUT, f.file)));

if (check) {
  const missing = covers.filter((c) => !have(c.url));
  console.log(`${covers.length - missing.length} of ${covers.length} hotlinked covers are local.`);
  for (const c of missing) console.log(`  falls back to the hotlink: ${c.book}  ${c.url}`);
  process.exit(0);
}

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(CACHE, { recursive: true });
const failed = [];
let fetched = 0, skipped = 0, requested = false;
for (const c of covers) {
  if (!rebuild && have(c.url)) { skipped++; continue; }
  const p = plan(c.url);
  if (!p) { failed.push({ ...c, why: 'unrecognised cover host' }); continue; }
  try {
    const cached = path.join(CACHE, `${p.key}.jpg`);
    let buf;
    if (fs.existsSync(cached)) buf = fs.readFileSync(cached);
    else {
      if (requested) await sleep(PACE_MS);
      requested = true;
      buf = await download(p.source);
      fs.writeFileSync(cached, buf);
    }
    map[c.url] = await build(buf, p.key);
    fetched++;
    console.log(`ok   ${c.book}  ${map[c.url].map((f) => `${f.file} ${f.w}w`).join(', ')}`);
  } catch (e) {
    failed.push({ ...c, why: e.message });
    console.log(`FAIL ${c.book}  ${e.message}`);
  }
  // Written after every cover so an interrupted run resumes where it stopped.
  fs.writeFileSync(MAP, JSON.stringify(Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');
}

if (rebuild) {
  // Drop served files the map no longer names (a step that is not written any more).
  const named = new Set(Object.values(map).flat().map((f) => f.file));
  for (const f of fs.readdirSync(OUT)) if (!named.has(f)) fs.rmSync(path.join(OUT, f));
}

console.log(`\n${fetched} built, ${skipped} already local, ${failed.length} failed, ${covers.length} hotlinked covers in the library.`);
for (const f of failed) console.log(`  falls back to the hotlink: ${f.book}  ${f.url}  (${f.why})`);
if (failed.length) process.exitCode = 1;
