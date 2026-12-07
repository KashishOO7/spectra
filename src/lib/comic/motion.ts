import { cubicOut } from 'svelte/easing';
import type { TransitionConfig } from 'svelte/transition';

export const T_ENTER = 400;
export const T_SLIDE = 450;
export const T_POP = 350;

export const still = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function rise(_node: Element, { delay = 0, y = 14 }: { delay?: number; y?: number } = {}): TransitionConfig {
  if (still()) return { duration: 0 };
  return {
    delay,
    duration: T_ENTER,
    easing: cubicOut,
    css: t => `opacity: ${t}; transform: translateY(${(1 - t) * y}px)`
  };
}

export const T_GLIDE = 1000;

let gliding = 0;

export function bring(el: HTMLElement | null | undefined, block: 'start' | 'center' | 'end' = 'center') {
  if (!el) return;
  el.focus({ preventScroll: true });
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  const top = parseFloat(cs.scrollMarginTop) || 0, bottom = parseFloat(cs.scrollMarginBottom) || 0;
  if (r.top >= top && r.bottom <= innerHeight - bottom) return;
  const delta = block === 'start' ? r.top - top
    : block === 'end' ? r.bottom + bottom - innerHeight
    : r.top + r.height / 2 - innerHeight / 2;
  const id = ++gliding;
  const from = scrollY;
  const to = Math.max(0, Math.min(from + delta, document.documentElement.scrollHeight - innerHeight));
  if (still() || Math.abs(to - from) < 2) { scrollTo(0, to); return; }
  const t0 = performance.now();
  const ease = (t: number) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let stopped = false;
  const stop = () => { stopped = true; };
  addEventListener('wheel', stop, { once: true, passive: true });
  addEventListener('touchstart', stop, { once: true, passive: true });
  addEventListener('keydown', stop, { once: true });
  const step = (now: number) => {
    if (stopped || id !== gliding) return;
    const t = Math.min(1, (now - t0) / T_GLIDE);
    scrollTo(0, from + (to - from) * ease(t));
    if (t < 1) requestAnimationFrame(step);
    else { removeEventListener('wheel', stop); removeEventListener('touchstart', stop); removeEventListener('keydown', stop); }
  };
  requestAnimationFrame(step);
}

export const after = (ms: number) => new Promise<void>(r => setTimeout(r, still() ? 0 : ms));

export function showTop(el: HTMLElement | null | undefined, heading?: HTMLElement | null): void {
  if (!el) return;
  const top = el.getBoundingClientRect().top;
  if (top < 64 || top >= innerHeight / 2) bring(el, 'start');
  (heading ?? el).focus({ preventScroll: true });
}
