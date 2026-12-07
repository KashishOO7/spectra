<script lang="ts">
  import { onMount } from 'svelte';
  import { loadProfile, deleteTimelineEvent } from '$lib/engine/store.js';
  import { assessFromAnywhere, invalidateAssessment } from '$lib/engine/lazyAssessment.js';
  import type { UserProfile, TimelineEvent } from '$lib/types.js';
  import note from '#spectra-wiki/page/timeline';
  import { text, lines, link, pieces, named } from '$lib/wiki/page.js';
  import BackLink from '$lib/components/BackLink.svelte';
  import chrome from '#spectra-wiki/page/header-and-footer';

  const title = text(note, 'title');
  const description = text(note, 'description');
  const playbook = { href: '/audit', name: named(chrome, 'back-names').list };
  const continueList = link(note, 'continue');
  const [storedLocally] = lines(note, 'stored-locally');


  let profile: UserProfile | null = null;
  let stepsDone = 0;
  let titles = new Map<string, string>();
  let loading = true;

  $: events = (profile?.timeline ?? []) as TimelineEvent[];
  $: chronological = [...events].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  $: reversed = [...chronological].reverse();


  $: daysActive = (() => {
    if (chronological.length === 0) return 0;
    const first = new Date(chronological[0].timestamp);
    const last = new Date(chronological[chronological.length - 1].timestamp);
    return Math.max(1, Math.round((last.getTime() - first.getTime()) / (1000 * 60 * 60 * 24)) + 1);
  })();

  function formatDate(ts: string | undefined): string {
    if (!ts) return '-';
    const d = new Date(ts);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatTime(ts: string): string {
    if (!ts) return '-';
    const d = new Date(ts);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  }


  function eventIcon(type: TimelineEvent['type']): string {
    const icons: Record<string, string> = {
      implemented: '✓',
      skipped: '→',
      unskipped: '←',
      unimplemented: '✗',
      import: '↑',
    };
    return icons[type] ?? '·';
  }

  const STEP_EVENTS = ['implemented', 'unimplemented', 'skipped', 'unskipped'];
  const DID: Record<string, string> = Object.fromEntries(STEP_EVENTS.map(t => [t, text(note, `event-${t}`)]));

  function eventLabel(ev: TimelineEvent): string {
    switch (ev.type) {
      case 'implemented':
      case 'unimplemented':
      case 'skipped':
      case 'unskipped':        return ev.item_title ?? (ev.item_id ? titles.get(ev.item_id) : undefined) ?? text(note, 'a-step');
      case 'life_event':       return ev.life_event_label ?? ev.note ?? text(note, 'event-life');
      case 'se_quiz':          return ev.item_title ?? text(note, 'event-quiz');
      case 'quiz_completed':   return text(note, 'event-quiz');
      case 'score_milestone':  return ev.note ?? text(note, 'event-milestone');
      case 'profile_updated':  return ev.note ?? text(note, 'event-profile');
      case 'import':           return text(note, 'event-import');
      case 'clear':            return text(note, 'event-clear');
      default:                 return ev.note ?? ev.type;
    }
  }

  function hrefOf(ev: TimelineEvent): string | null {
    if (ev.href) return ev.href;
    if (ev.item_id && STEP_EVENTS.includes(ev.type)) return `/checklist/${ev.item_id}`;
    if (ev.type === 'quiz_completed') return '/quiz';
    return null;
  }
  const FROM: Record<string, string> = { '/real-or-scam': text(note, 'from-game'), '/quiz': text(note, 'from-quiz') };

  $: groupedByDate = (() => {
    const groups: Array<{ date: string; events: TimelineEvent[] }> = [];
    let currentDate = '';
    for (const ev of reversed) {
      const d = formatDate(ev.timestamp);
      if (d !== currentDate) {
        groups.push({ date: d, events: [] });
        currentDate = d;
      }
      groups[groups.length - 1].events.push(ev);
    }
    return groups;
  })();

  onMount(async () => {
    profile = await loadProfile();
    invalidateAssessment();
    const result = await assessFromAnywhere();
    stepsDone = result?.total_implemented ?? 0;
    titles = new Map((result?.all_items ?? []).map(i => [i.id, i.title]));
    loading = false;
  });

  let confirmingDelete: string | null = null;
  async function removeEvent(id: string) {
    await deleteTimelineEvent(id);
    profile = await loadProfile();
    confirmingDelete = null;
  }
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="https://spectra.fpszero.com/timeline" />
</svelte:head>

<div class="min-h-screen bg-void bg-spectra-grid">
  <div class="max-w-2xl mx-auto px-4 py-10">

    <div class="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
      <div>
        <BackLink parent={playbook} class="text-sm text-dim hover:text-body transition-colors mb-2
                           inline-flex items-center py-1 min-h-[48px] sm:min-h-[44px]" />
        <h1 class="text-3xl font-bold text-white">{text(note, 'heading')}</h1>
        <p class="text-sm text-dim mt-1">{text(note, 'lead')}</p>
      </div>
      <a href={continueList.href} class="btn-ghost btn-sm w-full min-h-[48px] sm:min-h-[44px] sm:w-auto sm:shrink-0 whitespace-nowrap">{continueList.text}</a>
    </div>

    {#if loading}
      <div class="panel p-8 text-center">
        <p class="label-mono animate-pulse-slow">{text(note, 'loading')}</p>
      </div>

    {:else if events.length === 0}
      <div class="panel p-10 text-center">
        <p class="text-lg text-white mb-2">{text(note, 'empty-heading')}</p>
        <p class="text-sm text-dim">{text(note, 'empty')}</p>
      </div>

    {:else}

      <div class="grid grid-cols-2 gap-3 mb-8 tiles">
        <div class="panel tile">
          <div class="scene-tile ptile"><svg viewBox="330 20 480 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-drawing><image href="/comic/record-folder.svg" width="1040" height="520"/></svg></div>
          <div><b data-steps-done>{stepsDone}</b><span>{text(note, 'items-done')}</span></div>
        </div>
        <div class="panel tile">
          <div class="scene-tile ptile"><svg viewBox="260 10 520 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-drawing><image href="/comic/found-list.svg" width="1040" height="520"/></svg></div>
          <div><b>{daysActive}</b><span>{daysActive === 1 ? text(note, 'day-active') : text(note, 'days-active')}</span></div>
        </div>
      </div>

      <h2 class="logh">{text(note, 'event-log')} <small>{#each pieces(note, 'event-count', { count: events.length }) as piece}{piece}{/each}</small></h2>

      <div class="spine">
        {#each groupedByDate as group}
          <div class="day">
            <span class="caption">{group.date}</span>
            {#each group.events as ev}
              {@const href = hrefOf(ev)}
              <div class="entry">
                <span class="stamp" class:done={ev.type === 'implemented'} class:game={ev.type === 'se_quiz' || ev.type === 'quiz_completed'} aria-hidden="true">
                  {#if ev.type === 'implemented'}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>
                  {:else if ev.type === 'se_quiz' || ev.type === 'quiz_completed'}
                    <span class="q">?</span>
                  {:else}
                    <span class="q g">{eventIcon(ev.type)}</span>
                  {/if}
                </span>
                <div class="ebody">
                  {#if href}
                    <a {href} data-journey-link class="t">{eventLabel(ev)}</a>
                  {:else}
                    <p class="tt">{eventLabel(ev)}</p>
                  {/if}
                  {#if ev.href && FROM[ev.href]}<p class="dim">{FROM[ev.href]}</p>{/if}
                  {#if DID[ev.type]}<p class="dim" data-did>{DID[ev.type]}</p>{/if}
                  {#if ev.note && ev.type !== 'life_event'}
                    <p class="dim note-line">{ev.note}</p>
                  {/if}
                </div>
                <span class="time">{formatTime(ev.timestamp)}</span>
                {#if confirmingDelete === ev.id}
                  <span class="confirm">
                    <button type="button" on:click={() => removeEvent(ev.id)} class="cbtn strong">{text(note, 'delete')}</button>
                    <button type="button" on:click={() => confirmingDelete = null} class="cbtn">{text(note, 'keep')}</button>
                  </span>
                {:else}
                  <button type="button" class="rm" on:click={() => confirmingDelete = ev.id}
                    aria-label={text(note, 'remove-entry')}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
                  </button>
                {/if}
              </div>
            {/each}
          </div>
        {/each}
      </div>

      <p class="text-sm text-muted text-center mt-6 leading-relaxed">{#each storedLocally as p}{#if p.kind === 'link'}<a href={p.href} class="text-teal-light link-inline ml-1 tap-pad">{p.value}</a>{:else}{p.value}{/if}{/each}</p>

    {/if}
  </div>
</div>

<style>
  .tap-pad {
    padding-top: 18px; padding-bottom: 18px;
    margin-top: -18px; margin-bottom: -18px;
  }
  @media (min-width: 640px) {
    .tap-pad { padding-top: 16px; padding-bottom: 16px; margin-top: -16px; margin-bottom: -16px; }
  }
  .tile { display: flex; align-items: center; gap: 14px; padding: 14px 16px; }
  .ptile { flex: none; width: 76px; height: 64px; background: #fff; }
  .tile b { display: block; font-size: 1.5rem; font-weight: 800; line-height: 1; color: rgb(var(--c-bright)); }
  .tile span { font-size: 0.875rem; color: rgb(var(--c-dim)); }
  .logh { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; margin-bottom: 20px; font-size: 1.125rem; font-weight: 800; color: rgb(var(--c-bright)); }
  .logh small { font-size: 0.875rem; font-weight: 400; color: rgb(var(--c-dim)); }
  .spine { position: relative; padding-left: 62px; }
  .spine::before { content: ''; position: absolute; left: 19px; top: 6px; bottom: 6px; border-left: 3px dashed rgb(var(--c-line)); opacity: 0.55; }
  .day { margin-bottom: 26px; }
  .caption { display: inline-block; margin: 0 0 14px -4px; background: rgb(var(--c-sun)); color: rgb(23 24 28); border: 2px solid rgb(var(--c-line)); font-weight: 700; font-size: 0.875rem; line-height: 1.2; padding: 4px 10px; border-radius: 6px 8px 6px 9px / 8px 6px 9px 6px; }
  .entry { position: relative; display: flex; align-items: center; gap: 10px; padding: 10px 6px 10px 16px; margin-bottom: 14px; min-height: 72px; background: rgb(var(--c-surface)); border: 3px solid rgb(var(--c-line)); border-radius: 12px 16px 14px 16px / 14px 12px 16px 12px; box-shadow: 3px 3px 0 rgb(var(--c-hard)); }
  .stamp { position: absolute; left: -62px; top: 16px; flex: none; width: 40px; height: 40px; border-radius: 50%; border: 3px solid rgb(var(--c-line)); display: grid; place-items: center; color: rgb(23 24 28); background: rgb(var(--c-surface)); }
  .stamp.done { background: rgb(var(--c-mint)); }
  .stamp.game { background: rgb(var(--c-sky)); }
  .q { font-weight: 800; font-size: 18px; }
  .q.g { font-size: 16px; color: rgb(var(--c-dim)); }
  .ebody { flex: 1; min-width: 0; }
  .t { color: rgb(var(--c-teal-light)); text-decoration: underline; text-underline-offset: 2px; font-weight: 500; line-height: 1.35; padding-top: 16px; padding-bottom: 16px; margin-top: -16px; margin-bottom: -16px; }
  .t::after { content: ''; position: absolute; inset: 0; border-radius: inherit; }
  .t:focus-visible { outline: none; }
  .entry:has(.t:focus-visible) { outline: 3px solid rgb(var(--c-teal-light)); outline-offset: 3px; }
  .tt { font-weight: 500; line-height: 1.35; color: rgb(var(--c-bright)); }
  .dim { font-size: 0.875rem; color: rgb(var(--c-dim)); margin-top: 2px; }
  .note-line { overflow-wrap: anywhere; }
  .time { color: rgb(var(--c-dim)); font-size: 0.875rem; white-space: nowrap; }
  .rm, .cbtn { position: relative; z-index: 2; min-height: 44px; }
  .rm { flex: none; width: 44px; display: grid; place-items: center; color: rgb(var(--c-dim)); border-radius: 50%; }
  .rm:hover { color: rgb(var(--c-bright)); }
  .rm:focus-visible, .cbtn:focus-visible { outline: 3px solid rgb(var(--c-teal-light)); outline-offset: 2px; }
  .confirm { position: relative; z-index: 2; display: flex; gap: 4px; }
  .cbtn { padding: 0 10px; font-size: 0.875rem; color: rgb(var(--c-dim)); }
  .cbtn.strong { color: rgb(var(--c-bright)); font-weight: 700; }
  @media (max-width: 640px) {
    .t { padding-top: 18px; padding-bottom: 18px; margin-top: -18px; margin-bottom: -18px; }
    .tile { padding: 12px; }
    .ptile { width: 56px; height: 56px; }
    .spine { padding-left: 46px; }
    .spine::before { left: 13px; }
    .stamp { left: -46px; width: 30px; height: 30px; top: 20px; }
    .stamp svg { width: 16px; height: 16px; }
    .entry { flex-wrap: wrap; padding: 12px 8px 8px 12px; border-width: 2px; }
    .ebody { flex-basis: calc(100% - 52px); padding-right: 40px; }
    .time { order: 3; font-size: 1rem; }
    .dim { font-size: 1rem; }
    .rm { order: 2; position: absolute; right: 2px; top: 2px; width: 48px; min-height: 48px; }
    .confirm { order: 2; position: absolute; right: 2px; top: 2px; }
    .cbtn { min-height: 48px; font-size: 1rem; }
  }
</style>
