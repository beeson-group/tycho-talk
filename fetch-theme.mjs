import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { copyFile, mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const root = dirname(fileURLToPath(import.meta.url));
const VERSION = /^[0-9A-Za-z][0-9A-Za-z._+-]{0,63}$/;
const REPLACED_FOLDERS = ['theme', 'brand'];
const ALLOWED_TOP = new Set(['theme', 'brand', 'styles']);
const STAGING = join(root, '.theme-staging');
const SKILLS = join(root, '.agents', 'skills');
const DOWNLOAD_TIMEOUT_MS = 300_000;

class Refused extends Error {}

const bundleUrl = (version) => `https://github.com/beeson-group/tycho/releases/download/talk-v${version}/tycho-talk-theme-${version}.tar.gz`;

function readVersion() {
  let meta;
  try {
    meta = JSON.parse(readFileSync(join(root, 'project.json'), 'utf8'));
  } catch (e) {
    throw new Refused(`project.json in ${root} could not be read (${e.message}), hence the version of the theme is not known.`);
  }
  const version = typeof meta?.themeVersion === 'string' ? meta.themeVersion.trim() : '';
  if (!VERSION.test(version)) throw new Refused(`themeVersion in project.json is not a version of the theme, such as 0.9.0-beta.3.`);
  return version;
}

function installedVersion() {
  try {
    return readFileSync(join(root, 'theme', '.version'), 'utf8').trim();
  } catch {
    return null;
  }
}

async function download(source, version) {
  if (!/^https?:\/\//i.test(source)) {
    try {
      return await readFile(source);
    } catch (e) {
      throw new Refused(`The theme bundle ${source} could not be read (${e.message}).`);
    }
  }
  let answer;
  try {
    answer = await fetch(source, { redirect: 'follow', signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS) });
  } catch (e) {
    throw new Refused(`The theme ${version} could not be downloaded from ${source} (${e.cause?.message ?? e.message}), so check the internet connection and run this again.`);
  }
  if (!answer.ok)
    throw new Refused(
      answer.status === 404
        ? `The theme ${version} is not found at ${source} (HTTP 404), so check that themeVersion in project.json names a released version and run this again.`
        : `The theme ${version} could not be downloaded from ${source} (HTTP ${answer.status}), so run this again later.`,
    );
  try {
    return Buffer.from(await answer.arrayBuffer());
  } catch (e) {
    throw new Refused(`The download of the theme ${version} from ${source} broke off (${e.message}), so run this again.`);
  }
}

const text = (block, start, length) => {
  const field = block.subarray(start, start + length);
  const end = field.indexOf(0);
  return field.subarray(0, end < 0 ? length : end).toString('utf8');
};

const octal = (block, start, length) => {
  const digits = text(block, start, length).trim();
  if (!/^[0-7]+$/.test(digits)) throw new Error(`a header field holds ${JSON.stringify(digits)} where a number is expected`);
  return parseInt(digits, 8);
};

function checkedPath(raw) {
  const path = raw.replace(/\/+$/, '');
  const parts = path.split('/');
  const leaves = path.startsWith('/') || path.includes('\\') || /^[A-Za-z]:/.test(path) || parts.some((p) => p === '' || p === '.' || p === '..');
  if (leaves || !ALLOWED_TOP.has(parts[0])) throw new Error(`the entry ${JSON.stringify(raw)} lies outside theme/, brand/, and styles/`);
  return path;
}

function entriesOf(gzipped) {
  const tar = gunzipSync(gzipped);
  const entries = [];
  let at = 0;
  for (;;) {
    if (at + 512 > tar.length) throw new Error('the archive ends before its end marker');
    const block = tar.subarray(at, at + 512);
    if (block.every((b) => b === 0)) break;
    let sum = 0;
    for (let i = 0; i < 512; i++) sum += i >= 148 && i < 156 ? 32 : block[i];
    if (sum !== octal(block, 148, 8)) throw new Error(`the header at byte ${at} has a wrong checksum`);
    if (text(block, 257, 5) !== 'ustar') throw new Error(`the header at byte ${at} is not a ustar header`);
    const prefix = text(block, 345, 155);
    const name = text(block, 0, 100);
    const raw = prefix ? `${prefix}/${name}` : name;
    const type = String.fromCharCode(block[156] || 48);
    const size = octal(block, 124, 12);
    at += 512;
    if (type === '5') entries.push({ path: checkedPath(raw), dir: true });
    else if (type === '0' || type === '7') {
      if (at + size > tar.length) throw new Error(`the archive ends inside ${raw}`);
      entries.push({ path: checkedPath(raw), data: tar.subarray(at, at + size) });
    } else throw new Error(`the entry ${JSON.stringify(raw)} is of type ${JSON.stringify(type)}, which is neither a file nor a folder`);
    at += Math.ceil(size / 512) * 512;
  }
  if (!entries.some((e) => e.path === 'theme/edit.mjs')) throw new Error('the archive does not hold theme/edit.mjs');
  return entries;
}

