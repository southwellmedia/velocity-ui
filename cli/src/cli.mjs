/**
 * velocity-ui: copies Velocity UI components into an Astro project.
 *
 *   npx @velocity-astro/ui init          set up the project (tokens, styles, utilities)
 *   npx @velocity-astro/ui add button    add components and what they use
 *   npx @velocity-astro/ui list          every component, by group
 *   npx @velocity-astro/ui diff button   which of its files differ from the latest
 *   npx @velocity-astro/ui login <key>   save a Velocity UI Pro license key
 *   npx @velocity-astro/ui add pro/hero-showcase   add a Pro block (needs the key)
 *
 * Components are read from the registry at ui.deployvelocity.com/r and written
 * into the project as source. Nothing here is imported by the site at run time.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

export const DEFAULT_REGISTRY = 'https://ui.deployvelocity.com/r';
export const DEFAULT_PRO_REGISTRY = 'https://pro.ui.deployvelocity.com/r';
export const PRO = 'pro/';
export const CONFIG_FILE = 'velocity-ui.json';
const STYLESHEET = 'src/styles/velocity-ui.css';

const HELP = `Velocity UI: components for Astro, copied into your project.

Usage
  npx @velocity-astro/ui init               Set up Velocity UI in this project
  npx @velocity-astro/ui add <name...>      Add components and everything they use
  npx @velocity-astro/ui list               List every component
  npx @velocity-astro/ui diff <name...>     Show which files differ from the latest
  npx @velocity-astro/ui login <key>        Save your Velocity UI Pro license key
  npx @velocity-astro/ui logout             Forget the saved key
  npx @velocity-astro/ui add pro/<name>     Add a Pro block (after login)

Options
  --overwrite        Replace files you changed (add, init)
  --dry-run          Say what would change and write nothing
  --no-install       Don't install npm packages
  --cwd <folder>     The project's folder (default: here)
  --registry <url>   Where components come from (default: ${DEFAULT_REGISTRY})
  -h, --help         Show this
`;

/** The command line, as options. */
export function parseArgs(argv) {
  const options = { command: null, names: [], overwrite: false, dryRun: false, install: true, cwd: process.cwd(), registry: null, help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--overwrite') options.overwrite = true;
    else if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--no-install') options.install = false;
    else if (arg === '--cwd') options.cwd = path.resolve(argv[++i] ?? '.');
    else if (arg === '--registry') options.registry = argv[++i];
    else if (arg === '-h' || arg === '--help') options.help = true;
    else if (arg.startsWith('-')) throw new UsageError(`Unknown option ${arg}. Run with --help to see the options.`);
    else if (!options.command) options.command = arg;
    else options.names.push(arg);
  }
  return options;
}

export class UsageError extends Error {}

