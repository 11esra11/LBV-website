// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.luisen-bildungsverein.de', // domain degisirse burasinin degismesi lazim!
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});