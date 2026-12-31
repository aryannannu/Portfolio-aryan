// Makes the WebP sizes the site serves from the originals in media/. Run after adding or changing a picture: npm run images
import { fileURLToPath } from 'node:url';
import { copyFileSync, mkdirSync, readdirSync, rmSync, writeFileSync, statSync } from 'node:fs';
import sharp from 'sharp';
const root = new URL('../', import.meta.url), at = p => new URL(p, root), sizes = {}; let before = 0, after = 0;
const make = async (from, to, key, widths) => {
  const file = at(from), src = fileURLToPath(file), { width } = await sharp(src).metadata();
  before += statSync(file).size; sizes[key] = [...widths.filter(w => w < width * .85), width];
  for (const w of sizes[key]) { const out = at(`${to}-${w}.webp`);
    // a picture that is already WebP is not compressed a second time at full size
    if (w === width && from.endsWith('.webp')) copyFileSync(file, out);
    else await sharp(src).resize({ width: w }).webp({ quality: 82, smartSubsample: true, effort: 6 }).toFile(fileURLToPath(out));
    after += statSync(out).size; }
};
rmSync(at('public/assets/work/'), { recursive: true, force: true });
for (const dir of readdirSync(at('media/work/'))) { mkdirSync(at(`public/assets/work/${dir}/`), { recursive: true });
  for (const f of readdirSync(at(`media/work/${dir}/`))) { const name = f.replace(/\.\w+$/, ''), phone = /^(mobile|client|technician)-/.test(f); await make(`media/work/${dir}/${f}`, `public/assets/work/${dir}/${name}`, `${dir}/${name}`, phone ? [360] : name.endsWith('-m') ? [480] : [480, 800, 1200]); } }
await make('media/aryan-choudhary-1000.jpg', 'public/assets/aryan-choudhary', 'portrait', [400, 700]);
writeFileSync(at('content/image-sizes.json'), JSON.stringify(sizes, null, 1) + '\n');
console.log(`Originals ${(before / 1e6).toFixed(1)} MB, all sizes together ${(after / 1e6).toFixed(1)} MB, ${Object.keys(sizes).length} pictures`);
