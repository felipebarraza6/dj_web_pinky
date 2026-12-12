/**
 * DJ Ñanky — el contenido vive en src/content/dj.json (editable desde Pages CMS, ver .pages.yml).
 * Este módulo solo antepone el `base` de Astro a las rutas de media (GitHub Pages / Cloudflare Pages).
 */
import content from '../content/dj.json';

const rawBase = import.meta.env.BASE_URL || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const asset = (path: string) =>
  /^(https?:)?\/\//.test(path) ? path : `${base}${path.replace(/^\//, '')}`;

export const dj = {
  ...content,
  gallery: content.gallery.map((item) => ({
    ...item,
    src: asset(item.src),
    video: 'video' in item && item.video ? asset(item.video as string) : undefined,
    poster: 'poster' in item && item.poster ? asset(item.poster as string) : undefined,
  })),
  videos: content.videos.map((item) => ({
    ...item,
    src: asset(item.src),
    poster: asset(item.poster),
  })),
  heroMedia: {
    image: asset(content.heroMedia.image),
    video: asset(content.heroMedia.video),
  },
};

export type DjData = typeof dj;
