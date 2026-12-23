# Kothok — Podcast landing page

A Next.js (App Router, TypeScript, CSS Modules) build of the **"Landing · single page"** frame from the Kothok Podcast Figma file. Desktop matches the 1920px design; the layout adapts down to phones (360px).

**Live:** https://dipto7.github.io/kothok-podcast/

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `src/app/` — layout, global design tokens (`globals.css`), page shell
- `src/components/` — `Sidebar`, `PlayerBar`, shared `Waveform`
- `src/components/sections/` — one component per landing section (Home, Discover, Channels, Live, Library, Create channel, Studio, Premium, About, Contact)
- `public/assets/` — images and icons exported from Figma

Sidebar links, search, bell, avatar and section buttons smooth-scroll to their section, as in the Figma prototype.

## Deploy

Every push to `main` builds a static export (`GITHUB_PAGES=true npm run build` → `out/`) and publishes it to GitHub Pages via `.github/workflows/deploy.yml`.
