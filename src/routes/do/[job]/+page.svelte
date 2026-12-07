<script lang="ts">
  import type { PageData } from './$types.js';
  import { onMount, tick as afterUpdate } from 'svelte';
  import FinishSticker from '$lib/do/FinishSticker.svelte';
  import Words from '$lib/comic/Words.svelte';
  import Picture from '$lib/comic/Picture.svelte';
  import Glossed from '$lib/components/Glossed.svelte';
  import { lineParts, safeHref } from '$lib/audit/helpers.js';
  import type { Part } from '$lib/wiki/page.js';
  import { rise, showTop } from '$lib/comic/motion.js';
  import { loadProfile, markImplemented, addTimelineEvent } from '$lib/engine/store.js';
  import { assessFromAnywhere, invalidateAssessment } from '$lib/engine/lazyAssessment.js';
  import { bumpProfile } from '$lib/engine/session.js';
  import type { UserProfile } from '$lib/types.js';
  import { readDoState, writeDoState, blankDoState } from '$lib/do/progress.js';
  import { platformFor, planFor } from '$lib/do/sections.js';
  import { jobHeadline, pageTitle, words } from '$lib/do/words.js';
  import type { Device } from '$lib/do/jobs.js';

  export let data: PageData;

  $: steps = data.steps;
  $: device = data.device as Device;
  $: headline = jobHeadline(data.who, data.device);

  let profile: UserProfile | null = null;
  let at = 0;
  let ticks: Record<string, number[]> = {};
  let skipped: string[] = [];
  let busy = false;
  let mounted = false;
  let jobLoaded = '';
  let stepEl: HTMLElement | null = null;
  let finishEl: HTMLElement | null = null;

  $: plans = steps.map(step => {
    const platform = platformFor(step.how, device, profile?.platforms ?? []);
    const body = (step.how ?? {})[platform] ?? '';
    const plan = planFor(body, device);
    const { actions, more } = plan.actions.length || !step.description
      ? plan
      : planFor(step.description, device);
    return { step, platform, actions, more };
  });
  $: doneIds = new Set(
    steps.filter(s => profile?.implemented?.[s.id] && !profile?.skipped?.[s.id]).map(s => s.id)
  );
  $: actionsTotal = plans.reduce((n, p) => n + p.actions.length, 0);
  $: actionsDone = plans.reduce((n, p) =>
    n + (doneIds.has(p.step.id)
      ? p.actions.length
      : (ticks[p.step.id] ?? []).filter(i => i < p.actions.length).length), 0);
  $: percent = actionsTotal ? Math.round((actionsDone / actionsTotal) * 100) : 0;
  $: current = at < steps.length ? steps[at] : null;
  $: currentPlan = current ? plans.find(p => p.step.id === current!.id) ?? null : null;
  $: doneCount = steps.filter(s => doneIds.has(s.id)).length;
  $: skippedSteps = steps.filter(s => skipped.includes(s.id) && !doneIds.has(s.id));
  const TONES = ['mint', 'sun', 'sky'] as const;
  $: stickerTone = new Map(
    steps.filter(s => doneIds.has(s.id)).map((s, i) => [s.id, TONES[i % TONES.length] ?? 'mint'] as const)
  );

  let missing: Record<string, boolean> = {};
  $: pictures = (current
    ? current.scene
      ? current.scene.story.map((panel, i) => ({
          n: i + 1,
          caption: panel.caption as Part[] | null,
          name: panel.art as string
        }))
      : [{ n: 0, caption: null as Part[] | null, name: current.id }]
    : []).filter(picture => !missing[picture.name] || picture.caption);

  onMount(() => {
    mounted = true;
    jobLoaded = data.job;
    loadWalk();
    void assessFromAnywhere().catch(() => undefined);
  });

  $: if (mounted && data.job !== jobLoaded) {
    jobLoaded = data.job;
    loadWalk();
  }

  function loadWalk(): void {
    const saved = readDoState(data.job);
    if (saved) {
      at = Math.min(Math.max(0, saved.at), steps.length);
      ticks = saved.ticks;
      skipped = saved.skipped.filter(id => steps.some(s => s.id === id));
    } else {
      at = 0;
      ticks = {};
      skipped = [];
    }
    void read();
  }

  async function read(): Promise<void> {
    try { profile = await loadProfile(); } catch { profile = null; }
  }

  function persist(): void {
    writeDoState(data.job, { at, ticks, skipped });
  }

  function toggle(id: string, index: number): void {
    const next = new Set(ticks[id] ?? []);
    if (next.has(index)) next.delete(index); else next.add(index);
    ticks = { ...ticks, [id]: [...next].sort((a, b) => a - b) };
    persist();
  }

  async function advance(): Promise<void> {
    at = Math.min(at + 1, steps.length);
    persist();
    await afterUpdate();
    focusStep();
  }

  let countEl: HTMLElement | undefined;

  function focusStep(): void {
    if (current) showCard();
    else showTop(finishEl);
  }

  function showCard(): void {
    const band = countEl?.closest('.do-top') ?? countEl;
    const head = document.querySelector('header');
    if (band) {
      const clear = (head ? head.getBoundingClientRect().bottom : 0) + 12;
      const delta = band.getBoundingClientRect().top - clear;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (Math.abs(delta) > 2) scrollBy({ top: delta, behavior: reduced ? 'instant' : 'smooth' });
    }
    stepEl?.querySelector('h2')?.focus({ preventScroll: true });
  }

  async function doneNext(): Promise<void> {
    if (busy) return;
    const step = current;
    if (!step) return;
    busy = true;
    try {
      let before: number | undefined;
      try { before = await assessFromAnywhere().then(r => r?.overall_score); } catch { before = undefined; }

      await markImplemented(step.id, true, step.version);

      try {
        invalidateAssessment();
        bumpProfile();
        const after = await assessFromAnywhere().then(r => r?.overall_score).catch(() => undefined);
        await addTimelineEvent({
          type: 'implemented', item_id: step.id, item_title: step.title, category: step.category,
          score_before: before, score_after: after, formula: 2, timestamp: new Date().toISOString()
        });
        invalidateAssessment();
      } catch {
      }
      profile = await loadProfile().catch(() => profile);
    } finally {
      skipped = skipped.filter(id => id !== step.id);
      busy = false;
    }
    await advance();
  }

  function skip(): void {
    if (busy) return;
    const step = current;
    if (!step) return;
    if (!skipped.includes(step.id)) skipped = [...skipped, step.id];
    void advance();
  }

  function backTo(index: number): void {
    if (busy) return;
    const step = steps[index];
    if (!step) return;
    at = index;
    persist();
    void afterUpdate().then(focusStep);
  }

  function again(): void {
    at = 0;
    ticks = {};
    skipped = [];
    writeDoState(data.job, blankDoState());
    void afterUpdate().then(focusStep);
  }
