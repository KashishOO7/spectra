<script lang="ts">
  import type { Line } from './scene.js';
  import { safeHref } from '$lib/audit/helpers.js';
  export let line: Line;
</script>

{#each line as p}{#if p.kind === 'strong'}<strong>{p.value}</strong>{:else if p.kind === 'link'}<a href={safeHref(p.href)} class="link-inline">{p.value}</a>{:else}{p.value}{/if}{/each}
