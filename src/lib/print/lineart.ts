
export const CHAPTER_PICTURE: Record<string, string> = {
  'lock-your-accounts': 'tries',
  'spot-a-scam': 'stop-and-keep',
  'ai-and-fakes': 'voice-clip',
  'protect-your-phone': 'phone-left-train',
  'who-can-find-you': 'name-search',
  'cut-down-tracking': 'trackers-blocked',
  'if-something-happens': 'payment-gone',
  'looking-after-someone': 'private-app-secret',
  'smart-home': 'camera-to-laptop'
};

const FILES: Record<string, () => Promise<string>> = {
  'tries': () => import('../../../static/comic/tries.svg?raw').then(m => m.default),
  'stop-and-keep': () => import('../../../static/comic/stop-and-keep.svg?raw').then(m => m.default),
  'voice-clip': () => import('../../../static/comic/voice-clip.svg?raw').then(m => m.default),
  'phone-left-train': () => import('../../../static/comic/phone-left-train.svg?raw').then(m => m.default),
  'name-search': () => import('../../../static/comic/name-search.svg?raw').then(m => m.default),
  'trackers-blocked': () => import('../../../static/comic/trackers-blocked.svg?raw').then(m => m.default),
  'payment-gone': () => import('../../../static/comic/payment-gone.svg?raw').then(m => m.default),
  'private-app-secret': () => import('../../../static/comic/private-app-secret.svg?raw').then(m => m.default),
  'camera-to-laptop': () => import('../../../static/comic/camera-to-laptop.svg?raw').then(m => m.default)
};

export function lineArt(svg: string): string {
  const out = svg.replace(/ (fill|stroke)="(#[0-9a-fA-F]{3,6}|black|white)"/g, (_m, k: string, v: string) => {
    let h = v === 'black' ? '#000000' : v === 'white' ? '#ffffff' : v;
    if (h.length === 4) h = '#' + [...h.slice(1)].map(c => c + c).join('');
    const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const lum = 0.3 * r + 0.59 * g + 0.11 * b;
    if (k === 'fill') return ' fill="' + (h.toLowerCase() === '#17181c' ? '#17181C' : '#ffffff') + '"';
    return ' stroke="' + (lum < 120 ? '#17181C' : lum > 235 ? '#ffffff' : '#7a7a7a') + '"';
  });
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(out);
}

export async function loadChapterPictures(): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  await Promise.all(Object.entries(CHAPTER_PICTURE).map(async ([chapter, file]) => {
    try { out[chapter] = lineArt(await FILES[file]()); } catch {  }
  }));
  return out;
}
