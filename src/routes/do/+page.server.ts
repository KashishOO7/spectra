import type { PageServerLoad } from './$types.js';
import jobs from '#spectra-wiki/jobs';
import { DEVICES, WHOS } from '$lib/do/jobs.js';

export const prerender = true;

export const load: PageServerLoad = () => ({
  jobs: WHOS.filter(who => jobs[who]?.steps?.length)
    .flatMap(who => DEVICES.map(device => ({ job: `${who}-${device}`, who, device })))
});