/** Reads the registry: the index and each item by name, each fetched once. */
export class Registry {
  #base;
  #key;
  #items = new Map();
  constructor(base, { key = null } = {}) {
    this.#base = base.replace(/\/$/, '');
    this.#key = key;
  }
  get base() {
    return this.#base;
  }
  async #get(file) {
    let response;
    try {
      response = await fetch(`${this.#base}/${file}`, this.#key ? { headers: { authorization: `Bearer ${this.#key}` } } : undefined);
    } catch (error) {
      throw new UsageError(`Could not reach ${this.#base} (${error.cause?.code ?? error.message}). Check your connection, or pass --registry.`);
    }
    if (response.status === 404) return null;
    if (response.status === 401 || response.status === 403) {
      const said = await response.json().catch(() => null);
      throw new UsageError(said?.error ?? 'Velocity UI Pro needs a valid license key. Run "npx @velocity-astro/ui login <key>".');
    }
    if (!response.ok) throw new UsageError(`${this.#base}/${file} answered ${response.status}. Try again in a moment.`);
    return response.json();
  }
  async index() {
    const index = await this.#get('registry.json');
    if (!index) throw new UsageError(`${this.#base} has no registry.json. Is --registry right?`);
    return index;
  }
  async item(name) {
    if (!this.#items.has(name)) this.#items.set(name, this.#get(`${name}.json`));
    const item = await this.#items.get(name);
    if (!item) throw new UsageError(`There is no component called "${name}". Run "npx @velocity-astro/ui list" to see them all.`);
    return item;
  }
}

/** A registry dependency (an address or a name) as a name. A Pro block keeps its "pro/". */
export const nameOf = (dependency) => {
  const name = dependency.replace(/^.*\//, '').replace(/\.json$/, '');
  return dependency.startsWith(PRO) || /\/r\/pro\//.test(dependency) ? `${PRO}${name}` : name;
};

/** The free registry, with the Pro one behind it for names that start "pro/". */
export class Registries {
  constructor(free, pro) {
    this.free = free;
    this.pro = pro;
  }
  get base() {
    return this.free.base;
  }
  index() {
    return this.free.index();
  }
  item(name) {
    return name.startsWith(PRO) ? this.pro.item(name.slice(PRO.length)) : this.free.item(name);
  }
}

/** Where a license key is kept: one file in the user's config folder, readable by them alone. */
export function keyFile(env = process.env) {
  const base = env.XDG_CONFIG_HOME || (process.platform === 'win32' && env.APPDATA) || path.join(env.HOME || env.USERPROFILE || '.', '.config');
  return path.join(base, 'velocity-ui', 'license');
}

export function savedKey(env = process.env) {
  if (env.VELOCITY_UI_LICENSE) return env.VELOCITY_UI_LICENSE.trim();
  try {
    return fs.readFileSync(keyFile(env), 'utf8').trim() || null;
  } catch {
    return null;
  }
}

/** The items to write for these names, each after what it uses, each once. */
export async function resolve(registry, names) {
  const order = [];
  const seen = new Set();
  const visit = async (name, trail) => {
    if (seen.has(name)) return;
    if (trail.includes(name)) return;
    const item = await registry.item(name);
    for (const dependency of item.registryDependencies ?? []) await visit(nameOf(dependency), [...trail, name]);
    seen.add(name);
    order.push(item);
  };
  for (const name of names) await visit(name, []);
  return order;
}

/** What writing these items would do to each file: added, unchanged, changed (kept or replaced). */
export function plan(cwd, items, { overwrite }) {
  const files = new Map();
  for (const item of items) {
    for (const file of item.files ?? []) {
      const target = file.target || file.path;
      if (path.isAbsolute(target) || target.split(/[\\/]/).includes('..')) {
        throw new UsageError(`The registry asked to write outside the project (${target}). Nothing was written.`);
      }
      files.set(target, file.content ?? '');
    }
  }
  return [...files].map(([target, content]) => {
    const abs = path.join(cwd, target);
    if (!fs.existsSync(abs)) return { target, content, state: 'added' };
    if (fs.readFileSync(abs, 'utf8') === content) return { target, content, state: 'unchanged' };
    return { target, content, state: overwrite ? 'replaced' : 'kept' };
  });
}

export function write(cwd, changes) {
  for (const change of changes) {
    if (change.state !== 'added' && change.state !== 'replaced') continue;
    const abs = path.join(cwd, change.target);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, change.content);
  }
}

export function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

/** The package manager this project uses, from its lockfile. */
export function packageManager(cwd) {
  if (fs.existsSync(path.join(cwd, 'pnpm-lock.yaml'))) return 'pnpm';
  if (fs.existsSync(path.join(cwd, 'bun.lock')) || fs.existsSync(path.join(cwd, 'bun.lockb'))) return 'bun';
  if (fs.existsSync(path.join(cwd, 'yarn.lock'))) return 'yarn';
  return 'npm';
}

/** npm packages the items need that package.json doesn't list yet. */
export function missingPackages(pkg, items) {
  const listed = { ...pkg?.dependencies, ...pkg?.devDependencies };
  return [...new Set(items.flatMap((item) => item.dependencies ?? []))].filter((name) => !listed[name]);
}

/**
 * Adds the @/* alias for src/* to tsconfig.json, which every component imports
 * through. Answers what it did, and never rewrites a file it cannot read as JSON.
 */
export function ensureAlias(cwd, { dryRun }) {
  const file = path.join(cwd, 'tsconfig.json');
  const config = readJson(file);
  if (!config) return fs.existsSync(file) ? 'unreadable' : 'missing';
  const paths = config.compilerOptions?.paths ?? {};
  if (paths['@/*']) return 'present';
  if (dryRun) return 'added';
  config.compilerOptions = { ...config.compilerOptions, baseUrl: config.compilerOptions?.baseUrl ?? '.', paths: { ...paths, '@/*': ['src/*'] } };
  fs.writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`);
  return 'added';
}

function install(cwd, packages, log) {
  if (!packages.length) return;
  const manager = packageManager(cwd);
  const args = manager === 'npm' ? ['install', ...packages] : ['add', ...packages];
  log(`\nInstalling ${packages.join(', ')} with ${manager}…`);
  const result = spawnSync(manager, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) throw new UsageError(`${manager} could not install ${packages.join(', ')}. Install them yourself, then carry on.`);
}

const MARK = { added: '+', replaced: '~', kept: '!', unchanged: ' ' };

function report(changes, log, { dryRun }) {
  for (const change of changes) if (change.state !== 'unchanged') log(`  ${MARK[change.state]} ${change.target}${change.state === 'kept' ? '  (yours differs: kept; --overwrite replaces it)' : ''}`);
  const count = (state) => changes.filter((c) => c.state === state).length;
  const parts = [
    count('added') && `${count('added')} added`,
    count('replaced') && `${count('replaced')} replaced`,
    count('kept') && `${count('kept')} kept as you changed them`,
    count('unchanged') && `${count('unchanged')} already up to date`,
  ].filter(Boolean);
  log(`${dryRun ? 'Would write' : 'Files'}: ${parts.join(', ') || 'nothing to do'}.`);
}

function requireProject(cwd) {
  const pkg = readJson(path.join(cwd, 'package.json'));
  if (!pkg) throw new UsageError(`No package.json in ${cwd}. Run this in your Astro project's folder, or pass --cwd.`);
  const listed = { ...pkg.dependencies, ...pkg.devDependencies };
  if (!listed.astro) throw new UsageError('This is not an Astro project (astro is not in package.json). Velocity UI components are for Astro.');
  return pkg;
}

async function add(options, registry, names, log) {
  const pkg = requireProject(options.cwd);
  const items = await resolve(registry, names);
  const changes = plan(options.cwd, items, options);
  report(changes, log, options);
  const packages = missingPackages(pkg, items);
  if (options.dryRun) {
    if (packages.length) log(`Would install: ${packages.join(', ')}.`);
    return;
  }
  write(options.cwd, changes);
  if (options.install) install(options.cwd, packages, log);
  else if (packages.length) log(`\nInstall these yourself: ${packages.join(' ')}`);
}

/** Runs one command. Answers the exit code. */
export async function run(argv, { log = console.log, error = console.error } = {}) {
  let options;
  try {
    options = parseArgs(argv);
    if (options.help || !options.command) {
      log(HELP);
      return options.help ? 0 : 1;
    }
    const config = readJson(path.join(options.cwd, CONFIG_FILE));
    const proBase = process.env.VELOCITY_UI_PRO_REGISTRY || config?.proRegistry || DEFAULT_PRO_REGISTRY;
    const registry = new Registries(
      new Registry(options.registry || process.env.VELOCITY_UI_REGISTRY || config?.registry || DEFAULT_REGISTRY),
      new Registry(proBase, { key: savedKey() })
    );

    if (options.command === 'login') {
      const key = options.names[0]?.trim();
      if (!key) throw new UsageError('Give the license key from your Velocity UI Pro purchase: "npx @velocity-astro/ui login VUIPRO-…".');
      const check = new Registry(proBase, { key });
      const first = (await check.index()).items?.[0]?.name;
      if (first) await check.item(first);
      const file = keyFile();
      fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
      fs.writeFileSync(file, `${key}\n`, { mode: 0o600 });
      log(`✓ License key saved (${file}). Add a Pro block with: npx @velocity-astro/ui add pro/<name>`);
      return 0;
    }

    if (options.command === 'logout') {
      fs.rmSync(keyFile(), { force: true });
      log('License key forgotten.');
      return 0;
    }

    if (options.command === 'init') {
      requireProject(options.cwd);
      const alias = ensureAlias(options.cwd, options);
      if (alias === 'added') log('tsconfig.json: added the @/* alias for src/*.');
      if (alias === 'unreadable') log('tsconfig.json has comments or isn\'t plain JSON, so it was left alone. Add "paths": { "@/*": ["src/*"] } to its compilerOptions.');
      if (alias === 'missing') log('No tsconfig.json: add one with "paths": { "@/*": ["src/*"] }, which components import through.');
      await add(options, registry, ['init', ...options.names], log);
      if (!options.dryRun && !config) {
        fs.writeFileSync(path.join(options.cwd, CONFIG_FILE), `${JSON.stringify({ registry: registry.base }, null, 2)}\n`);
      }
      log(`\nNext: import the stylesheet once, in the layout every page uses:\n\n  import '@/styles/velocity-ui.css';\n\nThen add components: npx @velocity-astro/ui add button`);
      return 0;
    }

    if (options.command === 'add') {
      if (!options.names.length) throw new UsageError('Name the components to add, e.g. "npx @velocity-astro/ui add button card".');
      if (!fs.existsSync(path.join(options.cwd, STYLESHEET))) log('First time here: the foundation (tokens, styles, utilities) comes along. Run init to set up the alias too.\n');
      await add(options, registry, options.names, log);
      return 0;
    }

    if (options.command === 'list') {
      const index = await registry.index();
      const groups = new Map();
      for (const item of index.items.filter((i) => i.type === 'registry:ui')) {
        const group = item.meta?.group ?? item.categories?.[0] ?? 'other';
        groups.set(group, [...(groups.get(group) ?? []), item.name]);
      }
      for (const [group, names] of groups) log(`${group}\n  ${names.join(', ')}\n`);
      const pro = await registry.pro.index().catch(() => null);
      if (pro?.items?.length) log(`pro (license key: npx @velocity-astro/ui login <key>)\n  ${pro.items.map((i) => `${PRO}${i.name}`).join(', ')}\n`);
      return 0;
    }

    if (options.command === 'diff') {
      if (!options.names.length) throw new UsageError('Name the components to compare, e.g. "npx @velocity-astro/ui diff button".');
      const items = await Promise.all(options.names.map((name) => registry.item(name)));
      const changes = plan(options.cwd, items, { overwrite: false });
      for (const change of changes) {
        const state = change.state === 'added' ? 'not in your project' : change.state === 'kept' ? 'differs from the latest' : 'up to date';
        log(`  ${change.target}: ${state}`);
      }
      return changes.some((c) => c.state !== 'unchanged') ? 1 : 0;
    }

    throw new UsageError(`Unknown command "${options.command}". Run with --help to see the commands.`);
  } catch (err) {
    if (err instanceof UsageError) {
      error(`✗ ${err.message}`);
      return 1;
    }
    throw err;
  }
}
