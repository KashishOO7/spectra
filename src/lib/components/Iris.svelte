<script context="module" lang="ts">
  let shade: HTMLDivElement | null = null;
  let shadeMounts = 0;
  let markerWatch: MutationObserver | null = null;

  function ensureShade(): HTMLDivElement {
    if (shade?.isConnected) return shade;
    const found = document.querySelectorAll<HTMLDivElement>('[data-iris-shade]');
    const first = found[0];
    if (first) {
      shade = first;
      for (const extra of found) if (extra !== shade) extra.remove();
    } else {
      shade = document.createElement('div');
      shade.setAttribute('data-iris-shade', '');
      document.body.appendChild(shade);
    }
    shade.setAttribute('aria-hidden', 'true');
    if (!markerWatch && typeof MutationObserver !== 'undefined') {
      markerWatch = new MutationObserver(() => updateShade());
      markerWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }
    updateShade();
    return shade!;
  }

  function updateShade() {
    if (!shade) return;
    const marker = document.documentElement.classList.contains('iris-mark-a');
    shade.hidden = marker || !document.querySelector('.iris-lit');
  }
</script>

<script lang="ts">
  import { createEventDispatcher, onMount, onDestroy, tick } from 'svelte';
  import { still } from '$lib/comic/motion.js';
  import { text, named } from '$lib/wiki/page.js';
  import type { WikiPage } from '$lib/wiki/page.js';
  import { buildIndex, route } from '$lib/engine/router.js';
  import IrisDrawing from './IrisDrawing.svelte';
  import ReadAloud from '$lib/voice/ReadAloud.svelte';

  type Mood = 'hello' | 'point' | 'think' | 'found' | 'nice' | 'uhoh' | 'cheer';
  type Act = { key: string; primary?: boolean; act: () => void };

  export let note: WikiPage;
  export let tour: string;
  export let greet = false;
  export let hidden = false;
  export let shown = false;

  const dispatch = createEventDispatcher<{ hide: void; show: void; greeted: void; lit: boolean }>();
  const name = text(note, 'name');
  const tourKey = `tour-${tour}`;
  const lines: Array<[string, string]> = note[tourKey] ? Object.entries(named(note, tourKey)) : [];
  const MOOD_OF: Record<string, Mood> = {
    heading: 'point', start: 'point', help: 'think', promise: 'nice',
    doors: 'point', how: 'point', mark: 'point', more: 'think', next: 'point'
  };

  let mood: Mood = 'point';
  let open = false;
  let line = '';
  let buttons: Act[] = [];
  let run = 0;
  let lit: HTMLElement | null = null;
  let root: HTMLDivElement;
  let dockedEl: HTMLButtonElement;
  let markObserver: ResizeObserver | null = null;

  const PHONE = '(max-width: 639.98px)';
  const FACE_PHONE = '(min-width: 380.02px) and (max-width: 639.98px)';
  const BAR = '[data-mark], .answer-bar';
  let peek = false;
  let lastScrollY = 0;
  let mark = 0;
  let phone = false;
  let helloWaiting = false;
  const tag = text(note, 'hello').split(/(?<=\.)\s/)[0];
  const helloRest = text(note, 'hello').slice(tag.length).trim();
  const showLabel = text(note, 'show');
  $: tagged = !hidden && !open && helloWaiting;

  let asking = false;
  let askQuery = '';
  let askInput: HTMLInputElement;
  let askHit: { title: string; href: string } | null = null;
  let indexPromise: Promise<any> | null = null;

  function measureMark() {
    if (!root) return;
    if (!matchMedia(PHONE).matches) {
      root.style.removeProperty('--iris-mark');
      if (mark) mark = 0;
      return;
    }
    const bar = document.querySelector<HTMLElement>(BAR);
    if (!bar || !['sticky', 'fixed'].includes(getComputedStyle(bar).position)) {
      root.style.removeProperty('--iris-mark');
      if (mark) mark = 0;
      return;
    }
    const r = bar.getBoundingClientRect();
    const visible = r.height > 0 && r.bottom > 0 && r.top < innerHeight;
    const next = visible ? Math.ceil(r.height) : 0;
    if (next !== mark) mark = next;
    root.style.setProperty('--iris-mark', `${mark}px`);
  }

  function followScroll() {
    if (!root) return;
    const y = Math.max(0, window.scrollY);
    const end = document.documentElement.scrollHeight - innerHeight;
    if (!matchMedia(PHONE).matches || open) peek = false;
    else if (end <= 0 || y >= end - 2) peek = false;
    else if (tour === 'home' || helloWaiting) peek = false;
    else if (y > lastScrollY + 1) peek = true;
    else if (y < lastScrollY - 1) peek = false;
    lastScrollY = y;
  }

  $: if (!open && root) followScroll();

  function watchMark() {
    markObserver?.disconnect();
    markObserver = null;
    const bar = document.querySelector<HTMLElement>(BAR);
    if (bar) {
      markObserver = new ResizeObserver(measureMark);
      markObserver.observe(bar);
    }
    measureMark();
  }

  function target(placeName: string): HTMLElement | null {
    const all = document.querySelectorAll<HTMLElement>(`[data-iris="${placeName}"]`);
    for (const el of all) if (el.getClientRects().length) return el;
    return null;
  }

  function nextTarget(from: number): number {
    for (let i = from; i < lines.length; i++) if (target(lines[i][0])) return i;
    return -1;
  }

  function clearLit() {
    if (lit) {
      lit.classList.remove('iris-lit');
      dispatch('lit', false);
    }
    lit = null;
    updateShade();
  }

  function pointAt(el: HTMLElement) {
    clearLit();
    lit = el;
    el.classList.add('iris-lit');
    updateShade();
    dispatch('lit', true);
  }

  async function showLine(words: string, acts: Act[], focus: boolean, nextMood: Mood) {
    mood = nextMood;
    line = words;
    buttons = acts;
    asking = false;
    open = true;
    peek = false;
    await tick();
    if (focus && open) (root?.querySelector('[role="dialog"] button') as HTMLElement | null)?.focus({ preventScroll: true });
  }

  function dock() {
    run++;
    open = false;
    asking = false;
    askQuery = '';
    askHit = null;
    clearLit();
    mood = 'point';
    void tick().then(() => dockedEl?.focus({ preventScroll: true }));
  }

  function hide() {
    run++;
    open = false;
    asking = false;
    askQuery = '';
    askHit = null;
    clearLit();
    dispatch('hide');
  }

  async function endTour(id: number) {
    if (id !== run) return;
    clearLit();
    await showLine(text(note, 'end'), [{ key: 'done', primary: true, act: dock }], true, 'cheer');
  }

  async function tourAt(i: number, id: number) {
    if (id !== run) return;
    if (i < 0 || i >= lines.length) { await endTour(id); return; }
    const [place, words] = lines[i];
    const el = target(place);
    if (!el) { await tourAt(nextTarget(i + 1), id); return; }
    pointAt(el);
    el.scrollIntoView({ block: 'center', behavior: still() ? 'auto' : 'smooth' });
    if (id !== run) return;
    const next = nextTarget(i + 1);
    const last = next < 0;
    await showLine(words, [
      { key: last ? 'finish' : 'next', primary: true, act: () => (last ? void endTour(id) : void tourAt(next, id)) },
      { key: 'skip', act: dock }
    ], true, MOOD_OF[place] ?? 'point');
  }

  function visibleTargets(): Array<{ i: number; d: number }> {
    const midX = innerWidth / 2, midY = innerHeight / 2;
    const out: Array<{ i: number; d: number }> = [];
    for (let i = 0; i < lines.length; i++) {
      const el = target(lines[i][0]);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth) continue;
      out.push({ i, d: Math.hypot(r.left + r.width / 2 - midX, r.top + r.height / 2 - midY) });
    }
    return out;
  }

  function startTour(fromView = false) {
    let at = -1;
    if (fromView && (window.scrollY > 0 || document.documentElement.scrollTop > 0)) {
      const visible = visibleTargets();
      if (visible.length) at = visible.reduce((a, b) => (b.d < a.d ? b : a)).i;
    }
    if (at < 0) at = nextTarget(0);
    const id = ++run;
    void tourAt(at, id);
  }

  async function openAsk() {
    run++;
    helloWaiting = false;
    open = true;
    peek = false;
    asking = true;
    askQuery = '';
    askHit = null;
    line = '';
    buttons = [];
    mood = 'think';
    clearLit();
    await tick();
    askInput?.focus({ preventScroll: true });
  }

  function findPlace(q: string): HTMLElement | null {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    const out: HTMLElement[] = [];
    const seen = new Set<Element>();
    const push = (el: Element | null) => {
      if (!(el instanceof HTMLElement) || seen.has(el)) return;
      if (el.tagName === 'HTML' || el.tagName === 'BODY' || el.tagName === 'MAIN') return;
      if (!el.getClientRects().length) return;
      seen.add(el);
      out.push(el);
    };
    document.querySelectorAll('[data-iris]').forEach(push);
    document.querySelectorAll<HTMLElement>('main a[href], main button').forEach(push);
    document.querySelectorAll<HTMLElement>('nav a[href], nav button').forEach(push);
    let best: HTMLElement | null = null;
    let shortest = Infinity;
    for (const el of out) {
      const wordsIn = (el.textContent ?? '').toLowerCase().replace(/\s+/g, ' ');
      if (!words.every(w => wordsIn.includes(w))) continue;
      const length = (el.textContent ?? '').trim().length;
      if (length < shortest) { shortest = length; best = el; }
    }
    return best;
  }

  function stepIndex(): Promise<any> {
    if (!indexPromise) {
      indexPromise = (async () => {
        try {
          const [{ preloadData }, content] = await Promise.all([
            import('$app/navigation'),
            import('$lib/content/deserialize.js')
          ]);
          const loaded = await preloadData('/audit');
          if (loaded.type !== 'loaded' || loaded.status !== 200) return null;
          const data = (loaded as any).data as { graph?: unknown };
          if (!data?.graph) return null;
          return buildIndex(content.deserializeGraph(data.graph as any));
        } catch {
          return null;
        }
      })().then(index => {
        if (!index) indexPromise = null;
        return index;
      });
    }
    return indexPromise;
  }

  async function findStep(q: string) {
    const index = await stepIndex();
    if (!index) return null;
    const answer = route(q, index, { maxItems: 1 });
    if (!answer.covered) return null;
    return answer.items[0] ?? answer.playbook ?? null;
  }

  async function runAsk() {
    const q = askQuery.trim();
    if (!q) return;
    const id = ++run;
    clearLit();
    const place = findPlace(q);
    if (place) {
      pointAt(place);
      place.scrollIntoView({ block: 'center', behavior: still() ? 'auto' : 'smooth' });
      line = text(note, 'ask-place');
      askHit = null;
      mood = 'found';
      return;
    }
    mood = 'think';
    const hit = await findStep(q);
    if (id !== run || !asking || !open) return;
    if (hit) {
      line = text(note, 'ask-step');
      const href = hit.kind === 'playbook' ? '/incident' : `/checklist/${hit.id}`;
      askHit = { title: hit.title, href };
      mood = 'found';
    } else {
      line = text(note, 'ask-none');
      askHit = null;
      mood = 'uhoh';
    }
  }

  function inTextField(el: Element | null): boolean {
    const node = el as HTMLElement | null;
    if (!node) return false;
    const tag = node.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || node.isContentEditable;
  }

  function askAgain() {
    run++;
    void showLine(text(note, 'again'), [
      { key: 'yes', primary: true, act: () => startTour(true) },
      { key: 'hide', act: hide },
      { key: 'close', act: dock }
    ], true, 'hello');
  }

  function askNoTour() {
    run++;
    void showLine(text(note, 'no-tour'), [
      { key: 'hide', act: hide },
      { key: 'close', act: dock }
    ], true, 'nice');
  }

  function sayHello(focus: boolean, afterTag = false) {
    return showLine(afterTag && helloRest ? helloRest : text(note, 'hello'), [
      { key: 'yes', primary: true, act: () => startTour(false) },
      { key: 'no', act: () => void showLine(text(note, 'after-no'), [{ key: 'ok', primary: true, act: dock }], true, 'nice') }
    ], focus, 'hello');
  }

  function onDock() {
    if (open) return;
    if (helloWaiting) { helloWaiting = false; void sayHello(false, true); return; }
    if (lines.length) askAgain();
    else askNoTour();
  }

  function onKey(e: KeyboardEvent) {
    if (hidden) return;
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      dock();
      return;
    }
    if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !inTextField(document.activeElement)) {
      e.preventDefault();
      void openAsk();
    }
  }

  onMount(() => {
    phone = matchMedia(FACE_PHONE).matches;
    const pageShade = ensureShade();
    shadeMounts++;

    if (greet && !hidden) {
      if (lines.length && !shown) { helloWaiting = true; mood = 'hello'; }
      else if (lines.length) void sayHello(false);
      else {
        askNoTour();
      }
    }
    dispatch('greeted');

    watchMark();
    const onResize = () => { phone = matchMedia(FACE_PHONE).matches; watchMark(); followScroll(); };
    const onScroll = () => { measureMark(); followScroll(); };
    addEventListener('resize', onResize);
    addEventListener('scroll', onScroll, { passive: true });
    lastScrollY = Math.max(0, window.scrollY);
    return () => {
      markObserver?.disconnect();
      removeEventListener('resize', onResize);
      removeEventListener('scroll', onScroll);
      shadeMounts = Math.max(0, shadeMounts - 1);
      if (shadeMounts === 0) {
        pageShade.remove();
        if (shade === pageShade) shade = null;
      }
    };
  });

  onDestroy(() => { run++; open = false; clearLit(); });
