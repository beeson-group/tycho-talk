import { spawn, spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findChrome } from '../theme/scripts/chrome.mjs';

const talk = join(dirname(fileURLToPath(import.meta.url)), '..');
const bombadil = '@antithesishq/bombadil@0.8.1';
const limit = process.argv[2] ?? '60s';
const viewports = [
  ['desktop', 1280, 800],
  ['phone', 390, 844],
];
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.pdf': 'application/pdf',
};
const scratch = mkdtempSync(join(tmpdir(), 'talk-fuzz-'));
const env = { ...process.env };

const darwin = process.platform === 'darwin';
const clones = darwin ? join(dirname(spawnSync('getconf', ['DARWIN_USER_TEMP_DIR']).stdout.toString().trim()), 'X') : null;
const countClones = () =>
  clones && existsSync(clones)
    ? readdirSync(clones)
        .filter((name) => name.includes('code_sign_clone'))
        .reduce((sum, name) => sum + readdirSync(join(clones, name)).length, 0)
    : 0;

if (darwin && !env.CHROME) {
  const wrapper = join(scratch, 'chrome');
  writeFileSync(
    wrapper,
    `#!/bin/sh\nexec "${findChrome()}" --disable-features=MacAppCodeSignClone "$@"\n`,
  );
  chmodSync(wrapper, 0o755);
  env.CHROME = wrapper;
}

const server = createServer(async (request, response) => {
  try {
    const path = normalize(join(talk, decodeURIComponent(new URL(request.url, 'http://x').pathname)));
    const file = path.endsWith(sep) ? join(path, 'index.html') : path;
    if (!file.startsWith(talk + sep)) throw new Error();
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file).toLowerCase()] ?? 'application/octet-stream' }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}/`;

const before = countClones();
const failed = [];
for (const [name, width, height] of viewports) {
  console.log(`\nbombadil, ${name} at ${width}x${height}, for ${limit}`);
  const args = ['--yes', bombadil, 'browser', 'test', origin, join(talk, 'scripts/fuzz-spec.mjs')];
  args.push('--headless', '--exit-on-violation', '--time-limit', limit, '--width', String(width), '--height', String(height));
  args.push('--output-path', join(scratch, `${name}.bin`));
  const code = await new Promise((done) => spawn('npx', args, { stdio: 'inherit', env, shell: process.platform === 'win32' }).on('exit', done));
  if (code !== 0) failed.push(name);
}
server.close();
const leaked = countClones() - before;

if (failed.length === 0) rmSync(scratch, { recursive: true, force: true });
else console.log(`\ntraces in ${scratch}`);
if (darwin) console.log(`code-sign clones of Chrome: ${before} before, ${before + leaked} after`);
if (leaked > 0) console.error(`${leaked} code-sign clones of Chrome were left in ${clones}`);
if (failed.length > 0) console.error(`properties violated at: ${failed.join(', ')}`);
process.exit(failed.length > 0 || leaked > 0 ? 1 : 0);
