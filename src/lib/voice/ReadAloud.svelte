<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import note from '#spectra-wiki/page/voice';
  import { text } from '$lib/wiki/page.js';
  import { clipFor } from './clips.js';
  import { irisVoiceOn } from './irisVoice.js';

  export let parts: string[] = [];

  let mounted = false;
  let saidKey = '';
  let run = 0;
  let audio: HTMLAudioElement | null = null;

  $: line = parts.join(' ');
  $: clipped = parts.length > 0 && parts.every(part => clipFor(part) !== null);
  $: label = $irisVoiceOn ? text(note, 'stop-button') : text(note, 'listen-button');
  const keyOf = (list: string[]) => list.join('\u0000');

  onMount(() => { mounted = true; });

  $: if (mounted && $irisVoiceOn && line && keyOf(parts) !== saidKey) {
    saidKey = keyOf(parts);
    void say(parts);
  }

  onDestroy(() => { saidKey = ''; halt(); });

  function halt() {
    run++;
    if (audio) { audio.pause(); audio.onended = null; audio.onerror = null; }
  }

  function play(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const el = audio ?? (audio = new Audio());
      el.onended = () => resolve();
      el.onerror = () => reject(new Error(`could not play ${url}`));
      el.src = url;
      const started = el.play();
      if (started?.catch) started.catch(reject);
    });
  }

  async function say(list: string[]) {
    const id = ++run;
    const urls = list.map(clipFor);
    try {
      for (const url of urls) {
        if (url === null) throw new Error('no recording');
        await play(url);
        if (id !== run) return;
      }
      return;
    } catch {
      if (id !== run) return;
      irisVoiceOn.set(false);
      saidKey = '';
    }
  }

  function toggle() {
    if ($irisVoiceOn) { irisVoiceOn.set(false); saidKey = ''; halt(); return; }
    irisVoiceOn.set(true);
  }
</script>

{#if clipped}
  <span class="read-aloud" data-read-aloud>
    <button
      type="button"
      class="btn-ghost read-btn"
      aria-pressed={$irisVoiceOn}
      aria-label={label}
      title={label}
      on:click={toggle}
    >
      <svg class="read-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M11.2 5.2 6.7 8.6H4.2v6.8h2.5l4.5 3.4V5.2Z" />
        {#if $irisVoiceOn}
          <path d="M14.2 9.4a3.2 3.2 0 0 1 0 5.2" />
          <path d="M17 6.9a7 7 0 0 1 0 10.2" />
        {/if}
      </svg>
    </button>
  </span>
{/if}

<style>
  .read-aloud { float: right; display: block; margin: 0 0 0.25rem 0.5rem; }
  .read-btn {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.75rem;
    height: 2.75rem;
    min-height: 2.75rem;
    padding: 0;
    border-radius: 50%;
  }
  .read-btn:focus-visible { outline: 3px solid currentColor; outline-offset: 2px; }
  .read-icon {
    display: block;
    width: 1.5rem;
    height: 1.5rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  @media (max-width: 639.98px) {
    .read-btn { width: 3rem; height: 3rem; min-height: 3rem; }
  }
</style>
