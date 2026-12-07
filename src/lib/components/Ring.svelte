<script lang="ts">
  export let pose: 'point' | 'cheer' = 'point';
  export let size = 64;
</script>

<svg class="mascot" data-drawing width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
  {#if pose === 'cheer'}
    <path class="limb" d="M22 44q-12-10-12-26"/><path class="limb" d="M78 44q12-10 12-26"/>
    <path class="limb" d="M6 10l3 5M14 6l1 6M94 10l-3 5M86 6l-1 6"/>
  {:else}
    <path class="limb" d="M22 62q-10 6-12 16"/><path class="limb" d="M80 52h16M90 46l6 6-6 6"/>
  {/if}
  <path class="r1" d="M50 20a30 30 0 0 0 0 60"/>
  <path class="r1 fill" d="M50 20a30 30 0 0 1 0 60"/>
  <path class="r2" d="M50 20a30 30 0 0 1 0 60"/>
  <ellipse class="eye" cx="42" cy="46" rx="3.6" ry={pose === 'cheer' ? 2 : 4.4}/>
  <ellipse class="eye" cx="58" cy="46" rx="3.6" ry={pose === 'cheer' ? 2 : 4.4}/>
  <path class="limb" d="M42 58q8 9 16 0"/>
</svg>

<style>
  .mascot { flex: none; }
  .r1 { stroke: rgb(var(--c-teal)); stroke-width: 7; fill: rgb(var(--c-surface)); stroke-linecap: round; }
  .fill { stroke: none; }
  .r2 { stroke: rgb(var(--c-teal)); stroke-width: 7; fill: none; stroke-linecap: round; stroke-dasharray: 1 10; }
  .limb { stroke: rgb(var(--c-line)); stroke-width: 4; stroke-linecap: round; fill: none; }
  .eye { fill: rgb(var(--c-line)); }
  @media (prefers-reduced-motion: no-preference) {
    .mascot { animation: bob 3.2s ease-in-out infinite; }
    @keyframes bob { 50% { transform: translateY(-3px) rotate(2deg); } }
  }
</style>
