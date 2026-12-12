/**
 * Each component's live preview: a hand-written one in src/previews/custom/
 * wins over the one scripts/sync.mjs made from its registry example.
 */
const made = import.meta.glob<{ default: unknown }>('../../previews/*.astro', { eager: true });
const written = import.meta.glob<{ default: unknown }>('../../previews/custom/*.astro', { eager: true });

const byName = (modules: Record<string, { default: unknown }>) =>
  Object.fromEntries(Object.entries(modules).map(([file, mod]) => [file.replace(/^.*\/(.+)\.astro$/, '$1'), mod.default]));

const previews: Record<string, unknown> = { ...byName(made), ...byName(written) };

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- an Astro component
export const previewOf = (name: string): any => previews[name];
export const hasPreview = (name: string) => name in previews;
