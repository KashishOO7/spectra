<script lang="ts">
  import { onMount, onDestroy, tick } from 'svelte';
  import type { PageData } from './$types.js';
  import { loadProfile } from '$lib/engine/store.js';
  import { assessFromAnywhere, invalidateAssessment } from '$lib/engine/lazyAssessment.js';
  import { CHAPTERS, chapterProgress } from '$lib/audit/chapters.js';
  import type { AssessmentResult } from '$lib/types.js';
  import home from '#spectra-wiki/page/home';
  import { text, fill, items, plainLines } from '$lib/wiki/page.js';
  import Picture from '$lib/comic/Picture.svelte';
  import { WHO_SLUG, WHO_KEYS, DEVICE_SLUG, DEVICE_KEYS } from '$lib/comic/doors.js';
  import type { WhoKey, DeviceKey } from '$lib/comic/doors.js';

  const title = text(home, 'title');
  const description = text(home, 'description');

  export let data: PageData;

  const cards = items(home, 'cards').map(c => {
    const [figure, says, alt] = c.lines.slice(0, 3).map(l => (l[0] as { value: string }).value);
    const step = data.cards.find(s => s.id === c.title)!;
    return { id: c.title, figure, says, alt, title: step.title, why: step.why, what: step.what };
  });
  const bars = plainLines(home, 'ai-bars').map(l => {
    const m = /^(\d+) (.+)$/.exec(l);
    if (!m) throw new Error(`wiki/pages/home.md ai-bars: "${l}" is not a number then a label`);
    return { value: +m[1], label: m[2] };
  });

  const ground: Record<string, string> = {
    'auth-2fa-001': '#F9E3B4', 'ai-phishing-detect-001': '#DDEBF7', 'stalkerware-check-001': '#D5ECE4'
  };
  const cardLabels = (id: string): string[] => {
    if (id === 'auth-2fa-001') return [text(home, 'dots-without'), text(home, 'dots-with')];
    if (id === 'stalkerware-check-001') return [text(home, 'dots-caption')];
    return [];
  };

  let opened: Record<string, boolean> = {};
  const toggle = (id: string) => (opened = { ...opened, [id]: !opened[id] });

  const keepEnd = (t: string): [string, string] => {
    const i = t.lastIndexOf(' ', t.lastIndexOf(' ') - 1);
    return i < 0 ? ['', t] : [t.slice(0, i), t.slice(i + 1)];
  };
  const wrongGo = keepEnd(text(home, 'help-box-link'));

  let askStep: 0 | 1 | 2 | 3 = 0;
  let who: WhoKey | null = null;
  let device: DeviceKey | null = null;

  function oneTap(door: HTMLElement) {
    let t = -1000, x = 0, y = 0;
    const onClick = (e: MouseEvent) => {
      if (e.detail && e.timeStamp - t < 400 && Math.hypot(e.clientX - x, e.clientY - y) < 30) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      t = e.timeStamp; x = e.clientX; y = e.clientY;
    };
    door.addEventListener('click', onClick, true);
    return { destroy: () => door.removeEventListener('click', onClick, true) };
  }

  function toAskStep(n: 0 | 1 | 2 | 3) { askStep = n; }
  function toggleSetup() {
    if (askStep) { askStep = 0; return; }
    who = null;
    device = null;
    askStep = 1;
  }
  function openSetup(e: MouseEvent) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    who = null;
    device = null;
    askStep = 1;
  }
  async function chooseWho(key: WhoKey) {
    who = key;
    askStep = 2;
    await tick();
    document.getElementById('ask-device-h')?.focus();
  }
  async function chooseDevice(key: DeviceKey) {
    device = key;
    askStep = 3;
    await tick();
    (document.querySelector('[data-ask-start]') as HTMLElement | null)?.focus();
  }
  $: startHref = who && device ? `/do/${WHO_SLUG[who]}-${DEVICE_SLUG[device]}` : '';
  $: whoSaid = who ? text(home, who) : '';
  $: deviceSaid = device ? text(home, device) : '';

  let returning = false;
  let continueHref = '/audit';

  interface ProgressRow { id: string; name: string; done: number; total: number }
  let result: AssessmentResult | null = null;
  let progressRows: ProgressRow[] = data.progress;
  $: if (result) progressRows = CHAPTERS.map(c => chapterProgress(c, result!))
    .filter(c => c.total > 0)
    .map(c => ({ id: c.chapter.id, name: c.chapter.name, done: c.done, total: c.total }));
  $: progressDone = progressRows.reduce((n, c) => n + c.done, 0);
  $: progressTotal = progressRows.reduce((n, c) => n + c.total, 0);
  $: progressText = fill(home, 'progress-count', { done: progressDone, total: progressTotal });

  onMount(async () => {
    try {
      const profile = await loadProfile();
      returning = !!profile && (
        Object.values(profile.implemented ?? {}).some(Boolean) ||
        Object.keys(profile.skipped ?? {}).length > 0 ||
        !!profile.harms?.length || !!profile.last_open);
      const last = profile?.last_open?.id;
      if (last && !profile?.implemented?.[last] && !profile?.skipped?.[last]) continueHref = `/checklist/${last}`;
    } catch {
    }
    if (!returning) return;
    invalidateAssessment();
    result = await assessFromAnywhere();
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="https://spectra.fpszero.com/" />
</svelte:head>

<section class="px-4 sm:px-6 pt-4 sm:pt-7 pb-4">
  <div class="hero max-w-6xl mx-auto">
    <h1 class="text-3xl font-bold text-white mb-2" data-page-title data-iris="heading">{text(home, 'heading')}</h1>
    <p class="lead text-base sm:text-lg leading-snug text-bright mb-2">{text(home, 'lead')}</p>
    <p class="text-sm text-body inline-flex items-center gap-2" data-iris="promise">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"
           stroke-linecap="round" stroke-linejoin="round" class="text-teal flex-shrink-0" aria-hidden="true">
        <path d="m3.5 8.5 3 3 6-7"/>
      </svg>
      {text(home, 'promise')}
    </p>
  </div>
</section>

<section class="px-4 sm:px-6 pb-14" data-iris="doors">
  <div class="max-w-6xl mx-auto" data-doors>

    {#if returning}
      <a href={continueHref} class="btn-primary continue">{text(home, 'continue')}</a>
    {/if}

    <div class="doors">

      <div class="door panel" data-door="setup" data-tone="sky" use:oneTap>
        {#if askStep === 0}
          <!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
          <div class="door-pic" on:click={toggleSetup}><Picture name="door-setup" eager square /></div>
          <div class="door-copy">
            <button type="button" class="door-name" aria-expanded="false" aria-controls="setup-questions"
                    on:click={toggleSetup}><b>{text(home, 'door-setup')}</b></button>
            <a class="go" href="/do" on:click={openSetup}>{text(home, 'door-setup-go')}</a>
          </div>
        {:else}
          <div class="door-asking">
            <span class="door-asking-name"><b>{text(home, 'door-setup')}</b></span>
            <div id="setup-questions" class="setup-panel">
              {#if askStep === 1}
                <div class="setup-card">
                  <p class="qpos" data-ask-count aria-live="polite">{fill(home, 'ask-count', { n: 1 })}</p>
                  <h3 id="ask-who-h" tabindex="-1">{text(home, 'ask-who')}</h3>
                  <div class="choices" role="group" aria-labelledby="ask-who-h">
                    {#each WHO_KEYS as key}
                      <button type="button" class="choice panel" data-who={key}
                              aria-pressed={who === key} on:click={() => chooseWho(key)}>
                        <span class="choice-pic"><Picture name={key} /></span>
                        <span class="choice-name">{text(home, key)}</span>
                      </button>
                    {/each}
                  </div>
                  <button type="button" class="ask-back" data-ask-back on:click={() => toAskStep(0)}>{text(home, 'ask-back')}</button>
                </div>
              {:else if askStep === 2}
                <div class="setup-card">
                  <p class="qpos" data-ask-count aria-live="polite">{fill(home, 'ask-count', { n: 2 })}</p>
                  <h3 id="ask-device-h" tabindex="-1">{text(home, 'ask-device')}</h3>
                  <div class="choices choices-devices" role="group" aria-labelledby="ask-device-h">
                    {#each DEVICE_KEYS as key}
                      <button type="button" class="choice panel" data-device={key}
                              aria-pressed={device === key} on:click={() => chooseDevice(key)}>
                        <span class="choice-pic"><Picture name={key} /></span>
                        <span class="choice-name">{text(home, key)}</span>
                      </button>
                    {/each}
                  </div>
                  <button type="button" class="ask-back" data-ask-back on:click={() => toAskStep(1)}>{text(home, 'ask-back')}</button>
                </div>
              {:else if askStep === 3}
                <div class="setup-card">
                  <div class="picked">
                    <span class="chip">{whoSaid}</span>
                    <span class="chip">{deviceSaid}</span>
                  </div>
                  <div class="startbar">
                    <a class="btn-primary" data-ask-start href={startHref}>{text(home, 'ask-start')}</a>
                    <button type="button" class="ask-back" data-ask-back on:click={() => toAskStep(2)}>{text(home, 'ask-back')}</button>
                  </div>
                </div>
              {/if}
            </div>
          </div>
        {/if}
      </div>

      <div class="door panel" data-door="wrong" data-iris="help" data-tone="sun">
        <a class="door-face" href="/incident">
          <span class="door-pic"><Picture name="door-wrong" eager square /></span>
          <span class="door-copy">
            <b class="door-title">{text(home, 'door-wrong')}</b>
            <span class="sub" data-door-wrong-text>{text(home, 'door-wrong-text')}</span>
            <span class="go">{wrongGo[0]}{' '}<span class="nw">{wrongGo[1]}</span></span>
          </span>
        </a>
      </div>

      <div class="door panel" data-door="checkup" data-iris="start" data-tone="mint">
        <a class="door-face" href="/start">
          <span class="door-pic"><Picture name="door-checkup" eager square /></span>
          <span class="door-copy">
            <b class="door-title">{text(home, 'door-checkup')}</b>
            <span class="go">{text(home, 'start-door')}</span>
          </span>
        </a>
      </div>

    </div>

    <p class="quiet">
      <a href="/real-or-scam">{text(home, 'game-door')}</a>
      <a href="/quiz">{text(home, 'quiz-door')}</a>
    </p>

  </div>
</section>

<section class="px-4 sm:px-6 pb-14" aria-labelledby="progress-heading">
  <div class="max-w-6xl mx-auto border-t border-border pt-10 sm:pt-12">
    <h2 id="progress-heading" class="text-2xl font-bold text-bright" data-progress-heading>{text(home, 'progress-heading')}</h2>
    <div class="slim">
      <div class="slim-bar" role="progressbar" aria-labelledby="progress-heading" aria-valuemin="0"
           aria-valuemax={progressTotal} aria-valuenow={progressDone}>
        <i style="width:{progressTotal ? Math.round((progressDone / progressTotal) * 100) : 0}%"></i>
      </div>
      <p class="board-count" data-progress-count>{progressText}</p>
    </div>
    {#if progressDone === 0}<p class="board-none" data-progress-none>{text(home, 'progress-none')}</p>{/if}
  </div>
</section>

<section class="px-4 sm:px-6 pb-16" aria-labelledby="cards-heading">
  <div class="max-w-6xl mx-auto border-t border-border pt-14 sm:pt-20">
    <div class="mb-8 sm:mb-10">
      <h2 id="cards-heading" class="text-2xl font-bold text-bright">{text(home, 'cards-heading')}</h2>
    </div>

    <div data-cards class="cards">
      {#each cards as c (c.id)}
        {@const labels = cardLabels(c.id)}
        {@const isOpen = !!opened[c.id]}
        <article class="card panel flex flex-col p-0 overflow-hidden" data-card={c.id}>
          {#if ground[c.id]}
            <div class="card-ground" style="background:{ground[c.id]}">
              <Picture name="fact-{c.id}" alt={c.alt} />
              {#if c.id === 'ai-phishing-detect-001'}
                <p class="plabels three">
                  {#each bars as b}<span data-bar-label><b>{b.value}%</b> {b.label}</span>{/each}
                </p>
              {:else}
                <p class="plabels" class:two={labels.length === 2} class:one={labels.length === 1}>
                  {#each labels as label}<span>{label}</span>{/each}
                </p>
              {/if}
            </div>
          {:else}
            <span class="card-pic"><Picture name="fact-{c.id}" alt={c.alt} /></span>
          {/if}
          <div class="card-copy flex flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            <p class="text-2xl font-bold text-bright">{c.figure}</p>
            <p class="mt-2 text-base text-body">{c.says}</p>
            <button type="button" class="btn-ghost how-btn mt-4" aria-expanded={isOpen}
                    aria-controls="how-{c.id}" on:click={() => toggle(c.id)}>
              {text(home, 'how-label')}
              <svg class="chev" width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>
            </button>
            <div id="how-{c.id}" class="how mt-4" hidden={!isOpen}>
              <p class="text-sm font-semibold text-dim">{text(home, 'how-label')}</p>
              <p class="mt-1 text-sm text-body">{c.why}</p>
              <p class="mt-3 text-sm font-semibold text-dim">{text(home, 'step-label')}</p>
              <p class="mt-1 text-base font-semibold text-bright">{c.title}</p>
              <a href="/checklist/{c.id}" class="btn-primary btn-sm self-start mt-3">{text(home, 'show-me-how')}</a>
            </div>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .continue { display: inline-flex; align-items: center; min-height: 44px; margin: 0 0 1rem; }
  .door a.go, .quiet a { display: inline-flex; align-items: center; min-height: 44px; margin-block: -11px; }
  @media (max-width: 639.98px) {
    .continue, .door a.go, .quiet a { min-height: 48px; }
    .door a.go, .quiet a { margin-block: -13px; }
  }
  .doors { display: grid; gap: 1.25rem; grid-template-columns: 1fr; }
  .door {
    display: flex; flex-direction: column; padding: 0; overflow: hidden;
    transition: transform 0.12s, box-shadow 0.12s;
  }
  .door:hover { transform: translate(-1px, -2px); box-shadow: 6px 6px 0 rgb(var(--c-hard)); }
  .door:active { transform: translate(1px, 1px); box-shadow: 2px 2px 0 rgb(var(--c-hard)); }
  .door-face {
    display: flex; flex: 1 1 auto; flex-direction: column;
    color: inherit; text-decoration: none;
  }
  .door[data-tone="sky"] { --tone: var(--c-sky); }
  .door[data-tone="sun"] { --tone: var(--c-sun); }
  .door[data-tone="mint"] { --tone: var(--c-mint); }
  .door-pic {
    display: block; flex: none; cursor: pointer;
    border-bottom: 3px solid rgb(var(--c-line));
  }
  .door-copy { display: flex; flex: 1 1 auto; flex-direction: column; gap: 0.375rem; padding: 0.875rem 1rem 1rem; }
  .door-name {
    display: inline-flex; align-items: center; min-height: 44px;
    align-self: flex-start;
    padding: 0.5rem 0; margin: -0.5rem 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer;
  }
  @media (max-width: 639.98px) { .door-name { min-height: 48px; } }
  .door b { font-size: var(--fs-lg); line-height: 1.2; }
  .door .sub { font-size: var(--fs-sm); line-height: 1.4; color: rgb(var(--c-body)); }
  .door .go { font-weight: 700; color: rgb(var(--c-teal-light)); }
  .door .go { margin-top: auto; padding-top: 0.375rem; }
  .nw { white-space: nowrap; }
  .quiet {
    display: flex; flex-wrap: wrap; gap: 0.375rem 1.375rem; align-items: center;
    margin: 1.25rem 0 0; font-size: var(--fs-sm);
  }
  .quiet a { font-weight: 700; color: rgb(var(--c-teal-light)); }
  @media (min-width: 900px) {
    .hero .lead { max-width: 64ch; }
    .doors { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }
    .door { min-height: 23rem; }
  }
  @media (max-width: 899.98px) {
    .door { flex-direction: row; align-items: stretch; height: 6.5rem; --tile: 6.5rem; }
    .door-face { flex-direction: row; width: 100%; }
    .door-pic {
      flex: none; width: var(--tile); height: 100%; aspect-ratio: 1; padding: 0;
      border-bottom: 0; border-right: 3px solid rgb(var(--c-line));
      --pic-h: 100%; --pic-max: none;
    }
    .door-copy { justify-content: center; padding: 0.5rem 0.875rem; min-width: 0; gap: 0.25rem; }
    .door b { font-size: var(--fs-base); line-height: 1.2; }
    .door .sub { display: none; }
    .door .go { font-size: var(--fs-sm); margin-top: 0; padding-top: 0; }
    .door-asking { width: 100%; }
    .door:has(.door-asking) { height: auto; }
  }
  @media (min-width: 380px) and (max-width: 899.98px) { .door .go { white-space: nowrap; } }
  @media (min-width: 640px) and (max-width: 899.98px) {
    .door { height: 7.5rem; --tile: 7.5rem; }
    .door b { font-size: var(--fs-lg); }
    .door .go { font-size: var(--fs-base); }
  }

  .door-asking { display: flex; flex: 1 1 auto; flex-direction: column; min-height: 0; width: 100%; }
  .door-asking-name { flex: none; padding: 0.5rem 1rem 0; font-size: var(--fs-sm); color: rgb(var(--c-dim)); }
  .door-asking-name b { font-size: var(--fs-sm); font-weight: 700; }
  .setup-panel { display: flex; flex: 1 1 auto; flex-direction: column; gap: 0.75rem; padding: 0.25rem 1rem 0.75rem; }
  .setup-card { display: flex; flex: 1 1 auto; flex-direction: column; gap: 0.375rem; min-height: 0; }
  .qpos { margin: 0; font-size: var(--fs-xs); font-weight: 700; color: rgb(var(--c-dim)); text-transform: uppercase; letter-spacing: 0.04em; }
  .setup-card h3 { margin: 0; font-size: var(--fs-lg); font-weight: 700; color: rgb(var(--c-bright)); }
  .choices { display: grid; gap: 0.5rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .choices-devices { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .choice {
    display: flex; flex-direction: column; padding: 0; overflow: hidden;
    font: inherit; color: inherit; cursor: pointer; box-shadow: 3px 3px 0 rgb(var(--c-hard));
    transition: transform 0.12s;
  }
  .choice:hover { transform: translate(-1px, -1px); }
  .choice:active { transform: translate(1px, 1px); }
  .choice[aria-pressed="true"] { background: rgb(var(--c-sun)); }
  .choice-pic { display: block; }
  .choice-name {
    padding: 0.375rem 0.25rem; border-top: 3px solid rgb(var(--c-line));
    font-weight: 700; font-size: var(--fs-sm); line-height: 1.2; text-align: center;
  }
  .ask-back {
    justify-self: start; align-self: flex-start; min-height: 44px; padding: 0.25rem 0;
    border: 0; background: none; color: rgb(var(--c-teal-light));
    font: inherit; font-weight: 700; font-size: var(--fs-sm);
    text-decoration: underline; cursor: pointer;
  }
  .picked { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .chip {
    display: inline-flex; align-items: center; gap: 0.375rem;
    padding: 0.1875rem 0.625rem; border: 2px solid rgb(var(--c-line)); border-radius: 999px;
    background: rgb(var(--c-mint)); color: rgb(20 22 27); font-size: var(--fs-xs); font-weight: 700;
  }
  .startbar { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; }

  .slim { padding-right: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem; margin-top: 0.75rem; }
  .slim-bar {
    flex: 1 1 12rem; height: 0.75rem; border: 2px solid rgb(var(--c-line)); border-radius: 999px;
    background: rgb(var(--c-surface-2)); overflow: hidden;
  }
  .slim-bar i { display: block; height: 100%; background: rgb(var(--c-teal)); }
  @media (min-width: 640px) { .slim { padding-right: 4.5rem; } }
  .board-count { margin: 0; font-size: var(--fs-base); font-weight: 800; color: rgb(var(--c-bright)); font-variant-numeric: tabular-nums; }
  .board-none { margin: 0.375rem 0 0; font-size: var(--fs-sm); color: rgb(var(--c-dim)); }

  .cards { display: grid; gap: 1.5rem; grid-template-columns: 1fr; align-items: start; }
  @media (min-width: 640px) { .cards { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 900px) { .cards { grid-template-columns: repeat(3, 1fr); } }
  .card-pic { display: block; border-bottom: 3px solid rgb(var(--c-line)); }
  .card-ground { border-bottom: 3px solid rgb(var(--c-line)); }
  .plabels {
    display: grid; margin: -0.375rem 0 0; padding: 0 0 0.875rem; font-size: var(--fs-sm); line-height: 1.3;
    color: #2A2E35; text-align: center; font-weight: 600;
  }
  .plabels.two { grid-template-columns: 1fr 1fr; padding-inline: 1%; }
  .plabels.three { grid-template-columns: repeat(3, 1fr); padding-inline: 6%; }
  .plabels.one { padding-inline: 28%; }
  .plabels span { padding: 0 0.375rem; overflow-wrap: anywhere; }
  .plabels :global(b) { display: block; font-weight: 800; }
  .how-btn { width: 100%; min-height: 44px; }
  @media (max-width: 639.98px) { .how-btn { min-height: 48px; } }
  .how-btn .chev { transition: transform 0.15s; }
  .how-btn[aria-expanded='true'] .chev { transform: rotate(180deg); }
  .how {
    flex-direction: column; background: rgb(var(--c-teal-dim)); border: 3px solid rgb(var(--c-line));
    border-radius: 10px 13px 9px 12px / 12px 9px 13px 10px; padding: 0.875rem;
  }
  .how:not([hidden]) { display: flex; }
  .how :global(a.btn-primary) { min-height: 44px; display: inline-flex; align-items: center; }
  @media (max-width: 639.98px) { .how :global(a.btn-primary) { min-height: 48px; } }
  @media (prefers-reduced-motion: reduce) { .how-btn .chev { transition: none; } }

  .hero { display: grid; gap: 0; }
  .lead { max-width: 46ch; }
</style>
