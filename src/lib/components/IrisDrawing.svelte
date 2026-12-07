<script lang="ts">
  import { onMount, afterUpdate } from 'svelte';
  import { still, T_POP } from '$lib/comic/motion.js';

  type Mood = 'hello' | 'point' | 'think' | 'found' | 'nice' | 'uhoh' | 'cheer';
  type Eyes = 'open' | 'wide' | 'small' | 'happy' | 'wink';
  type Mouth = 'open' | 'smile' | 'flat' | 'o' | 'wave' | 'grin';
  type Pose = {
    arms: string[];
    wave?: string;
    front?: string;
    ends: Array<[number, number]>;
    eyes: Eyes;
    mouth: Mouth;
    gaze: [number, number];
    brow?: string;
    spark?: string;
  };
  type Eye = {
    closed: boolean;
    lid: string;
    cx: number;
    cy: number;
    rx: number;
    ry: number;
    glintX: number;
    glintY: number;
    lashes: string;
    lashEnd: string;
  };

  export let mood: Mood = 'hello';
  export let size = 64;

  const EYE = { L: [42, 46] as [number, number], R: [58, 46] as [number, number] };
  const POSES: Record<Mood, Pose> = {
    hello: { arms: ['M22 62q-10 6-12 16'], wave: 'M78 54q12-6 13-22', ends: [[10, 78], [91, 32]], eyes: 'open', mouth: 'open', gaze: [0, 0] },
    point: { arms: ['M22 62q-10 6-12 16', 'M80 52h16', 'M90 46l6 6-6 6'], ends: [[10, 78]], eyes: 'open', mouth: 'smile', gaze: [2.2, 0] },
    think: { arms: ['M78 62q10 6 12 16'], front: 'M21 68q10 9 23 1', ends: [[44, 69], [90, 78]], eyes: 'open', mouth: 'flat', gaze: [-1.5, -2.5], brow: 'M55 32q4-3 8 0' },
    found: { arms: ['M22 52q-10-4-14-12', 'M78 52q10-4 14-12'], ends: [[8, 40], [92, 40]], eyes: 'wide', mouth: 'o', gaze: [0, 0], spark: 'M6 30l6 4M10 20l4 6M94 30l-6 4M90 20l-4 6' },
    nice: { arms: ['M22 62q-10 6-12 16', 'M80 62v-10', 'M76 52h8l2-6'], ends: [[10, 78]], eyes: 'wink', mouth: 'smile', gaze: [0, 0] },
    uhoh: { arms: ['M25 64q-5 8 1 14', 'M75 64q5 8-1 14'], ends: [[26, 78], [74, 78]], eyes: 'small', mouth: 'wave', gaze: [0, 1], brow: 'M35 34q4-1 8-4M65 34q-4-1-8-4' },
    cheer: { arms: ['M22 44q-12-10-12-26', 'M78 44q12-10 12-26'], ends: [[10, 18], [90, 18]], eyes: 'happy', mouth: 'grin', gaze: [0, 0], spark: 'M4 8l3 5M13 3l1 6M96 8l-3 5M87 3l-1 6' }
  };

  function eyesFor(kind: Eyes, gaze: [number, number]): Eye[] {
    const [gx, gy] = gaze;
    return (['L', 'R'] as const).map(side => {
      const [x, y] = EYE[side];
      const edge = side === 'L' ? -1 : 1;
      const closed = kind === 'happy' || (kind === 'wink' && side === 'R');
      if (closed) {
        return {
          closed: true,
          lid: `M${x - 4} ${y + 1}q4-5 8 0`,
          cx: 0, cy: 0, rx: 0, ry: 0, glintX: 0, glintY: 0, lashes: '',
          lashEnd: `M${x + edge * 4} ${y + 1}l${edge * 2.6} -2.2`
        };
      }
      const rx = kind === 'wide' ? 4.6 : kind === 'small' ? 3.2 : 3.8;
      const ry = kind === 'wide' ? 4.8 : kind === 'small' ? 3.8 : 4.6;
      const lx = x + edge * 3.4, ly = y - 3.6;
      return {
        closed: false,
        lid: '',
        cx: x + gx, cy: y + gy, rx, ry,
        glintX: x + gx - 1.2, glintY: y + gy - 1.8,
        lashes: `M${lx} ${ly}l${edge * 3} -3M${lx - edge * 2.4} ${ly - 1.2}l${edge * 1.6} -3.4`,
        lashEnd: ''
      };
    });
  }

  let svg: SVGSVGElement;
  let shown: Mood = mood;
  $: p = POSES[mood];
  $: eyeList = eyesFor(p.eyes, p.gaze);
  $: handList = p.ends.filter(([x]) => !(p.wave && x === 91));

  afterUpdate(() => {
    if (mood === shown) return;
    shown = mood;
    if (still()) return;
    const squash = svg?.querySelector('.squash') as SVGGElement | null;
    squash?.animate([
      { transform: 'scale(1.09,.9)' },
      { transform: 'scale(.93,1.09)', offset: .45 },
      { transform: 'scale(1.02,.98)', offset: .75 },
      { transform: 'scale(1,1)' }
    ], { duration: T_POP, easing: 'cubic-bezier(.2,.8,.3,1)' });
  });

  onMount(() => {
    if (still()) return;
    const breathe = svg?.querySelector('.breathe') as SVGGElement | null;
    breathe?.animate([
      { transform: 'translateY(0) scale(1,1)' },
      { transform: 'translateY(-2.5px) scale(.99,1.025)' },
      { transform: 'translateY(0) scale(1,1)' }
    ], { duration: 3200, iterations: Infinity, easing: 'ease-in-out' });
  });
