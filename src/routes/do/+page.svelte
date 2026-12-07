<script lang="ts">
  import type { PageData } from './$types.js';
  import { jobHeadline, pageTitle, words } from '$lib/do/words.js';

  export let data: PageData;
</script>

<svelte:head>
  <title>{pageTitle(words.actionsHeading)}</title>
  <meta name="description" content={words.description} />
  <link rel="canonical" href="https://spectra.fpszero.com/do" />
</svelte:head>

<div class="mx-auto max-w-3xl px-4 sm:px-6 py-6">
  <h1 class="text-3xl font-semibold text-white mb-5">{words.actionsHeading}</h1>

  <ul class="do-jobs">
    {#each data.jobs as job (job.job)}
      <li>
        <a class="panel do-job" href={`/do/${job.job}`}>{jobHeadline(job.who, job.device)}</a>
      </li>
    {/each}
  </ul>
</div>

<style>
  .do-jobs { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
  .do-job {
    display: block;
    padding: 16px 18px;
    min-height: 56px;
    font-size: var(--fs-lg);
    font-weight: 700;
    color: rgb(var(--c-bright));
    transition: transform .12s, box-shadow .12s;
  }
  .do-job:hover { transform: translate(-1px, -1px); }
  @media (prefers-reduced-motion: reduce) {
    .do-job { transition: none; }
    .do-job:hover { transform: none; }
  }
</style>
