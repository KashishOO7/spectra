<script lang="ts">

  import { onMount, tick } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import type { UserProfile } from '$lib/types.js';
  import { LIFE_EVENTS } from '$lib/audit/life-events.js';
  import type { LifeEvent } from '$lib/audit/life-events.js';
  import { ADVERSARY_OPTIONS, TRACK_OPTIONS, OFFERED_TRACKS } from '$lib/audit/constants.js';
  import {
    loadProfile, saveProfile, exportProfile, importProfile, clearAllData,
    applyLifeEvent, revertLifeEvent, createDefaultProfile, derivedAdversaries,
    InvalidProfileError, ClearIncompleteError
  } from '$lib/engine/store.js';
  import { assessment, bumpProfile } from '$lib/engine/session.js';
  import { assessFromAnywhere, invalidateAssessment } from '$lib/engine/lazyAssessment.js';
  import { coverageOf, PENDING_LABEL } from '$lib/engine/coverage.js';
  import { encodeFingerprint, encodeSetup, decodeFingerprint } from '$lib/engine/fingerprint.js';
  import { qrSvg } from '$lib/engine/qr.js';
  import type { AdversaryType, Track, AssessmentResult } from '$lib/types.js';
  import note from '#spectra-wiki/page/setup-panel';
  import { text, fill, pieces, link, placed, named } from '$lib/wiki/page.js';

  const familySetup = link(note, 'family-setup');
  const openYou = link(note, 'open-you');

  export let open = true;
  export let onClose: () => void = () => {};
  export let inline = false;


  let profile: UserProfile | null = null;
  let panel: HTMLElement;
  let importInput: HTMLInputElement;

  let exportStatus: 'idle' | 'done' | 'error' = 'idle';
  let importStatus: 'idle' | 'done' | 'error' = 'idle';
  let importError = '';
  let clearConfirm = false;
  let clearStatus: 'idle' | 'done' | 'error' = 'idle';
  let clearError = '';
  let lifeEventsOpen = false;
  let pendingLifeEvent: LifeEvent | null = null;

  const deltaLabel = (v: string) =>
    ADVERSARY_OPTIONS.find(o => o.value === v)?.label
    ?? TRACK_OPTIONS.find(o => o.value === v)?.label
    ?? v.replace(/_/g, ' ');

  async function refresh() {
    try {
      profile = await loadProfile();
    } catch {
      profile = null;
    }
  }

  async function afterWrite() {
    await refresh();
    resetShare();
    invalidateAssessment();
    fetched = await assessFromAnywhere();
    bumpProfile();
  }

  onMount(() => {
    void refresh();
    if (!$assessment) void assessFromAnywhere().then(r => { fetched = r; });
  });

  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

  const focusables = () =>
    panel ? [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(n => n.offsetParent !== null) : [];

  $: if (open && panel && !inline) void tick().then(() => focusables()[0]?.focus());

  function trapTab(e: KeyboardEvent) {
    if (e.key !== 'Tab') return;
    const nodes = focusables();
    if (nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const active = document.activeElement as HTMLElement | null;
    const inside = !!active && panel.contains(active);

    if (e.shiftKey && (!inside || active === first)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (!inside || active === last)) { e.preventDefault(); first.focus(); }
  }

  $: harms = profile?.harms ?? [];

  $: manualOnly = (() => {
    const derived = new Set(derivedAdversaries(profile?.harms));
    return (profile?.adversariesManual ?? []).filter(a => !derived.has(a));
  })();
  $: manualLabels = manualOnly.map(a => ADVERSARY_OPTIONS.find(o => o.value === a)?.label ?? a);
  $: nothingPicked = harms.length === 0 && manualLabels.length === 0;

  let advOpen = false;

  let openDoor: 1 | 2 | 3 | null = 2;
  $: isOpen = (n: 1 | 2 | 3) => inline || openDoor === n;
  const toggleDoor = (n: 1 | 2 | 3) => { openDoor = openDoor === n ? null : n; };

  async function toggleAdversary(v: AdversaryType) {
    const p = (await loadProfile()) ?? createDefaultProfile();
    const now = p.adversariesManual ?? [];
    const next = now.includes(v) ? now.filter(a => a !== v) : [...now, v];
    if (next.length > 0) p.adversariesManual = next;
    else delete p.adversariesManual;
    await saveProfile(p);
    await afterWrite();
  }

  $: manualPicked = new Set(profile?.adversariesManual ?? []);

  $: situationLabels = (profile?.tracks ?? [])
    .filter(t => OFFERED_TRACKS.some(o => o.value === t))
    .map(t => TRACK_OPTIONS.find(o => o.value === t)?.label ?? t);

  let fetched: AssessmentResult | null = null;
  $: result = $assessment ?? fetched;
  $: coverage = coverageOf(result);
  $: onAudit = $page.url.pathname.startsWith('/audit');

  async function changeThis() {
    onClose();
    await tick();
    if (onAudit) window.dispatchEvent(new CustomEvent('spectra:configure'));
    else await goto('/audit?configure=1');
  }

  async function changeHarms() {
    onClose();
    await tick();
    await goto('/you?edit=harms', { noScroll: true });
  }

  async function seeEverything() {
    onClose();
    await tick();
    await goto('/you');
  }

  async function handleExport() {
    try {
      const json = await exportProfile();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `spectra-copy-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      exportStatus = 'done';
      setTimeout(() => { exportStatus = 'idle'; }, 3000);
    } catch {
      exportStatus = 'error';
      setTimeout(() => { exportStatus = 'idle'; }, 3000);
    }
  }

  async function handleImport(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      const parsed: unknown = JSON.parse(raw);
      if (
        typeof parsed !== 'object' || parsed === null || Array.isArray(parsed) ||
        !Array.isArray((parsed as Record<string, unknown>).tracks) ||
        !Array.isArray((parsed as Record<string, unknown>).platforms)
      ) {
        throw new Error(text(note, 'not-a-profile'));
      }
      await importProfile(raw);
      await afterWrite();
      importStatus = 'done';
      setTimeout(() => { importStatus = 'idle'; }, 3000);
    } catch (err: any) {
      importError = err instanceof InvalidProfileError ? text(note, 'invalid-profile')
        : err?.message === text(note, 'not-a-profile') ? text(note, 'not-a-profile')
        : text(note, 'invalid-file');
      importStatus = 'error';
      setTimeout(() => { importStatus = 'idle'; importError = ''; }, 4000);
    }
    input.value = '';
  }

  let shareCode = '';
  let shareUrl = '';
  let shareQr: string | null = null;
  let showShare = false;

  function resetShare() {
    showShare = false;
    shareCode = '';
    shareUrl = '';
    shareQr = null;
  }
  let copyStatus: 'idle' | 'done' | 'error' = 'idle';
  let pasteCode = '';
  let pasteStatus: 'idle' | 'done' | 'error' = 'idle';
  let pasteError = '';
  let pasteMapped: string[] = [];

  async function buildShare() {
    const profile = (await loadProfile()) ?? createDefaultProfile();
    shareCode = encodeSetup(profile);
    shareUrl = `${location.origin}/#${encodeFingerprint(profile)}`;
    shareQr = qrSvg(shareUrl, {
      size: 168,
      title: text(note, 'qr-title')
    });
    showShare = true;
  }

  async function copyShare(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      copyStatus = 'done';
    } catch {
      copyStatus = 'error';
    }
    setTimeout(() => { copyStatus = 'idle'; }, 2500);
  }

  async function applyPasted() {
    pasteError = '';
    pasteMapped = [];
    const decoded = decodeFingerprint(pasteCode);
    if (!decoded) {
      pasteError = text(note, 'not-recognised');
      pasteStatus = 'error';
      setTimeout(() => { pasteStatus = 'idle'; pasteError = ''; }, 4000);
      return;
    }
    const profile = (await loadProfile()) ?? createDefaultProfile();
    profile.harms = decoded.harms;
    profile.tracks = decoded.tracks;
    if (!decoded.setupOnly) {
      profile.platforms = decoded.platforms;
      profile.adversariesManual = decoded.adversariesManual;
      profile.implemented = decoded.implemented;
      profile.skipped = decoded.skipped;
      profile.snoozed = decoded.snoozed;
    }
    await saveProfile(profile);
    await afterWrite();
    pasteMapped = decoded.mappedTracks
      .map(m => TRACK_OPTIONS.find(o => o.value === m.to)?.label ?? m.to);
    pasteStatus = 'done';
    pasteCode = '';
    setTimeout(() => { pasteStatus = 'idle'; }, 3000);
  }

  async function handleClear() {
    if (!clearConfirm) { clearConfirm = true; return; }
    clearError = '';
    try {
      await clearAllData();
    } catch (err: any) {
      const parts = named(note, 'clear-parts');
      clearError = err instanceof ClearIncompleteError
        ? fill(note, 'clear-partial', { what: err.parts.map(p => parts[p]).join(', ') })
        : err?.message ?? text(note, 'clear-failed');
    }
    profile = createDefaultProfile();
    resetShare();
    clearConfirm = false;
    invalidateAssessment();
    fetched = await assessFromAnywhere();
    bumpProfile();
    clearStatus = clearError ? 'error' : 'done';
    setTimeout(() => { clearStatus = 'idle'; clearError = ''; }, 5000);
  }

  async function handleLifeEvent(ev: LifeEvent) {
    if (ev.sensitive && pendingLifeEvent?.id !== ev.id) { pendingLifeEvent = ev; return; }
    pendingLifeEvent = null;
    await applyLifeEvent(
      ev.id, ev.label,
      [...ev.adversary_delta] as AdversaryType[],
      [...ev.track_delta] as Track[],
      !!ev.sensitive
    );
    await afterWrite();
  }

  async function handleRevertLifeEvent(ev: LifeEvent) {
    const others = LIFE_EVENTS.filter(
      e => e.id !== ev.id && profile?.life_events_applied?.includes(e.id)
    );
    await revertLifeEvent(
      ev.id,
      [...ev.adversary_delta] as AdversaryType[],
      [...ev.track_delta] as Track[],
      {
        adversaries: others.flatMap(e => [...e.adversary_delta]) as AdversaryType[],
        tracks: others.flatMap(e => [...e.track_delta]) as Track[]
      }
    );
    await afterWrite();
  }
</script>

<svelte:window on:keydown={(e) => {
  if (inline || !open) return;
  if (e.key === 'Escape') onClose();
  else trapTab(e);
}} />

{#if !inline}
<button type="button" class="fixed inset-0 bg-void/70 backdrop-blur-sm z-40"
  on:click={onClose} aria-label={text(note, 'close')} tabindex="-1"></button>
{/if}

<div bind:this={panel}
     role={inline ? null : 'dialog'} aria-modal={inline ? null : 'true'} aria-label={inline ? null : text(note, 'heading')}
     data-setup={inline ? 'inline' : 'sheet'}
     class={inline ? 'setup-root flex flex-col' : `setup-root fixed top-0 right-0 h-full w-full max-w-sm bg-surface border-l-[3px] border-[rgb(var(--c-line))]
            z-50 overflow-y-auto shadow-2xl flex flex-col sidebar-scroll`}>

  {#if !inline}
  <div class="flex items-center justify-between px-4 sm:px-5 min-h-[64px] flex-shrink-0">
    <h2 class="text-lg font-bold text-bright">{text(note, 'heading')}</h2>
    <button type="button" on:click={onClose} class="close-x" aria-label={text(note, 'close')}>✕</button>
  </div>
  <a href={openYou.href} on:click={onClose} data-open-you
     class="mx-4 sm:mx-5 mb-2 inline-flex items-center min-h-[48px] text-sm max-sm:text-base font-bold text-teal-light link-inline">{openYou.text}</a>
  {/if}

  <div class="flex-1 {inline ? '' : 'px-4 sm:px-5 pb-8'}">

    <div class="doors {inline ? 'doors-inline' : ''}">

      <section data-setup-part="situation" class="door panel" class:door-shut={!isOpen(1)}>
        <div class="door-head">
          <span data-door-number class="door-num" aria-hidden="true">1</span>
          <div data-drawing-tile class="drawing-tile door-pic" aria-hidden="true">
            <svg viewBox="0 0 96 96" aria-hidden="true">
              <circle class="fill-sky" cx="34" cy="32" r="11"/><path class="fill-sky" d="M16 74c0-13 8-22 18-22s18 9 18 22"/>
              <circle class="fill-rose" cx="62" cy="44" r="8"/><path class="fill-rose" d="M50 74c0-10 5-17 12-17s12 7 12 17"/>
            </svg>
          </div>
          <div class="door-text">
            <h2 class="door-title">
              {#if inline}{text(note, 'situation-heading')}{:else}
              <button type="button" class="door-btn" aria-expanded={isOpen(1)} aria-controls="setup-door-1" on:click={() => toggleDoor(1)}>{text(note, 'situation-heading')}<svg class="chev" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
              {/if}
            </h2>
            {#if situationLabels.length === 0}
              <p class="door-state">{text(note, 'nothing-added')}</p>
            {:else}
              <ul class="door-state door-lines">
                {#each situationLabels as label}<li>{label}</li>{/each}
              </ul>
            {/if}
          </div>
        </div>
        <div class="door-body" id="setup-door-1" hidden={!isOpen(1)}>
          <button type="button" on:click={changeThis} class="btn-ghost wide">
            {text(note, 'change-this')}
          </button>
          <h3 class="sub-head">{text(note, 'someone-else-heading')}</h3>
          <p class="lead">{text(note, 'someone-else-lead')}</p>
          <a href={familySetup.href} on:click={onClose} class="btn-ghost wide">{familySetup.text}</a>
          <h3 class="sub-head">{text(note, 'list-heading')}</h3>
          <p class="lead">
            {coverage ? fill(note, 'list-count', { count: coverage.applicable }) : PENDING_LABEL}
          </p>
          {#if !inline}
          <button type="button" on:click={seeEverything} class="btn-ghost wide">
            {text(note, 'see-everything')}
          </button>
          {/if}
        </div>
      </section>

      <section data-setup-part="adversary" class="door panel" class:door-shut={!isOpen(2)}>
        <div class="door-head">
          <span data-door-number class="door-num" aria-hidden="true">2</span>
          <div data-drawing-tile class="drawing-tile door-pic" aria-hidden="true">
            <svg viewBox="0 0 96 96" aria-hidden="true">
              <path class="fill-sun" d="M12 24h64a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H44L28 78V66H12a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8Z"/>
              <path class="ink" d="M20 38h44M20 50h30"/><circle class="ink-fill" cx="72" cy="50" r="4"/>
            </svg>
          </div>
          <div class="door-text">
            <h2 class="door-title">
              {#if inline}{text(note, 'worries-heading')}{:else}
              <button type="button" class="door-btn" aria-expanded={isOpen(2)} aria-controls="setup-door-2" on:click={() => toggleDoor(2)}>{text(note, 'worries-heading')}<svg class="chev" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
              {/if}
            </h2>
            {#if nothingPicked}
              <p class="door-state">{text(note, 'nothing-picked')}</p>
            {:else}
              <ul class="door-state door-lines">
                {#each harms as harm}<li>{harm}</li>{/each}
                {#each manualLabels as label}<li>{label}</li>{/each}
              </ul>
            {/if}
          </div>
        </div>
        <div class="door-body" id="setup-door-2" hidden={!isOpen(2)}>
          <button type="button" on:click={changeHarms} class="btn-ghost wide">
            {text(note, 'change-worries')}
          </button>
          <button type="button" on:click={() => advOpen = !advOpen} aria-expanded={advOpen} class="btn-ghost wide">
            {text(note, 'add-someone')} <svg class="chev" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </button>
          {#if advOpen}
          <p class="lead">{text(note, 'add-someone-lead')}</p>
          <div class="space-y-1.5 pick-list">
            {#each ADVERSARY_OPTIONS as opt}
              {@const on = manualPicked.has(opt.value)}
              <button type="button" on:click={() => toggleAdversary(opt.value)} aria-pressed={on} class="pick">
                <span class="tick" aria-hidden="true">{on ? '✓' : ''}</span>
                <span class="pick-label">{opt.label}</span>
              </button>
            {/each}
          </div>
          {/if}
          {#if result && result.reverify_items.length > 0}
          <section>
            <h3 class="sub-head">{text(note, 'recheck-heading')}</h3>
            <p class="lead">
              {#if result.reverify_items.length === 1}
                {text(note, 'recheck-one')}
              {:else}
                {#each pieces(note, 'recheck-many', { count: result.reverify_items.length }) as piece}{piece}{/each}
              {/if}
            </p>
            <ul class="door-lines recheck">
              {#each result.reverify_items as item}
                <li>{item.title}</li>
              {/each}
            </ul>
          </section>
          {/if}
          <button type="button" on:click={() => lifeEventsOpen = !lifeEventsOpen}
            aria-expanded={lifeEventsOpen} class="btn-ghost wide">
            {text(note, 'life-open')} <svg class="chev" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </button>
          {#if lifeEventsOpen}
          <div class="space-y-2 pick-list">
            {#each LIFE_EVENTS as ev}
              {@const applied = profile?.life_events_applied?.includes(ev.id)}
              {@const confirming = pendingLifeEvent?.id === ev.id}
              <div class="ev" class:ev-on={applied || confirming}>
                <button type="button" on:click={() => !applied && handleLifeEvent(ev)}
                  aria-pressed={!!applied} class="pick" class:pick-done={applied}>
                  <span class="tick" aria-hidden="true">{applied ? '✓' : ''}</span>
                  <span class="pick-label">
                    <span class="block font-semibold text-bright">{ev.label}</span>
                    {#if !applied && ((ev.adversary_delta?.length ?? 0) > 0 || (ev.track_delta?.length ?? 0) > 0)}
                      <span class="block text-dim">
                        {#each pieces(note, 'adds', { names: [...(ev.adversary_delta || []), ...(ev.track_delta || [])].slice(0,2).map(v => `“${deltaLabel(v)}”`).join(' and ') }) as piece}{piece}{/each}
                      </span>
                    {/if}
                  </span>
                  {#if applied}<span class="stamp">{text(note, 'applied')}</span>{/if}
                </button>
                {#if confirming}
                  <div class="ev-more">
                    <p class="lead">{text(note, 'sensitive-confirm')}</p>
                    <div class="flex gap-2">
                      <button type="button" on:click={() => handleLifeEvent(ev)} class="btn-ghost wide">{text(note, 'apply')}</button>
                      <button type="button" on:click={() => pendingLifeEvent = null} class="btn-ghost wide">{text(note, 'cancel')}</button>
                    </div>
                  </div>
                {/if}
                {#if applied}
                  <div class="ev-more">
                    <button type="button" on:click={() => handleRevertLifeEvent(ev)} class="btn-ghost wide">{text(note, 'undo')}</button>
                  </div>
                {/if}
              </div>
            {/each}
          </div>
          <p class="lead">{text(note, 'life-footnote')}</p>
          {/if}
        </div>
      </section>

      <section data-setup-part="copy" class="door panel" class:door-shut={!isOpen(3)}>
        <div class="door-head">
          <span data-door-number class="door-num" aria-hidden="true">3</span>
          <div data-drawing-tile class="drawing-tile door-pic" aria-hidden="true">
            <svg viewBox="0 0 96 96" aria-hidden="true">
              <rect class="fill-mint" x="12" y="30" width="72" height="46" rx="8"/><path class="ink" d="M12 43h72M22 61h16"/>
              <path class="fill-sun" d="M64 46l-12 20h10l-4 14 16-22H64l4-12z"/>
            </svg>
          </div>
          <div class="door-text">
            <h2 class="door-title">
              {#if inline}{text(note, 'save-heading')}{:else}
              <button type="button" class="door-btn" aria-expanded={isOpen(3)} aria-controls="setup-door-3" on:click={() => toggleDoor(3)}>{text(note, 'save-heading')}<svg class="chev" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
              {/if}
            </h2>
          </div>
        </div>
        <div class="door-body" id="setup-door-3" hidden={!isOpen(3)}>

          <details class="fold">
            <summary>{text(note, 'export')}<svg class="chev" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></summary>
            <div class="fold-body">
              <p class="lead">{text(note, 'save-lead')}</p>
              <button type="button" on:click={handleExport} class="btn-ghost wide">
                {exportStatus === 'done' ? text(note, 'exported') : exportStatus === 'error' ? text(note, 'export-failed') : text(note, 'export')}
              </button>
              <p class="lead">{text(note, 'restore')}</p>
              <button type="button" on:click={() => importInput?.click()} class="btn-ghost wide">
                {importStatus === 'done' ? text(note, 'imported') : importStatus === 'error' ? fill(note, 'import-error', { message: importError }) : text(note, 'import')}
              </button>
              <input type="file" accept=".json" class="hidden" tabindex="-1" aria-hidden="true"
                bind:this={importInput} on:change={handleImport}/>
            </div>
          </details>

          <details class="fold">
            <summary>{text(note, 'move-heading')}<svg class="chev" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></summary>
            <div class="fold-body">
              {#if !showShare}
                <p class="lead">{text(note, 'move-lead')}</p>
                <button type="button" on:click={buildShare} class="btn-ghost wide">{text(note, 'show-code')}</button>
              {:else}
                <div class="flex flex-col items-center gap-3">
                  {#if shareQr}
                    <div class="rounded-xl overflow-hidden border-[3px] border-[rgb(var(--c-line))] p-2 bg-white">
                      {@html shareQr}
                    </div>
                  {/if}
                  <p data-setup-code class="code select-all break-all text-center tabular-nums">{shareCode}</p>
                </div>

                <div class="flex gap-2">
                  <button type="button" on:click={() => copyShare(shareUrl)} class="btn-ghost wide">
                    {copyStatus === 'done' ? text(note, 'copied') : copyStatus === 'error' ? text(note, 'copy-failed') : text(note, 'copy-link')}
                  </button>
                  <button type="button" on:click={() => copyShare(shareCode)} class="btn-ghost wide">{text(note, 'copy-code')}</button>
                </div>

                <p class="lead">
                  {#each placed(note, 'link-private', ['hash', 'through']) as part}{#if part.value === 'hash' && part.kind === 'slot'}<span class="tabular-nums">#</span>{:else if part.kind === 'slot'}<em>{text(note, 'through')}</em>{:else}{part.value}{/if}{/each}
                </p>

                <a href="/playbook#{shareCode}" class="btn-ghost wide">{text(note, 'print')}</a>
              {/if}

              <div class="paste">
                <label class="lead block" for="paste-code">{text(note, 'paste-label')}</label>
                <div class="flex gap-2 mt-2">
                  <input id="paste-code" type="text" bind:value={pasteCode}
                    placeholder={text(note, 'paste-placeholder')}
                    autocomplete="off" spellcheck="false" class="paste-input"/>
                  <button type="button" on:click={applyPasted} disabled={!pasteCode.trim()}
                    class="btn-ghost flex-shrink-0 disabled:opacity-40">{text(note, 'use-it')}</button>
                </div>
                {#if pasteStatus === 'done'}
                  <p class="lead text-teal-light mt-2">{text(note, 'loaded')}</p>
                {:else if pasteStatus === 'error'}
                  <p class="lead text-bright mt-2">{pasteError}</p>
                {/if}
                {#if pasteMapped.length}
                  <p class="lead mt-2">
                    {`${text(note, 'reworded')} `}{pasteMapped.length === 1 ? text(note, 'reworded-one') : fill(note, 'reworded-many', { count: pasteMapped.length })}{#each pieces(note, 'reworded-names', { names: pasteMapped.join('” and “') }) as piece, i}{i === 0 ? ` ${piece}` : piece}{/each}
                  </p>
                {/if}
              </div>
            </div>
          </details>
        </div>
      </section>

    </div>

    <section class="start-over">
      <h2 class="door-title">{text(note, 'start-over-heading')}</h2>
      {#if clearStatus === 'error'}
        <p class="lead text-teal-light border-2 border-teal/30 bg-teal-dim/10 rounded-lg px-3 py-2">{clearError}</p>
      {:else if clearStatus === 'done'}
        <p class="lead text-teal-light border-2 border-teal/30 bg-teal-dim/10 rounded-lg px-3 py-2">{text(note, 'cleared')}</p>
      {/if}
      {#if clearConfirm}
        <p class="lead text-bright">{text(note, 'clear-confirm')}</p>
        <div class="flex gap-2">
          <button type="button" on:click={handleClear} class="btn-ghost wide">{text(note, 'start-over')}</button>
          <button type="button" on:click={() => clearConfirm = false} class="btn-ghost wide">{text(note, 'cancel')}</button>
        </div>
      {:else}
        <button type="button" on:click={handleClear} class="btn-ghost wide">{text(note, 'start-over')}</button>
      {/if}
    </section>

    <p class="no-accounts">{text(note, 'no-accounts')}</p>
  </div>
</div>

<style>
  .doors { display: grid; gap: 18px; margin-top: 6px; }
  .door { padding: 0; position: relative; min-width: 0; }
  .door-head { position: relative; display: flex; align-items: center; gap: 12px; min-height: 88px; padding: 14px; }
  .door-num {
    flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
    border: 3px solid rgb(var(--c-line)); background: rgb(var(--c-sun)); color: #111318;
    font-weight: 800; font-size: var(--fs-base); box-shadow: 3px 3px 0 rgb(var(--c-hard));
  }
  .door-pic { width: 56px; height: 56px; padding: 5px; }
  .door-text { flex: 1; min-width: 0; }
  .door-title { font-size: var(--fs-lg); font-weight: 800; line-height: 1.15; color: rgb(var(--c-bright)); text-wrap: wrap; }
  .door-btn {
    display: inline; background: none; border: 0; padding: 0; margin: 0; font: inherit; color: inherit;
    text-align: left; cursor: pointer;
  }
  .door-btn::after { content: ''; position: absolute; inset: 0; border-radius: 12px 16px 14px 18px / 16px 12px 18px 14px; }
  .door-btn:focus-visible { outline: none; }
  .door-btn:focus-visible::after { outline: 3px solid rgb(var(--c-teal)); outline-offset: 2px; }
  .door-btn .chev { display: inline-block; margin-left: 8px; vertical-align: middle; transition: transform 0.15s; }
  .door-btn[aria-expanded='true'] .chev { transform: rotate(180deg); }
  .door-state { margin-top: 4px; font-size: var(--fs-sm); line-height: 1.4; color: rgb(var(--c-dim)); }
  .door-lines { list-style: none; padding: 0; margin: 4px 0 0; }
  .door-lines li { display: block; }
  .door-body {
    display: grid; gap: 12px; padding: 14px 14px 16px; border-top: 3px dashed rgb(var(--c-line));
  }
  .door-body[hidden] { display: none; }
  .sub-head { font-size: var(--fs-base); font-weight: 700; color: rgb(var(--c-bright)); margin-top: 6px; }
  .lead { font-size: var(--fs-sm); line-height: 1.5; color: rgb(var(--c-body)); }
  .recheck li { font-size: var(--fs-sm); color: rgb(var(--c-dim)); }
  .wide { width: 100%; min-height: 48px; }
  .pick-list { display: grid; gap: 10px; }
  .pick-list > :global(*) { margin: 0; }

  .pick {
    display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 8px 12px;
    text-align: left; background: rgb(var(--c-surface)); color: rgb(var(--c-bright));
    border: 3px solid rgb(var(--c-line)); border-radius: 10px 13px 9px 12px / 12px 9px 13px 10px;
    box-shadow: 3px 3px 0 rgb(var(--c-hard)); font-size: var(--fs-sm); font-weight: 600;
    transition: transform 0.12s, box-shadow 0.12s;
  }
  .pick:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 rgb(var(--c-hard)); }
  .pick:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 rgb(var(--c-hard)); }
  .pick[aria-pressed='true'] { background: rgb(var(--c-teal-dim)); }
  .pick-done { cursor: default; }
  .pick-label { flex: 1; min-width: 0; }
  .tick {
    flex: none; width: 24px; height: 24px; display: grid; place-items: center; border-radius: 7px;
    border: 3px solid rgb(var(--c-line)); background: rgb(var(--c-surface)); color: #111318;
    font-weight: 800; font-size: var(--fs-base);
  }
  .pick[aria-pressed='true'] .tick { background: rgb(var(--c-sun)); }
  .stamp { flex: none; font-weight: 700; color: rgb(var(--c-teal-light)); }
  .ev-more { display: grid; gap: 8px; margin-top: 8px; }

  .fold { border: 3px solid rgb(var(--c-line)); border-radius: 10px 13px 9px 12px / 12px 9px 13px 10px; background: rgb(var(--c-surface)); box-shadow: 3px 3px 0 rgb(var(--c-hard)); }
  .fold > summary {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; padding: 8px 12px;
    cursor: pointer; list-style: none; font-weight: 700; font-size: var(--fs-sm); color: rgb(var(--c-bright));
  }
  .fold > summary::-webkit-details-marker { display: none; }
  .fold[open] > summary .chev { transform: rotate(180deg); }
  .fold .chev { transition: transform 0.15s; flex: none; }
  .fold-body { display: grid; gap: 12px; padding: 12px; border-top: 3px dashed rgb(var(--c-line)); }
  .code { font-size: var(--fs-lg); font-weight: 700; letter-spacing: 0.08em; color: rgb(var(--c-bright)); }
  .paste { padding-top: 12px; border-top: 3px dashed rgb(var(--c-line)); }
  .paste-input {
    flex: 1; min-width: 0; min-height: 48px; padding: 0 12px; font-size: var(--fs-base);
    background: rgb(var(--c-void)); color: rgb(var(--c-bright));
    border: 3px solid rgb(var(--c-line)); border-radius: 10px 13px 9px 12px / 12px 9px 13px 10px;
  }
  .paste-input:focus { outline: 3px solid rgb(var(--c-teal)); outline-offset: 2px; }

  .start-over {
    margin-top: 26px; display: grid; gap: 12px; padding: 14px; background: rgb(var(--c-surface));
    border: 3px dashed rgb(var(--c-line)); border-radius: 12px 16px 14px 18px / 16px 12px 18px 14px;
  }
  .no-accounts { margin-top: 18px; text-align: center; font-size: var(--fs-sm); color: rgb(var(--c-dim)); }

  .close-x {
    width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; font-size: 18px; line-height: 1;
    border: 3px solid rgb(var(--c-line)); background: rgb(var(--c-surface)); color: rgb(var(--c-bright));
    box-shadow: 3px 3px 0 rgb(var(--c-hard)); transition: transform 0.12s, box-shadow 0.12s;
  }
  .close-x:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 rgb(var(--c-hard)); }

  @media (max-width: 640px) {
    .door-state, .lead, .pick, .fold > summary, .recheck li, .no-accounts { font-size: var(--fs-base); }
    .door-head { padding: 12px; }
  }

  @media (min-width: 640px) {
    .doors-inline { grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: start; }
    .doors-inline .door-head { flex-wrap: wrap; align-items: center; row-gap: 10px; }
    .doors-inline .door-text { flex-basis: 100%; }
    .doors-inline { gap: 12px; }
    .doors-inline .door-head { padding: 12px 8px 12px 10px; }
    .doors-inline .door-title { letter-spacing: -0.01em; }
    .doors-inline .door-title { font-size: var(--fs-base); }
    .doors-inline .door-body { padding: 12px 10px 14px; }
    .doors-inline .wide { border-radius: 18px; padding-left: 10px; padding-right: 10px; font-size: var(--fs-sm); line-height: 1.25; }
    .doors-inline .wide :global(svg), .doors-inline .wide .chev { flex: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pick, .close-x, .door-btn .chev, .fold .chev { transition: none; }
  }
</style>
