import { writable } from 'svelte/store';

export const practising = writable(0);

export function onScreen(node: HTMLElement) {
  let seen = false;
  const set = (v: boolean) => { if (v !== seen) { seen = v; practising.update(n => n + (v ? 1 : -1)); } };
  const io = new IntersectionObserver(([e]) => set(e.isIntersecting));
  io.observe(node);
  return { destroy: () => { io.disconnect(); set(false); } };
}
