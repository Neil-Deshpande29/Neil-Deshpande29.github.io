import { defineConfig } from 'astro/config';

// When the custom domain is live, change `site` to 'https://neildeshpande.me'
// and add public/CNAME containing just: neildeshpande.me
export default defineConfig({
  site: 'https://neil-deshpande29.github.io',
  build: { format: 'directory' },
});
