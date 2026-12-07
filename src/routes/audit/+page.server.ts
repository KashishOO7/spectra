import type { PageServerLoad } from './$types.js';
import { loadContentGraph, serializeGraph } from '$lib/content/loader.js';
import scenes from '#spectra-wiki/scenes';

export const load: PageServerLoad = () => {
  return { graph: serializeGraph(loadContentGraph()), sceneIds: Object.keys(scenes) };
};