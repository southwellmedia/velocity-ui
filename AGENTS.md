# Velocity UI site — Agent Guide

ui.deployvelocity.com: the docs for Velocity UI, the component kit of the Velocity starter (`southwellmedia/velocity`). Astro 7 · Tailwind CSS v4 · TypeScript (strict) · pnpm 10.

## Where things come from

- **The components are not written here.** They live in `southwellmedia/velocity` (`src/components/`, listed in its `component-registry.json`) and reach this site through the registry the starter's demo serves (`/r/registry.json`, `/r/<name>.json`, made by its `scripts/ui-registry.mjs`). `pnpm sync` (`scripts/sync.mjs`) writes every registry file where the item says, exactly as `npx shadcn add` would, plus `src/data/registry.json` (each component's docs: description, example, props, types, tips, files) and a preview per component in `src/previews/`. Never edit a synced file: fix the component in the starter, release, deploy the demo, then `pnpm sync`. `src/data/synced-files.json` lists what sync owns.
- `pnpm sync -- --registry http://localhost:4402/r` syncs from a local build of the starter (`pnpm build` there, then serve `dist/client`). `pnpm sync:check` fails when anything differs from the registry.
- **Previews** are made from each registry example, with its links sent to `#` and its images drawn as a neutral picture (`previewSource`). When an example can't run as written (it names a file of a project), write `src/previews/custom/<name>.astro`; it wins, and sync stops writing that one.

## What is the site's own

- `public/r/`: the registry, served again from this site (synced; each item's dependencies point at ui.deployvelocity.com/r).
- `cli/`: the `@velocity-astro/ui` command (`init`, `add`, `list`, `diff`), no dependencies, tested with `node --test` against a fake registry. The site shows only this command; never show another tool's install command.
- `scripts/sizes.mjs`: which components get the S/M/L switch on their page and their example at each size (`src/previews/sizes/`, synced; `/preview/<name>/size-<size>/`).
- **The words of the home page, the Pro page and the footer** are edited in Velocity CMS, in the main deployvelocity.com editor: the single page "Velocity UI site" (`ui-site`, `southwellmedia/velocity-marketing` `cms/ui-model.mjs`, seed `cms/seed/ui-site.json`), served as JSON at https://deployvelocity.com/api/ui-site.json (cleared on every publish). `src/lib/site/words.ts` reads it and lays it over `src/data/words.json`, the site's own words, filling `{components}`, `{react}`, `{proBlocks}`, `{price}`. No token or database: it is public text. The home and Pro pages are drawn on demand (`prerender = false`, Vercel adapter, `LIVE_CACHE`: a minute at the CDN), so a publish shows within a minute; the footer on other pages follows at the next deploy. `VELOCITY_UI_WORDS_URL=off` builds without the CMS. A new field goes in all three: the model, the seed and `words.json`.
- `src/styles/site.css`: the site's look over Velocity UI's styles (the only file of `src/styles/` that is the site's): Geist and Geist Mono, a fixed type scale (14px body; Velocity's scale grows with the window and reads large here), Velocity orange deep enough for white text (`--brand-fill`, `--brand-ink`). Previews use it too.
- `src/examples/<component>/<NN>-<slug>.astro`: hand-written examples, each variant on its own with a title from the slug, shown on the component's page with Preview and Code tabs and served at `/preview/<component>/<slug>/` (`src/lib/site/examples.ts`).
- `src/components/site/Logomark.astro`: the real Velocity logomark (also `public/favicon.svg`). Never draw another mark.
- `src/pages/`: `index.astro` (landing), `components/index.astro`, `components/[name].astro` (one page per component), `preview/[...path].astro` (the component or one of its examples alone, framed on its page, `noindex`), `docs/installation.astro`.
- `src/layouts/`: `Layout.astro` (head, fonts, theme), `DocsLayout.astro` (side column).
- `src/components/site/`: header, footer, `CodePanel` (Shiki, light and dark, copy button), `Preview` (the frame, width switch, theme sync).
- `src/lib/site/`: `docs.ts` (the data, groups, install command), `previews.ts`, `frame.ts` (the preview page's side of the frame).

## Rules

- Build pages from the synced components and design tokens (`bg-background`, `text-foreground-muted`, `bg-brand-600`), never raw colours.
- Every page and every preview must pass axe WCAG 2 A/AA in light and dark: `pnpm test:e2e`. A failure in a preview is a bug in the component: fix it in the starter.
- Icons are Lucide, through the synced `Icon` component.
- `pnpm validate` (astro check, unit tests, build) before a commit.
- The bar is premium and quiet, like prestigeui.com/components: small fixed type, Geist, white text on orange, one idea per preview. No decoration for its own sake.
