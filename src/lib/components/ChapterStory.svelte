<script lang="ts">
  import chapters from '#spectra-wiki/page/chapters';
  import { items, text } from '$lib/wiki/page.js';
  import Picture from '$lib/comic/Picture.svelte';

  export let chapter: string;
  export let strip = false;

  const PICTURES: Record<string, string[]> = {
    'lock-your-accounts': ['leak', 'tries', 'blocked'],
    'spot-a-scam': ['popup', 'fee-page', 'call-card-number'],
    'ai-and-fakes': ['late-call', 'voice-clip', 'family-word'],
    'protect-your-phone': ['phone-left-train', 'lock-screen-asks', 'encrypted-phone'],
    'who-can-find-you': ['name-search', 'broker-page', 'opt-out-link'],
    'cut-down-tracking': ['open-article', 'news-pings', 'trackers-blocked'],
    'if-something-happens': ['payment-gone', 'call-card-number', 'bank-quick'],
    'looking-after-someone': ['game-gifts', 'private-app-secret', 'child-tells-you'],
    'smart-home': ['camera-taken', 'camera-to-laptop', 'guest-network']
  };

  const STORIES: Record<string, string[]> = Object.fromEntries(items(chapters, 'stories').map(it => {
    const lines = it.lines.map(l => (l.length === 1 && l[0].kind === 'text' ? l[0].value : ''));
    if (lines.length !== 3 || lines.some(l => !l)) throw new Error(`chapters.md: "${it.title}" needs three plain lines, one per picture`);
    return [it.title, lines];
  }));
  $: lines = STORIES[chapter] ?? [];
  $: if (!lines.length) throw new Error(`ChapterStory: no story for "${chapter}"`);
</script>

<div data-story role="group" aria-label={text(chapters, 'story-label')}
     class="story grid {strip ? 'gap-6 sm:gap-5' : 'gap-3 max-sm:gap-0'} sm:grid-cols-3">
  {#each lines as line, i}
    <figure class={strip
      ? `panel frame tilt-${i} relative m-0 flex flex-col`
      : 'm-0 rounded-2xl border border-border bg-surface overflow-hidden max-sm:flex max-sm:items-start max-sm:gap-3 max-sm:py-2.5 max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:overflow-visible'}>
      {#if strip}<span class="badge" aria-hidden="true">{i + 1}</span>{/if}
      {#if !strip}<span class="sm:hidden flex-none mt-0.5 w-7 h-7 rounded-full bg-teal text-sm font-semibold grid place-items-center num" aria-hidden="true">{i + 1}</span>{/if}
      <div class={strip ? 'order-2' : 'border-b border-border max-sm:hidden'}>
        <Picture name={PICTURES[chapter][i]} />
      </div>
      <figcaption class={strip ? 'cap order-1' : 'px-3.5 pt-3 pb-3.5 text-sm font-semibold text-bright leading-snug max-sm:p-0 max-sm:text-base max-sm:font-normal max-sm:text-body max-sm:leading-relaxed'}>{line}</figcaption>
    </figure>
  {/each}
</div>

<style>
  .num { color: rgb(var(--c-surface)); }
  .story { scrollbar-width: none; }
  .story :global(.frame) { padding-bottom: 10px; }
  .story :global(.cap) { margin: -3px 0 0 -3px; padding: 8px 36px 8px 12px; background: rgb(var(--c-sun)); color: rgb(17 19 24);
    border: 2px solid rgb(var(--c-line)); border-radius: 10px 0 10px 0; font-size: var(--fs-sm); font-weight: 700; line-height: 1.4; }
  .story :global(.badge) { position: absolute; top: -14px; right: -10px; z-index: 1; width: 34px; height: 34px; border-radius: 50%;
    background: rgb(var(--c-line)); color: rgb(var(--c-void)); display: grid; place-items: center; font-weight: 800; }
  .story :global(.tilt-0) { transform: rotate(-1deg); } .story :global(.tilt-1) { transform: rotate(.8deg); } .story :global(.tilt-2) { transform: rotate(-.5deg); }
  @media (prefers-reduced-motion: reduce) { .story :global(.tilt-0), .story :global(.tilt-1), .story :global(.tilt-2) { transform: none; } }
</style>
