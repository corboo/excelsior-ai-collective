import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://desk.excelsioraicollective.com',
  integrations: [sitemap()],
});
