/**
 * Genera versiones WebP (800 y 1280 px de ancho) de las fotos de public/media/gallery y public/media/hero.
 * Corre solo antes de `npm run build` (prebuild). Es idempotente: no vuelve a generar lo que ya existe,
 * así que una foto nueva subida desde Pages CMS queda optimizada en el siguiente deploy.
 */
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const DIRS = ['public/media/gallery', 'public/media/hero'];
const WIDTHS = [800, 1280];

let sharp;
try {
  ({ default: sharp } = await import('sharp'));
} catch {
  console.warn('[optimize-media] sharp no disponible; se omite la generación de WebP.');
  process.exit(0);
}

for (const dir of DIRS) {
  let files = [];
  try {
    files = await readdir(dir);
  } catch {
    continue;
  }
  for (const file of files) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const input = path.join(dir, file);
    const base = file.replace(/\.[^.]+$/, '');
    const meta = await sharp(input).metadata();
    for (const w of WIDTHS) {
      if (!meta.width || meta.width < w) continue; // sin ampliar
      const output = path.join(dir, `${base}-${w}.webp`);
      try {
        const [a, b] = await Promise.all([stat(input), stat(output)]);
        if (b.mtimeMs >= a.mtimeMs) continue;
      } catch {}
      await sharp(input).resize({ width: w }).webp({ quality: 74 }).toFile(output);
      console.log('[optimize-media]', output);
    }
  }
}
