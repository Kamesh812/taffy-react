// Write a neutral placeholder at the exact size of every image slot that has no real file yet.
// Run: npm run assets:placeholders   (add -- --force to overwrite everything that isn't a finished asset)
// Flat #f2f2f2 with a small grey label (file name + size). Slots that carry white text on the live site
// (hero, banner, panels) get a darker #8c8c8c so that text stays readable. Saving a real file over it replaces it.
// The hero video placeholder is a 2-second still made from its poster (needs ffmpeg on PATH; skipped otherwise).
const DARK = /^(videos\/|images\/hero\/|images\/general\/)/;
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const force = process.argv.includes('--force');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'assets.manifest.json'), 'utf8'));

let made = 0;
for (const e of manifest) {
  if (e.manual || !e.path.endsWith('.jpg')) continue;
  const out = path.join(ROOT, 'public', e.path);
  if (fs.existsSync(out) && (!force || e.status === 'done')) continue;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const name = path.basename(e.path);
  // wrap long file names onto lines of ≤ 28 characters and size the text to fit the width
  const words = name.split('-'); const lines = [''];
  for (const w of words) { const cur = lines.at(-1); if ((cur + w).length > 28 && cur) lines.push(w + '-'); else lines[lines.length - 1] = cur + w + '-'; }
  lines[lines.length - 1] = lines.at(-1).replace(/-$/, '');
  const longest = Math.max(...lines.map((l) => l.length), 9);
  const fs1 = Math.max(14, Math.min(Math.round(Math.min(e.w, e.h) / 22), Math.round((e.w * 0.85) / (longest * 0.55))));
  const dark = DARK.test(e.path);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${e.w}" height="${e.h}">
    <rect width="100%" height="100%" fill="${dark ? '#8c8c8c' : '#f2f2f2'}"/>
    <text x="50%" y="${dark ? '88%' : '50%'}" fill="${dark ? '#b4b4b4' : '#969696'}" font-family="Arial, sans-serif" font-size="${fs1}" text-anchor="middle">
      ${lines.map((l, i) => `<tspan x="50%" dy="${i === 0 ? `${-0.7 * (lines.length - 1)}em` : '1.3em'}">${l}</tspan>`).join('')}<tspan x="50%" dy="1.4em">${e.w}×${e.h}</tspan>
    </text></svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 80, progressive: true }).toFile(out);
  made++;
}
// Hero video placeholder from its poster
const heroVideo = manifest.find((e) => e.path === 'videos/hero/hero.mp4');
const heroOut = path.join(ROOT, 'public', heroVideo.path);
if ((force && heroVideo.status !== 'done') || !fs.existsSync(heroOut)) {
  try {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-loop', '1', '-i', path.join(ROOT, 'public', 'images/hero/hero-poster.jpg'),
      '-t', '2', '-r', '10', '-vf', 'scale=1920:1080', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-an', heroOut]);
    made++;
  } catch { console.log('ffmpeg not found: hero.mp4 placeholder not regenerated (the poster still shows)'); }
}
console.log(`${made} placeholders written`);
