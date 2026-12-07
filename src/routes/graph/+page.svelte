<script lang="ts">
  import { onMount, tick } from 'svelte';
  import type { PageData } from './$types.js';
  import type { ChecklistItem, AdversaryType, Harm, Track } from '$lib/types.js';
  import { loadProfile } from '$lib/engine/store.js';
  import { categoryLabel, leadSentence } from '$lib/audit/helpers.js';
  import { ADVERSARY_HARMS, ADVERSARY_OPTIONS } from '$lib/audit/constants.js';
  import { activeTracksFor, itemsForHarms } from '$lib/engine/scoring.js';
  import note from '#spectra-wiki/page/your-map';
  import { text, pieces, link, fill, named } from '$lib/wiki/page.js';

  const title = text(note, 'title');
  const description = text(note, 'description');
  const goToList = link(note, 'go-to-list');

  export let data: PageData;

  $: items = Object.values(data.graph?.items ?? {}) as ChecklistItem[];
  $: itemsByAdversary = (data.graph?.itemsByAdversary ?? {}) as Record<string, string[]>;
  $: itemMap = new Map(items.map((i: ChecklistItem) => [i.id, i]));

  let userAdversaries: AdversaryType[] = [];
  let implemented: Record<string, boolean> = {};
  let skipped: Record<string, string> = {};
  let userHarms: Harm[] = [];
  let userTracks: Track[] = activeTracksFor({ tracks: [] });
  let profileLoaded = false;

  onMount(async () => {
    const profile = await loadProfile();
    userAdversaries = profile?.adversaries ?? [];
    implemented = profile?.implemented ?? {};
    skipped = profile?.skipped ?? {};
    userHarms = profile?.harms ?? [];
    userTracks = activeTracksFor(profile ?? { tracks: [] });
    profileLoaded = true;
    try {
      await document.fonts.load(LABEL_FONT);
      const ctx = document.createElement('canvas').getContext('2d');
      if (ctx) { ctx.font = LABEL_FONT; measure = (s: string) => ctx.measureText(s).width; }
    } catch {  }
  });

  const ORIENTATION = text(note, 'orientation');

  let fullScreen = false;
  let selectedAdversary: string | null = null;
  let hoveredItem: string | null = null;
  let hoverAdv: string | null = null;
  let hoverAsset: string | null = null;
  let sway = false;
  onMount(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => { sway = !mq.matches; };
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  });
  let selectedItem: string | null = null;

  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let isPanning = false;
  let panOrigin = { x: 0, y: 0, px: 0, py: 0 };

  const clampZoom = (z: number) => Math.min(maxZoom, Math.max(0.25, z));

  function handleSvgWheel(e: WheelEvent) {
    e.preventDefault();
    zoom = clampZoom(zoom * (e.deltaY < 0 ? 1.12 : 0.88));
  }

  let pointers = new Map<number, { x: number; y: number }>();
  let pinchStart: { dist: number; zoom: number } | null = null;

  function pointerSpread(): number {
    const p = [...pointers.values()];
    return p.length < 2 ? 0 : Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
  }

  const isNode = (t: EventTarget | null) => {
    const el = t as Element | null;
    const tag = el?.tagName?.toLowerCase?.() ?? '';
    if (tag === 'path') return !!el?.closest?.('g[role="button"]');
    return ['circle', 'rect', 'text', 'tspan'].includes(tag);
  };

  function handlePointerDown(e: PointerEvent) {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      pinchStart = { dist: pointerSpread(), zoom };
      isPanning = false;
      return;
    }
    if (pointers.size > 1 || isNode(e.target)) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    isPanning = true;
    panOrigin = { x: e.clientX, y: e.clientY, px: panX, py: panY };
  }

  function handlePointerMove(e: PointerEvent) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pinchStart && pointers.size >= 2) {
      const spread = pointerSpread();
      if (pinchStart.dist > 0) zoom = clampZoom(pinchStart.zoom * (spread / pinchStart.dist));
      return;
    }
    if (!isPanning) return;
    panX = panOrigin.px + (e.clientX - panOrigin.x);
    panY = panOrigin.py + (e.clientY - panOrigin.y);
  }

  function handlePointerUp(e: PointerEvent) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 0) isPanning = false;
  }

  function fitView() {
    if (!fullScreen) { zoom = 1; panX = 0; panY = 0; return; }
    const scale = canvasW > 0 ? canvasW / SVG_W : 1;
    const readable = 12 / (LABEL_SIZE * scale);
    zoom = Math.min(Math.max(3, 2 / scale), Math.max(1, readable));
    panX = COL_ITEM * (1 - zoom);
    panY = 0;
  }

  function resetView() { fitView(); }

  let overlay: HTMLElement;
  let restoreFocus: HTMLElement | null = null;
  let inlineView: { zoom: number; panX: number; panY: number } | null = null;
  let itemPanel: HTMLElement;
  let itemClose: HTMLButtonElement;
  let itemFocus: HTMLElement | null = null;

  const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const focusablesIn = (node: HTMLElement | null) =>
    node ? [...node.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(n => n.offsetParent !== null) : [];

  function openFullScreen() {
    restoreFocus = document.activeElement as HTMLElement | null;
    inlineView = { zoom, panX, panY };
    fullScreen = true;
    hoveredItem = null;
    hoverAdv = null;
    hoverAsset = null;
    void tick().then(() => {
      remeasure?.();
      fitView();
      remeasureAfterLayout();
    });
  }

  function closeFullScreen() {
    fullScreen = false;
    if (inlineView) {
      zoom = inlineView.zoom;
      panX = inlineView.panX;
      panY = inlineView.panY;
      inlineView = null;
    }
    remeasureAfterLayout();
    void tick().then(() => restoreFocus?.focus());
  }

  $: if (fullScreen && overlay) void tick().then(() => overlay.focus());

  $: if (typeof document !== 'undefined') {
    document.body.style.overflow = fullScreen ? 'hidden' : '';
  }
  onMount(() => () => { document.body.style.overflow = ''; });

  function trapTab(e: KeyboardEvent, node: HTMLElement | null) {
    if (e.key !== 'Tab' || !node) return;
    const nodes = focusablesIn(node);
    if (nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const active = document.activeElement as HTMLElement | null;
    const inside = !!active && active !== node && node.contains(active);

    if (e.shiftKey && (!inside || active === first)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (!inside || active === last)) { e.preventDefault(); first.focus(); }
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      if (selectedItem) { closeItem(); return; }
      if (fullScreen) closeFullScreen();
      return;
    }
    if (selectedItem) trapTab(e, itemPanel);
    else if (fullScreen) trapTab(e, overlay);
  }

  const activate = (e: KeyboardEvent, fn: () => void) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); fn(); }
  };

  $: selectedItemFull = selectedItem ? (itemMap.get(selectedItem) ?? null) : null;

  const ADVERSARY_ORDER = ['opportunistic', 'targeted_individual', 'criminal_org', 'intimate_partner', 'employer',
    'isp_network', 'data_broker', 'domestic_government', 'foreign_government', 'ai_automated'];
  const ADVERSARY_LABELS: Record<string, string> = Object.fromEntries(
    ADVERSARY_ORDER.map(v => [v, ADVERSARY_OPTIONS.find(o => o.value === v)?.label ?? v]));

  const ASSET_LABELS: Record<string, string> = named(note, 'protects');


  $: noThreatModel = profileLoaded && userAdversaries.length === 0;
  $: activeAdversaries = fullScreen || noThreatModel
    ? Object.keys(ADVERSARY_LABELS)
    : userAdversaries;

  $: myItems = itemsForHarms(items, userHarms, userTracks);

  $: baseItems = myItems;

  $: displayItems = selectedAdversary
    ? myItems.filter((i: ChecklistItem) =>
        (itemsByAdversary[selectedAdversary as string] ?? []).includes(i.id))
    : myItems;

  $: implementedCount = displayItems.filter((i: ChecklistItem) => implemented[i.id]).length;
  $: gapCount = displayItems.filter((i: ChecklistItem) => !implemented[i.id] && !skipped[i.id]).length;


  $: exposedItemIds = new Set(
    displayItems
      .filter((i: ChecklistItem) => !implemented[i.id] && !skipped[i.id])
      .map((i: ChecklistItem) => i.id)
  );

  $: coveredAssets = (() => {
    const assets = new Map<string, { total: number; covered: number }>();
    for (const item of displayItems) {
      for (const asset of (item.assets_protected ?? [])) {
        if (!assets.has(asset)) assets.set(asset, { total: 0, covered: 0 });
        const a = assets.get(asset)!;
        a.total++;
        if (implemented[item.id]) a.covered++;
      }
    }
    return assets;
  })();

  const SVG_W = 960;
  const COL_ADV = 170;
  const COL_ITEM = 480;
  const COL_ASSET = 780;
  const NODE_R = 22;
  const RING_R = 27;
  const ITEM_W = 380;
  const ITEM_H = 46;
  const ROW_PITCH = 56;
  const LABEL_SIZE = 13;
  const LABEL_LEAD = 16;
  const LABEL_FONT = `400 ${LABEL_SIZE}px "Atkinson Hyperlegible Next"`;
  const LABEL_LINES = 2;
  const BOX = 22;
  const TEXT_X = 14 + BOX + 10;
  const LABEL_W = ITEM_W - TEXT_X - 12;

  let measure: (s: string) => number = (s) => s.length * LABEL_SIZE * 0.56;

  function wrapLabel(text: string, width: number, maxLines: number, fits: (s: string) => number): string[] {
    const words = text.split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let line = '';
    let overflow = false;
    const cut = (s: string) => { while (s.length > 1 && fits(`${s}…`) > width) s = s.slice(0, -1); return `${s}…`; };

    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (fits(candidate) <= width) { line = candidate; continue; }
      if (lines.length + 1 >= maxLines && line) { overflow = true; break; }
      if (line) lines.push(line);
      line = fits(word) > width ? cut(word) : word;
    }
    if (line) lines.push(line);

    if (overflow) lines[lines.length - 1] = cut(lines[lines.length - 1]);
    return lines.length > 0 ? lines : [text];
  }

  $: advList = Object.keys(ADVERSARY_LABELS);
  $: headW = (s: string) => Math.round(measure(s) * 1.06 + 26);
  $: assetList = Object.keys(ASSET_LABELS).filter(a => coveredAssets.has(a));

  $: rowCount = Math.max(baseItems.length, advList.length, assetList.length, 2);
  $: SVG_H = Math.max(600, rowCount * ROW_PITCH + 120);

  let canvasW = 0;
  let canvasH = 0;
  let remeasure: (() => void) | null = null;

  function measured(node: HTMLElement) {
    const update = () => { canvasW = node.clientWidth; canvasH = node.clientHeight; };
    remeasure = update;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);
    window.addEventListener('resize', update);
    return {
      destroy() {
        ro.disconnect();
        window.removeEventListener('resize', update);
        if (remeasure === update) remeasure = null;
      }
    };
  }

  function remeasureAfterLayout() {
    void tick().then(() => {
      remeasure?.();
      requestAnimationFrame(() => remeasure?.());
    });
  }

  $: viewH = fullScreen && canvasW > 0 && canvasH > 0
    ? Math.min(SVG_H, SVG_W * canvasH / canvasW)
    : SVG_H;

  $: fitScale = canvasW > 0 ? canvasW / SVG_W : 1;
  $: maxZoom = Math.max(3, 2 / fitScale);

  function yPos(index: number, total: number, topPad = 60): number {
    if (total <= 1) return SVG_H / 2;
    const usable = SVG_H - topPad * 2;
    return topPad + (index / (total - 1)) * usable;
  }

  $: advPositions = advList.map((adv, i) => ({
    id: adv,
    x: COL_ADV,
    y: yPos(i, advList.length),
    active: noThreatModel || userAdversaries.includes(adv as AdversaryType),
    selected: selectedAdversary === adv,
    lines: wrapLabel(ADVERSARY_LABELS[adv] ?? adv, COL_ADV - NODE_R - 12, 2, measure)
  }));

  $: itemPositions = baseItems.map((item: ChecklistItem, i: number) => ({
    id: item.id,
    x: COL_ITEM,
    y: yPos(i, Math.max(baseItems.length, 1)),
    impl: !!(implemented[item.id]),
    skipped: !!(skipped[item.id]),
    exposed: exposedItemIds.has(item.id),
    visible: displayItems.some((d: ChecklistItem) => d.id === item.id),
    title: item.title,
    lines: wrapLabel(item.title, LABEL_W, LABEL_LINES, measure),
    category: item.category,
    hovered: hoveredItem === item.id,
    chosen: selectedItem === item.id
  }));

  $: assetPositions = assetList.map((asset, i) => ({
    id: asset,
    x: COL_ASSET,
    y: yPos(i, Math.max(assetList.length, 1)),
    coverage: coveredAssets.get(asset) ?? { total: 0, covered: 0 },
    lines: wrapLabel(ASSET_LABELS[asset] ?? asset, SVG_W - COL_ASSET - RING_R - 16, 2, measure)
  }));

  interface Edge { x1: number; y1: number; x2: number; y2: number; kind: 'done' | 'who' | 'protect' | 'off'; opacity: number; a?: string; i: string; s?: string }

  const SWAY = 7;
  function threadPath(e: Edge, w: number): string {
    const c = (e.x2 - e.x1) * 0.55;
    return `M ${e.x1} ${e.y1} C ${e.x1 + c} ${e.y1 + w * SWAY}, ${e.x2 - c} ${e.y2 - w * SWAY}, ${e.x2} ${e.y2}`;
  }

  $: litItems = hoverAdv ? new Set(itemsByAdversary[hoverAdv] ?? [])
    : hoverAsset ? new Set(baseItems.filter((i: ChecklistItem) => ((i.assets_protected ?? []) as string[]).includes(hoverAsset as string)).map((i: ChecklistItem) => i.id))
    : hoveredItem ? new Set([hoveredItem])
    : null;
  function threadLit(e: Edge, lit: Set<string> | null, adv: string | null, asset: string | null): boolean {
    if (!lit || !lit.has(e.i)) return false;
    return e.s ? (!asset || e.s === asset) : (!adv || e.a === adv);
  }

  $: edges = (() => {
    const result: Edge[] = [];
    const focusAdv = selectedAdversary;
    const itemPos = new Map(itemPositions.map((p: typeof itemPositions[0]) => [p.id, p]));
    const assetPos = new Map(assetPositions.map((p: typeof assetPositions[0]) => [p.id, p]));

    for (const ap of advPositions) {
      if (focusAdv && ap.id !== focusAdv) continue;
      if (!ap.active && !focusAdv && !fullScreen) continue;
      const itemIds = itemsByAdversary[ap.id] ?? [];
      for (const iid of itemIds) {
        const ip = itemPos.get(iid);
        if (!ip) continue;
        const impl = ip.impl;
        const exposed = !impl && ap.active;
        result.push({
          x1: ap.x + NODE_R, y1: ap.y,
          x2: ip.x - ITEM_W / 2, y2: ip.y,
          kind: impl ? 'done' : exposed ? 'who' : 'off', a: ap.id, i: iid,
          opacity: ap.active ? (impl ? 0.45 : 0.25) : 0.08
        });
      }
    }

    for (const item of baseItems) {
      const ip = itemPos.get(item.id);
      if (!ip || !ip.visible) continue;
      for (const asset of (item.assets_protected ?? [])) {
        const asp = assetPos.get(asset);
        if (!asp) continue;
        result.push({
          x1: ip.x + ITEM_W / 2, y1: ip.y,
          x2: asp.x - RING_R, y2: asp.y,
          kind: ip.impl ? 'done' : 'protect', i: item.id, s: asset,
          opacity: ip.impl ? 0.4 : 0.2
        });
      }
    }
    return result;
  })();

  function openItem(itemId: string) {
    if (!itemMap.has(itemId)) return;
    if (!selectedItem) itemFocus = document.activeElement as HTMLElement | null;
    selectedItem = itemId;
    void tick().then(() => itemClose?.focus({ preventScroll: true }));
  }

  function closeItem() {
    const opener = itemFocus;
    selectedItem = null;
    itemFocus = null;
    void tick().then(() => opener?.focus({ preventScroll: true }));
  }

  function toggleAdversary(id: string) {
    selectedAdversary = selectedAdversary === id ? null : id;
  }

  $: selectedAdversaryHarms = selectedAdversary
    ? (ADVERSARY_HARMS[selectedAdversary as AdversaryType] ?? []).filter(h => userHarms.includes(h))
    : [];
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="https://spectra.fpszero.com/graph" />
</svelte:head>

