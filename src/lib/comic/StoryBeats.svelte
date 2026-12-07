<script lang="ts">
  export let calm = false;
  import { createEventDispatcher, tick } from 'svelte';
  import type { Scene, PhoneWords } from './scene.js';
  import Ring from '$lib/components/Ring.svelte';
  import Picture from './Picture.svelte';
  import Practice from './Practice.svelte';
  import Words from './Words.svelte';
  import { rise, bring } from './motion.js';

  export let scene: Scene;
  export let words: PhoneWords;
  const dispatch = createEventDispatcher<{ done: void }>();

  let panels = 1;
  let practices = 0;
  let beatEls: HTMLElement[] = [];

  async function next() {
    if (panels < scene.story.length) panels += 1; else practices += 1;
    await tick();
    bring(beatEls[panels + practices - 1]);
  }
  function practiceDone(i: number) {
    if (i + 1 < scene.practices.length) void next(); else dispatch('done');
  }
</script>

<div class="beats" data-beats>
  <div class="narr" class:calm in:rise>
    {#if !calm}<Ring pose="point" size={60} />{/if}
    <p class="bubble">{scene.bubble}</p>
  </div>

  {#each scene.story.slice(0, panels) as panel, i (i)}
    <figure class="panel frame tilt-{i % 3}" in:rise bind:this={beatEls[i]} tabindex="-1" data-beat={i + 1}>
      <figcaption class="cap"><span class="badge" aria-hidden="true">{i + 1}</span><Words line={panel.caption} /></figcaption>
      <Picture name={panel.art} eager={i === 0} />
    </figure>
    {#if i === panels - 1 && practices === 0}
      <div class="go" in:rise={{ delay: 250 }}><button type="button" class="{i === scene.story.length - 1 ? 'btn-primary' : 'btn-ghost'}" on:click={next}>{scene.next[i]}</button></div>
    {/if}
  {/each}

  {#each scene.practices.slice(0, practices) as p, i (i)}
    <div bind:this={beatEls[scene.story.length + i]} tabindex="-1" class="outline-none">
      <Practice {p} {words} passed={practices > i + 1} on:next={() => practiceDone(i)} />
    </div>
  {/each}
</div>

<style>
  .narr { display: grid; grid-template-columns: 60px 1fr; gap: 10px; align-items: end; margin-bottom: 1rem; }
  .narr.calm { grid-template-columns: 1fr; }
  .narr.calm .bubble::after { display: none; }
  .bubble { position: relative; margin-bottom: 18px; background: rgb(var(--c-surface)); border: 3px solid rgb(var(--c-line)); border-radius: 22px;
    padding: 12px 16px; font-weight: 700; color: rgb(var(--c-bright)); justify-self: start; }
  .bubble::after { content: ''; position: absolute; left: -12px; bottom: 14px; width: 20px; height: 20px; background: rgb(var(--c-surface));
    border-left: 3px solid rgb(var(--c-line)); border-bottom: 3px solid rgb(var(--c-line)); transform: skewY(30deg) rotate(45deg); }
  .frame { position: relative; margin: 1.25rem 0 0; outline: none; }
  .cap { display: block; padding: 8px 40px 8px 12px; background: rgb(var(--c-sun)); color: rgb(17 19 24);
    border-bottom: 2px solid rgb(var(--c-line)); border-radius: 9px 13px 0 0 / 13px 9px 0 0; font-weight: 700; line-height: 1.4; }
  .frame :global(img) { --pic-max: 60dvh; border-radius: 0 0 11px 15px / 0 0 15px 11px; }
  .badge { position: absolute; top: -14px; right: -10px; z-index: 1; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center;
    background: rgb(var(--c-bright)); color: rgb(var(--c-void)); font-weight: 800; }
  .tilt-0 { transform: rotate(-.8deg); } .tilt-1 { transform: rotate(.6deg); } .tilt-2 { transform: rotate(-.4deg); }
  .go { display: flex; justify-content: flex-end; margin-top: 1rem; }
  @media (prefers-reduced-motion: reduce) { .tilt-0, .tilt-1, .tilt-2 { transform: none; } }
</style>
