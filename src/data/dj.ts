/**
 * DJ Ñanky — el contenido vive en src/content/dj.json (editable desde Pages CMS, ver .pages.yml).
 * Este módulo antepone el `base` de Astro a las rutas de media (GitHub Pages / Cloudflare Pages)
 * y, para las fotos, detecta las versiones WebP generadas por scripts/optimize-media.mjs.
 */
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import content from '../content/dj.json';

const rawBase = import.meta.env.BASE_URL || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const asset = (p: string) =>
  /^(https?:)?\/\//.test(p) ? p : `${base}${p.replace(/^\//, '')}`;

export interface Picture {
  src: string;
  srcset?: string;
  width?: number;
  height?: number;
}

/** Foto + variantes WebP (si existen en public/) + dimensiones intrínsecas. */
async function picture(p: string): Promise<Picture> {
  const src = asset(p);
  if (/^(https?:)?\/\//.test(p)) return { src };
  const file = path.join(process.cwd(), 'public', p.replace(/^\//, ''));
  if (!existsSync(file)) return { src };
  const dir = path.dirname(file);
  const name = path.basename(file).replace(/\.[^.]+$/, '');
  const urlDir = asset(path.posix.dirname(p));
  const variants = readdirSync(dir)
    .map((f) => f.match(new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-(\\d+)\\.webp$`)))
    .filter((m): m is RegExpMatchArray => !!m)
    .map((m) => ({ w: Number(m[1]), url: `${urlDir}/${m[0]}` }))
    .sort((a, b) => a.w - b.w);
  let width: number | undefined;
  let height: number | undefined;
  try {
    const meta = await sharp(file).metadata();
    width = meta.width;
    height = meta.height;
  } catch {}
  return {
    src,
    srcset: variants.length ? variants.map((v) => `${v.url} ${v.w}w`).join(', ') : undefined,
    width,
    height,
  };
}

export const dj = {
  ...content,
  gallery: await Promise.all(
    content.gallery.map(async (item) => ({
      ...item,
      src: asset(item.src),
      pic: await picture(item.src),
      video: 'video' in item && item.video ? asset(item.video as string) : undefined,
      poster: 'poster' in item && item.poster ? asset(item.poster as string) : undefined,
    })),
  ),
  videos: content.videos.map((item) => ({
    ...item,
    src: asset(item.src),
    poster: asset(item.poster),
  })),
  heroMedia: {
    image: asset(content.heroMedia.image),
    pic: await picture(content.heroMedia.image),
    video: asset(content.heroMedia.video),
  },
};

export type DjData = typeof dj;
