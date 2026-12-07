<script lang="ts">
  import { createEventDispatcher, onMount } from 'svelte';

  export let name: string;
  export let alt = '';
  export let width = 1040;
  export let height = 520;
  export let eager = false;
  export let square = false;

  const dispatch = createEventDispatcher<{ missing: string }>();
  let img: HTMLImageElement;
  let missing = false;

  function fail() { missing = true; dispatch('missing', name); }
  onMount(() => { if (img?.complete && img.naturalWidth === 0) fail(); });
</script>

<picture>
  {#if square}<source media="(max-width: 899.98px)" srcset="/comic/{name}-square.svg" />{/if}
  <img bind:this={img} data-drawing src="/comic/{name}.svg" {alt} {width} {height}
    loading={eager ? 'eager' : 'lazy'} decoding="async" hidden={missing}
    aria-hidden={alt ? undefined : 'true'} on:error={fail} />
</picture>

<style>
  picture { display: contents; }
  img {
    display: block;
    width: var(--pic-w, 100%);
    height: var(--pic-h, auto);
    max-width: 100%;
    max-height: var(--pic-max, 50dvh);
    object-fit: contain;
    margin: 0 auto;
  }
  img[hidden] { display: none; }
</style>
