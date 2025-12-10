# Poppi Web (Astro)

This is the Poppi marketing site built with [Astro 5](https://astro.build/). Content is driven by JSON and rendered through modular blocks/components.

## Project structure

- `src/pages/index.astro` — home page (uses `src/content/poppi/home.json`).
- `src/pages/maestro.astro` — “Postani maestro” page (uses `src/content/poppi/maestro.json`).
- `src/content/poppi/home.json` & `src/content/poppi/maestro.json` — primary content sources (copy, links, image paths).
- `src/components/poppi/blocks/*` — UI blocks used by the page.
- `src/assets` — source of images/icons. These are copied to `public/assets` on build.
- `public` — static assets served at runtime (final copies of images/icons).
- `scripts/sync-assets.mjs` — copies everything from `src/assets` to `public/assets` (runs automatically before `npm run build`; can be run manually with `npm run sync:assets`).

## Commands

- `npm install` — install dependencies.
- `npm run dev` — start local dev server.
- `npm run check` — Astro/type checks.
- `npm run build` — copy assets then build to `dist/`.
- `npm run preview` — preview the built site.
- `npm run sync:assets` — manually copy `src/assets` → `public/assets`.

## Content & assets

- All content lives in `src/content/poppi/home.json`. Keep image paths absolute (e.g. `/assets/images/content/how-it-works-1.png`).
- In development you can edit files in `src/assets`; the prebuild step ensures `public/assets` stays in sync for production builds.
- If you add new images/icons, place them in `src/assets/...` and rerun `npm run sync:assets` (or `npm run build`) so the copies land in `public/assets`.

## Deployment

Run `npm run build` and deploy the generated `dist/` folder to your host or CDN.
