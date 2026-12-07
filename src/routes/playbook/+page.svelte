<script lang="ts">
  import { onMount } from 'svelte';
  import type { PageData } from './$types.js';
  import type { UserProfile, ScoredItem, Track, ContentGraph } from '$lib/types.js';
  import { deserializeGraph } from '$lib/content/deserialize.js';
  import { scoreAssessment } from '$lib/engine/scoring.js';
  import { loadProfile, createDefaultProfile, computeAdversaries } from '$lib/engine/store.js';
  import { decodeFingerprint } from '$lib/engine/fingerprint.js';
  import { noteBlocks, getActiveTrackNotes } from '$lib/audit/helpers.js';
  import { CHAPTERS, chapterOf } from '$lib/audit/chapters.js';
  import { qrSvg } from '$lib/engine/qr.js';
  import { sentence, cardText, mark } from '$lib/print/text.js';
  import type { Seg } from '$lib/print/text.js';
  import { loadChapterPictures } from '$lib/print/lineart.js';
  import type { GlossaryEntry } from '$lib/audit/glossary.js';
  import note from '#spectra-wiki/page/print';
  import chaptersNote from '#spectra-wiki/page/chapters';
  import reportingNote from '#spectra-wiki/page/reporting';
  import stepNote from '#spectra-wiki/page/step';
  import { text, link, pieces, rows, items as noteItems, lines as noteLines } from '$lib/wiki/page.js';
  import type { Part } from '$lib/wiki/page.js';
  import '../../lib/print/sheet.css';

  export let data: PageData;

  const groupWords = rows(note, 'groups', ['todo', 'done', 'aside'] as const, 2);
  const back = link(note, 'back');

  interface Group {
    key: string;
    title: string;
    blurb: string;
    items: ScoredItem[];
    ticked: boolean;
  }

  let todo: ScoredItem[] = [];
  let done: ScoredItem[] = [];
  let aside: ScoredItem[] = [];

  let source: 'link' | 'device' | 'basics' = 'basics';
  let loading = true;
  let tracks: Track[] = ['general'];

  let showTodo = true;
  let showDone = false;
  let showAside = false;
  let withDetail = true;

  $: groups = [
    ...(showTodo ? [{
      key: 'todo', title: groupWords.todo[0], ticked: false, items: todo,
      blurb: groupWords.todo[1]
    }] : []),
    ...(showDone ? [{
      key: 'done', title: groupWords.done[0], ticked: true, items: done,
      blurb: groupWords.done[1]
    }] : []),
    ...(showAside ? [{
      key: 'aside', title: groupWords.aside[0], ticked: false, items: aside,
      blurb: groupWords.aside[1]
    }] : [])
  ] as Group[];

  $: total = groups.reduce((n, g) => n + g.items.length, 0);
  $: onlyTodo = groups.length === 1 && groups[0].key === 'todo';
  $: grouped = groups.length > 1;

  function situationFor(item: ScoredItem): Array<{ heading: string | null; lines: string[] }> {
    return getActiveTrackNotes(item.track_notes, tracks).flatMap(([, note]) => noteBlocks(note));
  }

  const plain = (line: Part[]) => line.map(p => p.value).join('');

  const startHere = text(note, 'start-here');
  const glossaryHeading = text(note, 'glossary-heading');
  const moreDetail = text(stepNote, 'more');
  const captions: Record<string, string> = Object.fromEntries(
    noteItems(chaptersNote, 'stories').map(it => [it.title, plain(it.lines[0])])
  );
  const danger = plain(noteLines(reportingNote, 'danger')[0]);
  const comfort = plain(noteLines(reportingNote, 'comfort')[0]);
  const reportHead = (key: string) => plain(noteLines(reportingNote, key)[0]);
  const reportList = (key: string) => noteLines(reportingNote, key).map(plain);
  const reportFirst = (key: string) => sentence(plain(noteLines(reportingNote, key)[0]));
  const whereHead = reportHead('where-heading');
  const where = reportFirst('where');
  const whereList = reportList('where-list');
  const neverPay = reportFirst('where-more');
  const bringHead = reportHead('bring-heading');
  const bring = reportFirst('bring');
  const bringList = reportList('bring-list');
  const bringNever = reportFirst('bring-never');
  const pageOf = pieces(note, 'page-of', { n: '\u0000', total: '\u0001' }).join('').split(/[\u0000\u0001]/);
  const cssStr = (v: string) => JSON.stringify(v);
  const pageRules =
    `@media print{@page{` +
    `@top-left{content:${cssStr(text(note, 'mark') + '  \u00b7  ' + text(note, 'sheet-heading'))}}` +
    `@bottom-center{content:${cssStr(pageOf[0])} counter(page) ${cssStr(pageOf[1])} counter(pages) ${cssStr(pageOf[2] ?? '')}}}}`;

  let graph: ContentGraph | null = null;
  let pictures: Record<string, string> = {};
  const blankPic = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="18"><rect width="32" height="18" fill="#ffffff"/></svg>');
  const urlFor = (id: string) => `https://spectra.fpszero.com/checklist/${id}`;
  const qrFor = (id: string) => {
    const svg = qrSvg(urlFor(id), { size: 64 });
    return svg ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) : '';
  };

  let signs: { heading: string; list: string[] } | null = null;
  function readSigns(g: ContentGraph) {
    const item = g.items.get('human-urgency-001');
    const notes = item?.platform_notes;
    if (!notes) return null;
    const all = notes.all ?? Object.values(notes)[0];
    const block = noteBlocks(all ?? '').find(b => b.heading && b.lines.every(l => l.startsWith('- ')));
    return block ? { heading: block.heading as string, list: block.lines.map(l => sentence(l.slice(2))) } : null;
  }

  interface Card { step: ScoredItem; num: number; start: boolean; title: Seg[]; why: Seg[]; doIt: Seg[]; doLabel: string | null; safety: { label: string; text: Seg[] } | null; situation: { label: string | null; text: Seg[] } | null }
  interface ChapterRun { id: string; name: string; caption: string; cards: Card[] }
  interface Section { group: Group; chapters: ChapterRun[] }

  let sections: Section[] = [];
  let used: GlossaryEntry[] = [];
  let signSegs: Seg[][] = [];
  let contents: Array<{ id: string; name: string }> = [];

  $: {
    const seen = new Map<string, GlossaryEntry>();
    const m = (s: string) => mark(s, seen);
    signSegs = (signs?.list ?? []).map(m);
    const listed = new Set<string>();
    sections = groups.map(group => {
      const byChapter = new Map<string, Card[]>();
      group.items.forEach((step, i) => {
        const chapter = chapterOf(step.id)?.id ?? '';
        const t = cardText(step);
        const sit = situationFor(step)[0];
        const start = group.key === 'todo' && i < 3;
        const card: Card = {
          step, num: i + 1, start,
          title: m(step.title),
          why: withDetail && start ? m(t.why) : [],
          doIt: withDetail ? m(t.doIt) : [],
          doLabel: withDetail ? t.doLabel : null,
          safety: withDetail && t.safety ? { label: t.safety.label, text: m(t.safety.text) } : null,
          situation: withDetail && sit ? { label: sit.heading, text: m(sentence(sit.lines[0])) } : null
        };
        if (!byChapter.has(chapter)) byChapter.set(chapter, []);
        byChapter.get(chapter)!.push(card);
        listed.add(chapter);
      });
      const chapters: ChapterRun[] = [...CHAPTERS.map(c => c.id), ''].filter(id => byChapter.has(id)).map(id => {
        const c = CHAPTERS.find(x => x.id === id);
        return { id, name: c?.name ?? '', caption: captions[id] ?? '', cards: byChapter.get(id)! };
      });
      return { group, chapters };
    });
    contents = CHAPTERS.filter(c => listed.has(c.id)).map(c => ({ id: c.id, name: c.name }));
    used = [...seen.values()].sort((a, b) => a.term.localeCompare(b.term));
  }

  onMount(() => {
    const rules = document.createElement('style');
    rules.textContent = pageRules;
    document.head.appendChild(rules);
    load();
    return () => rules.remove();
  });

  async function load() {
    graph = deserializeGraph(data.graph);
    signs = readSigns(graph);
    pictures = await loadChapterPictures();

    let profile: UserProfile;
    const decoded = decodeFingerprint(location.hash.slice(1));

    if (decoded) {
      profile = createDefaultProfile();
      profile.harms = decoded.harms;
      profile.tracks = decoded.tracks;
      profile.platforms = decoded.platforms;
      profile.adversariesManual = decoded.adversariesManual;
      profile.implemented = decoded.implemented;
      profile.skipped = decoded.skipped;
      profile.snoozed = decoded.snoozed;
      source = 'link';
    } else {
      const stored = await loadProfile();
      profile = stored ?? createDefaultProfile();
      source = stored ? 'device' : 'basics';
    }

    profile.adversaries = computeAdversaries(profile);
    tracks = profile.tracks ?? ['general'];

    const outcome = scoreAssessment(graph, profile);
    todo  = outcome.all_items.filter(i => !i.is_implemented && !i.is_skipped);
    done  = outcome.all_items.filter(i => i.is_implemented);
    aside = outcome.all_items.filter(i => i.is_skipped && !i.is_implemented);
    loading = false;
  }
