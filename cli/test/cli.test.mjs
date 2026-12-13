import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { run, parseArgs, nameOf, missingPackages } from '../src/cli.mjs';

const items = {
  init: { name: 'init', type: 'registry:item', dependencies: ['clsx'], files: [{ path: 'src/styles/velocity-ui.css', target: 'src/styles/velocity-ui.css', content: '/* styles */\n' }] },
  icon: { name: 'icon', type: 'registry:ui', registryDependencies: ['https://x.test/r/init.json'], files: [{ path: 'src/components/ui/Icon.astro', content: 'icon\n' }] },
  button: {
    name: 'button',
    type: 'registry:ui',
    dependencies: ['react'],
    registryDependencies: ['https://x.test/r/init.json', 'https://x.test/r/icon.json'],
    files: [{ path: 'src/components/ui/Button.astro', target: 'src/components/ui/Button.astro', content: 'button\n' }],
  },
  evil: { name: 'evil', type: 'registry:ui', files: [{ path: '../outside.txt', content: 'no' }] },
};

const proHero = {
  name: 'hero',
  type: 'registry:block',
  registryDependencies: ['https://x.test/r/button.json'],
  files: [{ path: 'src/components/pro/Hero/Hero.astro', content: 'hero\n' }],
};

let server;
let registry;
before(async () => {
  server = http.createServer((req, res) => {
    if (req.url.startsWith('/pro/')) {
      const name = req.url.replace(/^\/pro\//, '').replace(/\.json$/, '');
      if (name === 'registry') return res.writeHead(200).end(JSON.stringify({ items: [{ name: 'hero', type: 'registry:block' }] }));
      const auth = req.headers.authorization;
      if (!auth) return res.writeHead(401).end(JSON.stringify({ error: 'Velocity UI Pro needs a license key.' }));
      if (auth !== 'Bearer VUIPRO-GOOD') return res.writeHead(403).end(JSON.stringify({ error: "That license key isn't valid." }));
      if (name !== 'hero') return res.writeHead(404).end('{}');
      return res.writeHead(200).end(JSON.stringify(proHero));
    }
    const name = req.url.replace(/^\/r\//, '').replace(/\.json$/, '');
    const body = name === 'registry' ? { items: Object.values(items).map(({ files, ...rest }) => ({ ...rest, categories: ['form'] })) } : items[name];
    res.writeHead(body ? 200 : 404, { 'content-type': 'application/json' }).end(JSON.stringify(body ?? {}));
  });
  await new Promise((done) => server.listen(0, done));
  registry = `http://localhost:${server.address().port}/r`;
  process.env.VELOCITY_UI_PRO_REGISTRY = `http://localhost:${server.address().port}/pro`;
  process.env.XDG_CONFIG_HOME = fs.mkdtempSync(path.join(os.tmpdir(), 'vui-config-'));
  delete process.env.VELOCITY_UI_LICENSE;
});
after(() => server.close());

function project({ tsconfig = { extends: 'astro/tsconfigs/strict' } } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vui-'));
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ dependencies: { astro: '7.5.0', clsx: '^2' } }));
  if (tsconfig) fs.writeFileSync(path.join(dir, 'tsconfig.json'), typeof tsconfig === 'string' ? tsconfig : JSON.stringify(tsconfig));
  return dir;
}

const quiet = () => {
  const lines = [];
  return { lines, log: (l) => lines.push(l), error: (l) => lines.push(l) };
};

test('reads its command line', () => {
  const options = parseArgs(['add', 'button', 'card', '--overwrite', '--registry', 'http://r']);
  assert.equal(options.command, 'add');
  assert.deepEqual(options.names, ['button', 'card']);
  assert.equal(options.overwrite, true);
  assert.equal(options.registry, 'http://r');
  assert.equal(nameOf('https://deployvelocity.com/ui/r/icon.json'), 'icon');
  // Items synced before the move still name the old address.
  assert.equal(nameOf('https://ui.deployvelocity.com/r/icon.json'), 'icon');
  assert.deepEqual(missingPackages({ dependencies: { react: '1' } }, [{ dependencies: ['react', 'clsx'] }]), ['clsx']);
});

test('init adds the alias, the foundation and its config', async () => {
  const dir = project();
  const out = quiet();
  assert.equal(await run(['init', '--cwd', dir, '--registry', registry, '--no-install'], out), 0);
  assert.equal(fs.readFileSync(path.join(dir, 'src/styles/velocity-ui.css'), 'utf8'), '/* styles */\n');
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, 'tsconfig.json'), 'utf8')).compilerOptions.paths, { '@/*': ['src/*'] });
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'velocity-ui.json'), 'utf8')).registry, registry);
});

test('init leaves a tsconfig with comments alone and says what to add', async () => {
  const text = '{\n  // mine\n  "extends": "astro/tsconfigs/strict"\n}\n';
  const dir = project({ tsconfig: text });
  const out = quiet();
  await run(['init', '--cwd', dir, '--registry', registry, '--no-install'], out);
  assert.equal(fs.readFileSync(path.join(dir, 'tsconfig.json'), 'utf8'), text);
  assert.match(out.lines.join('\n'), /"@\/\*": \["src\/\*"\]/);
});

