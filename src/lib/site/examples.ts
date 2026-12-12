/**
 * Hand-written examples of a component, beyond its registry example: each
 * variant on its own, labelled. One file per example in
 * src/examples/<component>/<NN>-<slug>.astro; the number orders them and the
 * slug is the title ("02-with-icons" → "With icons"). The page shows the
 * file's source as the code.
 */
const components = import.meta.glob<{ default: unknown }>('../../examples/*/*.astro', { eager: true });
const sources = import.meta.glob<string>('../../examples/*/*.astro', { eager: true, query: '?raw', import: 'default' });

export interface Example {
  /** The slug, as in /preview/<component>/<id>/. */
  id: string;
  title: string;
  code: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- an Astro component
  Component: any;
}

const all = new Map<string, Example[]>();
for (const [file, mod] of Object.entries(components).sort(([a], [b]) => a.localeCompare(b))) {
  const match = file.match(/examples\/([^/]+)\/\d+-([^/]+)\.astro$/);
  if (!match) continue;
  const [, component, id] = match;
  const title = id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
  const list = all.get(component) ?? [];
  list.push({ id, title, code: sources[file] ?? '', Component: mod.default });
  all.set(component, list);
}

export const examplesOf = (component: string): Example[] => all.get(component) ?? [];
export const exampleCount = (component: string) => examplesOf(component).length;
