import { defineConfig } from 'astro/config';

// Custom domain: neildeshpande.me (Namecheap, via the GitHub Student Developer Pack).
// public/CNAME must contain just that domain. DNS lives at Namecheap: four A records on the
// apex pointing at GitHub Pages (185.199.108.153, .109.153, .110.153, .111.153) and
// a CNAME for www pointing at neildeshpande.me.
export default defineConfig({
  site: 'https://neildeshpande.me',
  build: { format: 'directory' },
});