test('add writes a component after what it uses, and names packages to install', async () => {
  const dir = project();
  const out = quiet();
  assert.equal(await run(['add', 'button', '--cwd', dir, '--registry', registry, '--no-install'], out), 0);
  for (const file of ['src/styles/velocity-ui.css', 'src/components/ui/Icon.astro', 'src/components/ui/Button.astro']) assert.ok(fs.existsSync(path.join(dir, file)), file);
  assert.match(out.lines.join('\n'), /Install these yourself: react/);
});

test('a file you changed is kept unless --overwrite', async () => {
  const dir = project();
  await run(['add', 'button', '--cwd', dir, '--registry', registry, '--no-install'], quiet());
  const file = path.join(dir, 'src/components/ui/Button.astro');
  fs.writeFileSync(file, 'mine\n');
  const out = quiet();
  await run(['add', 'button', '--cwd', dir, '--registry', registry, '--no-install'], out);
  assert.equal(fs.readFileSync(file, 'utf8'), 'mine\n');
  assert.match(out.lines.join('\n'), /kept/);
  assert.equal(await run(['diff', 'button', '--cwd', dir, '--registry', registry], quiet()), 1);
  await run(['add', 'button', '--cwd', dir, '--registry', registry, '--no-install', '--overwrite'], quiet());
  assert.equal(fs.readFileSync(file, 'utf8'), 'button\n');
  assert.equal(await run(['diff', 'button', '--cwd', dir, '--registry', registry], quiet()), 0);
});

test('--dry-run writes nothing', async () => {
  const dir = project();
  const out = quiet();
  await run(['add', 'button', '--cwd', dir, '--registry', registry, '--dry-run'], out);
  assert.ok(!fs.existsSync(path.join(dir, 'src')));
  assert.match(out.lines.join('\n'), /Would install: react/);
});

test('refuses what it should', async () => {
  const dir = project();
  const out = quiet();
  assert.equal(await run(['add', 'nope', '--cwd', dir, '--registry', registry], out), 1);
  assert.match(out.lines.at(-1), /no component called "nope"/);
  assert.equal(await run(['add', 'evil', '--cwd', dir, '--registry', registry], out), 1);
  assert.match(out.lines.at(-1), /outside the project/);
  const bare = fs.mkdtempSync(path.join(os.tmpdir(), 'vui-'));
  fs.writeFileSync(path.join(bare, 'package.json'), '{}');
  assert.equal(await run(['add', 'button', '--cwd', bare, '--registry', registry], out), 1);
  assert.match(out.lines.at(-1), /not an Astro project/);
});

test('lists components by group', async () => {
  const out = quiet();
  assert.equal(await run(['list', '--registry', registry], out), 0);
  assert.match(out.lines.join('\n'), /form\n {2}icon, button, evil/);
});

test('a Pro block needs a saved license key, and then comes with what it uses', async () => {
  const dir = project();
  const out = quiet();
  assert.equal(await run(['add', 'pro/hero', '--cwd', dir, '--registry', registry, '--no-install'], out), 1);
  assert.match(out.lines.at(-1), /needs a license key/);
  assert.equal(await run(['login', 'VUIPRO-BAD'], out), 1);
  assert.match(out.lines.at(-1), /isn't valid/);
  assert.equal(fs.existsSync(path.join(process.env.XDG_CONFIG_HOME, 'velocity-ui', 'license')), false);
  assert.equal(await run(['login', 'VUIPRO-GOOD'], out), 0);
  const saved = path.join(process.env.XDG_CONFIG_HOME, 'velocity-ui', 'license');
  assert.equal(fs.readFileSync(saved, 'utf8').trim(), 'VUIPRO-GOOD');
  if (process.platform !== 'win32') assert.equal(fs.statSync(saved).mode & 0o777, 0o600);
  assert.equal(await run(['add', 'pro/hero', '--cwd', dir, '--registry', registry, '--no-install'], out), 0);
  assert.equal(fs.readFileSync(path.join(dir, 'src/components/pro/Hero/Hero.astro'), 'utf8'), 'hero\n');
  assert.equal(fs.readFileSync(path.join(dir, 'src/components/ui/Button.astro'), 'utf8'), 'button\n');
  assert.equal(await run(['logout'], out), 0);
  assert.equal(fs.existsSync(saved), false);
});

test('list names the Pro blocks after the free ones', async () => {
  const out = quiet();
  assert.equal(await run(['list', '--registry', registry], out), 0);
  assert.match(out.lines.join('\n'), /pro \(license key[^\n]*\n {2}pro\/hero/);
});

test('a Pro dependency keeps its prefix', () => {
  assert.equal(nameOf('pro/hero'), 'pro/hero');
  assert.equal(nameOf('https://pro.ui.deployvelocity.com/r/pro/hero.json'), 'pro/hero');
  assert.equal(nameOf('https://deployvelocity.com/ui/r/button.json'), 'button');
});