async function install(entries, version) {
  await rm(STAGING, { recursive: true, force: true });
  const fresh = join(STAGING, 'new');
  const old = join(STAGING, 'old');
  await mkdir(old, { recursive: true });
  try {
    for (const top of REPLACED_FOLDERS) await mkdir(join(fresh, top), { recursive: true });
    for (const entry of entries) {
      const target = join(fresh, ...entry.path.split('/'));
      if (entry.dir) await mkdir(target, { recursive: true });
      else {
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, entry.data);
      }
    }
  } catch (e) {
    await rm(STAGING, { recursive: true, force: true }).catch(() => {});
    throw new Refused(`The theme could not be unpacked into ${STAGING} (${e.message}), hence the theme was left as it was.`);
  }
  const moved = [];
  try {
    for (const top of REPLACED_FOLDERS) {
      if (existsSync(join(root, top))) {
        await rename(join(root, top), join(old, top));
        moved.push(top);
      }
      await rename(join(fresh, top), join(root, top));
    }
    for (const entry of entries) {
      if (entry.dir || !entry.path.startsWith('styles/')) continue;
      const target = join(root, ...entry.path.split('/'));
      await mkdir(dirname(target), { recursive: true });
      await rename(join(fresh, ...entry.path.split('/')), target);
    }
  } catch (e) {
    let restored = true;
    for (const top of moved) {
      await rm(join(root, top), { recursive: true, force: true }).catch(() => {});
      await rename(join(old, top), join(root, top)).catch(() => (restored = false));
    }
    if (restored) await rm(STAGING, { recursive: true, force: true }).catch(() => {});
    const keptAt = restored ? '' : `, the old theme is kept in ${old},`;
    throw new Refused(`The theme in ${root} could not be replaced (${e.message})${keptAt} so close every editor of this talk and run this again.`);
  }
  await writeFile(join(root, 'theme', '.version'), `${version}\n`);
  await rm(STAGING, { recursive: true, force: true });
}

async function copyFolder(from, to) {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    if (entry.isDirectory()) await copyFolder(join(from, entry.name), join(to, entry.name));
    else await copyFile(join(from, entry.name), join(to, entry.name));
  }
}

function sameFolder(from, to) {
  if (!existsSync(to) || readdirSync(to).length !== readdirSync(from).length) return false;
  return readdirSync(from, { withFileTypes: true }).every((entry) =>
    entry.isDirectory()
      ? sameFolder(join(from, entry.name), join(to, entry.name))
      : existsSync(join(to, entry.name)) && readFileSync(join(from, entry.name)).equals(readFileSync(join(to, entry.name))),
  );
}

async function copySkills() {
  const downloaded = join(root, 'theme', 'skills');
  if (!existsSync(downloaded)) return;
  try {
    await rm(SKILLS, { recursive: true, force: true });
    await copyFolder(downloaded, SKILLS);
  } catch (e) {
    throw new Refused(`The skills of the theme could not be copied into ${SKILLS} (${e.message}), so run this again.`);
  }
}

async function main() {
  const version = readVersion();
  if (installedVersion() === version) {
    if (existsSync(join(root, 'theme', 'skills')) && !sameFolder(join(root, 'theme', 'skills'), SKILLS)) await copySkills();
    return;
  }
  const source = process.argv[2] || process.env.TYCHO_TALK_THEME || bundleUrl(version);
  const bundle = await download(source, version);
  let entries;
  try {
    entries = entriesOf(bundle);
  } catch (e) {
    throw new Refused(`The theme bundle from ${source} is not a valid archive (${e.message}), hence the theme was left as it was and you can run this again to download the bundle once more.`);
  }
  await install(entries, version);
  await copySkills();
  process.stdout.write(`The theme ${version} is installed in theme/.\n`);
}

main().catch((e) => {
  process.stderr.write(`${e instanceof Refused ? e.message : `The theme could not be installed: ${e.stack ?? e}`}\n`);
  process.exit(1);
});
