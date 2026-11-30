# HANDOFF

## Setup (for Claude Code): get the site live on GitHub Pages

Do these in order from the repo root (this folder). Stop and tell Neil if a step fails.

1. **Node:** `node -v` must be 22.23 or newer. If not, `brew install node@22` and make sure it's on PATH.
2. **Build check:** `npm install && npm run build`. Must finish with "2 page(s) built".
3. **GitHub CLI:** `gh auth status`. If not logged in, ask Neil to run `gh auth login` (don't enter credentials for him). If `gh` is missing, `brew install gh`.
4. **Create the repo (don't push yet):**
   `gh repo create Neil-Deshpande29/Neil-Deshpande29.github.io --public`
   If it already exists, skip this.
5. **Turn on Pages with GitHub Actions as the source** (before pushing, so the first deploy works):
   `gh api -X POST repos/Neil-Deshpande29/Neil-Deshpande29.github.io/pages -f build_type=workflow`
   If it says Pages already exists, run the same with `-X PUT`.
6. **Commit and push:**
   ```bash
   git init
   git add .
   git commit -m "First version of my site"
   git branch -M main
   git remote add origin https://github.com/Neil-Deshpande29/Neil-Deshpande29.github.io.git
   git push -u origin main
   ```
7. **Watch the deploy:** `gh run watch` (pick "Deploy to GitHub Pages"). If it failed because Pages wasn't ready, `gh run rerun --failed`.
8. **Verify:** open https://neil-deshpande29.github.io and check both pages (About, Projects) load with styles.
9. Tell Neil the live URL and update this file's Done section.

## Done (Nov 29, 2026)
- v1 of the site: About (quote hero with red car drawing, intro, Now, Before Penn) and Projects, newest first (CoT arithmetic, Rewire, smart grid research).
- Projects are a typed content collection sorted by `date`; GitHub Pages deploy workflow in `.github/workflows/deploy.yml`.

## Next
- Add Bible compression when it has a result (one markdown file in `src/content/projects/`).
- Custom domain neildeshpande.me once registered: set `site` in `astro.config.mjs`, add `public/CNAME`, point DNS at GitHub Pages.
- Maybe: a page per project, resume PDF link.

## Decisions
- Astro over plain HTML so the sidebar and footer live in one place and projects are one file each.
- Google Fonts link instead of self-hosted fonts to keep dependencies at one (astro).
- No Ferrari badge or team car artwork (trademarks); the hero car is an original drawing.
- No teammate credits on Rewire (they're on Devpost), no results table on the arithmetic project.
