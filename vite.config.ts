import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';
import { join } from 'node:path';
import { readFileSync, readdirSync } from 'node:fs';
import yaml from 'js-yaml';
import { readWiki, WIKI_FOLDERS } from './src/lib/wiki/read';

const VIRTUAL = '#spectra-wiki';
const RESOLVED = '\0spectra-wiki/';

function wiki(): Plugin {
  let root = process.cwd();
  return {
    name: 'spectra-wiki',
    enforce: 'pre',
    configResolved(config) { root = config.root; },
    resolveId(id) {
      if (id === VIRTUAL || id === `${VIRTUAL}/pages` || id === `${VIRTUAL}/page`) {
        throw new Error(`${id} would put every note on every page. Import one: ${VIRTUAL}/page/<name>.`);
      }
      return id.startsWith(`${VIRTUAL}/`) ? RESOLVED + id.slice(VIRTUAL.length + 1) : null;
    },
    load(id) {
      if (!id.startsWith(RESOLVED)) return null;
      const want = id.slice(RESOLVED.length);
      if (want === 'jobs') return loadJobs(root, f => this.addWatchFile(f));
      const wiki = readWiki(root, f => this.addWatchFile(f));
      if (want.startsWith('page/')) {
        const name = want.slice('page/'.length);
        const note = wiki.pages[name];
        if (!note) throw new Error(`${VIRTUAL}/${want}: no note at wiki/pages/${name}.md`);
        return `export default ${JSON.stringify(note)};`;
      }
      const folder = want as keyof typeof wiki;
      if (want === 'pages' || !(folder in wiki)) {
        throw new Error(`${VIRTUAL}/${want} is not a note or a folder the site reads (${Object.keys(wiki).filter(k => k !== 'pages').join(', ')}, or page/<name>)`);
      }
      return `export default ${JSON.stringify(wiki[folder])};`;
    },
    configureServer(server) {
      server.watcher.add(join(root, 'wiki'));
      const read = new RegExp(String.raw`[\\/]wiki[\\/](${[...WIKI_FOLDERS, 'jobs'].join('|')})[\\/][^\\/]+\.md$`);
      server.watcher.on('all', (_event, file) => {
        if (!read.test(file)) return;
        for (const mod of server.moduleGraph.idToModuleMap.values()) {
          if (mod.id?.startsWith(RESOLVED)) server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload' });
      });
    }
  };
}

function loadJobs(root: string, watch: (file: string) => void): string {
  const dir = join(root, 'wiki', 'jobs');
  const jobs: Record<string, { id: string; note?: string; steps: string[] }> = {};
  for (const file of readdirSync(dir).filter(f => f.endsWith('.md') && !f.startsWith('_')).sort()) {
    const path = join(dir, file);
    watch(path);
    const raw = readFileSync(path, 'utf8');
    const front = raw.match(/^---\n([\s\S]*?)\n---/);
    if (!front) throw new Error(`wiki/jobs/${file}: no frontmatter between --- lines`);
    const note = yaml.load(front[1]) as { id?: unknown; note?: unknown; steps?: unknown } | null;
    if (!note || typeof note !== 'object') throw new Error(`wiki/jobs/${file}: frontmatter is not a mapping`);
    const id = String(note.id ?? '');
    if (id !== file.slice(0, -3)) throw new Error(`wiki/jobs/${file}: its id is "${id}", so the file must be named ${id || '<id>'}.md`);
    if (!Array.isArray(note.steps) || !note.steps.length || note.steps.some(s => typeof s !== 'string')) {
      throw new Error(`wiki/jobs/${file}: needs a "steps:" list of step ids`);
    }
    jobs[id] = {
      id,
      note: note.note === undefined ? undefined : String(note.note),
      steps: note.steps as string[]
    };
  }
  if (!Object.keys(jobs).length) throw new Error('wiki/jobs: no job notes');
  return `export default ${JSON.stringify(jobs)};`;
}

export default defineConfig({
  plugins: [wiki(), sveltekit()],
  assetsInclude: ['**/*.yaml', '**/*.yml'],
  server: { host: !!process.env.SANDBOX_NAME, port: 5173, strictPort: true }
});
