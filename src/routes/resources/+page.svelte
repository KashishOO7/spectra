<script lang="ts">
  import type { PageData } from './$types.js';
  import type { Resource, ChecklistItem } from '$lib/types.js';
  import note from '#spectra-wiki/page/guides';
  import { text, lines } from '$lib/wiki/page.js';

  const title = text(note, 'title');
  const description = text(note, 'description');
  const why = lines(note, 'why');
  const [noPlacement] = lines(note, 'no-placement');

  export let data: PageData;

  const PICS: Record<string, { file: string; box: string }> = {
    'res-guide-browser-extensions-001': { file: 'coupon-ext', box: '366 30 600 400' },
    'res-guide-cloud-001': { file: 'backup-copy', box: '60 50 540 360' },
    'res-guide-dns-001': { file: 'dns-lookup-scrambled', box: '440 70 600 400' },
    'res-guide-eff-ssd-001': { file: 'settings-look', box: '100 20 780 520' },
    'res-guide-messaging-001': { file: 'keeps-messaging', box: '260 20 750 500' },
    'res-guide-mfa-001': { file: 'easy-code', box: '60 40 600 400' },
    'res-guide-passwords-001': { file: 'auth-password-manager-001', box: '420 50 600 400' },
    'res-guide-vpn-001': { file: 'vpn-sees-instead', box: '480 70 570 380' }
  };

  $: resources = Object.values(data.graph?.resources ?? {}) as Resource[];
  $: items = Object.values(data.graph?.items ?? {}) as ChecklistItem[];

  $: referencedBy = (() => {
    const map = new Map<string, ChecklistItem[]>();
    for (const item of items) {
      if (item.status !== 'active') continue;
      for (const ref of item.resources ?? []) {
        if (!map.has(ref.id)) map.set(ref.id, []);
        map.get(ref.id)!.push(item);
      }
    }
    return map;
  })();

  $: listed = resources
    .filter(r => r.status === 'active')
    .sort((a, b) =>
      (referencedBy.get(b.id)?.length ?? 0) - (referencedBy.get(a.id)?.length ?? 0) ||
      a.title.localeCompare(b.title));

</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="https://spectra.fpszero.com/resources" />
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 py-12">

  <h1 class="text-3xl font-bold text-white mb-3">{text(note, 'heading')}</h1>

  <p class="lead text-body text-base leading-relaxed max-w-2xl mb-10">
    {text(note, 'lead')}
  </p>

  <section class="mb-12">
    <h2 class="caption mb-5">{text(note, 'where-heading')}</h2>

    <ul class="space-y-5">
      {#each listed as guide}
        {@const steps = referencedBy.get(guide.id) ?? []}
        {@const pic = PICS[guide.id]}
        <li class="panel guide" class:nopic={!pic} data-guide={guide.id}>
          {#if pic}
            <div class="scene-tile gtile">
              <svg viewBox={pic.box} preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-drawing>
                <image href="/comic/{pic.file}.svg" width="1040" height="520" />
              </svg>
            </div>
          {/if}
          <div class="gbody">
            <p class="gtitle mb-1.5">
              <a href={guide.url} target="_blank" rel="noopener noreferrer"
                 class="glink text-lg font-semibold text-bright hover:text-teal-light transition-colors">
                {guide.title}
              </a>
              <span class="text-muted text-sm ml-1.5" aria-hidden="true">&#8599;</span>
            </p>
            <p class="text-sm text-body leading-relaxed mb-1">{guide.description}</p>
            {#if steps.length}
              <p class="text-sm text-dim leading-relaxed">
                {steps.length === 1 ? text(note, 'used-by-one') : text(note, 'used-by-many')}
                {#each steps as step, i}<span class="text-muted">{step.title}</span>{#if i < steps.length - 1}<span class="text-muted">; </span>{/if}{/each}
              </p>
            {/if}
          </div>
        </li>
      {/each}
    </ul>

    {#if listed.length === 0}
      <p class="text-sm text-dim">{text(note, 'none')}</p>
    {/if}
  </section>

  <section class="panel why">
    <h2 class="caption mb-4">{text(note, 'why-heading')}</h2>
    {#each why as line, i}
    <p class={i < why.length - 1 ? 'text-sm text-body leading-relaxed mb-3 max-w-2xl' : 'text-sm text-body leading-relaxed max-w-2xl'}>{#each line as p}{#if p.kind === 'text'}{p.value}{:else if p.kind === 'strong'}<strong>{p.value}</strong>{:else if p.kind === 'link'}<a href={p.href} class="underline hover:text-dim transition-colors tap-pad">{p.value}</a>{/if}{/each}</p>
    {/each}
  </section>

  <p class="text-sm text-muted mt-12">{#each noPlacement as p}{#if p.kind === 'link'}<a href={p.href} class="underline hover:text-dim transition-colors tap-pad">{p.value}</a>{:else}{p.value}{/if}{/each}</p>
</div>

<style>
  .tap-pad {
    padding-top: 18px; padding-bottom: 18px;
    margin-top: -18px; margin-bottom: -18px;
  }
  @media (min-width: 640px) {
    .tap-pad { padding-top: 16px; padding-bottom: 16px; margin-top: -16px; margin-bottom: -16px; }
  }
  .caption {
    display: inline-block;
    background: rgb(var(--c-sun));
    color: rgb(23 24 28);
    border: 3px solid rgb(23 24 28);
    border-radius: 10px 12px 9px 13px / 12px 9px 13px 10px;
    padding: 0.3rem 0.8rem;
    font-size: var(--fs-base);
    font-weight: 700;
    line-height: 1.3;
  }
  .lead {
    border-left: 4px solid rgb(var(--c-line));
    padding-left: 0.9rem;
  }
  .guide {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.9rem;
  }
  .gtile { flex: none; width: 10.5rem; aspect-ratio: 3 / 2; }
  .gbody { min-width: 0; }
  .glink {
    display: inline-block;
    min-height: 44px;
    line-height: 44px;
    overflow-wrap: anywhere;
  }
  .gtitle { display: flex; align-items: center; margin-bottom: 0.1rem; }
  .why { padding: 1.25rem 1.25rem 1.4rem; }
  @media (max-width: 639.98px) {
    .guide { display: grid; grid-template-columns: 6.5rem 1fr; column-gap: 0.75rem; row-gap: 0.4rem; padding: 0.7rem; align-items: center; }
    .guide.nopic { display: block; }
    .guide.nopic .gbody { display: block; }
    .gbody { display: contents; }
    .gtile { width: 6.5rem; grid-row: 1; grid-column: 1; }
    .gtitle { grid-row: 1; grid-column: 2; }
    .gbody > :not(.gtitle) { grid-column: 1 / -1; }
    .glink { min-height: 48px; line-height: 24px; padding: 12px 0; }
    .caption { font-size: var(--fs-base); }
  }
</style>
