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

const sized = import.meta.glob<{ default: unknown }>('../../previews/sizes/*/*.astro', { eager: true });

/** A component's preview at one of its sizes (made by scripts/sync.mjs). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- an Astro component
export const sizedPreviewOf = (name: string, size: string): any => sized[`../../previews/sizes/${name}/${size}.astro`]?.default ?? writtenOf(name);
/** A hand-written preview, which takes a `size` prop where its component has sizes. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- an Astro component
const writtenOf = (name: string): any => byName(written)[name];
