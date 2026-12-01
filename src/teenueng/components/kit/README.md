# kit/ — vendored company Kit (source: `components/huuk/`)

Verbatim copies of the shared Huuk/Pugu Kit, kept inside this Astro project so
`astro check` / Vite resolve `@astrojs/vue` from our own `node_modules`
(cross-root imports outside the project break the checker's renderer lookup).

- `*.vue` (75 files) ← `components/huuk/ui/*.vue` — presentational primitives
- Skin/tokens ← `components/huuk/style.css`, vendored as `src/styles/kit.css`

The SFCs are untouched. When the Kit updates, re-copy + rebuild.
Rule: pages import from `./kit/*` (or `../kit/*`), never from the sibling
`components/huuk` tree directly.

Preview: `/components` page renders the dependency-free subset live.
Skipped in preview (need app context: `@/core`, `@/mock`, `@/composables`):
`StatusChip`, `Select`, `InfoTip`, `SocialMediaBar`, `HashtagGroups`,
`FeedGrid`, `StatusFunnel`, `QuestGraph`, `SheetGrid`-family, overlays.
