/**
 * Brings Velocity UI into this site from its registry, the way any Astro
 * project gets it: every item's files are written where the item says, so
 * the site renders exactly what `npx @velocity-astro/ui add` installs.
 *
 *   node scripts/sync.mjs                         # from the live registry
 *   node scripts/sync.mjs --registry http://localhost:4402/r
 *   node scripts/sync.mjs --check                 # exit 1 if anything differs
 *
 * Besides the files, it writes:
 * - src/data/registry.json: each component's docs (description, example,
 *   props, tips, files, dependencies), which the docs pages read;
 * - public/r/: the registry itself, served again from this site.
 * - src/previews/<name>.astro: each component's live preview, made from its
 *   example. A hand-written one in src/previews/custom/<name>.astro wins.
 * The files it wrote last time are listed in src/data/synced-files.json, so a
 * file the registry no longer has is removed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sizesOf, withSize } from './sizes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DEFAULT_REGISTRY = 'https://demo.deployvelocity.com/r';
const DATA = 'src/data/registry.json';
/** Where this site serves the registry again, for `npx @velocity-astro/ui` (and any shadcn-format client). */
export const SITE_REGISTRY = 'https://deployvelocity.com/ui/r';
const SERVED = 'public/r';
const LIST = 'src/data/synced-files.json';
const PREVIEWS = 'src/previews';

/** A neutral picture for the examples that name an image of the reader's site. */
export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 90'%3E%3Crect width='160' height='90' fill='%23888' fill-opacity='.12'/%3E%3Cg fill='%23888' fill-opacity='.35'%3E%3Ccircle cx='68' cy='37' r='4'/%3E%3Cpath d='M58 56l10-11 7 7 6-5 11 9z'/%3E%3C/g%3E%3C/svg%3E";

/**
 * A component's preview, from its registry example. The example names pages
 * and images of a site this one doesn't have, so its images become a neutral
 * picture and its links lead nowhere ("#"). The docs show the example as written.
 */
export function previewSource(name, example) {
  const body = example
    .replace(/^---\n/, '')
    .replace(/\bsrc=(["'])\/(?!\/)[^"']*\1/g, `src="${PLACEHOLDER_IMAGE}"`)
    .replace(/\bsrc:\s*(["'])\/(?!\/)[^"']*\1/g, `src: "${PLACEHOLDER_IMAGE}"`)
    .replace(/(["'])\/(?!\/)[\w\-./#?=&]*\1/g, "'#'");
  return `---\n// Made by scripts/sync.mjs from the registry example of "${name}". Don't edit: write src/previews/custom/${name}.astro instead.\n${body}`;
}

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
}

/** Every file the registry gives, the docs data and the previews, by path. */
export async function fromRegistry(registry) {
  const index = await getJson(`${registry}/registry.json`);
  const items = await Promise.all(index.items.map((item) => getJson(`${registry}/${item.name}.json`)));
  // Served again from this site, every item pointing at its neighbours here.
  const here = (url) => url.replace(/^.*\/([^/]+\.json)$/, `${SITE_REGISTRY}/$1`);
  const served = (item) => (item.registryDependencies ? { ...item, registryDependencies: item.registryDependencies.map(here) } : item);
  const files = new Map();
  for (const item of items) for (const file of item.files) files.set(file.target || file.path, file.content);
  files.set(`${SERVED}/registry.json`, `${JSON.stringify({ ...index, homepage: 'https://deployvelocity.com/ui/', items: index.items.map(served) }, null, 2)}\n`);
  for (const item of items) files.set(`${SERVED}/${item.name}.json`, `${JSON.stringify(served(item), null, 2)}\n`);

  const components = items
    .filter((item) => item.type === 'registry:ui')
    .map((item) => ({
      name: item.name,
      title: item.title,
      description: item.description,
      group: item.meta?.group ?? item.categories?.[0] ?? 'other',
      react: Boolean(item.meta?.react),
      example: item.docs ?? '',
      props: item.meta?.props ?? [],
      types: item.meta?.types ?? [],
      tips: item.meta?.tips ?? [],
      files: item.files.map((f) => f.target || f.path),
      dependencies: item.dependencies ?? [],
      uses: (item.registryDependencies ?? [])
        .map((d) => d.replace(/^.*\/([^/]+)\.json$/, '$1'))
        .filter((d) => d !== 'init'),
    }));
  for (const component of components) {
    const sized = component.example ? sizesOf(component) : null;
    if (sized) Object.assign(component, sized);
  }
  const init = items.find((item) => item.name === 'init');
  const npm = new Set(items.flatMap((item) => item.dependencies ?? []));

  files.set(DATA, `${JSON.stringify({ components, init: { files: init?.files.map((f) => f.target || f.path) ?? [] } }, null, 2)}\n`);
  for (const component of components) {
    // A hand-written preview wins, and is handed the size itself.
    if (!component.example || fs.existsSync(path.join(root, PREVIEWS, 'custom', `${component.name}.astro`))) continue;
    files.set(`${PREVIEWS}/${component.name}.astro`, previewSource(component.name, component.example));
    for (const size of component.sizes ?? []) {
      files.set(`${PREVIEWS}/sizes/${component.name}/${size}.astro`, previewSource(component.name, withSize(component.example, component.title, size)));
    }
  }
  return { files, npm };
}

function sync(files, check) {
  const before = fs.existsSync(path.join(root, LIST)) ? JSON.parse(fs.readFileSync(path.join(root, LIST), 'utf8')) : [];
  const list = `${JSON.stringify([...files.keys()].sort(), null, 2)}\n`;
  files.set(LIST, list);
  const changed = [];
  for (const [rel, content] of files) {
    const abs = path.join(root, rel);
    if (fs.existsSync(abs) && fs.readFileSync(abs, 'utf8') === content) continue;
    changed.push(rel);
    if (!check) fs.mkdirSync(path.dirname(abs), { recursive: true }), fs.writeFileSync(abs, content);
  }
  for (const rel of before) {
    if (files.has(rel) || !fs.existsSync(path.join(root, rel))) continue;
    changed.push(`${rel} (removed)`);
    if (!check) fs.rmSync(path.join(root, rel));
  }
  return changed;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const args = process.argv.slice(2);
  const registry = (args[args.indexOf('--registry') + 1] && args.includes('--registry')
    ? args[args.indexOf('--registry') + 1]
    : process.env.VELOCITY_UI_REGISTRY || DEFAULT_REGISTRY
  ).replace(/\/$/, '');
  const check = args.includes('--check');
  const { files, npm } = await fromRegistry(registry);
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const installed = { ...pkg.dependencies, ...pkg.devDependencies };
  const missing = [...npm].filter((name) => !installed[name]);
  const changed = sync(files, check);
  if (missing.length) console.error(`✗ package.json lacks ${missing.join(', ')}, which the registry needs.`);
  if (check) {
    for (const rel of changed) console.error(`  differs: ${rel}`);
    console.log(changed.length ? `✗ ${changed.length} file(s) differ from ${registry}` : `✓ in step with ${registry}`);
    process.exit(changed.length || missing.length ? 1 : 0);
  }
  console.log(`✓ synced from ${registry}: ${changed.length} file(s) changed`);
  if (missing.length) process.exit(1);
}
