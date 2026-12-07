<script lang="ts">
  import { createEventDispatcher, onMount, tick } from 'svelte';
  import type { Practice, Screen, Go, PhoneWords } from './scene.js';
  import { endings, plain } from './scene.js';
  import Phone from './Phone.svelte';
  import Words from './Words.svelte';
  import Clued from './Clued.svelte';
  import Glossed from '$lib/components/Glossed.svelte';
  import { rise, bring, after, T_SLIDE, T_ENTER } from './motion.js';
  import { onScreen } from './practising.js';

  export let p: Practice;
  export let words: PhoneWords;

  const dispatch = createEventDispatcher<{ next: void }>();
  const byId = (id: string) => p.screens.find(s => s.id === id)!;

  let on = p.screens[0].id;
  let gone = new Set<string>();
  let lit = false;
  let buzzing = false;
  let notified = false;
  let decision: Screen | null = null;
  let picked: Screen | null = null;
  let typed = '';
  let outcomeEl: HTMLElement;
  let sideEl: HTMLElement;
  let tallyEl: HTMLElement;
  let stageEl: HTMLElement;

  function show(el: HTMLElement | undefined) {
    const st = stageEl?.getBoundingClientRect();
    const cs = stageEl && getComputedStyle(stageEl);
    const room = cs ? innerHeight - parseFloat(cs.scrollMarginTop) - parseFloat(cs.scrollMarginBottom) : 0;
    if (st && el && el.getBoundingClientRect().top > st.top + 200 && st.height <= room) bring(stageEl, 'start');
    else bring(el, 'end');
  }
  let ready = new Set<string>();
  let found = new Set<string>();
  let shown = new Set<string>();
  let note: { text: string; hit: boolean; n: number } | null = null;
  let notes = 0;
  let pending: Go | null = null;
  let busy = false;
  export let passed = false;

  $: cur = byId(on);
  $: count = cur.clues.filter((_, i) => found.has(`${cur.id}:${i}`)).length;

  const buzz = async () => { buzzing = true; await after(700); buzzing = false; };

  let arrived = new Set<string>();

  async function arrive(s: Screen) {
    if (s.notify) { await after(600); notified = true; void buzz(); }
    if (s.kind === 'result') { picked = s; await after(T_SLIDE); await tick(); bring(outcomeEl, 'end'); }
    arrived.add(s.id);
    arrived = arrived;
  }

  async function goTo(id: string) {
    const from = on;
    gone.delete(id);
    gone.add(from);
    gone = gone;
    notified = false;
    note = null;
    await tick();
    on = id;
    const glass = stageEl?.querySelector('.glass');
    if (glass && glass.getBoundingClientRect().top < parseFloat(getComputedStyle(stageEl).scrollMarginTop)) bring(stageEl, 'start');
    await after(T_SLIDE);
    void arrive(byId(id));
  }

  async function showChoices() {
    if (!cur.ask || ready.has(on)) return;
    ready.add(on);
    ready = ready;
    await tick();
    show(sideEl);
  }

  function tapClue(s: Screen, i: number) {
    if (s.id !== on || busy) return;
    if (!shown.has(s.id)) { found.add(`${s.id}:${i}`); found = found; }
    note = { text: s.clues[i].note, hit: true, n: ++notes };
    if (!pending) void showChoices().then(keep);
  }
  async function keep() { await tick(); if (ready.has(on)) show(sideEl); }

  function misses(node: HTMLElement) {
    const h = (e: MouseEvent) => {
      if (busy || pending || !cur.clues.length || shown.has(on)) return;
      if ((e.target as HTMLElement).closest('button')) return;
      note = { text: words.miss, hit: false, n: ++notes };
      void showChoices().then(keep);
    };
    node.addEventListener('click', h);
    return { destroy: () => node.removeEventListener('click', h) };
  }

  const codeOf = (s: Screen) => (s.notify?.match(/\d[\d ]{3,}\d/)?.[0] ?? '').replace(/\s/g, '');

  async function choose(g: Go) {
    if (busy || pending) return;
    if (cur.clues.length && !shown.has(on)) {
      shown.add(on);
      shown = shown;
      pending = g;
      note = null;
      await tick();
      show(tallyEl);
      return;
    }
    await answer(g);
  }

  async function see() {
    const g = pending;
    pending = null;
    if (g) await answer(g);
  }

  async function answer(g: Go) {
    busy = true;
    const here = byId(on);
    decision = here;
    const goesBad = byId(g.to).mark === 'bad';
    if (here.kind === 'page' && goesBad && codeOf(here)) {
      for (const d of codeOf(here)) { typed += d; await after(110); }
      await after(250);
    }
    await goTo(g.to);
    busy = false;
  }

  async function other() {
    if (!decision || !picked) return;
    const alt = endings(p, decision).find(g => g.to !== picked!.id);
    if (!alt) return;
    typed = '';
    picked = null;
    await goTo(alt.to);
  }

  onMount(async () => {
    await after(T_ENTER);
    lit = true;
    if (p.screens[0].kind === 'prompt' || p.screens[0].kind === 'call') void buzz();
    await arrive(p.screens[0]);
  });

  $: first = p.screens[0];
  const isCode = (label: string) => /code/i.test(label);
  const settingsApp = (s: Screen) => /settings|update|permission|tracker/i.test(s.app ?? '');
  const initial = (name = '') => name.trim().charAt(0).toUpperCase();
  const isVideo = (s: Screen) => /video/i.test(s.app ?? '');
  const role = (s: Screen, ...r: string[]) => s.buttons.filter(b => r.includes(b.role ?? ''));
