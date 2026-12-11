import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const output = path.join(root, 'public', 'photos');
await fs.mkdir(output, { recursive: true });
await fs.mkdir(path.join(root, 'src'), { recursive: true });
const files = (await fs.readdir(path.join(root, 'images'))).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort((a, b) => a.localeCompare(b));
const rotationCorrections = { 'IMG-20241207-WA0059.jpg': 90, 'Snapchat-969689795.jpg': 90 };
const manifest = [];
for (let i = 0; i < files.length; i++) {
  const source = path.join(root, 'images', files[i]);
  const name = `memory-${String(i + 1).padStart(2, '0')}`;
  const full = path.join(output, `${name}.webp`);
  const thumb = path.join(output, `${name}-small.webp`);
  const metadata = await sharp(source).metadata();
  const correction = rotationCorrections[files[i]] || 0;
  const rotated = [5, 6, 7, 8].includes(metadata.orientation) !== (correction === 90 || correction === 270);
  const width = rotated ? metadata.height : metadata.width;
  const height = rotated ? metadata.width : metadata.height;
  // autoOrient also removes EXIF location and device information from published photos.
  await sharp(source).autoOrient().rotate(correction).resize({ width: 1400, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toFile(full);
  await sharp(source).autoOrient().rotate(correction).resize({ width: 480, height: 640, fit: 'inside', withoutEnlargement: true }).webp({ quality: 76 }).toFile(thumb);
  manifest.push({ id: i + 1, src: `/photos/${name}.webp`, thumb: `/photos/${name}-small.webp`, original: files[i], width, height });
}
await fs.writeFile(path.join(root, 'src', 'photos.json'), JSON.stringify(manifest, null, 2));
console.log(`Prepared all ${manifest.length} photos in two sizes.`);
