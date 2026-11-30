# CLAUDE.md

Mode: ship. Claude pairs on this repo.

## What this is
Neil's personal site. Astro static build, no UI kit, no client JavaScript. Two pages: About (`src/pages/index.astro`) and Projects (`src/pages/projects.astro`). Shared chrome (sidebar, column lines, footer) is in `src/layouts/Base.astro` and `src/components/`.

## Commands
- `npm run dev`, `npm run build`. The build must pass before any push; the content schema fails the build on a bad project file.

## Adding a project
One markdown file in `src/content/projects/` (see README). Draft it from the project's README: lead with the result, two or three sentences, real numbers only from the repo's results files.

## Design rules
- Look: off-white page, faint column lines, sticky left sidebar, numbered sections, Geist for headings and UI, Source Serif 4 for body, Geist Mono for meta lines and footer.
- One accent: racing red `--red`. Use it sparingly (hero stripe, sidebar chip, current-page tick, highlighted bars, table links).
- No gradients, glass, emoji, icons, drop shadows, rounded cards, or typing animations. No brand logos.
- All colors, fonts and widths are variables at the top of `src/styles/global.css`.

## Writing style
Casual and direct. No em dashes, no "it's not X, it's Y", no buzzwords. Don't describe Neil as currently doing research with a lab unless he says so.