</script>

<svelte:head>
  <title>{pageTitle(headline)}</title>
  <meta name="description" content={words.descriptionJob(headline)} />
  <link rel="canonical" href={`https://spectra.fpszero.com/do/${data.job}`} />
</svelte:head>

<div class="mx-auto max-w-[72rem] px-4 sm:px-6 py-4 sm:py-6">

  <h1 class="text-lg sm:text-2xl font-semibold text-white mb-3 sm:mb-4" data-sentence>{headline}</h1>

  <section class="panel do-app">
    <div class="do-top">
      <div class="do-topline">
        {#if current}
          <p class="do-count" data-do-count bind:this={countEl}>{words.stepCount(Math.min(at + 1, steps.length), steps.length)}</p>
          <div class="do-meta">
            <span class="do-actions-count">{words.actionsCount(actionsDone, actionsTotal)}</span>
          </div>
        {:else}
          <p class="do-count">{words.finishHeading}</p>
          <div class="do-meta">
            <span class="do-actions-count">{words.actionsCount(actionsDone, actionsTotal)}</span>
          </div>
        {/if}
      </div>
      <div class="do-bar" role="progressbar" data-do-bar aria-label={words.actionsHeading}
        aria-valuemin="0" aria-valuemax="100" aria-valuenow={percent}>
        <i style={`width: ${percent}%`}></i>
      </div>
      <ol class="do-stamps" aria-label={words.stampsLabel}>
        {#each steps as step, i (step.id)}
          {@const isDone = doneIds.has(step.id)}
          <li
            data-do-stamp
            data-done={isDone ? '' : undefined}
            data-skip={skipped.includes(step.id) && !isDone ? '' : undefined}
            data-now={current?.id === step.id ? '' : undefined}
          >
            {#if current?.id === step.id}
              <span class="stamp" aria-current="step"><span aria-hidden="true">{i + 1}</span><span class="sr-only">{step.title}</span></span>
            {:else if i < at}
              <button type="button" class="stamp" aria-label={step.title} disabled={busy} on:click={() => backTo(i)}>
                {#if isDone}
                  <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.5 3.3 3.3L13 4.6"/></svg>
                {:else}<span aria-hidden="true">{i + 1}</span>{/if}
              </button>
            {:else}
              <span class="stamp"><span aria-hidden="true">{i + 1}</span><span class="sr-only">{step.title}</span></span>
            {/if}
          </li>
        {/each}
      </ol>
    </div>

    {#if current}
      {#key current.id}
        <div class="do-step scroll-mt-20" data-do-step bind:this={stepEl} in:rise>
          {#if pictures.length}
            <div class="do-pictures" class:one={!current.scene} data-beats>
              {#each pictures as picture (picture.n)}
                <figure class="do-beat">
                  {#if picture.caption}
                    <figcaption class="do-cap">
                      <span class="do-badge" aria-hidden="true">{picture.n}</span>
                      <span class="do-cap-text"><Words line={picture.caption} /></span>
                    </figcaption>
                  {/if}
                  {#if !missing[picture.name]}
                    <span class="do-art">
                      <Picture name={picture.name} eager={picture.n <= 1}
                        on:missing={() => (missing = { ...missing, [picture.name]: true })} />
                    </span>
                  {/if}
                </figure>
              {/each}
            </div>
          {/if}

          <h2 tabindex="-1" class="do-step-title text-lg sm:text-2xl font-semibold text-white scroll-mt-20">{current.title}</h2>

          <h3 class="label-section do-actions-heading scroll-mt-20">{words.actionsHeading}</h3>
          <ul class="do-acts" data-do-actions>
            {#each currentPlan?.actions ?? [] as action, i (i)}
              <li class="do-act" class:is-ticked={(ticks[current.id] ?? []).includes(i)} data-do-action>
                <label class="do-act-head">
                  <input class="do-tick-input" type="checkbox"
                    checked={(ticks[current.id] ?? []).includes(i)}
                    on:change={() => toggle(current.id, i)} />
                  <span class="do-tick" aria-hidden="true"></span>
                  <span class="do-act-label">{action.label}</span>
                </label>
                {#if action.lines.length}
                  <details class="do-act-more" data-do-act-more>
                    <summary>{words.actHow}</summary>
                    <div class="do-more-body do-act-lines">
                      {#each lineParts(action.lines) as part}
                        {#if part.kind === 'p'}
                          <p><Glossed text={part.text} /></p>
                        {:else if part.kind === 'ol'}
                          <ol>{#each part.items as item}<li><Glossed text={item} /></li>{/each}</ol>
                        {:else}
                          <ul>{#each part.items as item}<li><Glossed text={item} /></li>{/each}</ul>
                        {/if}
                      {/each}
                    </div>
                  </details>
                {/if}
              </li>
            {/each}
          </ul>

          {#if currentPlan}
            <details class="do-more do-more-step" data-do-more>
              <summary>{words.more}</summary>
              <div class="do-more-body">
                {#if current.why}<p><Glossed text={current.why} /></p>{/if}
                {#each currentPlan.more as section}
                  {#if section.label}
                    <p class="do-more-label">{section.label}</p>
                  {/if}
                  {#each lineParts(section.lines) as part}
                    {#if part.kind === 'p'}
                      <p><Glossed text={part.text} /></p>
                    {:else if part.kind === 'ol'}
                      <ol>{#each part.items as item}<li><Glossed text={item} /></li>{/each}</ol>
                    {:else}
                      <ul>{#each part.items as item}<li><Glossed text={item} /></li>{/each}</ul>
                    {/if}
                  {/each}
                {/each}
                {#if current.guides.length}
                  <p class="do-more-label">{words.where}</p>
                  {#each current.guides as guide}
                    <p>
                      <a href={safeHref(guide.url)} target="_blank" rel="noopener noreferrer"
                        class="text-teal-light link-inline">{guide.title} ↗</a>
                      <span class="text-dim"> {guide.context}</span>
                    </p>
                  {/each}
                {/if}
              </div>
            </details>
          {/if}

          <div class="do-go" class:has-back={at > 0}>
            {#if at > 0}
              <button type="button" class="btn-ghost do-back-step" data-step-back disabled={busy} on:click={() => backTo(at - 1)}>{words.back}</button>
            {/if}
            <button type="button" class="btn-primary do-big" disabled={busy} on:click={doneNext}>{words.doneNext}</button>
            <button type="button" class="do-skip" disabled={busy} on:click={skip}>{words.skip}</button>
          </div>
        </div>
      {/key}
    {:else}
      {#key 'finish'}
        <div class="do-finish scroll-mt-20 focus:outline-none" data-do-finish bind:this={finishEl} tabindex="-1" in:rise>
          <div class="do-finish-top">
            {#if doneCount > 0}<FinishSticker heading={words.finishHeading} />{/if}
            <div class="do-finish-counts">
              <span class="do-chip do-finish-count">{words.finishDone(doneCount, steps.length)}</span>
              <span class="do-chip do-finish-skipped">{words.finishSkipped(skippedSteps.length)}</span>
            </div>
          </div>

          <div class="do-stickers">
            {#each steps as step, i (step.id)}
              {@const done = doneIds.has(step.id)}
              {@const isSkipped = !done && skipped.includes(step.id)}
              {@const tone = done ? stickerTone.get(step.id) : undefined}
              <div class="do-sticker" class:is-done={done} class:is-skip={isSkipped}
                data-finish-step data-tone={tone}
                data-done={done ? '' : undefined} data-skip={isSkipped ? '' : undefined}>
                <span class="do-seal" aria-hidden="true">
                  <svg viewBox="0 0 40 40">
                    <path class="seal-ink" d="M20 3 C24 1 27 4 29 7 C33 6 35 10 35 14 C38 16 38 20 36 23 C38 27 35 31 31 32 C30 36 26 38 22 37 C20 40 16 40 14 37 C10 38 6 36 5 32 C1 31 -2 27 0 23 C-2 19 -2 15 1 13 C1 9 3 5 7 6 C9 3 16 1 20 3 Z"/>
                    <circle class="seal-fill" cx="20" cy="20" r="13"/>
                    <text class="seal-num" x="20" y="25" text-anchor="middle">{i + 1}</text>
                  </svg>
                </span>
                <div class="do-sticker-main">
                  <span class="do-sticker-title">{step.title}</span>
                  {#if isSkipped}
                    <button type="button" class="btn-ghost btn-sm do-back" disabled={busy}
                      on:click={() => backTo(i)}>{words.backTo}</button>
                  {/if}
                </div>
              </div>
            {/each}
          </div>

          <div class="do-go do-go-finish">
            {#if steps.length}
              <button type="button" class="btn-ghost do-back-step" data-step-back disabled={busy} on:click={() => backTo(steps.length - 1)}>{words.back}</button>
            {/if}
            <button type="button" class="btn-ghost do-big" on:click={again}>{words.again}</button>
            <a href="/audit" class="btn-primary do-big">{words.playbook}</a>
          </div>
        </div>
      {/key}
    {/if}
  </section>
</div>

<style>
  .do-app { overflow: hidden; }
  .do-top {
    padding: 14px 18px 13px;
    background: rgb(var(--c-surface-2));
    border-bottom: 3px solid rgb(var(--c-line));
  }
  .do-topline { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 16px; }
  .do-count { font-size: var(--fs-lg); font-weight: 800; color: rgb(var(--c-bright)); margin: 0; }
  .do-meta { display: flex; gap: 16px; flex: 1; min-width: 0; font-size: var(--fs-sm); font-weight: 700; color: rgb(var(--c-dim)); }
  .do-actions-count { margin-left: auto; }
  .do-bar {
    height: 18px;
    margin-top: 9px;
    border: 3px solid rgb(var(--c-line));
    border-radius: 999px;
    background: rgb(var(--c-surface));
    overflow: hidden;
  }
  .do-bar i {
    display: block;
    height: 100%;
    background: rgb(var(--c-teal));
    transition: width var(--t-enter) var(--ease-out);
  }
  .do-stamps { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 12px 0 0; padding: 0; }
  .do-stamps li { display: block; }
  .stamp {
    width: 38px; height: 38px; padding: 0;
    display: grid; place-items: center;
    border: 3px solid rgb(var(--c-line));
    border-radius: 50%;
    background: rgb(var(--c-surface));
    color: rgb(var(--c-dim));
    font: inherit; font-weight: 800;
    font-size: var(--fs-sm);
  }
  button.stamp { cursor: pointer; }
  button.stamp:hover { border-color: rgb(var(--c-teal)); color: rgb(var(--c-bright)); }
  button.stamp:focus-visible { outline: 3px solid rgb(var(--c-sun)); outline-offset: 3px; }
  .stamp svg { width: 18px; height: 18px; }
  [data-now] .stamp { box-shadow: 0 0 0 4px rgb(var(--c-sun)); color: rgb(var(--c-bright)); }
  [data-done] .stamp {
    background: rgb(var(--c-teal));
    color: rgb(var(--c-accent-ink));
    animation: do-pop var(--t-pop) var(--ease-pop);
  }
  [data-skip] .stamp { text-decoration: line-through; }
  @keyframes do-pop {
    0% { transform: scale(.7); }
    60% { transform: scale(1.15); }
    100% { transform: none; }
  }

  .do-step, .do-finish { padding: 20px; }
  .do-step-title, .do-actions-heading { outline: none; }
  .do-step-title { margin: 16px 0 4px; }
  .do-actions-heading { margin: 14px 0 8px; }

  .do-pictures { display: flex; justify-content: center; gap: 12px; align-items: stretch; --pic-max: min(14rem, 50dvh); }
  .do-pictures > .do-beat {
    flex: 1 1 0;
    min-width: 0;
    max-width: 26rem;
    margin: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: rgb(var(--c-surface));
    border: 3px solid rgb(var(--c-line));
    border-radius: 14px 18px 12px 16px / 12px 16px 18px 12px;
    box-shadow: 3px 3px 0 rgb(var(--c-hard));
  }
  .do-pictures.one { max-width: 22rem; margin: 0 auto; }
  .do-pictures.one > .do-beat { flex: 1 1 100%; }
  .do-cap {
    flex: 1 1 auto;
    display: flex;
    align-items: flex-start;
    gap: 7px;
    padding: 6px 10px;
    background: rgb(var(--c-sun));
    color: rgb(17 19 24);
    border: 0;
    border-radius: 0;
    font-weight: 700;
    font-size: var(--fs-sm);
    line-height: 1.35;
  }
  .do-cap-text { min-width: 0; }
  .do-badge {
    flex: none;
    width: 22px; height: 22px;
    display: grid; place-items: center;
    border-radius: 50%;
    background: rgb(var(--c-line));
    color: rgb(var(--c-void));
    font-weight: 800;
    font-size: var(--fs-xs);
    line-height: 1;
  }
  .do-art { display: block; flex: none; border-top: 3px solid rgb(var(--c-line)); background: rgb(var(--c-surface-2)); }
  .do-beat:not(:has(.do-cap)) > .do-art { border-top: 0; }

  .do-acts { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
  .do-act {
    border: 3px solid rgb(var(--c-line));
    border-radius: 12px 16px 14px 18px / 16px 12px 18px 14px;
    background: rgb(var(--c-surface));
    box-shadow: 3px 3px 0 rgb(var(--c-hard));
    padding: 10px 12px;
  }
  .do-act.is-ticked { background: rgb(var(--c-teal-dim)); }
  .do-act-head { position: relative; display: flex; align-items: flex-start; gap: 10px; font-weight: 600; color: rgb(var(--c-bright)); cursor: pointer; }
  .do-act-label { min-width: 0; }
  .do-tick-input {
    position: absolute;
    top: 1px;
    left: 0;
    z-index: 1;
    width: 24px;
    height: 24px;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    outline: none;
  }
  .do-tick {
    flex: none;
    width: 24px;
    height: 24px;
    margin-top: 1px;
    display: grid;
    place-items: center;
    border: 3px solid rgb(var(--c-line));
    border-radius: 7px;
    background: rgb(var(--c-surface));
    transition: background .15s, border-color .15s;
  }
  .do-tick-input:checked + .do-tick { background: rgb(var(--c-teal)); border-color: rgb(var(--c-teal)); }
  .do-tick-input:checked + .do-tick::after {
    content: "";
    width: 7px;
    height: 13px;
    border: 3px solid #fff;
    border-top: 0;
    border-left: 0;
    transform: rotate(45deg) translate(-1px, -1px);
  }
  .do-tick-input:focus-visible + .do-tick { outline: 3px solid rgb(var(--c-sun)); outline-offset: 2px; }
  .do-more { margin: 8px 0 0 34px; }
  .do-more summary { cursor: pointer; color: rgb(var(--c-dim)); font-size: var(--fs-sm); }
  .do-more-body { margin-top: 6px; color: rgb(var(--c-body)); font-size: var(--fs-base); line-height: 1.55; }
  .do-more-body p { margin: 0 0 8px; }
  .do-more-body ul, .do-more-body ol { margin: 0 0 8px; padding-left: 1.25rem; }
  .do-more-body ul { list-style: disc; }
  .do-more-body ol { list-style: decimal; }
  .do-act-more { margin: 2px 0 0 34px; }
  .do-act-more summary {
    display: flex; align-items: center; min-height: 44px; cursor: pointer; font-size: var(--fs-sm); font-weight: 700;
    color: rgb(var(--c-teal)); text-decoration: underline; text-underline-offset: 3px; border-radius: 6px;
  }
  .do-act-more summary:focus-visible { outline: 3px solid rgb(var(--c-teal)); outline-offset: 2px; }
  .do-act-lines { margin: 0 0 8px; }
  .do-more-step { margin: 16px 0 0; }
  .do-more-label { margin: 10px 0 4px; color: rgb(var(--c-bright)); font-size: var(--fs-sm); font-weight: 800; }

  .do-go { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 18px; }
  .do-big { flex: 1 1 9rem; width: auto; min-height: 60px; font-size: var(--fs-lg); }
  .do-back-step { flex: none; min-height: 60px; padding-inline: 18px; font-size: var(--fs-base); }
  .do-skip {
    flex: none;
    margin-left: auto;
    min-height: 48px;
    padding: 0 12px;
    border: 0;
    background: none;
    color: rgb(var(--c-dim));
    font-size: var(--fs-sm);
    font-weight: 700;
    text-decoration: underline;
    white-space: nowrap;
  }
  .do-skip:hover { color: rgb(var(--c-bright)); }

  .do-finish-top { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 24px; margin: 0 0 16px; }
  .do-finish-counts { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; }
  .do-chip {
    display: inline-flex;
    align-items: center;
    min-height: 32px;
    padding: 3px 13px;
    border: 2px solid rgb(var(--c-line));
    border-radius: 999px;
    background: rgb(var(--c-surface));
    color: rgb(var(--c-bright));
    font-size: var(--fs-sm);
    font-weight: 800;
  }
  .do-stickers { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 11px; }
  .do-sticker {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    min-height: 76px;
    padding: 10px 12px;
    border: 3px solid rgb(var(--c-line));
    border-radius: 12px;
    background: rgb(var(--c-surface));
    color: rgb(var(--c-bright));
    box-shadow: 3px 3px 0 rgb(var(--c-hard));
    transform: rotate(-0.5deg);
  }
  .do-sticker[data-tone] { color: rgb(17 19 24); }
  .do-sticker[data-tone="mint"] { background: rgb(var(--c-mint)); }
  .do-sticker[data-tone="sun"] { background: rgb(var(--c-sun)); transform: rotate(0.5deg); }
  .do-sticker[data-tone="sky"] { background: rgb(var(--c-sky)); transform: rotate(0.5deg); }
  .do-sticker.is-skip {
    background: rgb(var(--c-surface));
    border-style: dashed;
    color: rgb(var(--c-dim));
    box-shadow: none;
  }
  .do-sticker-main { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 7px; }
  .do-sticker-title { font-size: var(--fs-sm); font-weight: 700; line-height: 1.32; }
  .do-seal { flex: none; width: 38px; height: 38px; }
  .do-seal svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .do-seal .seal-ink {
    fill: none;
    stroke: rgb(var(--c-line));
    stroke-width: 2.5;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  .do-seal .seal-fill {
    fill: rgb(var(--c-surface));
    stroke: rgb(var(--c-line));
    stroke-width: 2.5;
    stroke-linejoin: round;
  }
  .do-seal .seal-num { fill: rgb(var(--c-line)); font-size: 13px; font-weight: 800; }
  .do-sticker.is-skip .seal-ink { stroke: rgb(var(--c-dim)); }
  .do-sticker.is-skip .seal-fill { fill: rgb(var(--c-surface-2)); stroke: rgb(var(--c-dim)); stroke-dasharray: 3 2; }
  .do-sticker.is-skip .seal-num { fill: rgb(var(--c-dim)); }
  .do-back { min-height: 34px; padding: 4px 10px; font-size: var(--fs-xs); box-shadow: 2px 2px 0 rgb(var(--c-hard)); }

  @media (min-width: 700px) {
    .do-acts { grid-template-columns: 1fr 1fr; align-items: start; }
    .do-acts > .do-act:last-child:nth-child(odd) { grid-column: 1 / -1; }
  }

  @media (max-width: 639.98px) {
    .do-top { padding: 12px 13px 11px; }
    .do-topline { flex-wrap: nowrap; gap: 10px; }
    .do-meta { gap: 10px; }
    .do-actions-count { display: none; }
    .do-stamps { flex-wrap: nowrap; gap: clamp(4px, 1.5vw, 8px); }
    .do-stamps li { flex: 1 1 0; min-width: 24px; max-width: 34px; }
    .stamp { width: 100%; height: auto; aspect-ratio: 1; border-width: 2px; font-size: var(--fs-xs); }
    .stamp svg { width: 55%; height: 55%; }
    .do-step, .do-finish { padding: 14px 13px 18px; }
    .do-stickers { grid-template-columns: 1fr; gap: 9px; }
    .do-sticker.is-done { display: none; }
    .do-finish-top { display: block; }
    .do-pictures {
      gap: 10px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 6px;
    }
    .do-pictures { justify-content: flex-start; }
    .do-pictures > .do-beat { flex: 0 0 82%; scroll-snap-align: start; }
    .do-pictures.one { overflow: visible; }
    .do-pictures.one > .do-beat { flex: 0 0 100%; }
  }

  @media (max-width: 759.98px) {
    .do-pictures { align-items: flex-start; }
    .do-pictures .do-cap { flex: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .do-bar i { transition: none; }
    .do-tick { transition: none; }
    .do-sticker, .do-sticker[data-tone] { transform: none; }
  }
</style>
