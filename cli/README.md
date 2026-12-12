# @velocity-astro/ui

Velocity UI components for Astro and Tailwind CSS v4, copied into your project as source. Docs and live previews: **[ui.deployvelocity.com](https://ui.deployvelocity.com)**.

```bash
npx @velocity-astro/ui init          # tokens, themes, styles and utilities, plus the @/ alias
npx @velocity-astro/ui add button    # a component and everything it uses
npx @velocity-astro/ui list          # every component
npx @velocity-astro/ui diff button   # which of its files differ from the latest
```

After `init`, import the stylesheet once, in the layout every page uses:

```astro
---
import '@/styles/velocity-ui.css';
---
```

A file you changed is never replaced unless you pass `--overwrite`. Other options: `--dry-run`, `--no-install`, `--cwd <folder>`, `--registry <url>`.

MIT licensed. Built by the team behind [Velocity](https://deployvelocity.com).
