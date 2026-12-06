# Homepage design verification

Reviewed on 2026-12-06 as an ordinary extension of the existing Monoline notes system. The owner approved the simple notes style and direct implementation; this pass does not establish a new global visual identity. The finish review's disposition is **ship at the scored-fix and image-delivery regression scopes**, after the below-360px product-column correction.

## Evidence checked

- Product and surface authority: `PRODUCT.md` and `.impeccable/surfaces/src-pages-index-astro.md`.
- Implemented surface: `src/pages/index.astro`.
- Incumbent system: `src/styles/tokens.css`, `theme.css`, `global.css`, `monoline.css`, and `astro.config.mjs`.
- Shared frame: `src/layouts/Base.astro`, `src/components/common/Header.astro`, and `Footer.astro`.
- Existing full-page captures: `.impeccable/review/desktop.jpg`, `mobile.jpg`, `desktop-dark.jpg`, and `mobile-320.jpg`. These were visually inspected; no new browser session or server was started for this documentation pass.

## System continuity

The homepage retains the 52rem outer frame, white/near-black page surfaces, muted metadata, thin separators, and purple accent pair from the shared tokens. Headers and metadata retain Atkinson Hyperlegible Mono through the existing heading/mono variables. The notes body remains governed by its separate 38rem reading width and source-gutter rules.

The desktop composition introduces the creator before the actual BeforeShorts time-wallet screenshot, then lists other projects and recent notes. The 390px capture keeps product copy and the screenshot together. The 320px capture shows wrapped navigation, a visible CTA, and the screenshot alongside the copy; the implemented below-360px rule reduces its column from 115px to 95px. Desktop dark mode uses the same layout and existing theme tokens. These captures support the inspected visual states, not a claim of exhaustive interaction or accessibility testing.

The page's display heading, rounded featured panel, CTA, avatar, and screenshot treatment are local composition choices. Their sizes, radii, and screenshot shadow have not been promoted into shared tokens or global design rules. `DESIGN.md` and `.impeccable/design.json` were not created or changed.

## Existing drift and limits

`tokens.css` and `astro.config.mjs` describe Atkinson Hyperlegible Next as the reading face, while the existing `theme.css` overrides `--font-body` with a Source Han Serif SC/Helvetica/Charter fallback stack. This report records the actual override rather than treating the comments as rendered truth. The override was preserved; reconciling it is outside this extension's scope.

The 320px introduction wraps more heavily, and the dark capture gives the dark avatar less separation from its background. These observations are not new reusable design rules or additional repairs. The finish review's scoped acceptance remains unchanged. Arrow glyphs and local type choices likewise receive no new global endorsement from this documentation pass.

Production deployment and domain migration are separate from visual acceptance; their pending gates are recorded in `docs/migration/agiiga.md`.

## Image delivery verification

A subsequent Lighthouse check identified oversized original image transfers. The homepage now uses Astro Image and the migrated product route uses getImage to serve responsive WebP variants, retaining all seven original app assets. The same four homepage captures and the product-mobile capture were refreshed from the production build. The finish reviewer confirmed preserved composition, proportions, and adequate image clarity with no material visual regression; the responsive fix remains resolved.
