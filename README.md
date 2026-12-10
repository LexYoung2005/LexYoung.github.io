# Lexing Yang / 杨乐行

Bilingual research homepage for digital twins, decision-aware learning, and robotic systems. Built with Next.js 16, React 19, and static export for GitHub Pages.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. The homepage follows the browser language or a stored preference. Use `/?lang=zh` or `/?lang=en` for explicit links. Project pages use `/projects/<slug>/<zh|en>/`.

## Validate and build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The build exports to `out/`. The existing GitHub Actions workflow deploys the export when changes are pushed to `main`.

## Content

- `app/page.tsx`: original homepage layout with updated Chinese and English content.
- `content/projects/`: bilingual Markdown project pages.
- `lib/projects.ts`: allowed project slugs and local content loading.
- `public/images/research/`: figures extracted from the supplied FLIT and YAW manuscripts.
- `public/images/tools/`: existing desktop screenshots, optimized for the tool cards.
- `lib/use-page-motion.ts`: viewport reveals, reduced-motion preferences, and video visibility.
- `ASSET_SOURCES.md`: source details, attribution, and interpretation of evaluation results.

Legacy project routes remain available. No headshot is included. Full private source documents are not bundled into the website.

The original monochrome layout and glass navigation are retained. Motion uses CSS and IntersectionObserver without an animation dependency; content remains visible without JavaScript. The homepage has a mobile navigation menu, active-section indicators, and a reading progress line.

Project cards use native same-origin links so supporting browsers can animate navigation with cross-document View Transitions. Project details also have staggered entrance animations as a fallback; reduced-motion preferences disable both effects.