<svelte:window on:keydown={handleKeydown} />

<div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">

  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
    <div>
      <h1 class="text-3xl font-bold text-white mb-1">{text(note, 'heading')}</h1>
      <p class="text-sm text-dim">
        {#if profileLoaded && userHarms.length > 0}
          {text(note, 'showing-tapped')}
        {:else if profileLoaded}
          {text(note, 'showing-everything')}
        {:else}
          {text(note, 'loading-setup')}
        {/if}
      </p>
    </div>
    <div class="flex items-center gap-3 flex-wrap">
      <button type="button"
        on:click={openFullScreen}
        class="m-pill">
        {text(note, 'full-screen')}
      </button>
      {#if selectedAdversary}
        <button type="button"
          on:click={() => selectedAdversary = null}
          class="m-pill">
          {text(note, 'clear-filter')}
        </button>
      {/if}
      <div class="hidden sm:flex items-center gap-2">
        <button type="button"
          on:click={() => { zoom = clampZoom(zoom * 0.7); }}
          class="m-pill m-pill-sq"
          title={text(note, 'zoom-out')}>−</button>
        <span class="text-sm font-semibold text-bright tabular-nums min-w-[3.25rem] text-center">{Math.round(zoom * 100)}%</span>
        <button type="button"
          on:click={() => { zoom = clampZoom(zoom * 1.3); }}
          class="m-pill m-pill-sq"
          title={text(note, 'zoom-in')}>+</button>
      </div>
      <button type="button"
        on:click={resetView}
        class="m-pill hidden sm:inline-flex"
        title={text(note, 'reset-title')}>
        {text(note, 'reset')}
      </button>
      <a href={goToList.href} class="btn-primary btn-sm">{goToList.text}</a>
    </div>
  </div>

  <p class="hidden sm:block text-sm text-body max-w-3xl mb-6">{ORIENTATION}</p>
  <p class="sm:hidden text-sm text-body mb-6">{text(note, 'orientation-list')}</p>

  {#if selectedAdversary && selectedAdversaryHarms.length > 0}
    <div class="panel px-4 py-3 mb-6 max-w-3xl">
      <p class="text-sm text-body">
        <span class="text-bright font-medium">{ADVERSARY_LABELS[selectedAdversary] ?? selectedAdversary}</span>
      </p>
      <p class="text-sm text-dim mt-1">
        {#each pieces(note, 'because-tapped', { harms: selectedAdversaryHarms.join(', ') }) as piece}{piece}{/each}
      </p>
    </div>
  {/if}

  {#if profileLoaded && displayItems.length > 0}
  <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 mb-6 max-w-md">
    <div class="panel p-3 text-center min-w-0">
      <p class="text-lg font-bold text-bright tabular-nums">{implementedCount}</p>
      <p class="text-sm text-dim break-words">{text(note, 'steps-done')}</p>
    </div>
    <div class="panel p-3 text-center min-w-0">
      <p class="text-lg font-bold text-bright tabular-nums">{gapCount}</p>
      <p class="text-sm text-dim break-words">{text(note, 'still-to-do')}</p>
    </div>
  </div>
  {/if}

  <div class="flex flex-wrap gap-x-4 gap-y-2 mb-2 text-sm">
    <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full inline-block border-2" style="border-color: rgb(var(--c-map-who)); background: rgb(var(--c-map-who) / 0.14)"></span>{text(note, 'column-who')}</span>
    <span class="flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-full inline-block bg-teal-dim border-2 border-teal"></span>{text(note, 'column-protect')}</span>
    <span class="flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm inline-block bg-teal border-2 border-teal"></span>{text(note, 'key-done')}</span>
    <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm inline-block bg-surface border-2 border-teal"></span>{text(note, 'key-to-do')}</span>
    <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm inline-block bg-surface border-2 border-muted"></span>{text(note, 'key-skipped')}</span>
  </div>
  <div class="hidden sm:flex flex-wrap gap-x-4 mb-4 text-sm text-muted">
    <span>{text(note, 'hint-filter')}</span>
    <span>{text(note, 'hint-zoom')}</span>
  </div>

  {#if !profileLoaded}
    <div class="panel p-16 text-center">
      <p class="text-dim text-sm">{text(note, 'loading-profile')}</p>
    </div>
  {:else if displayItems.length === 0}
    <div class="panel p-16 text-center">
      <p class="text-bright font-semibold mb-2">{text(note, 'no-items')}</p>
      <p class="text-sm text-body mb-4">
        {text(note, 'no-items-lead')}
      </p>
      <a href={goToList.href} class="btn-primary text-sm">{goToList.text}</a>
    </div>
  {:else}

  {#if fullScreen}
    <div class="fixed inset-0 z-[90] bg-void/80 backdrop-blur-sm"></div>
  {/if}

  {#if !fullScreen}
  <div class="sm:hidden space-y-4" data-map-list>
    {#each advList.filter(a => activeAdversaries.includes(a) && (!selectedAdversary || a === selectedAdversary)) as adv (adv)}
      {@const steps = myItems.filter(i => (itemsByAdversary[adv] ?? []).includes(i.id))}
      {#if steps.length}
      <section class="panel p-4">
        <h2 class="text-base font-bold text-bright flex items-center gap-3 min-w-0 break-words"><span class="m-who-dot" aria-hidden="true"></span>{ADVERSARY_LABELS[adv] ?? adv}</h2>
        <ul class="mt-2 m-list">
          {#each steps as s (s.id)}
            <li>
              <button type="button" on:click={() => openItem(s.id)}
                class="w-full min-h-[48px] text-left text-base py-1.5 flex items-center gap-3 {implemented[s.id] ? 'text-bright' : skipped[s.id] ? 'text-dim' : 'text-body'}">
                <span class="m-sbox {implemented[s.id] ? 'm-sbox-on' : skipped[s.id] ? 'm-sbox-off' : ''}" aria-hidden="true">{#if implemented[s.id]}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>{/if}</span>
                <span class="min-w-0 break-words">{s.title}</span>
              </button>
            </li>
          {/each}
        </ul>
      </section>
      {/if}
    {/each}
    <section class="panel p-4">
      <h2 class="text-base font-bold text-bright flex items-center gap-3"><span class="m-who-dot m-prot-dot" aria-hidden="true"></span>{text(note, 'column-protect')}</h2>
      <ul class="mt-2 m-list">
        {#each assetPositions as asp (asp.id)}
          <li class="py-2.5 text-base text-body">
            <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span class="font-semibold text-bright min-w-0 break-words">{ASSET_LABELS[asp.id] ?? asp.id}</span>
              <span class="tabular-nums text-dim flex-shrink-0">{fill(note, 'protect-count', { covered: asp.coverage.covered, total: asp.coverage.total })}</span>
            </div>
            <div class="m-bar" aria-hidden="true"><i style="width: {asp.coverage.total > 0 ? Math.round(100 * asp.coverage.covered / asp.coverage.total) : 0}%"></i></div>
          </li>
        {/each}
      </ul>
    </section>
  </div>
  {/if}

  <div
    bind:this={overlay}
    data-map
    role={fullScreen ? 'dialog' : undefined}
    aria-modal={fullScreen ? 'true' : undefined}
    aria-label={fullScreen ? text(note, 'full-screen-label') : undefined}
    tabindex={fullScreen ? -1 : undefined}
    class={fullScreen
      ? 'm-frame fixed inset-2 sm:inset-6 z-[100] flex flex-col bg-surface overflow-hidden focus:outline-none'
      : 'panel overflow-hidden hidden sm:block'}
  >
    {#if fullScreen}
      <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4
                  px-3 py-2 sm:px-4 sm:py-3 border-b border-b-[3px] border-line flex-shrink-0">
        <p class="text-sm text-dim leading-tight sm:leading-5 sm:max-w-2xl">{ORIENTATION}</p>
        <div class="flex flex-nowrap items-center justify-between sm:justify-end
                    gap-1.5 sm:flex-wrap sm:gap-2 w-full sm:w-auto
                    flex-shrink-0 order-first sm:order-last">
          <div class="flex items-center gap-1 sm:gap-2">
            <button type="button"
              on:click={() => { zoom = clampZoom(zoom * 0.7); }}
              class="m-pill m-pill-sq"
              title={text(note, 'zoom-out')}>−</button>
            <span class="text-sm font-semibold text-bright tabular-nums whitespace-nowrap min-w-[2.75rem] text-center">{Math.round(zoom * 100)}%</span>
            <button type="button"
              on:click={() => { zoom = clampZoom(zoom * 1.3); }}
              class="m-pill m-pill-sq"
              title={text(note, 'zoom-in')}>+</button>
          </div>
          <button type="button" on:click={resetView}
            class="m-pill whitespace-nowrap">
            {text(note, 'reset')}
          </button>
          <button type="button" on:click={closeFullScreen}
            class="m-pill whitespace-nowrap">
            {text(note, 'exit-full-screen')}
          </button>
        </div>
      </div>
    {/if}

    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <div
      use:measured
      class="select-none {fullScreen ? 'flex-1 min-h-0 overflow-hidden' : 'overflow-x-auto'}"
      style="cursor: {isPanning ? 'grabbing' : 'grab'}; touch-action: {fullScreen ? 'none' : 'auto'}"
      on:wheel|preventDefault={handleSvgWheel}
      on:pointerdown={handlePointerDown}
      on:pointermove={handlePointerMove}
      on:pointerup={handlePointerUp}
      on:pointercancel={handlePointerUp}
    >
      <svg
        viewBox="0 0 {SVG_W} {viewH}"
        preserveAspectRatio="xMidYMid meet"
        role="group"
        aria-label={text(note, 'drawing-label')}
        class={fullScreen ? 'w-full h-full' : 'block w-full min-w-[600px] max-w-[960px] mx-auto'}
        style={fullScreen ? '' : `aspect-ratio: ${SVG_W} / ${SVG_H}`}
      >
        <g transform="translate({panX},{panY}) scale({zoom})">
        {#each [[COL_ADV, 'column-who'], [COL_ITEM, 'column-steps'], [COL_ASSET, 'column-protect']] as [hx, hk]}
          {@const hl = text(note, String(hk))}
          <g class="m-head-wrap">
            <rect x={Number(hx) - headW(hl) / 2} y="4" width={headW(hl)} height="26" rx="6" class="m-head-box" stroke-width="2" />
            <text x={hx} y="22" text-anchor="middle" class="m-head" font-size={LABEL_SIZE} font-weight="700">{hl}</text>
          </g>
        {/each}

        {#each edges as edge, ei}
          {@const lit = threadLit(edge, litItems, hoverAdv, hoverAsset)}
          <path
            d={threadPath(edge, 0)}
            class="m-edge m-edge-{edge.kind} {lit ? 'm-edge-lit' : ''}"
            stroke-width={lit ? 3 : 1.5}
            opacity={lit ? 0.95 : litItems ? 0.05 : edge.opacity}
          >{#if sway && lit}<animate attributeName="d" dur="{9 + (ei % 5)}s" begin="-{((ei * 0.73) % 9).toFixed(2)}s"
              repeatCount="indefinite" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1"
              keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
              values="{threadPath(edge, 0)};{threadPath(edge, 1)};{threadPath(edge, 0)};{threadPath(edge, -1)};{threadPath(edge, 0)}"/>{/if}</path>
        {/each}

        {#each advPositions as ap}
          <g
            class="cursor-pointer"
            on:click={() => toggleAdversary(ap.id)}
            on:mouseenter={() => hoverAdv = ap.id}
            on:mouseleave={() => hoverAdv = null}
            on:focus={() => hoverAdv = ap.id}
            on:blur={() => hoverAdv = null}
            role="button"
            tabindex="0"
            aria-pressed={ap.selected}
            aria-label={fill(note, 'node-who', { name: ADVERSARY_LABELS[ap.id] ?? ap.id, state: ap.active ? text(note, 'in-setup') : text(note, 'not-in-setup') })}
            on:keydown={(e) => activate(e, () => toggleAdversary(ap.id))}
          >
            <circle
              cx={ap.x} cy={ap.y} r={NODE_R}
              class={ap.selected ? 'm-node-chosen' : ap.active ? 'm-node-who' : 'm-node-off'}
              stroke-width="3"
            />
            <text
              x={ap.x - NODE_R - 8} y={ap.lines.length > 1 ? ap.y - LABEL_LEAD / 2 + 4.5 : ap.y + 4.5}
              text-anchor="end"
              class={ap.active ? 'm-label-yours' : 'm-label-off'}
              font-size={LABEL_SIZE}
              font-weight={ap.selected ? 600 : 400}
            >{#each ap.lines as line, li}<tspan x={ap.x - NODE_R - 8} dy={li === 0 ? 0 : LABEL_LEAD}>{line}</tspan>{/each}</text>
          </g>
        {/each}

        {#each itemPositions as ip}
          <g
            class="cursor-pointer"
            on:click={() => ip.visible && openItem(ip.id)}
            on:mouseenter={() => ip.visible && (hoveredItem = ip.id)}
            on:mouseleave={() => hoveredItem = null}
            role="button"
            tabindex={ip.visible ? 0 : -1}
            aria-hidden={ip.visible ? undefined : 'true'}
            aria-label={fill(note, 'node-step', { name: ip.title, state: ip.impl ? text(note, 'step-implemented') : ip.skipped ? text(note, 'step-skipped') : text(note, 'step-not-done') })}
            on:keydown={(e) => activate(e, () => ip.visible && openItem(ip.id))}
            opacity={!ip.visible ? 0.1 : litItems && !litItems.has(ip.id) ? 0.35 : 1}
            style="pointer-events: {ip.visible ? 'auto' : 'none'}"
          >
            <rect x={ip.x - ITEM_W / 2 + 3} y={ip.y - ITEM_H / 2 + 3} width={ITEM_W} height={ITEM_H} rx="8" class="m-step-shadow" />
            <rect
              x={ip.x - ITEM_W / 2} y={ip.y - ITEM_H / 2}
              width={ITEM_W} height={ITEM_H}
              rx="8"
              class={ip.impl ? 'm-step-done' : ip.exposed ? 'm-step-open' : 'm-step-off'}
              data-hot={ip.hovered || ip.chosen ? '' : null}
              stroke-width={ip.chosen ? 3.5 : 2.5}
              opacity={ip.skipped ? 0.45 : 1}
            />
            <rect x={ip.x - ITEM_W / 2 + 14} y={ip.y - BOX / 2} width={BOX} height={BOX} rx="5"
              class={ip.impl ? 'm-box-done' : ip.skipped || !ip.exposed ? 'm-box-off' : 'm-box-open'} stroke-width="2.5" />
            {#if ip.impl}
              <path d="M {ip.x - ITEM_W / 2 + 14 + 5.5} {ip.y + 0.5} l 4 4 l 7 -8" class="m-tick" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            {/if}
            <text
              x={ip.x - ITEM_W / 2 + TEXT_X}
              y={ip.lines.length > 1 ? ip.y - LABEL_LEAD / 2 + 4.5 : ip.y + 4.5}
              class={ip.impl ? 'm-label-done' : ip.exposed || ip.hovered || ip.chosen ? 'm-label-yours' : 'm-label-off'}
              font-size={LABEL_SIZE}
              font-weight={ip.chosen ? 600 : 400}
            >
              {#each ip.lines as line, li}
                <tspan x={ip.x - ITEM_W / 2 + TEXT_X} dy={li === 0 ? 0 : LABEL_LEAD}>{line}</tspan>
              {/each}
            </text>
          </g>
        {/each}

        {#each assetPositions as asp}
          {@const pct = asp.coverage.total > 0 ? asp.coverage.covered / asp.coverage.total : 0}
          <g role="group" aria-label={fill(note, 'node-protect', { name: ASSET_LABELS[asp.id] ?? asp.id, covered: asp.coverage.covered, total: asp.coverage.total })}
            on:mouseenter={() => hoverAsset = asp.id} on:mouseleave={() => hoverAsset = null}
            on:focus={() => hoverAsset = asp.id} on:blur={() => hoverAsset = null}>
            <circle
              cx={asp.x} cy={asp.y} r={RING_R}
              class={pct >= 1 ? 'm-node-done' : 'm-node-protect'}
              stroke-width="3"
            />
            {#if pct > 0}
              <circle
                cx={asp.x} cy={asp.y} r={RING_R - 5}
                fill="none"
                class="m-arc"
                stroke-width="4"
                stroke-dasharray="{2 * Math.PI * (RING_R - 5) * pct} {2 * Math.PI * (RING_R - 5) * (1 - pct) + 0.01}"
                stroke-dashoffset="{2 * Math.PI * (RING_R - 5) * 0.25}"
              />
            {/if}
            <text
              x={asp.x + RING_R + 10} y={asp.lines.length > 1 ? asp.y - LABEL_LEAD / 2 + 4.5 : asp.y + 4.5}
              class="m-label-yours"
              font-size={LABEL_SIZE}
            >{#each asp.lines as line, li}<tspan x={asp.x + RING_R + 10} dy={li === 0 ? 0 : LABEL_LEAD}>{line}</tspan>{/each}</text>
            <text
              x={asp.x} y={asp.y + 4.5}
              text-anchor="middle"
              class="m-label-yours m-count tabular-nums"
              font-size={LABEL_SIZE}
              font-weight="700"
            >{asp.coverage.covered}/{asp.coverage.total}</text>
          </g>
        {/each}
        </g>
      </svg>
    </div>
  </div>

  {/if}

  {#if profileLoaded && userAdversaries.length > 0 && !fullScreen}
  <div class="mt-4 flex flex-wrap gap-2">
    <span class="label-mono flex-shrink-0 self-center">{text(note, 'filter')}</span>
    {#each userAdversaries as adv}
      <button type="button"
        on:click={() => toggleAdversary(adv)}
        class="m-pill {selectedAdversary === adv ? 'm-pill-on' : ''}" aria-pressed={selectedAdversary === adv}>
        {ADVERSARY_LABELS[adv] ?? adv}
      </button>
    {/each}
  </div>
  {/if}

  <p class="text-sm text-muted mt-6 text-center">
    {`${text(note, 'footer')} `}<a href={goToList.href} class="text-dim hover:text-body underline transition-colors">{goToList.text}</a>
  </p>
</div>

{#if selectedItemFull}
  <button type="button" class="fixed inset-0 bg-void/60 z-[105]"
    on:click={closeItem} aria-label={text(note, 'close-item')} tabindex="-1"></button>

  <div
    bind:this={itemPanel}
    role="dialog" aria-modal="true" aria-label={selectedItemFull.title}
    class="fixed top-0 right-0 h-full w-full max-w-sm bg-surface border-l-[3px] border-line
           z-[110] overflow-y-auto shadow-2xl sidebar-scroll"
  >
    <div class="flex items-start justify-between gap-3 px-5 py-4 border-b border-border">
      <div class="flex items-center gap-2 min-w-0">
        <span class="text-xs text-dim truncate">
          {categoryLabel(selectedItemFull.category)}
        </span>
      </div>
      <button type="button" bind:this={itemClose} on:click={closeItem}
        class="w-11 h-11 -mr-3 -mt-3 flex items-center justify-center text-dim hover:text-body
               transition-colors text-lg leading-none flex-shrink-0" aria-label={text(note, 'close-item')}>✕</button>
    </div>

    <div class="px-5 py-5 space-y-4">
      <h2 class="text-base font-semibold text-white leading-snug break-words">{selectedItemFull.title}</h2>

      {#if selectedItemFull.description}
        <p class="text-sm text-body leading-relaxed break-words">{leadSentence(selectedItemFull)}</p>
      {/if}

      {#if implemented[selectedItemFull.id]}
        <div class="flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0"></span>
          <span class="text-sm text-teal-light">{text(note, 'implemented')}</span>
        </div>
      {:else if skipped[selectedItemFull.id]}
        <div class="flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-border flex-shrink-0"></span>
          <span class="text-sm text-dim">{text(note, 'skipped')}</span>
        </div>
      {:else}
        <div class="flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0"></span>
          <span class="text-sm text-teal-light">{text(note, 'not-yet-done')}</span>
        </div>
      {/if}

      {#if selectedItemFull.maturity_level === 1}
        <div class="text-sm text-muted">{text(note, 'essential')}</div>
      {/if}

      <a href="/audit?highlight={selectedItemFull.id}" class="btn-primary text-sm">
        {text(note, 'open-in-audit')}
      </a>
    </div>
  </div>
{/if}

<style>
  :global([data-map] svg text) { font-family: 'Atkinson Hyperlegible Next', system-ui, sans-serif; }
  :global([data-map] .m-head) { fill: rgb(var(--c-iris-ink)); }
  :global([data-map] .m-head-wrap) { background-color: rgb(var(--c-sun)); }
  :global([data-map] .m-head-box) { fill: rgb(var(--c-sun)); stroke: rgb(var(--c-line)); }
  :global([data-map] .m-label-yours) { fill: rgb(var(--c-bright)); }
  :global([data-map] .m-label-done) { fill: rgb(var(--c-body)); }
  :global([data-map] .m-label-off) { fill: rgb(var(--c-dim)); }

  :global([data-map] .m-edge) { fill: none; transition: opacity 200ms ease, stroke-width 200ms ease; }
  @media (prefers-reduced-motion: reduce) {
    :global([data-map] .m-edge) { transition: none; }
  }
  :global([data-map] .m-edge-done) { stroke: rgb(var(--c-viz)); }
  :global([data-map] .m-edge-who) { stroke: rgb(var(--c-map-who)); }
  :global([data-map] .m-edge-protect) { stroke: rgb(var(--c-viz)); }
  :global([data-map] .m-node-who) { fill: rgb(var(--c-map-who) / 0.18); stroke: rgb(var(--c-map-who)); }
  :global([data-map] .m-node-protect) { fill: rgb(var(--c-surface)); stroke: rgb(var(--c-line)); }
  :global([data-map] .m-edge-off) { stroke: rgb(var(--c-muted)); }

  :global([data-map] .m-step-shadow) { fill: rgb(var(--c-hard)); }
  :global([data-map] .m-node-done) { fill: rgb(var(--c-teal-dim)); stroke: rgb(var(--c-line)); }
  :global([data-map] .m-step-done) { fill: rgb(var(--c-teal-dim)); stroke: rgb(var(--c-line)); }
  :global([data-map] .m-node-chosen) { fill: rgb(var(--c-sun) / 0.5); stroke: rgb(var(--c-line)); }
  :global([data-map] .m-step-open) { fill: rgb(var(--c-surface)); stroke: rgb(var(--c-line)); }
  :global([data-map] .m-node-off),
  :global([data-map] .m-step-off) { fill: rgb(var(--c-surface)); stroke: rgb(var(--c-dim)); stroke-dasharray: 6 4; }
  :global([data-map] rect[data-hot]) { fill: rgb(var(--c-sun) / 0.25); }

  :global([data-map] .m-box-done) { fill: rgb(var(--c-teal)); stroke: rgb(var(--c-line)); }
  :global([data-map] .m-box-open) { fill: rgb(var(--c-surface)); stroke: rgb(var(--c-line)); }
  :global([data-map] .m-box-off) { fill: rgb(var(--c-surface)); stroke: rgb(var(--c-dim)); stroke-dasharray: 3 3; }
  :global([data-map] .m-tick) { stroke: rgb(var(--c-accent-ink)); }
  :global([data-map] .m-arc) { stroke: rgb(var(--c-teal)); }
  :global([data-map] g[role='button']:focus-visible rect:not(.m-step-shadow):not([class^='m-box']),
          [data-map] g[role='button']:focus-visible circle) { stroke: rgb(var(--c-teal)); stroke-width: 4; }

  .m-pill {
    display: inline-flex; align-items: center; justify-content: center; gap: 0.375rem;
    min-height: 44px; min-width: 44px; padding: 0 14px;
    border: 2.5px solid rgb(var(--c-line)); border-radius: 999px;
    background: rgb(var(--c-surface)); color: rgb(var(--c-bright));
    font-size: 0.9375rem; font-weight: 600; line-height: 1.2;
    box-shadow: 2px 2px 0 rgb(var(--c-hard));
    transition: transform var(--dur-1, 120ms) ease, box-shadow var(--dur-1, 120ms) ease;
  }
  .m-pill:hover { transform: translate(-1px, -1px); box-shadow: 3px 3px 0 rgb(var(--c-hard)); }
  .m-pill:active { transform: translate(1px, 1px); box-shadow: 1px 1px 0 rgb(var(--c-hard)); }
  .m-pill.hidden { display: none; }
  @media (min-width: 640px) { .m-pill.hidden { display: inline-flex; } }
  .m-pill-sq { padding: 0; font-size: 1.25rem; }
  .m-pill-on { background: rgb(var(--c-sun)); color: rgb(var(--c-iris-ink)); }
  @media (max-width: 639.98px) {
    .m-pill { min-height: 48px; padding: 0 12px; font-size: 1rem; }
    .m-pill-sq { min-width: 48px; padding: 0; font-size: 1.125rem; }
    .m-frame .m-pill { padding: 0 8px; font-size: 14px; }
    .m-frame .m-pill-sq { min-width: 44px; padding: 0; font-size: 18px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .m-pill { transition: none; }
    .m-pill:hover, .m-pill:active { transform: none; }
  }
  .m-frame {
    border: 3px solid rgb(var(--c-line));
    border-radius: 12px 16px 14px 18px / 16px 12px 18px 14px;
    box-shadow: 5px 5px 0 rgb(var(--c-hard));
  }

  .m-who-dot {
    flex: none; width: 34px; height: 34px; border-radius: 50%;
    border: 3px solid rgb(var(--c-map-who)); background: rgb(var(--c-map-who) / 0.18);
  }
  .m-prot-dot { border-color: rgb(var(--c-teal)); background: rgb(var(--c-teal-dim)); }
  .m-list { list-style: none; margin: 0; padding: 0; }
  .m-list > li + li { border-top: 2px dashed rgb(var(--c-muted)); }
  .m-sbox {
    flex: none; width: 28px; height: 28px; display: grid; place-items: center;
    border: 2.5px solid rgb(var(--c-line)); border-radius: 6px; background: rgb(var(--c-surface));
  }
  .m-sbox-on { background: rgb(var(--c-teal)); color: rgb(var(--c-accent-ink)); }
  .m-sbox-off { border-style: dashed; border-color: rgb(var(--c-dim)); }
  .m-bar {
    height: 10px; margin-top: 6px; overflow: hidden; border-radius: 5px;
    border: 2px solid rgb(var(--c-line)); background: rgb(var(--c-surface));
  }
  .m-bar > i { display: block; height: 100%; background: rgb(var(--c-teal)); }
</style>