</script>

<svelte:window on:keydown={onKey} />

<div class="iris-root" class:iris-home={tour === 'home' && !hidden} class:iris-tagged={tagged} class:iris-open={open} class:iris-peek={peek} data-iris-root bind:this={root}>
  {#if hidden}
  <button type="button" class="iris-dock" aria-label={showLabel} on:click={() => dispatch('show')}>
    <svg class="iris-blank" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="30" stroke="rgb(var(--c-iris-ink))" stroke-width="4" fill="rgb(var(--c-iris-fill))" />
    </svg>
  </button>
  {:else}
  <button type="button" class="iris-dock" aria-label={name} on:click={onDock} bind:this={dockedEl}>
    <span class="iris-ring"><IrisDrawing mood={mood} size={64} /></span>
    {#if tagged}<span class="iris-tag panel" aria-hidden="true">{tag}</span>{/if}
  </button>
  {/if}

  {#if open && !hidden}
    <div class="iris-bubble panel" role="dialog" aria-label={name} data-iris-bubble>
      {#if tour === 'home' && phone}
        <div class="iris-side">
          <span class="iris-mini" aria-hidden="true"><IrisDrawing mood={mood} size={48} /></span>
          {#if asking}
            {#if line}<ReadAloud parts={askHit ? [line, askHit.title] : [line]} />{/if}
          {:else}
            <ReadAloud parts={[line]} />
          {/if}
        </div>
      {/if}
      <div class="iris-body">
      {#if asking}
        <form class="iris-ask" role="search" on:submit|preventDefault={runAsk}>
          <label class="iris-ask-label" for="iris-ask">{text(note, 'ask-label')}</label>
          <div class="iris-ask-row">
            <input id="iris-ask" type="search" bind:this={askInput} bind:value={askQuery}
              placeholder={text(note, 'ask-placeholder')} autocomplete="off" spellcheck="false"/>
            <button type="submit" class="btn-primary">{text(note, 'ask-go')}</button>
          </div>
        </form>
        {#if line}
          <p class="iris-say iris-answer" aria-live="polite">{#if !(tour === 'home' && phone)}<ReadAloud parts={askHit ? [line, askHit.title] : [line]} />{/if}{line}</p>
        {/if}
        {#if askHit}
          <a class="iris-hit link-inline" href={askHit.href}>{askHit.title}</a>
        {/if}
      {:else}
        <p class="iris-say" aria-live="polite">{#if !(tour === 'home' && phone)}<ReadAloud parts={[line]} />{/if}{line}</p>
        <div class="iris-acts">
          {#each buttons as b}
            <button type="button" class="btn-sm {b.primary ? 'btn-primary' : 'btn-ghost'}" on:click={b.act}>{text(note, b.key)}</button>
          {/each}
          <button type="button" class="btn-sm btn-ghost" on:click={openAsk}>{text(note, 'ask-open')}</button>
        </div>
      {/if}
      </div>
    </div>
  {/if}
</div>

<div class="iris-spacer no-print" aria-hidden="true" style={`--iris-mark:${mark}px`}></div>

<style>
  .iris-root {
    position: fixed;
    right: 1rem;
    bottom: calc(3.5rem + env(safe-area-inset-bottom) + 0.75rem);
    z-index: 45;
    display: flex;
    flex-direction: column-reverse;
    align-items: flex-end;
    gap: 0.75rem;
    pointer-events: none;
  }
  .iris-root > * { pointer-events: auto; }
  @media (min-width: 640px) {
    .iris-root { right: 1.5rem; bottom: 1.5rem; }
  }
  @media (max-width: 639.98px) {
    .iris-root { bottom: calc(3.5rem + env(safe-area-inset-bottom) + 0.75rem + var(--iris-mark, 0px)); }
  }
  @media (max-width: 639.98px) {
    .iris-root:not(.iris-open) { transition: right var(--t-slide) var(--ease-out); }
    .iris-root.iris-peek { right: -1.25rem; }
  }
  @media (prefers-reduced-motion: reduce) {
    .iris-root, .iris-root:not(.iris-open) { transition: none; }
  }
  @media (max-width: 639.98px) and (prefers-reduced-motion: reduce) {
    .iris-root:not(.iris-open):not(.iris-tagged) { right: -1.25rem; }
  }

  .iris-spacer { display: none; }
  @media (max-width: 639.98px) {
    .iris-spacer { display: block; height: calc(5rem + env(safe-area-inset-bottom) + var(--iris-mark, 0px)); }
  }

  .iris-dock {
    width: 4rem;
    height: 4rem;
    padding: 0;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
    cursor: pointer;
  }
  .iris-dock :global(svg) { width: 100%; height: 100%; }
  .iris-blank { display: block; width: 4rem; height: 4rem; }

  .iris-bubble { width: min(20rem, calc(100vw - 2rem)); padding: 0.75rem 0.875rem; }

  .iris-ring { display: block; width: 4rem; height: 4rem; flex: none; }
  .iris-ring :global(svg) { width: 100%; height: 100%; }
  .iris-mini { display: none; }
  .iris-body { min-width: 0; }
  .iris-tagged .iris-dock { width: auto; height: auto; flex-direction: column-reverse; align-items: flex-end; gap: 0.25rem; }
  .iris-tag {
    min-height: 2.75rem; padding: 0 0.9rem; display: flex; align-items: center;
    font-weight: 700; font-size: 0.9375rem; line-height: 1; white-space: nowrap;
    color: rgb(var(--c-bright)); background: rgb(var(--c-surface)); border-radius: 999px;
  }
  .iris-home .iris-bubble { width: min(28rem, calc(100vw - 2rem)); }
  @media (max-width: 639.98px) {
    .iris-tagged .iris-dock { flex-direction: row-reverse; align-items: center; }
    .iris-home.iris-open .iris-dock { display: none; }
    .iris-home .iris-bubble {
      position: fixed; left: 0.5rem; right: 0.5rem; width: auto; max-width: none;
      bottom: calc(3.5rem + 3px + env(safe-area-inset-bottom) + 0.3rem);
      display: flex; align-items: center; gap: 0.25rem; padding: 0.25rem 0.5rem 0.25rem 0.25rem;
    }
    .iris-home .iris-say { margin-bottom: 0.25rem; line-height: 1.25; font-size: 0.9375rem; }
  }
  @media (min-width: 380.02px) and (max-width: 639.98px) {
    .iris-home .iris-side {
      display: flex; flex-direction: column; align-items: center; gap: 0.25rem; flex: none;
    }
    .iris-home .iris-mini { display: block; flex: none; width: 2.25rem; height: 2.25rem; }
    .iris-home .iris-mini :global(svg) { width: 100%; height: 100%; }
    .iris-home .iris-side :global(.read-aloud) { float: none; margin: 0; }
    .iris-home .iris-side :global(.read-btn) { width: 3rem; height: 3rem; min-height: 3rem; }
  }
  @media (max-width: 380px) {
    .iris-home .iris-acts .btn-sm { font-size: 0.75rem; padding-left: 0.2rem; padding-right: 0.2rem; }
    .iris-home .iris-bubble { padding-right: 0.25rem; }
  }
  .iris-say { margin: 0 0 0.625rem; font-weight: 600; line-height: 1.4; display: flow-root; }
  .iris-acts { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .iris-home .iris-acts { gap: 0.375rem; }
  .iris-acts .btn-sm { min-height: 2.75rem; white-space: nowrap; }
  .iris-home .iris-acts .btn-sm { padding-left: 0.7rem; padding-right: 0.7rem; }
  @media (max-width: 639.98px) {
    .iris-home .iris-acts { gap: 0.25rem; flex-wrap: nowrap; }
    .iris-home .iris-acts .btn-sm { font-size: 0.8125rem; padding-left: 0.3rem; padding-right: 0.3rem; }
  }
  @media (max-width: 639.98px) { .iris-acts .btn-sm { min-height: 3rem; } }

  .iris-ask { display: grid; gap: 0.5rem; }
  .iris-ask-label { display: block; font-size: 0.8125rem; font-weight: 600; line-height: 1.3; color: rgb(var(--c-body)); }
  .iris-ask-row { display: flex; align-items: center; gap: 0.5rem; }
  .iris-ask-row input {
    flex: 1 1 auto;
    min-width: 0;
    height: 3rem;
    padding: 0 0.65rem;
    border: 1px solid rgb(var(--c-border));
    border-radius: 0.65rem;
    background: rgb(var(--c-surface));
    color: rgb(var(--c-bright));
    font: inherit;
    font-size: 1rem;
  }
  .iris-ask-row input::placeholder { color: rgb(var(--c-dim)); }
  .iris-ask-row .btn-primary { flex: none; padding: 0 0.9rem; }
  .iris-answer { margin-top: 0.75rem; }
  .iris-hit { display: inline-flex; align-items: center; min-height: 44px; margin-top: 0.25rem; font-weight: 600; color: rgb(var(--c-teal-light)); }
</style>
