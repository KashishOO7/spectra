import type { EntryGenerator, PageServerLoad } from './$types.js';
import { error } from '@sveltejs/kit';
import { loadContentGraph } from '$lib/content/loader.js';
import type { ContentGraph } from '$lib/types.js';
import jobs from '#spectra-wiki/jobs';
import scenes from '#spectra-wiki/scenes';
import { parseScene } from '$lib/comic/scene.js';
import { DEVICES, WHOS, parseJob } from '$lib/do/jobs.js';
import { fitsDevice } from '$lib/do/sections.js';
import type { DoStep } from '$lib/do/types.js';

export const prerender = true;

let cached: ContentGraph | null = null;
function graph(): ContentGraph {
  if (import.meta.env.DEV) return loadContentGraph();
  if (!cached) cached = loadContentGraph();
  return cached;
}

export const entries: EntryGenerator = () =>
  WHOS.filter(who => jobs[who]?.steps?.length)
    .flatMap(who => DEVICES.map(device => ({ job: `${who}-${device}` })));

export const load: PageServerLoad = ({ params }) => {
  const ref = parseJob(params.job);
  if (!ref) throw error(404, `No guided job at /do/${params.job}`);
  const job = jobs[ref.who];
  if (!job) throw error(404, `No step list for ${ref.who}`);

  const g = graph();
  const steps: DoStep[] = job.steps.map(id => {
    const item = g.items.get(id);
    if (!item) throw new Error(`wiki/jobs/${ref.who}.md names ${id}, which is no step in the wiki`);
    const guides = (item.resources ?? [])
      .map(ref => {
        const guide = g.resources.get(ref.id);
        return guide ? { id: ref.id, title: guide.title, url: guide.url, context: ref.context } : null;
      })
      .filter((guide): guide is NonNullable<typeof guide> => guide !== null);
    return {
      id: item.id,
      title: item.title,
      description: item.description,
      version: item.version,
      category: item.category,
      sensitive: !!item.sensitive,
      how: item.platform_notes ?? {},
      why: item.threat_narrative ?? '',
      guides,
      scene: scenes[id] ? parseScene(scenes[id], `wiki/scenes/${id}.md`) : null
    };
  }).filter(step => fitsDevice(step.how, ref.device));

  return { job: params.job, who: ref.who, device: ref.device, steps };
};
