# @velocity-astro/ui

Velocity UI components for Astro and Tailwind CSS v4, copied into your project as source. Docs and live previews: **[deployvelocity.com/ui](https://deployvelocity.com/ui/)**.

```bash
npx @velocity-astro/ui init          # tokens, themes, styles and utilities, plus the @/ alias
npx @velocity-astro/ui add button    # a component and everything it uses
npx @velocity-astro/ui list          # every component
npx @velocity-astro/ui diff button   # which of its files differ from the latest
```

[Velocity UI Pro](https://deployvelocity.com/ui/pro/) blocks install the same way with the license key from your receipt:

```bash
npx @velocity-astro/ui login <key>            # checks the key, saves it in ~/.config/velocity-ui
npx @velocity-astro/ui add pro/hero-showcase  # a Pro block and the free components it uses
npx @velocity-astro/ui logout                 # forgets the key
```

After `init`, import the stylesheet once, in the layout every page uses:

```astro
---
import '@/styles/velocity-ui.css';
---
```

A file you changed is never replaced unless you pass `--overwrite`. Other options: `--dry-run`, `--no-install`, `--cwd <folder>`, `--registry <url>`. On a build server, set `VELOCITY_UI_LICENSE` in place of `login`.

MIT licensed. Built by the team behind [Velocity](https://deployvelocity.com).
