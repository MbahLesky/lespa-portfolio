/**
 * Compress portfolio images for display.
 *
 *   node scripts/compress-images.mjs <input-dir> <output-dir> [maxWidth=1800] [quality=80]
 *
 * Every PNG/JPG/WebP in <input-dir> becomes a WebP in <output-dir>, resized to
 * at most maxWidth (never enlarged). Keep the full-size originals for the
 * download zips in public/downloads/, not in public/work/.
 *
 * Sharp ships with Next.js, so nothing extra to install. On Vercel, next/image
 * then serves each one as AVIF or WebP at the size the visitor's screen needs.
 */
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [, , inDir, outDir, maxW = "1800", q = "80"] = process.argv;
if (!inDir || !outDir) {
  console.error("Usage: node scripts/compress-images.mjs <input-dir> <output-dir> [maxWidth] [quality]");
  process.exit(1);
}

await mkdir(outDir, { recursive: true });
let before = 0;
let after = 0;
for (const name of (await readdir(inDir)).sort()) {
  if (!/\.(png|jpe?g|webp)$/i.test(name)) continue;
  const src = path.join(inDir, name);
  const dest = path.join(outDir, name.replace(/\.(png|jpe?g|webp)$/i, ".webp"));
  await sharp(src)
    .resize({ width: Number(maxW), withoutEnlargement: true })
    .webp({ quality: Number(q), effort: 6, smartSubsample: true })
    .toFile(dest);
  const a = (await stat(src)).size;
  const b = (await stat(dest)).size;
  before += a;
  after += b;
  console.log(`${name}: ${(a / 1024).toFixed(0)} KB -> ${(b / 1024).toFixed(0)} KB`);
}
console.log(`Total: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(2)} MB`);