</script>

<svelte:head>
  <title>{text(note, 'title')}</title>
  <meta name="description"
        content={text(note, 'description')} />
  <link rel="canonical" href="https://spectra.fpszero.com/playbook" />
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 py-10">

  <div class="no-print mb-10">
    <h1 class="text-3xl font-bold text-white mb-3 tracking-tight">
      {text(note, 'heading')}
    </h1>
    <p class="text-body leading-relaxed mb-2">
      {text(note, 'intro')}
    </p>
    <p class="text-sm text-dim leading-relaxed mb-6">
      {#if source === 'link'}
        {text(note, 'from-link')}
      {:else if source === 'device'}
        {text(note, 'from-device')}
      {:else}
        {text(note, 'from-basics')}
      {/if}
    </p>

    {#if tracks.includes('known_person_risk')}
      <p class="text-sm text-teal-light border border-teal/30 bg-teal-dim/10 rounded px-3 py-2 mb-4 leading-relaxed">
        {text(note, 'known-person')}
      </p>
    {/if}

    <fieldset class="border border-border rounded-xl p-4 mb-4">
      <legend class="label-mono px-2">{text(note, 'choose')}</legend>
      <div class="flex flex-col gap-2.5">
        <label class="flex items-center gap-2.5 min-h-[48px] sm:min-h-[44px] text-sm text-body cursor-pointer">
          <input type="checkbox" bind:checked={showTodo} class="accent-current" />
          {groupWords.todo[0]} <span class="text-dim">({todo.length})</span>
        </label>
        <label class="flex items-center gap-2.5 min-h-[48px] sm:min-h-[44px] text-sm text-body cursor-pointer">
          <input type="checkbox" bind:checked={showDone} class="accent-current" />
          {groupWords.done[0]} <span class="text-dim">({done.length})</span>
        </label>
        <label class="flex items-center gap-2.5 min-h-[48px] sm:min-h-[44px] text-sm text-body cursor-pointer">
          <input type="checkbox" bind:checked={showAside} class="accent-current" />
          {groupWords.aside[0]} <span class="text-dim">({aside.length})</span>
        </label>
        <label class="flex items-center gap-2.5 min-h-[48px] sm:min-h-[44px] text-sm text-body cursor-pointer border-t border-border/60 pt-2.5 mt-1">
          <input type="checkbox" bind:checked={withDetail} class="accent-current" />
          {text(note, 'with-detail')}
        </label>
      </div>
    </fieldset>

    <div class="flex flex-wrap items-center gap-4">
      <button type="button" class="btn-primary" on:click={() => window.print()}
              disabled={loading || total === 0}>
        {text(note, 'print')}
      </button>
      <a href={back.href} data-print-back class="inline-flex items-center min-h-[48px] sm:min-h-[44px] text-sm text-dim hover:text-body underline underline-offset-2 transition-colors">
        {back.text}
      </a>
    </div>

    <p class="text-sm text-dim mt-3 leading-relaxed">
      {text(note, 'sheets')}
    </p>
  </div>

  <div class="playbook-sheet">
    <div class="pbk">
      <section class="cover">
        <div class="mark">
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M14 3.5a10.5 10.5 0 0 0 0 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M14 3.5a10.5 10.5 0 0 1 0 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 4.4"/>
          </svg>
          <span>{text(note, 'mark')}</span>
        </div>
        <div>
          <h2 class="disp title">{text(note, 'sheet-heading')}</h2>
          <p class="lead">
            {#if loading}
              {text(note, 'working')}
            {:else if total === 0}
              {text(note, 'nothing')}
            {:else if onlyTodo}
              {#each pieces(note, total === 1 ? 'count-todo-one' : 'count-todo-many', { count: total }) as piece}{piece}{/each}
            {:else}
              {#each pieces(note, total === 1 ? 'count-one' : 'count-many', { count: total }) as piece}{piece}{/each}
            {/if}
          </p>
        </div>
        {#if !loading && total > 0}
          <div class="box emerg"><p>{danger}</p></div>
          <ul class="toc">
            {#each contents as c (c.id)}
              <li>
                <div class="ph"><img class="pic" src={pictures[c.id] ?? blankPic} alt="" aria-hidden="true" /></div>
                <b>{c.name}</b>
              </li>
            {/each}
          </ul>
          {#if signs}
            <div class="box warn">
              <h3>{signs.heading}</h3>
              <ul class="signs" data-print-list>
                {#each signSegs as segs}<li>{#each segs as g}{#if g.g}<span class="g">{g.t}</span>{:else}{g.t}{/if}{/each}</li>{/each}
              </ul>
            </div>
          {/if}
        {/if}
      </section>

      {#if !loading}
        {#each sections as sec (sec.group.key)}
          {#if sec.group.items.length}
            {#if grouped}
              <header class="grouphead">
                <h3 class="playbook-group disp">{sec.group.title}</h3>
                <p>{sec.group.blurb}</p>
              </header>
            {/if}
            {#each sec.chapters as ch (ch.id)}
              <section class="chap">
                {#if ch.name}
                  <header class="chhead">
                    <div class="ph"><img class="pic" src={pictures[ch.id] ?? blankPic} alt="" aria-hidden="true" /></div>
                    <div>
                      <h3 class="disp">{ch.name}</h3>
                      {#if ch.caption}<span class="cap">{ch.caption}</span>{/if}
                    </div>
                  </header>
                {/if}
                <ol class="grid">
                  {#each ch.cards as c (c.step.id)}
                    <li class="playbook-step box card" class:first={c.start}>
                      <div class="tk">
                        <span class="playbook-tick {sec.group.ticked ? 'playbook-tick--done' : ''}" aria-hidden="true">
                          <svg class="tick" viewBox="0 0 40 40"><path d="M5 6 C13 4,27 5,35 6 C36.5 14,35 26,35 34 C26 36,14 35,6 35.5 C4 27,5.5 15,5 6Z"/>{#if sec.group.ticked}<path class="ticked" d="M10 21 L17 28 L31 11"/>{/if}</svg>
                        </span>
                      </div>
                      <a class="qw" href={urlFor(c.step.id)} aria-label={c.step.title}>
                        <span class="qrcap">{moreDetail}</span><img class="qr" src={qrFor(c.step.id)} alt={c.step.title} width="64" height="64" />
                      </a>
                      <h4 class="playbook-line">
                        <span class="rk">{c.num}.</span>
                        {#each c.title as g}{#if g.g}<span class="g">{g.t}</span>{:else}{g.t}{/if}{/each}
                        {#if c.start}<span class="nw">{startHere}</span>{/if}
                      </h4>
                      {#if c.safety}
                        <p><span class="lab">{c.safety.label}</span>{#each c.safety.text as g}{#if g.g}<span class="g">{g.t}</span>{:else}{g.t}{/if}{/each}</p>
                      {/if}
                      {#if c.why.length}
                        <p>{#each c.why as g}{#if g.g}<span class="g">{g.t}</span>{:else}{g.t}{/if}{/each}</p>
                      {/if}
                      {#if c.doIt.length}
                        <p>{#if c.doLabel}<span class="lab">{c.doLabel}</span>{/if}{#each c.doIt as g}{#if g.g}<span class="g">{g.t}</span>{:else}{g.t}{/if}{/each}</p>
                      {/if}
                      {#if c.situation}
                        <p>{#if c.situation.label}<span class="lab">{c.situation.label}</span>{/if}{#each c.situation.text as g}{#if g.g}<span class="g">{g.t}</span>{:else}{g.t}{/if}{/each}</p>
                      {/if}
                    </li>
                  {/each}
                </ol>
              </section>
            {/each}
          {/if}
        {/each}

        {#if total === 0}
          <p class="text-body">
            {text(note, 'tick-one')}
          </p>
        {:else}
          <section class="back">
            <div class="rep">
              <div>
                <h3>{whereHead}</h3>
                <p>{where}</p>
                <ul class="bul" data-print-list>{#each whereList as l}<li>{l}</li>{/each}</ul>
                <p>{neverPay}</p>
              </div>
              <div>
                <h3>{bringHead}</h3>
                <p>{bring}</p>
                <ul class="bul" data-print-list>{#each bringList as l}<li>{l}</li>{/each}</ul>
                <p>{bringNever}</p>
              </div>
            </div>
            <div class="box warn"><p>{comfort}</p></div>
            {#if used.length}
              <div class="glosswrap">
                <h3>{glossaryHeading}</h3>
                <div class="gloss">
                  {#each used as g (g.term)}<p><b>{g.term}</b> {g.meaning}</p>{/each}
                </div>
              </div>
            {/if}
            <p class="foot">{text(note, 'made-with')} {text(note, 'not-advice')}</p>
          </section>
        {/if}
      {/if}
    </div>
  </div>
</div>
