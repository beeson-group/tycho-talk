import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const talk = join(dirname(fileURLToPath(import.meta.url)), '..');
const SERVED = ['index.html', 'theme/beeson.js', 'theme/beeson.css'];
const START_TIMEOUT_MS = 60_000;

const skills = existsSync(join(talk, 'theme/skills')) ? readdirSync(join(talk, 'theme/skills')) : [];
const copied = (skill) => {
  const copy = join(talk, '.agents/skills', skill, 'SKILL.md');
  return existsSync(copy) && readFileSync(copy).equals(readFileSync(join(talk, 'theme/skills', skill, 'SKILL.md')));
};
if (!existsSync(join(talk, 'theme/AGENTS.md')) || !skills.length || !skills.every(copied)) {
  process.stderr.write('The launcher did not install theme/AGENTS.md and a copy of each skill of theme/skills/ in .agents/skills/\n');
  process.exit(1);
}

const editor = spawn(process.execPath, ['theme/edit.mjs', '--no-open', '--port', '0'], { cwd: talk, stdio: ['ignore', 'pipe', 'inherit'] });
const exited = once(editor, 'exit');
const failed = [];
try {
  const firstLine = await Promise.race([
    once(createInterface({ input: editor.stdout }), 'line').then(([line]) => line),
    exited.then(([code]) => Promise.reject(new Error(`the edit command exited with code ${code} before it printed its address`))),
    new Promise((_, reject) => setTimeout(() => reject(new Error('the edit command did not print its address within a minute')), START_TIMEOUT_MS).unref()),
  ]);
  const { url } = JSON.parse(firstLine);
  for (const path of SERVED) {
    const answer = await fetch(`${url}${path}`);
    await answer.arrayBuffer();
    process.stdout.write(`${answer.status} ${path}\n`);
    if (answer.status !== 200) failed.push(path);
  }
} catch (e) {
  failed.push(e.message);
} finally {
  editor.kill();
  await exited;
}
if (failed.length) {
  process.stderr.write(`The edit command did not serve the deck: ${failed.join(', ')}\n`);
  process.exit(1);
}