</script>

<section class="practice" data-practice use:onScreen>
  <div class="set" in:rise>
    {#each p.set as line, i}
      {#if i === 0}<p class="cap"><Words {line} /></p>{:else}<p class="aside"><Words {line} /></p>{/if}
    {/each}
  </div>

  <div class="stage" bind:this={stageEl}>
  <Phone {lit} {buzzing} label={words.phone} time={first.time ?? '10:08'} status={byId(on).status ?? ''}>
    {#each p.screens as s (s.id)}
      {@const sh = shown.has(s.id)}
      <div class="screen kind-{s.kind}" class:on={on === s.id} class:gone={gone.has(s.id)} class:hunt={s.clues.length && !sh} inert={on !== s.id} aria-hidden={on !== s.id} data-screen={s.id} data-arrived={arrived.has(s.id) ? '' : undefined} use:misses>
        {#if s.kind === 'prompt'}
          <p class="lockclock" aria-hidden="true">{s.time ?? '10:08'}</p>
          <div class="card pop">
            <p class="approw">{#if settingsApp(s)}<span class="appicon gear" aria-hidden="true"><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="3"/><path d="M10 2.5v2.5M10 15v2.5M2.5 10H5M15 10h2.5M4.7 4.7l1.8 1.8M13.5 13.5l1.8 1.8M4.7 15.3l1.8-1.8M13.5 6.5l1.8-1.8"/></svg></span>{:else}<span class="appicon mail" aria-hidden="true"><svg viewBox="0 0 20 20"><rect x="3" y="5" width="14" height="10" rx="2"/><path d="M3.5 6l6.5 5 6.5-5"/></svg></span>{/if}{s.app ?? ''}<span class="when">{words.now}</span></p>
            {#if s.title}<p class="ptitle"><Clued text={s.title} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></p>{/if}
            {#each s.body as line}<p class="pbody">{#if s.clues.length}<Clued text={plain(line)} {s} {found} shown={sh} tap={i => tapClue(s, i)} />{:else}<Words {line} />{/if}</p>{/each}
            <div class="pbtns">
              {#each role(s, 'button', 'primary') as b}<button type="button" class="pb" class:blue={b.primary} data-tap on:click={() => choose(b)}>{b.label}</button>{/each}
            </div>
          </div>
        {:else if s.kind === 'lock'}
          <p class="lockclock" aria-hidden="true">{s.time ?? '10:08'}</p>
          {#if s.title}<p class="lockline"><Clued text={s.title} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></p>{/if}
          {#each s.body as line}<p class="pbody center">{#if s.clues.length}<Clued text={plain(line)} {s} {found} shown={sh} tap={i => tapClue(s, i)} />{:else}<Words {line} />{/if}</p>{/each}
          {#if s.notify && notified}
            <div class="banner under-clock" in:rise={{ y: -60 }}>
              {#if settingsApp(s)}<span class="appicon gear" aria-hidden="true"><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="3"/><path d="M10 2.5v2.5M10 15v2.5M2.5 10H5M15 10h2.5M4.7 4.7l1.8 1.8M13.5 13.5l1.8 1.8M4.7 15.3l1.8-1.8M13.5 6.5l1.8-1.8"/></svg></span>{:else}<span class="appicon bank" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M3 8l7-4 7 4M5 8v6M10 8v6M15 8v6M3 16h14"/></svg></span>{/if}
              <span><b><Clued text={s.from ?? ''} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></b> · {words.now}<br /><Clued text={s.notify} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></span>
            </div>
          {/if}
        {:else if s.kind === 'message'}
          <div class="chathead"><span class="back" aria-hidden="true">‹</span><span class="avatar" aria-hidden="true">{initial(s.from)}</span><span class="who"><Clued text={s.from ?? ''} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></span></div>
          <p class="day">{words.today} {s.time ?? ''}</p>
          <div class="bubble-in">
            {#each s.body as line}{#if s.clues.length}<Clued text={plain(line)} {s} {found} shown={sh} tap={i => tapClue(s, i)} />{:else}<Words {line} />{/if} {/each}
            {#if s.link}<button type="button" class="msglink" data-tap on:click={() => s.link && choose(s.link)}>{s.link.label}</button>{/if}
          </div>
        {:else if s.kind === 'page'}
          {#if s.address || role(s, 'close').length}<div class="addr"><svg viewBox="0 0 12 14" aria-hidden="true"><rect x="1" y="6" width="10" height="7" rx="1.5"/><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2"/></svg><span class="url"><Clued text={s.address ?? ''} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></span>
            {#each role(s, 'close') as b}<button type="button" class="x" data-tap aria-label={b.label} on:click={() => choose(b)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>{/each}
          </div>{/if}
          <div class="site">
            {#if s.title}<p class="ptitle"><Clued text={s.title} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></p>{/if}
            {#each s.body as line}<p class="pbody">{#if s.clues.length}<Clued text={plain(line)} {s} {found} shown={sh} tap={i => tapClue(s, i)} />{:else}<Words {line} />{/if}</p>{/each}
            {#each s.fields as f}
              <p class="flabel">{f.label}</p>
              <p class="field" class:caret={isCode(f.label) && on === s.id && !picked}>{isCode(f.label) && typed ? typed.padEnd(6, '·') : f.value}</p>
            {/each}
            {#each role(s, 'button', 'primary') as b}<button type="button" class="pb sitebtn" class:blue={b.primary} data-tap on:click={() => choose(b)}>{b.label}</button>{/each}
          </div>
          {#if s.notify && notified}
            <div class="banner under-addr" in:rise={{ y: -60 }}>
              <span class="appicon chat" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M4 5h12v8H9l-4 3v-3H4z"/></svg></span>
              <span><b>{s.from ?? ''}</b> · {words.now}<br /><Clued text={s.notify} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></span>
            </div>
          {/if}
        {:else if s.kind === 'call'}
          <div class="callhead" class:video={isVideo(s)}>
            {#if isVideo(s) && !role(s, 'answer').length}
              <div class="feed" aria-hidden="true">
                <svg class="person" viewBox="0 0 80 80"><path d="M10 80c2-18 14-26 30-26s28 8 30 26z"/><circle cx="40" cy="32" r="17"/><path class="eyes" d="M34 31v1M46 31v1M35 41q5 3 10 0"/></svg>
                <span class="self"></span>
              </div>
            {:else}
              <span class="bigavatar" aria-hidden="true">{initial(s.from)}</span>
            {/if}
            <p class="caller"><Clued text={s.from ?? ''} {s} {found} shown={sh} tap={i => tapClue(s, i)} /></p>
            {#if s.app}<p class="callline">{s.app}</p>{/if}
          </div>
          {#each s.body as line}<p class="said pop">{#if s.clues.length}<Clued text={plain(line)} {s} {found} shown={sh} tap={i => tapClue(s, i)} />{:else}<Words {line} />{/if}</p>{/each}
          {#if role(s, 'answer', 'decline').length}
            <div class="callbtns ringing">
              {#each role(s, 'decline', 'answer') as b}
                <span class="rb"><button type="button" class="cb big {b.role}" data-tap aria-label={b.label} on:click={() => choose(b)}>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 11q8-6 16 0l-2 3-3-1v-2q-3-1-6 0v2l-3 1z"/></svg></button><span class="cbl" aria-hidden="true">{b.label}</span></span>
              {/each}
            </div>
          {:else}
            <div class="callbtns">
              <span class="rb" aria-hidden="true"><span class="cb"><svg viewBox="0 0 20 20"><rect x="7" y="3" width="6" height="10" rx="3"/><path d="M4 10a6 6 0 0 0 12 0M10 16v2"/></svg></span></span>
              <span class="rb" aria-hidden="true"><span class="cb"><svg viewBox="0 0 20 20"><path d="M3 8h3l4-4v12l-4-4H3zM13 7q2 3 0 6M15 5q4 5 0 10"/></svg></span></span>
              {#each role(s, 'end') as b}
                <span class="rb"><button type="button" class="cb end" data-tap aria-label={b.label} on:click={() => choose(b)}>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 11q8-6 16 0l-2 3-3-1v-2q-3-1-6 0v2l-3 1z"/></svg></button><span class="cbl" aria-hidden="true">{b.label}</span></span>
              {:else}
                <span class="rb" aria-hidden="true"><span class="cb end"><svg viewBox="0 0 20 20"><path d="M2 11q8-6 16 0l-2 3-3-1v-2q-3-1-6 0v2l-3 1z"/></svg></span></span>
              {/each}
            </div>
          {/if}
        {:else}
          <div class="result">
            <span class="mark {s.mark ?? 'good'}" aria-hidden="true">
              {#if s.mark === 'bad'}<svg viewBox="0 0 40 40"><rect x="9" y="18" width="22" height="16" rx="3"/><path d="M14 18v-5a6 6 0 0 1 11.6-2"/></svg>
              {:else}<svg viewBox="0 0 40 40"><path d="M20 4l13 5v9c0 9-6 15-13 18-7-3-13-9-13-18V9z"/><path d="M13.5 20l4.5 5 8.5-10"/></svg>{/if}
            </span>
            {#if s.title}<p class="big">{s.title}</p>{/if}
            {#each s.body as line}<p class="pbody"><Words {line} /></p>{/each}
          </div>
        {/if}
      </div>
    {/each}
  </Phone>

  <div class="side" bind:this={sideEl} tabindex="-1">
    {#if !picked}
      {#if cur.clues.length && !shown.has(on) && !note && !ready.has(on)}<p class="hint">{words.hint}</p>{/if}
      <div aria-live="polite">
        {#if note}{#key note.n}<p class="note" class:hit={note.hit} data-note in:rise={{ y: 8 }}><span class="nmark" aria-hidden="true">{note.hit ? '✓' : '·'}</span><span><Glossed text={note.text} /></span></p>{/key}{/if}
        {#if pending}
          <div class="tally" in:rise bind:this={tallyEl} tabindex="-1">
            <p class="count" data-tally>{#each words.tally as t}{t.kind === 'slot' ? (t.value === 'n' ? count : cur.clues.length) : t.value}{/each}</p>
            {#if count < cur.clues.length}<p class="aside">{words.missed}</p>{/if}
            <div class="go"><button type="button" class="btn-primary" data-see on:click={see}>{words.see}</button></div>
          </div>
        {/if}
      </div>
      {#if !pending && !busy && cur.ask}
        {#if ready.has(on)}
          <div class="askbox" in:rise>
            <p class="ask">{cur.ask}</p>
            <div class="choices" data-choices>
              {#each cur.choices as c}<button type="button" class="btn-ghost" on:click={() => choose(c)}>{c.label}</button>{/each}
            </div>
          </div>
        {:else}
          <div class="readyrow"><button type="button" class="btn-ghost" data-ready on:click={showChoices}>{words.ready}</button></div>
        {/if}
      {/if}
    {/if}

    <div aria-live="polite">
      {#if picked?.outcome}
        {#key picked.id}
          <div class="after" in:rise bind:this={outcomeEl} tabindex="-1">
            <p class="panel outcome"><Words line={picked.outcome} /></p>
            {#each p.rule as line}<p class="rule"><Words {line} /></p>{/each}
            {#if decision && endings(p, decision).length > 1}<button type="button" class="other" on:click={other}>{words.other}</button>{/if}
            {#if !passed}<div class="go"><button type="button" class="btn-primary" on:click={() => dispatch('next')}>{p.next}</button></div>{/if}
          </div>
        {/key}
      {/if}
    </div>
  </div>
  </div>
</section>

<style>
  .practice { margin-top: 1.75rem; }
  .cap { display: inline-block; background: rgb(var(--c-sun)); color: rgb(17 19 24); border: 2px solid rgb(var(--c-line)); padding: 6px 10px; font-weight: 700; line-height: 1.4; }
  .aside { margin-top: .6rem; color: rgb(var(--c-text-dim)); font-size: var(--fs-sm); }

  .screen { position: absolute; inset: 0; padding: 48px 14px 24px; display: flex; flex-direction: column; gap: 10px;
    transform: translateX(105%); transition: transform var(--t-slide) var(--ease-out); color: rgb(var(--c-bright)); font-size: var(--fs-sm); }
  .screen.on { transform: none; } .screen.gone { transform: translateX(-105%); }
  .kind-prompt, .kind-lock { background: linear-gradient(180deg, rgb(var(--c-sky) / .6) 0%, rgb(var(--c-surface-2)) 70%); }
  .lockclock { text-align: center; font-size: var(--fs-3xl); font-weight: 700; letter-spacing: -.02em; color: rgb(var(--c-bright)); margin-top: 8px; font-variant-numeric: tabular-nums; }
  .card { margin-top: 18px; background: rgb(var(--c-surface)); border: 3px solid rgb(var(--c-line)); border-radius: 20px; padding: 14px; }
  .approw { display: flex; align-items: center; gap: 8px; font-size: var(--fs-xs); font-weight: 700; color: rgb(var(--c-text-dim)); }
  .when { margin-left: auto; font-weight: 400; }
  .appicon { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 7px; border: 2px solid rgb(var(--c-line)); flex: none; }
  .appicon svg { width: 16px; height: 16px; fill: none; stroke: rgb(17 19 24); stroke-width: 1.8; stroke-linejoin: round; }
  .lockline { align-self: center; margin-top: 18px; padding: 6px 14px; border-radius: 99px; border: 2px solid rgb(var(--c-line)); background: rgb(var(--c-surface)); font-weight: 700; }
  .center { text-align: center; }
  .bank { background: rgb(var(--c-sky)); }
  .mail { background: rgb(var(--c-sun)); } .gear { background: rgb(var(--c-sky)); } .chat { background: rgb(var(--c-mint)); }
  .ptitle { font-weight: 700; font-size: var(--fs-lg); line-height: 1.25; margin-top: 10px; }
  .pbody { color: rgb(var(--c-body)); margin-top: 4px; }
  .pbtns { display: grid; gap: 8px; margin-top: 14px; }
  .pb { min-height: 46px; border-radius: 12px; border: 3px solid rgb(var(--c-line)); background: rgb(var(--c-surface)); color: rgb(var(--c-bright));
    font: inherit; font-weight: 700; cursor: pointer; transition: transform .12s; }
  .pb:active { transform: translate(1px, 1px); }
  .pb.blue { background: rgb(var(--c-teal)); color: rgb(var(--c-accent-ink)); }
  :global([data-theme='dark']) .pb.blue { color: rgb(15 18 23); }

  .chathead { display: flex; align-items: center; gap: 8px; padding-bottom: 8px; border-bottom: 2px solid rgb(var(--c-line) / .25); font-weight: 700; }
  .back { font-size: var(--fs-2xl); line-height: 1; color: rgb(var(--c-teal-light)); }
  .avatar { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: rgb(var(--c-rose)); color: rgb(17 19 24); border: 2px solid rgb(var(--c-line)); font-size: var(--fs-xs); }
  .day { text-align: center; font-size: var(--fs-xs); color: rgb(var(--c-text-dim)); }
  .bubble-in { align-self: flex-start; max-width: 92%; background: rgb(var(--c-surface)); border: 3px solid rgb(var(--c-line)); border-radius: 18px 18px 18px 4px; padding: 10px 12px; }
  .msglink { display: inline; background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: rgb(var(--c-teal-light)); text-decoration: underline; cursor: pointer; min-height: 24px; }

  .addr { display: flex; align-items: center; gap: 6px; padding: 7px 10px; border-radius: 99px; background: rgb(var(--c-surface)); border: 2px solid rgb(var(--c-line)); font-size: var(--fs-xs); color: rgb(var(--c-text-dim)); }
  .addr svg { width: 11px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.6; flex: none; }
  .site { background: rgb(var(--c-surface)); border: 3px solid rgb(var(--c-line)); border-radius: 14px; padding: 14px; }
  .flabel { margin-top: 10px; font-size: var(--fs-xs); font-weight: 700; color: rgb(var(--c-text-dim)); }
  .field { margin-top: 3px; border: 2px solid rgb(var(--c-line)); border-radius: 8px; padding: 6px 8px; background: rgb(var(--c-void)); letter-spacing: .12em; font-variant-numeric: tabular-nums; }
  .caret::after { content: ''; display: inline-block; width: 2px; height: 1em; margin-left: 2px; vertical-align: -2px; background: rgb(var(--c-teal)); }
  @media (prefers-reduced-motion: no-preference) { .caret::after { animation: blink 1s steps(1) infinite; } @keyframes blink { 50% { opacity: 0; } } }
  .banner { position: absolute; z-index: 4; top: 44px; left: 8px; right: 8px; display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px;
    border-radius: 16px; background: rgb(var(--c-bright)); color: rgb(var(--c-void)); font-size: var(--fs-xs); line-height: 1.4; box-shadow: 0 6px 14px rgb(0 0 0 / .25); }
  .banner .appicon { border-color: rgb(var(--c-void)); }
  .banner.under-clock { top: 150px; }
  .banner.under-addr { top: 88px; }

  .kind-call { background: linear-gradient(180deg, rgb(var(--c-surface-2)) 0%, rgb(var(--c-sky) / .45) 100%); }
  .callhead { display: grid; justify-items: center; gap: 4px; margin-top: 10px; text-align: center; }
  .bigavatar { display: grid; place-items: center; width: 84px; height: 84px; border-radius: 50%; background: rgb(var(--c-rose)); color: rgb(17 19 24);
    border: 3px solid rgb(var(--c-line)); font-size: var(--fs-3xl); font-weight: 700; }
  .feed { position: relative; overflow: hidden; display: grid; place-items: center; width: 100%; height: 150px; border-radius: 16px; border: 3px solid rgb(var(--c-line));
    background: linear-gradient(180deg, rgb(var(--c-sky) / .7), rgb(var(--c-surface))); }
  .person { position: absolute; bottom: 0; width: 120px; height: 120px; }
  .person path:first-child { fill: rgb(var(--c-line)); }
  .person circle { fill: rgb(var(--c-rose)); stroke: rgb(var(--c-line)); stroke-width: 3; }
  .person path { stroke: rgb(var(--c-line)); stroke-width: 3; stroke-linecap: round; }
  .person .eyes { fill: none; stroke: rgb(17 19 24); stroke-width: 2.5; }
  .self { position: absolute; top: 8px; right: 8px; width: 34px; height: 46px; border-radius: 8px; border: 2px solid rgb(var(--c-line)); background: rgb(var(--c-mint)); }
  .caller { font-size: var(--fs-xl); font-weight: 700; line-height: 1.2; }
  .callline { font-size: var(--fs-xs); color: rgb(var(--c-text-dim)); font-variant-numeric: tabular-nums; }
  .said { align-self: stretch; background: rgb(var(--c-surface)); border: 3px solid rgb(var(--c-line)); border-radius: 14px; padding: 10px 12px; font-style: italic; }
  .callbtns { margin-top: auto; display: flex; justify-content: center; gap: 18px; padding-bottom: 12px; }
  .kind-call { padding-bottom: 14px; }
  @media (max-width: 640px) { .feed { height: 104px; } .person { width: 96px; height: 96px; } .said { padding: 8px 10px; } }
  .cb { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; border: 2px solid rgb(var(--c-line)); background: rgb(var(--c-surface)); }
  .cb svg { width: 20px; height: 20px; fill: none; stroke: rgb(var(--c-bright)); stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; }
  .cb.end { background: rgb(var(--c-rose)); } .cb.end svg { stroke: rgb(17 19 24); fill: rgb(17 19 24); }

  .result { margin: auto 0; padding-bottom: 40px; text-align: center; display: grid; justify-items: center; gap: 6px; }
  .mark { width: 64px; height: 64px; display: grid; place-items: center; border-radius: 50%; border: 3px solid rgb(var(--c-line)); }
  .mark svg { width: 36px; height: 36px; fill: none; stroke: rgb(17 19 24); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .mark.good { background: rgb(var(--c-mint)); } .mark.bad { background: rgb(var(--c-rose)); }
  .on .mark { animation: pop var(--t-pop) var(--ease-pop) calc(var(--t-slide) - 100ms) both; }
  .on .pop { animation: pop var(--t-pop) var(--ease-pop) var(--t-enter) both; }
  @keyframes pop { from { opacity: 0; transform: scale(.85); } }
  .big { font-size: var(--fs-2xl); font-weight: 700; line-height: 1.15; }

  .stage { display: grid; gap: 1rem; align-items: start; scroll-margin-top: 4.25rem; scroll-margin-bottom: 4rem; }
  @media (min-width: 760px) { .stage { grid-template-columns: auto minmax(0, 1fr); gap: 2rem; } .side { padding-top: 18px; } }
  .side { display: grid; gap: .75rem; align-content: start; outline: none; scroll-margin-bottom: 4rem; }
  .hint { font-weight: 700; }
  @media (max-width: 640px) { .stage :global(.phone) { margin-top: 6px; } .note { font-size: var(--fs-sm); padding: 8px 10px; } }
  .note { display: flex; gap: .6rem; align-items: flex-start; padding: 10px 12px; border: 2px solid rgb(var(--c-line)); border-radius: 10px 14px 12px 10px; background: rgb(var(--c-surface)); line-height: 1.45; }
  .note.hit { background: rgb(var(--c-sun)); color: rgb(17 19 24); }
  .nmark { flex: none; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; border: 2px solid rgb(var(--c-line)); background: rgb(var(--c-surface-2)); font-weight: 700; font-size: 12px; }
  .note.hit .nmark { background: rgb(var(--c-mint)); color: rgb(17 19 24); }
  .tally { outline: none; padding: 12px 14px; border: 3px solid rgb(var(--c-line)); border-radius: 12px 16px 14px 12px; background: rgb(var(--c-surface)); box-shadow: 3px 3px 0 rgb(var(--c-hard)); }
  .count { font-weight: 700; font-size: var(--fs-xl); line-height: 1.2; }
  .tally .aside { margin-top: .35rem; }
  .tally .go { margin-top: .8rem; }
  .readyrow { display: flex; }
  .hunt { cursor: pointer; }
  .url { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .x { flex: none; display: grid; place-items: center; width: 32px; height: 32px; margin: -6px -6px -6px 0; border: 0; border-radius: 50%; background: none; color: rgb(var(--c-bright)); cursor: pointer; }
  .x svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
  .sitebtn { width: 100%; margin-top: 12px; }
  .rb { display: grid; justify-items: center; gap: 4px; }
  .cbl { font-size: var(--fs-xs); font-weight: 700; }
  button.cb { cursor: pointer; padding: 0; }
  button.cb:active { transform: translate(1px, 1px); }
  .cb.big { width: 58px; height: 58px; } .cb.big svg { width: 26px; height: 26px; }
  .cb.answer { background: rgb(var(--c-mint)); } .cb.answer svg { stroke: rgb(17 19 24); fill: rgb(17 19 24); transform: rotate(-135deg); }
  .cb.decline { background: rgb(var(--c-rose)); } .cb.decline svg { stroke: rgb(17 19 24); fill: rgb(17 19 24); }
  .ringing { gap: 64px; }
  .askbox { outline: none; }
  .ask { font-weight: 700; font-size: var(--fs-lg); }
  .choices { display: grid; gap: .6rem; max-width: 26rem; margin-top: .6rem; }
  .after { outline: none; scroll-margin-bottom: 1rem; }
  .outcome { padding: 14px 16px; }
  .rule { margin-top: .8rem; padding: 12px 14px; background: rgb(var(--c-sun)); color: rgb(17 19 24); border: 2px solid rgb(var(--c-line)); font-weight: 700; transform: rotate(-.4deg); }
  .other { margin-top: .6rem; padding: 10px 0; min-height: 44px; background: none; border: 0; font: inherit; font-weight: 700; color: rgb(var(--c-teal-light)); text-decoration: underline; cursor: pointer; }
  .go { display: flex; justify-content: flex-end; margin-top: 1rem; }
  @media (prefers-reduced-motion: reduce) { .screen { transition: none; } .rule { transform: none; } }
</style>
