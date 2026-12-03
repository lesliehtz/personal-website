// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://leslieheintz.com',
  base: '/',
  output: 'static',
  // Pages build to /path/index.html, so link to /path/ to avoid a redirect
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/thanks'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },

  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        limitInputPixels: false,
      },
    },
  },

  prefetch: {
    defaultStrategy: 'hover',
  },
});
