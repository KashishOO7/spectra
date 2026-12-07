import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = join(import.meta.dirname, '..');
const LIST = join(ROOT, 'wiki/_rules/RETIRED.md');
const norm = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();

function sentences(text: string): string[] {
  return text
    .replace(/%%[\s\S]*?%%/g, ' ')
    .split('\n')
    .filter(l => !/^(#|---|[a-z_]+:|\s+-|\s+[a-z_]+:)/.test(l))
    .flatMap(l => l.replace(/^(\d+\.|-)\s+/, '').split(/(?<=[.!?])\s+(?=[A-Z"])/))
    .map(s => s.trim())
    .filter(s => s.split(/\s+/).length >= 5);
}

function readList(): string[] {
  if (!existsSync(LIST)) return [];
  return readFileSync(LIST, 'utf-8').split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2));
}

if (process.argv[2] === '--retire') {
  const file = process.argv[3];
  const rev = process.argv[4] ?? 'HEAD';
  const before = execFileSync('git', ['show', `${rev}:${file}`], { cwd: ROOT, encoding: 'utf-8' });
  const now = norm(readFileSync(join(ROOT, file), 'utf-8'));
  const have = new Set(readList().map(norm));
  const gone = sentences(before).filter(s => !now.includes(norm(s)) && !have.has(norm(s)));
  if (!gone.length) { console.log(`${file}: nothing new to retire`); process.exit(0); }
  const date = new Date().toISOString().slice(0, 10);
  writeFileSync(LIST, readFileSync(LIST, 'utf-8').trimEnd() + `\n\n## ${file}, ${date}, from ${rev}\n` + gone.map(s => `- ${s}`).join('\n') + '\n');
  console.log(`${file}: ${gone.length} sentence(s) retired`);
  process.exit(0);
}

function files(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (name === '_rules' || name === 'node_modules') continue;
    if (statSync(p).isDirectory()) files(p, out);
    else if (/\.(md|svelte|ts)$/.test(name)) out.push(p);
  }
  return out;
}
const stripComments = (s: string) => s.replace(/<!--[\s\S]*?-->/g, ' ').replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:])\/\/.*$/gm, '$1');

const retired = readList();
const found: string[] = [];
for (const f of [...files(join(ROOT, 'wiki')), ...files(join(ROOT, 'src'))]) {
  const raw = readFileSync(f, 'utf-8');
  const text = norm(f.endsWith('.md') ? raw.replace(/%%[\s\S]*?%%/g, ' ') : stripComments(raw));
  for (const s of retired) if (text.includes(norm(s))) found.push(`${relative(ROOT, f)}: "${s}"`);
}
if (found.length) {
  console.error(`\x1b[31m✗ ${found.length} retired sentence(s) are back:\x1b[0m\n  ${found.join('\n  ')}\nThey were replaced on his yes (wiki/_rules/RETIRED.md). Write it anew; never restore the old line.`);
  process.exit(1);
}
console.log(`\x1b[32m✓ No retired sentence is back.\x1b[0m \x1b[2m${retired.length} retired, checked across wiki/ and src/.\x1b[0m`);
