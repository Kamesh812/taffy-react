// Generates docs/IMAGES.md from scripts/assets.manifest.json so the doc never drifts from the files.
// Run: node scripts/gen-images-md.mjs
import fs from 'node:fs';
import { remoteFor, heroVideo } from '../src/data/media/media.js';

const m = JSON.parse(fs.readFileSync(new URL('./assets.manifest.json', import.meta.url)));
const root = new URL('../', import.meta.url);
const exists = (p) => fs.existsSync(new URL(`public/${p}`, root));
const isDone = (e) => e.status === 'done' && exists(e.path);

const bySection = {};
for (const e of m) (bySection[e.section] ||= []).push(e);

const live = (e) => {
  if (e.path === 'videos/hero/hero.mp4') return { provider: heroVideo.provider, page: heroVideo.page, note: `desktop ${heroVideo.desktop.split('/').pop()}, mobile ${heroVideo.mobile.split('/').pop()}` };
  if (e.path.startsWith('images/hero/') && e.path.endsWith('.jpg')) return { provider: heroVideo.provider, page: heroVideo.page, note: 'video poster frame' };
  const r = remoteFor('/' + e.path);
  return r && { provider: r.provider, page: r.page, note: r.zoom ? 'close-up crop' : '' };
};
const required = m.filter((e) => !e.optional);
const liveCount = required.filter(live).length;
const done = required.filter(isDone).length;
const downloads = m.filter((e) => e.keywords && !e.derivedFrom).length;

let md = `# IMAGES.md: image and video replacement map

Generated from \`scripts/assets.manifest.json\` by \`node scripts/gen-images-md.mjs\`. Don't edit this file by hand.

**Status:** ${liveCount} of ${required.length} slots show a licensed photo or video, served from the Pexels or Unsplash CDN (configured in \`src/data/media/media.js\`).
${done} slots also have the licensed file saved locally. Every other local file is a neutral placeholder at the exact size, and it shows automatically if a remote file ever fails to load.
${downloads} distinct photos or videos fill these slots; the rest are close-up crops or poster frames of those.

## Ground rules
- **Nothing comes from thetaffy.in.** Every replacement comes from **Pexels**.
- **Licences:** the Pexels License and the Unsplash License both allow free commercial use and modification, and don't require attribution. The source page of every photo is linked below. Unsplash+ (paid) images are never used.
- **Hot-linking:** the site loads these photos straight from the Pexels and Unsplash CDNs, cropped to each slot's exact ratio. To host a photo yourself, save it at the local path and delete its entry in \`src/data/media/media.js\`.
- **People in photos:** the Pexels licence page doesn't mention model releases, and it forbids implying that people in the images endorse your product.
- **Before launch:** stock photos are right for design, development and demos. Replace them with your own photography, especially the product images, which should show the actual garment being sold.
- **Same size, no stretching:** each file is saved at the exact size listed. Every image renders with \`object-fit: cover\`, so a file with a slightly different ratio crops rather than stretches.

## Filling the slots automatically (recommended)
\`scripts/fetch-assets.mjs\` searches Pexels with the keywords below, crops each result to its slot, and fills in the source, creator and licence columns.

1. Get a free Pexels API key at https://www.pexels.com/api/.
2. In \`taffy-react\`, run:
   - Windows PowerShell: \`$env:PEXELS_API_KEY="your_key"; npm run assets:fetch\`
   - macOS or Linux: \`PEXELS_API_KEY=your_key npm run assets:fetch\`
3. Review the results with \`npm run dev\`, then swap any you don't like:
   - \`npm run assets:fetch -- --redo <slot path>\` takes the next search result.
   - \`npm run assets:fetch -- --pick <slot path> <pexels photo id>\` uses a specific photo.

## Filling a slot by hand
1. Search Pexels (or Unsplash) for the slot's keywords. Use only free-licence results, not Unsplash+.
2. Crop the photo to the exact size listed. If it has the same ratio, export it at the listed size.
3. Save it over \`public/<path>\`, keeping the same file name.
4. Fill in \`source\`, \`sourceUrl\`, \`creator\`, \`licence\` and \`status: "done"\` for that slot in \`scripts/assets.manifest.json\`, then run \`node scripts/gen-images-md.mjs\`.

`;

for (const [section, entries] of Object.entries(bySection)) {
  md += `\n## ${section}\n\n| File (\`public/…\`) | Size | Ratio | Use | Live media (source) | Licence | Local file |\n|---|---|---|---|---|---|---|\n`;
  for (const e of entries) {
    const l = live(e);
    const liveCell = l ? `[${l.provider}](${l.page})${l.note ? ` (${l.note})` : ''}` : e.optional ? 'optional' : '—';
    const local = isDone(e) ? `licensed file${e.sourceUrl ? ` ([${e.source}](${e.sourceUrl}))` : ''}` : e.optional ? '—' : 'placeholder';
    md += `| \`${e.path}\` | ${e.w}×${e.h} | ${e.ratio} | ${e.usage} | ${liveCell} | ${l ? `${l.provider} License` : '—'} | ${local} |\n`;
  }
}
fs.writeFileSync(new URL('docs/IMAGES.md', root), md);
console.log(`docs/IMAGES.md: ${done}/${required.length} required slots done`);
