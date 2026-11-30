# HANDOFF

## Setup (for Claude Code): get the site live on GitHub Pages (DONE Nov 30, kept for reference)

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

## Done (Nov 30, 2026): custom domain neildeshpande.me
- Domain registered at Namecheap on 2026-11-16 (expires 2027-11-16) through the GitHub Student Developer Pack. DNS was already correct: four A records on the apex pointing at GitHub Pages and `www` CNAME to the apex.
- Repo side: `site` in `astro.config.mjs` set to https://neildeshpande.me, `public/CNAME` added, custom domain set on the Pages settings. GitHub issued the certificate (state approved, expires 2027-02-28, renews automatically) and "Enforce HTTPS" is on.
- Checked: https://neildeshpande.me/ and /projects/ load over HTTPS, http://www.neildeshpande.me redirects to the apex, and the old https://neil-deshpande29.github.io redirects to https://neildeshpande.me.
- Known gap: **https://www.neildeshpande.me shows a certificate warning.** The certificate covers only neildeshpande.me. The `www` CNAME at Namecheap points at `neildeshpande.me.`; GitHub's recommended target is `neil-deshpande29.github.io.`. Fix at Namecheap (Domain List, Manage, Advanced DNS): edit the `www` CNAME record's value to `neil-deshpande29.github.io.`, then re-save the custom domain in the repo's Pages settings (or run `gh api -X PUT repos/Neil-Deshpande29/Neil-Deshpande29.github.io/pages -f cname=neildeshpande.me`) so GitHub reissues the certificate including www.

## Done (Nov 30, 2026): site is live
- Live at https://neil-deshpande29.github.io (About and Projects both load with styles, all three projects show).
- Repo: https://github.com/Neil-Deshpande29/Neil-Deshpande29.github.io (public), Pages source set to GitHub Actions, first deploy succeeded in about 10 seconds.
- Local copy: `~/Penn/Projects/neil-site`. Node 24.20 and npm 11 were used for the build check ("2 page(s) built").
- Every push to `main` redeploys. GitHub shows a harmless warning that `actions/checkout@v4` and `actions/setup-node@v4` target Node 20; bump the action versions in `.github/workflows/deploy.yml` when newer ones are out.

## Done (Nov 29, 2026)
- v1 of the site: About (quote hero with red car drawing, intro, Now, Before Penn) and Projects, newest first (CoT arithmetic, Rewire, smart grid research).
- Projects are a typed content collection sorted by `date`; GitHub Pages deploy workflow in `.github/workflows/deploy.yml`.

## Next
- Add Bible compression when it has a result (one markdown file in `src/content/projects/`).
- Maybe: a page per project, resume PDF link.

## Decisions
- Astro over plain HTML so the sidebar and footer live in one place and projects are one file each.
- Google Fonts link instead of self-hosted fonts to keep dependencies at one (astro).
- No Ferrari badge or team car artwork (trademarks); the hero car is an original drawing.
- No teammate credits on Rewire (they're on Devpost), no results table on the arithmetic project.
