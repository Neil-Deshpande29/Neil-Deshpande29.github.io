# neil-site

My personal website: an About page and a Projects page. Built with [Astro](https://astro.build) and hand-written CSS, deployed to GitHub Pages on every push to `main`.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Add a project

Make one markdown file in `src/content/projects/`, for example `bible-compression.md`:

```md
---
title: Neural text compression
date: 2026-12-17
meta: ["Dec 2026", "PyTorch"]
note: Optional line after the description.
links:
  - { label: Code, href: "https://github.com/Neil-Deshpande29/...", primary: true }
table:                      # optional results panel
  title: Bits per byte on the King James Bible
  rows:
    - { label: gzip, value: "2.31" }
    - { label: My model, value: "1.62" }
---

Two or three sentences on what it is and the result.
```

Give every table row a `bar` (0 to 100) to draw a bar chart, like the arithmetic project. Projects are sorted newest first by `date`. `draft: true` hides a project. The schema in `src/content.config.ts` checks every file at build time.

## Edit the About page

The rows under Now and Before Penn and the contact links live in `src/data/site.ts`. The quote and intro are in `src/pages/index.astro`. Colors, fonts and spacing are CSS variables at the top of `src/styles/global.css`.

## Deploy

1. Push this folder to a GitHub repo named `Neil-Deshpande29.github.io`.
2. In the repo: Settings, Pages, Source: GitHub Actions.
3. Every push to `main` builds and publishes to https://neil-deshpande29.github.io.

Custom domain: https://neildeshpande.me (registered at Namecheap through the GitHub Student Developer Pack). `site` in `astro.config.mjs` is set to it, `public/CNAME` contains `neildeshpande.me`, and DNS at Namecheap points the apex at GitHub Pages and `www` at the apex. The old address https://neil-deshpande29.github.io redirects to it.
