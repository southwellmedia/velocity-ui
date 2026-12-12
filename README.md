# Velocity UI

The site at **ui.deployvelocity.com**: docs, live previews and install commands for every Velocity UI component.

Velocity UI is the component kit of the [Velocity starter](https://github.com/southwellmedia/velocity): accessible, translated and themed Astro components for Tailwind CSS v4, which install into any Astro project with the shadcn CLI:

```bash
npx shadcn@latest add https://demo.deployvelocity.com/r/init.json
npx shadcn@latest add https://demo.deployvelocity.com/r/button.json
```

## How this site works

The components are made in the starter repo and served as a registry by its demo site. This site installs them from that registry, the way any project would, so every build shows exactly what people get.

```bash
pnpm install
pnpm sync          # bring the components and their docs in from the registry
pnpm dev
```

| Task | Command |
|---|---|
| Dev server | `pnpm dev` |
| Sync from the live registry | `pnpm sync` |
| Sync from a local starter build | `pnpm sync -- --registry http://localhost:4402/r` |
| Is the site in step with the registry? | `pnpm sync:check` |
| Type check, unit tests, build | `pnpm validate` |
| Accessibility of every page and preview | `pnpm test:e2e` |

Synced files (the components, `src/styles/` except `site.css`, `src/lib/velocity-ui/`, `src/data/`, `src/previews/*.astro`) are never edited here. See [AGENTS.md](AGENTS.md).

## License

MIT
