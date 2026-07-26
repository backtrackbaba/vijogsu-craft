import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vijogsucraft.com',
  output: 'static',
  integrations: [sitemap()],
  trailingSlash: 'always'
});