</script>

<svg bind:this={svg} class="iris-art" width={size} height={size} viewBox="0 0 100 100"
     aria-hidden="true" data-drawing>
  <g class="breathe"><g class="squash"><g class="art">
    {#each p.arms as d}<path class="ink" d={d} />{/each}
    {#if p.wave}
      <g class="wave"><path class="ink" d={p.wave} /><circle class="hand" cx="91" cy="31" r="4.2" /></g>
    {/if}
    <path class="r1" d="M50 20a30 30 0 0 0 0 60" />
    <path class="r1 fill" d="M50 20a30 30 0 0 1 0 60" />
    <path class="r2" d="M50 20a30 30 0 0 1 0 60" />
    <g class="curlg"><path class="curl" d="M48 18c-3-9 6-15 12-10c4 4-1 9-5 6" /></g>
    <ellipse class="cheek" cx="34.5" cy="55" rx="4.4" ry="2.7" />
    <ellipse class="cheek" cx="65.5" cy="55" rx="4.4" ry="2.7" />
    {#if p.front}<path class="ink" d={p.front} />{/if}
    {#each handList as [x, y]}<circle class="hand" cx={x} cy={y} r="4.2" />{/each}
    {#if p.brow}<path class="thin brow" d={p.brow} />{/if}
    <g class="eyes">
      {#each eyeList as e}
        {#if e.closed}
          <path class="ink" d={e.lid} />
          <path class="thin" d={e.lashEnd} />
        {:else}
          <ellipse class="solid" cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} />
          <circle class="glint" cx={e.glintX} cy={e.glintY} r="1.1" />
          <path class="thin" d={e.lashes} />
        {/if}
      {/each}
    </g>
    <g class="mouth">
      {#if p.mouth === 'open'}<path class="solid" d="M42 57q8 11 16 0q-8 3-16 0z" />
      {:else if p.mouth === 'smile'}<path class="ink" d="M42 58q8 9 16 0" />
      {:else if p.mouth === 'flat'}<path class="ink" d="M45 61h10" />
      {:else if p.mouth === 'o'}<ellipse class="ink" cx="50" cy="61" rx="3.6" ry="4.6" />
      {:else if p.mouth === 'wave'}<path class="ink" d="M42 62q4-4 8 0t8 0" />
      {:else}<path class="solid" d="M40 56q10 14 20 0q-10 4-20 0z" />{/if}
    </g>
    {#if p.spark}<path class="spark" d={p.spark} />{/if}
  </g></g></g>
</svg>

<style>
  .iris-art { display: block; overflow: visible; }
  .breathe, .squash, .art { transform-box: fill-box; }
  .breathe { transform-origin: 50% 100%; }
  .squash { transform-origin: 50% 100%; }
  .eyes { transform-origin: 50% 50%; }
  .mouth { transform-origin: 50% 30%; }
  .curlg { transform-origin: 50% 100%; }

  .iris-art :global(.r1) { stroke: rgb(var(--c-iris-teal)); stroke-width: 7; fill: rgb(var(--c-iris-fill)); stroke-linecap: round; }
  .iris-art :global(.r1.fill) { stroke: none; }
  .iris-art :global(.r2) { stroke: rgb(var(--c-iris-teal)); stroke-width: 7; fill: none; stroke-linecap: round; stroke-dasharray: 1 10; }
  .iris-art :global(.ink) { stroke: rgb(var(--c-iris-ink)); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; fill: none; }
  .iris-art :global(.thin) { stroke: rgb(var(--c-iris-ink)); stroke-width: 2.2; stroke-linecap: round; fill: none; }
  .iris-art :global(.brow) { stroke-width: 3; }
  .iris-art :global(.solid) { fill: rgb(var(--c-iris-ink)); }
  .iris-art :global(.hand) { fill: rgb(var(--c-iris-fill)); stroke: rgb(var(--c-iris-ink)); stroke-width: 3; }
  .iris-art :global(.cheek) { fill: rgb(var(--c-iris-cheek)); opacity: .8; }
  .iris-art :global(.glint) { fill: rgb(var(--c-iris-glint)); }
  .iris-art :global(.curl) { stroke: rgb(var(--c-iris-teal)); stroke-width: 5.5; fill: none; stroke-linecap: round; }
  .iris-art :global(.spark) { stroke: rgb(var(--c-iris-sun)); stroke-width: 3.5; stroke-linecap: round; }
</style>
