<script lang="ts">
  import type { Screen } from './scene.js';
  export let text: string;
  export let s: Screen;
  export let found: Set<string>;
  export let shown = false;
  export let tap: (i: number) => void;

  function split(t: string, sc: Screen) {
    const hits = sc.clues.map((c, i) => ({ i, at: t.indexOf(c.text), len: c.text.length }))
      .filter(h => h.at >= 0).sort((a, b) => a.at - b.at);
    const out: { t: string; c?: number }[] = [];
    let at = 0;
    for (const h of hits) {
      if (h.at < at) continue;
      if (h.at > at) out.push({ t: t.slice(at, h.at) });
      out.push({ t: t.slice(h.at, h.at + h.len), c: h.i });
      at = h.at + h.len;
    }
    if (at < t.length) out.push({ t: t.slice(at) });
    return out;
  }
  $: bits = split(text, s);
</script>

{#each bits as b}{#if b.c === undefined}{b.t}{:else}{@const id = `${s.id}:${b.c}`}<button type="button" class="clue" data-clue data-found={found.has(id) ? '' : undefined} data-missed={shown && !found.has(id) ? '' : undefined} aria-pressed={found.has(id)} on:click={() => tap(b.c ?? 0)}>{b.t}{#if found.has(id)}<span class="sr-only">, found</span>{:else if shown}<span class="sr-only">, missed</span>{/if}</button>{/if}{/each}

<style>
  .clue { position: relative; display: inline; margin: 0 -2px; padding: 0 2px; border: 0; border-radius: 4px; background: none;
    font: inherit; color: inherit; letter-spacing: inherit; text-align: inherit; text-decoration: inherit; cursor: pointer; }
  .clue[data-found] { background: rgb(var(--c-sun)); color: rgb(17 19 24); box-shadow: 0 0 0 2px rgb(var(--c-line)); }
  .clue[data-missed] { background: rgb(var(--c-rose) / .3); outline: 2px dashed rgb(var(--c-rose)); outline-offset: 1px; }
  .clue[data-found]::after, .clue[data-missed]::after { position: absolute; top: -10px; right: -10px; width: 17px; height: 17px; border-radius: 50%;
    border: 2px solid rgb(var(--c-line)); color: rgb(17 19 24); font: 700 10px/13px var(--font-sans, inherit); font-style: normal; text-align: center;
    animation: mark var(--t-pop) var(--ease-pop) both; }
  .clue[data-found]::after { content: '✓'; background: rgb(var(--c-mint)); }
  .clue[data-missed]::after { content: '!'; background: rgb(var(--c-rose)); }
  @keyframes mark { from { opacity: 0; transform: scale(.4); } }
  @media (prefers-reduced-motion: reduce) { .clue::after { animation: none !important; } }
</style>
