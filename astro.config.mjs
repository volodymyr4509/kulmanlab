import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { LastModified } from './src/utils/lastmod.mjs';

const lastModified = new LastModified();

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://kulmanlab.com',
  integrations: [
    sitemap({
      serialize: item => ({ ...item, lastmod: lastModified.of(item.url) }),
    }),
  ],
  devToolbar: { enabled: false },
});
