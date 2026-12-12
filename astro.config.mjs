// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Cloudflare Pages define CF_PAGES=1 en el build: dominio propio, base '/'.
// En cualquier otro caso se mantiene GitHub Pages: https://felipebarraza6.github.io/dj_web_pinky/
const isCloudflare = process.env.CF_PAGES === '1';

export default defineConfig({
  site: isCloudflare ? 'https://djparaeventosnanky.cl' : 'https://felipebarraza6.github.io',
  base: isCloudflare ? '/' : '/dj_web_pinky',
  vite: {
    plugins: [tailwindcss()],
  },
});
