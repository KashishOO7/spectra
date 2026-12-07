<script lang="ts">
  import note from '#spectra-wiki/page/reporting';
  import { text, lines, items } from '$lib/wiki/page.js';

  const title = text(note, 'title');
  const description = text(note, 'description');
  const comfort = lines(note, 'comfort');
  const danger = lines(note, 'danger');
  const when = items(note, 'when');
  const bring = lines(note, 'bring');
  const bringList = lines(note, 'bring-list');
  const bringNever = lines(note, 'bring-never');
  const where = lines(note, 'where');
  const whereList = lines(note, 'where-list');
  const whereMore = lines(note, 'where-more');
  const after = lines(note, 'after');
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="https://spectra.fpszero.com/reporting" />
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 py-12" data-reporting>
  <h1 class="text-3xl font-bold text-white mb-6">{text(note, 'heading')}</h1>

  <div class="border border-teal/30 rounded-xl p-5 bg-teal-dim/10 mb-10" data-comfort>
    {#each comfort as line}
      <p class="text-body leading-relaxed mb-3">{#each line as p}{#if p.kind === 'strong'}<strong class="text-bright">{p.value}</strong>{:else if p.kind === 'link'}<a href={p.href} class="text-teal-light link-inline">{p.value}</a>{:else}{p.value}{/if}{/each}</p>
    {/each}
    {#each danger as line}
      <p class="text-body leading-relaxed">{#each line as p}{#if p.kind === 'strong'}<strong class="text-bright">{p.value}</strong>{:else}{p.value}{/if}{/each}</p>
    {/each}
  </div>

  <div class="space-y-12 prose-custom">
    <section id="when">
      <h2 class="text-lg font-semibold text-bright mb-4">{text(note, 'when-heading')}</h2>
      <ul class="space-y-5">
        {#each when as it}
          <li data-when>
            <h3 class="font-semibold text-bright mb-1">{it.title}</h3>
            {#each it.lines as line}
              <p class="text-body leading-relaxed">{#each line as p}{#if p.kind === 'strong'}<strong class="text-bright">{p.value}</strong>{:else if p.kind === 'link'}<a href={p.href} class="text-teal-light link-inline">{p.value}</a>{:else}{p.value}{/if}{/each}</p>
            {/each}
          </li>
        {/each}
      </ul>
    </section>

    <section id="bring">
      <h2 class="text-lg font-semibold text-bright mb-4">{text(note, 'bring-heading')}</h2>
      {#each bring as line}<p class="text-body leading-relaxed mb-3">{#each line as p}{p.value}{/each}</p>{/each}
      <ul class="list-disc pl-6 space-y-2 mb-4">
        {#each bringList as line}<li class="text-body leading-relaxed">{#each line as p}{p.value}{/each}</li>{/each}
      </ul>
      {#each bringNever as line}<p class="text-body leading-relaxed">{#each line as p}{#if p.kind === 'strong'}<strong class="text-bright">{p.value}</strong>{:else}{p.value}{/if}{/each}</p>{/each}
    </section>

    <section id="where">
      <h2 class="text-lg font-semibold text-bright mb-4">{text(note, 'where-heading')}</h2>
      {#each where as line}<p class="text-body leading-relaxed mb-3">{#each line as p}{#if p.kind === 'link'}<a href={p.href} class="text-teal-light link-inline">{p.value}</a>{:else}{p.value}{/if}{/each}</p>{/each}
      <ul class="list-disc pl-6 space-y-2 mb-4" data-where-list>
        {#each whereList as line}<li class="text-body leading-relaxed">{#each line as p}{p.value}{/each}</li>{/each}
      </ul>
      {#each whereMore as line}<p class="text-body leading-relaxed mb-3">{#each line as p}{p.value}{/each}</p>{/each}
      {#each after as line}<p class="text-body leading-relaxed">{#each line as p}{p.value}{/each}</p>{/each}
    </section>
  </div>
</div>
