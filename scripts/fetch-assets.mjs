#!/usr/bin/env node
/**
 * Fill every image/video slot with a licensed Pexels asset, cropped to the slot's exact size.
 *
 *   1. Get a free API key: https://www.pexels.com/api/  (sign up → "Your API key")
 *   2. In the taffy-react folder:
 *        Windows PowerShell:  $env:PEXELS_API_KEY="your_key"; npm run assets:fetch
 *        macOS / Linux:       PEXELS_API_KEY=your_key npm run assets:fetch
 *   3. Review the photos (npm run dev), then swap any you dislike:
 *        npm run assets:fetch -- --redo images/categories/girls/tops.jpg       (next search result for that slot)
 *        npm run assets:fetch -- --pick images/categories/girls/tops.jpg 1234567 (a specific Pexels photo id)
 *
 * Only Pexels is contacted. Nothing is ever taken from thetaffy.in.
 * Already-filled slots are skipped, so the script is safe to re-run (e.g. after a rate limit).
 * Source, photographer and licence for every file are written to scripts/assets.manifest.json,
 * and docs/IMAGES.md is regenerated at the end.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const CACHE = path.join(ROOT, 'scripts', '.cache');
const MANIFEST = path.join(ROOT, 'scripts', 'assets.manifest.json');
const KEY = process.env.PEXELS_API_KEY;
const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args.slice(i + 1) : null; };
const redo = flag('--redo')?.[0];
const pick = flag('--pick');
const force = args.includes('--force');

if (!KEY) {
  console.error('PEXELS_API_KEY is not set. Get a free key at https://www.pexels.com/api/ (see the top of this file).');
  process.exit(1);
}
fs.mkdirSync(CACHE, { recursive: true });
const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
const bySlot = Object.fromEntries(manifest.map((e) => [e.path, e]));
const save = () => fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
const used = new Set(manifest.filter((e) => e.pexelsId && !e.derivedFrom).map((e) => e.pexelsId));
const LICENCE = 'Pexels License (free commercial use, modification allowed, no attribution required)';

async function api(url) {
  const res = await fetch(url, { headers: { Authorization: KEY } });
  if (res.status === 429) throw new Error('Pexels rate limit reached. Wait an hour and run the same command again; finished slots are kept.');
  if (!res.ok) throw new Error(`Pexels API ${res.status} for ${url}`);
  return res.json();
}
async function download(url, file) {
  if (fs.existsSync(file)) return file;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${res.status}: ${url}`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

// Search with progressively simpler queries until results come back
async function search(e, skip = 0) {
  const words = e.keywords.split(' ');
  const tries = [words, words.filter((w) => w !== 'studio'), words.filter((w) => !['studio', 'kid'].includes(w)), [...words.slice(-4)]];
  const orientation = e.orientation === 'square' ? 'square' : e.orientation;
  for (const t of tries) {
    const q = encodeURIComponent(t.join(' '));
    const r = await api(`https://api.pexels.com/v1/search?query=${q}&orientation=${orientation}&per_page=40&size=large`);
    const fresh = r.photos.filter((p) => !used.has(p.id) && p.width >= e.w * 0.9 && p.height >= e.h * 0.9);
    if (fresh.length > skip) return fresh;
  }
  return [];
}

// Cover-crop to the exact slot size; 'attention' keeps faces/subjects in frame. zoom>1 = tighter detail crop.
async function cropTo(srcFile, e, zoom = 1) {
  const out = path.join(PUBLIC, e.path);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  let img = sharp(srcFile).rotate();
  if (zoom > 1) {
    const { width, height } = await sharp(srcFile).rotate().metadata();
    const target = e.w / e.h;
    let cw = width, ch = Math.round(width / target);
    if (ch > height) { ch = height; cw = Math.round(height * target); }
    cw = Math.round(cw / zoom); ch = Math.round(ch / zoom);
    const left = Math.round((width - cw) / 2), top = Math.round(Math.max(0, Math.min(height - ch, height * 0.38 - ch / 2)));
    img = img.extract({ left, top, width: cw, height: ch });
  }
  await img.resize(e.w, e.h, { fit: 'cover', position: sharp.strategy.attention })
    .jpeg({ quality: 84, progressive: true, mozjpeg: true }).toFile(out + '.tmp');
  fs.renameSync(out + '.tmp', out);
}

function record(e, p, extra = {}) {
  Object.assign(e, {
    source: 'Pexels', sourceUrl: p.url, creator: p.photographer || p.user?.name, licence: LICENCE,
    pexelsId: p.id, status: 'done', ...extra,
  });
  used.add(p.id);
  save();
}

async function fillPhoto(e, skip = 0, forcedId = null) {
  let p;
  if (forcedId) p = await api(`https://api.pexels.com/v1/photos/${forcedId}`);
  else {
    const results = await search(e, skip);
    // hover image: prefer another photo by the same photographer (same shoot) when one exists
    const twin = e.sameShootAs && bySlot[e.sameShootAs]?.creator;
    p = (twin && results.find((r) => r.photographer === bySlot[e.sameShootAs].creator)) || results[skip];
  }
  if (!p) { console.warn(`  ! no result for ${e.path} ("${e.keywords}"): placeholder kept`); return; }
  const src = await download(`${p.src.original}?auto=compress&cs=tinysrgb&w=${Math.max(e.w, e.h) * 1.3 | 0}`, path.join(CACHE, `pexels-${p.id}.jpg`));
  await cropTo(src, e);
  record(e, p, { note: e.note });
  console.log(`  ✓ ${e.path}  ←  ${p.url}  (${p.photographer})`);
}

async function fillVideo(e) {
  const v = await api(`https://api.pexels.com/videos/videos/${e.pexelsVideo}`);
  const files = v.video_files.filter((f) => f.file_type === 'video/mp4' && f.width).sort((a, b) => a.width - b.width);
  const file = files.find((f) => f.width >= 1920) || files.at(-1);
  const out = path.join(PUBLIC, e.path);
  await download(file.link, out + '.dl');
  fs.renameSync(out + '.dl', out);
  const posterSrc = await download(v.image, path.join(CACHE, `pexels-video-${v.id}.jpg`));
  for (const slot of manifest.filter((s) => s.derivedFrom === e.path && s.path.endsWith('.jpg'))) {
    await cropTo(posterSrc, slot);
    Object.assign(slot, { source: 'Pexels (poster frame)', sourceUrl: v.url, creator: v.user?.name, licence: LICENCE, status: 'done' });
  }
  record(e, { id: `video-${v.id}`, url: v.url, photographer: v.user?.name }, { note: e.note });
  console.log(`  ✓ ${e.path}  ←  ${v.url}`);
}

async function fillDerived(e) {
  const parent = bySlot[e.derivedFrom];
  if (!parent || parent.status !== 'done' || !parent.pexelsId || String(parent.pexelsId).startsWith('video')) return;
  await cropTo(path.join(CACHE, `pexels-${parent.pexelsId}.jpg`), e, e.zoom || 1);
  Object.assign(e, { source: `Pexels (crop of ${path.basename(parent.path)})`, sourceUrl: parent.sourceUrl, creator: parent.creator, licence: LICENCE, status: 'done' });
  save();
}

const isDone = (e) => e.status === 'done' && fs.existsSync(path.join(PUBLIC, e.path));

try {
  if (pick) {
    const [slot, id] = pick; const e = bySlot[slot];
    if (!e) throw new Error(`unknown slot ${slot}`);
    await fillPhoto(e, 0, id);
    for (const d of manifest.filter((x) => x.derivedFrom === slot)) await fillDerived(d);
  } else if (redo) {
    const e = bySlot[redo];
    if (!e) throw new Error(`unknown slot ${redo}`);
    e.redoCount = (e.redoCount || 0) + 1;
    await fillPhoto(e, e.redoCount);
    for (const d of manifest.filter((x) => x.derivedFrom === redo)) await fillDerived(d);
  } else {
    const todo = manifest.filter((e) => !e.manual && (force || !isDone(e)));
    console.log(`Filling ${todo.length} slots from Pexels…`);
    for (const e of todo.filter((e) => e.pexelsVideo)) await fillVideo(e);
    for (const e of todo.filter((e) => e.keywords && !e.derivedFrom && !e.pexelsVideo)) await fillPhoto(e);
    for (const e of manifest.filter((e) => e.derivedFrom && !e.derivedFrom.startsWith('videos/') && (force || !isDone(e)))) await fillDerived(e);
  }
} catch (err) {
  console.error(`\n${err.message}`);
  process.exitCode = 1;
} finally {
  save();
  execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'gen-images-md.mjs')], { stdio: 'inherit' });
}
