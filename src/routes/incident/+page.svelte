<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { goto, pushState } from '$app/navigation';
  import { page } from '$app/stores';
  import type { PageData } from './$types.js';
  import type { ContentGraph } from '$lib/types.js';
  import { loadProfile } from '$lib/engine/store.js';
  import { deserializeGraph } from '$lib/content/deserialize.js';
  import IncidentView from '$lib/components/audit/IncidentView.svelte';
  import note from '#spectra-wiki/page/incident';
  import { text } from '$lib/wiki/page.js';
  import { INCIDENT_PLAYBOOKS } from '$lib/audit/playbooks.js';

  export let data: PageData;

  $: incidentScenario = $page.state.guide ?? null;
  const openGuide = (id: string) => pushState('', { guide: id });
  const closeGuide = () => history.back();

  let shown: string | null = null;
  async function settle(now: string | null, was: string | null) {
    await tick();
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = now
      ? document.querySelector<HTMLElement>('main h1')
      : document.querySelectorAll<HTMLElement>('main .grid > button')[
          Math.max(0, INCIDENT_PLAYBOOKS.findIndex((p) => p.id === was))
        ];
    if (!target) return;
    if (now) target.tabIndex = -1;
    const header = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
    target.style.scrollMarginTop = `${header + 12}px`;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: now ? 'start' : 'center', behavior: still ? 'auto' : 'smooth' });
  }
  $: if (incidentScenario !== shown) {
    const was = shown;
    shown = incidentScenario;
    if (typeof document !== 'undefined' && (was !== null || incidentScenario !== null)) void settle(incidentScenario, was);
  }

  let implemented: Record<string, boolean> = {};

  $: graph = deserializeGraph(data.graph);

  onMount(async () => {
    const profile = await loadProfile();
    implemented = profile?.implemented ?? {};
  });

  function toItem(id: string) {
    void goto(`/audit?highlight=${encodeURIComponent(id)}`);
  }

  const title = text(note, 'title');
  const description = text(note, 'description');

  function toChecklist() {
    void goto('/audit');
  }
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="https://spectra.fpszero.com/incident" />
</svelte:head>

<IncidentView
  {incidentScenario}
  {graph}
  {implemented}
  onOpenGuide={openGuide}
  onCloseGuide={closeGuide}
  onContinue={toChecklist}
  onScrollToItem={toItem}
  onToChecklist={toChecklist} />
