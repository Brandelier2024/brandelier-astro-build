// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://brandelier.in',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'never'
  },
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'brandelier.in' },
      { protocol: 'https', hostname: 'cms.brandelier.in' },
      { protocol: 'https', hostname: 'images.unsplash.com' }
    ]
  },
  vite: {
    plugins: [tailwindcss()]
  }
});