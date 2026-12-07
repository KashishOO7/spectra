<script lang="ts">
  export let time = '10:08';
  export let battery = 0.72;
  export let lit = true;
  export let buzzing = false;
  export let label: string;
  export let status = '';
</script>

<div class="phone" class:lit data-drawing role="group" aria-label={label}>
  <span class="side s1" aria-hidden="true"></span><span class="side s2" aria-hidden="true"></span><span class="side s3" aria-hidden="true"></span>
  <div class="glass" class:shake={buzzing}>
    <div class="status" aria-hidden="true">
      <span class="clock">{#if status}<span class="nosig">{status}</span>{:else}{time}{/if}</span>
      <span class="island"></span>
      <span class="icons">
        {#if status}<span class="nobars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>{:else}
        <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1" class="weak"/></svg>
        <svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 10.5l2.2-2.6a3.3 3.3 0 0 0-4.4 0z"/><path d="M1 4.2a9.6 9.6 0 0 1 13 0l-1.6 1.9a7.2 7.2 0 0 0-9.8 0z"/></svg>{/if}
        <span class="batt"><i style="width: {Math.round(battery * 100)}%"></i></span>
      </span>
    </div>
    <div class="screens"><slot /></div>
    <span class="homebar" aria-hidden="true"></span>
    <span class="glare" aria-hidden="true"></span>
  </div>
</div>

<style>
  .phone { position: relative; width: 284px; max-width: 100%; margin: 18px auto 0; padding: 9px; border-radius: 42px;
    background: rgb(var(--c-line)); box-shadow: 6px 6px 0 rgb(var(--c-hard)); }
  .side { position: absolute; width: 4px; border-radius: 2px; background: rgb(var(--c-line)); }
  .s1 { left: -4px; top: 92px; height: 26px; } .s2 { left: -4px; top: 128px; height: 44px; } .s3 { right: -4px; top: 118px; height: 64px; }
  .glass { position: relative; height: 520px; border-radius: 34px; overflow: hidden; overflow: clip; background: rgb(var(--c-surface-2));
    filter: brightness(.55) saturate(.6); transition: filter var(--t-enter) var(--ease-out); }
  .lit .glass { filter: none; }
  @media (max-width: 640px) { .glass { height: 420px; } }
  .status { position: absolute; z-index: 5; top: 0; left: 0; right: 0; height: 40px; padding: 0 20px 0 26px; display: flex;
    align-items: center; justify-content: space-between; color: rgb(var(--c-bright)); font-size: var(--fs-xs); font-weight: 700; }
  .island { position: absolute; left: 50%; top: 10px; width: 84px; height: 24px; margin-left: -42px; border-radius: 99px; background: rgb(17 19 24); }
  .icons { display: flex; align-items: center; gap: 5px; }
  .icons svg { fill: currentColor; }
  .nosig { font-weight: 700; font-size: 11px; letter-spacing: -.01em; white-space: nowrap; }
  .nobars { display: flex; align-items: flex-end; gap: 1.5px; height: 11px; }
  .nobars i { width: 3px; border-radius: 1px; background: currentColor; opacity: .3; }
  .nobars i:nth-child(1) { height: 4px; } .nobars i:nth-child(2) { height: 6px; } .nobars i:nth-child(3) { height: 8.5px; } .nobars i:nth-child(4) { height: 11px; } .icons .weak { opacity: .35; }
  .batt { position: relative; width: 24px; height: 12px; border: 1.6px solid currentColor; border-radius: 4px; padding: 1.4px; }
  .batt::after { content: ''; position: absolute; right: -4px; top: 3px; width: 2px; height: 4px; border-radius: 0 2px 2px 0; background: currentColor; }
  .batt i { display: block; height: 100%; border-radius: 2px; background: currentColor; transition: width 1s; }
  .screens { position: absolute; inset: 0; }
  .homebar { position: absolute; z-index: 5; bottom: 8px; left: 50%; width: 110px; height: 5px; margin-left: -55px; border-radius: 99px; background: rgb(var(--c-bright) / .7); }
  .glare { position: absolute; z-index: 6; inset: 0; pointer-events: none;
    background: linear-gradient(115deg, rgb(255 255 255 / 0) 30%, rgb(255 255 255 / .16) 40%, rgb(255 255 255 / 0) 52%); }
  :global([data-theme='dark']) .glare { opacity: .4; }
  @media (prefers-reduced-motion: no-preference) {
    .shake { animation: shake 320ms ease-in-out 2; }
    @keyframes shake { 25% { transform: translateX(-3px) rotate(-.6deg); } 75% { transform: translateX(3px) rotate(.6deg); } }
  }
</style>
