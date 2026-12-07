<script lang="ts">
  import Glossed from './Glossed.svelte';
  import { lineParts } from '$lib/audit/helpers.js';
  import { rise, bring } from '$lib/comic/motion.js';

  export let lines: string[];
  export let size: 'sm' | 'base' = 'sm';
  export let tick = false;
  export let tickWords: { done: string; skip: string; all: string; doneMark: string; skipMark: string } | null = null;
  export let onTick: (done: number, total: number) => void = () => {};
  type Answer = 'done' | 'skip' | null;
  let answered: Answer[][] = [];
  let everything = false;
  $: key = lines.join('\n');
  const fresh = (k: string) => lineParts(k.split('\n')).flatMap(p => (p.kind === 'ol' ? [p.items.map((): Answer => null)] : []));
  $: answered = fresh(key);
  $: if (key) everything = false;
  function answer(n: number, k: number, a: Answer) {
    answered[n][k] = a;
    answered = answered;
    onTick(answered.flat().filter(Boolean).length, answered.flat().length);
    const next = document.querySelector<HTMLElement>(`[data-ticks="${n}"] [data-item="${k + 1}"] button`);
    if (next) setTimeout(() => bring(next.closest('li')), 60);
  }
  const reach = (row: Answer[]) => { const i = row.findIndex(a => !a); return i < 0 ? row.length : i + 1; };
  const optional = (item: string) => /\bif you (use|have)\b/i.test(item);

  $: parts = lineParts(lines);
  $: type = size === 'base' ? 'text-base' : 'text-sm';
</script>

{#each parts as part}
  {#if part.kind === 'p'}
    <p class="{type} text-body leading-relaxed mb-2.5 last:mb-0"><Glossed text={part.text} /></p>
  {:else if part.kind === 'ol' && tick && tickWords}
    {@const n = parts.filter(p => p.kind === 'ol').indexOf(part)}
    {@const row = answered[n] ?? []}
    <ol class="{type} text-body leading-relaxed grid gap-3 mb-2.5 last:mb-0" data-ticks={n}>
      {#each part.items.slice(0, everything ? part.items.length : reach(row)) as item, k (k)}
        <li class="acct" class:answered={row[k]} in:rise data-item={k} tabindex="-1">
          <span class="num" aria-hidden="true">{k + 1}</span>
          <span class="words"><Glossed text={item} /></span>
          {#if row[k]}
            <span class="mark" in:rise>✓ {row[k] === 'skip' ? tickWords.skipMark : tickWords.doneMark}</span>
          {:else}
            <span class="acts">
              <button type="button" class="btn-primary btn-sm" on:click={() => answer(n, k, 'done')}>{tickWords.done}</button>
              {#if optional(item)}<button type="button" class="btn-ghost btn-sm" on:click={() => answer(n, k, 'skip')}>{tickWords.skip}</button>{/if}
            </span>
          {/if}
        </li>
      {/each}
    </ol>
    {#if !everything && reach(row) < part.items.length}
      <button type="button" class="all" on:click={() => (everything = true)}>{tickWords.all}</button>
    {/if}
  {:else if part.kind === 'ol'}
    <ol class="{type} text-body leading-relaxed list-decimal pl-6 space-y-1 mb-2.5 last:mb-0 marker:text-dim">
      {#each part.items as item}<li class="pl-1"><Glossed text={item} /></li>{/each}
    </ol>
  {:else}
    <ul class="{type} text-body leading-relaxed list-disc pl-6 space-y-1 mb-2.5 last:mb-0 marker:text-dim">
      {#each part.items as item}<li class="pl-1"><Glossed text={item} /></li>{/each}
    </ul>
  {/if}
{/each}

<style>
  .acct { display: grid; grid-template-columns: 34px 1fr; gap: 6px 12px; align-items: center; padding: 12px 14px; outline: none;
    border: 3px solid rgb(var(--c-line)); border-radius: 14px; background: rgb(var(--c-surface)); transition: opacity var(--t-enter) var(--ease-out); }
  .acct.answered { opacity: .7; }
  .num { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font-weight: 700;
    background: rgb(var(--c-bright)); color: rgb(var(--c-void)); }
  .answered .num { background: rgb(var(--c-teal)); }
  .acts { grid-column: 2; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
  .mark { grid-column: 2; font-weight: 700; color: rgb(var(--c-teal-light)); }
  .all { margin-top: 4px; padding: 10px 0; min-height: 44px; background: none; border: 0; font: inherit; font-weight: 700;
    color: rgb(var(--c-teal-light)); text-decoration: underline; cursor: pointer; }
</style>
