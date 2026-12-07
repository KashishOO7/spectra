export interface DoState {
  at: number;
  ticks: Record<string, number[]>;
  skipped: string[];
}

const key = (job: string) => `spectra-do-${job}`;

const blank = (): DoState => ({ at: 0, ticks: {}, skipped: [] });

function sane(raw: unknown): DoState | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as Record<string, unknown>;
  const at = typeof value.at === 'number' && Number.isFinite(value.at) ? Math.max(0, Math.floor(value.at)) : 0;
  const ticks: Record<string, number[]> = {};
  if (value.ticks && typeof value.ticks === 'object') {
    for (const [id, list] of Object.entries(value.ticks as Record<string, unknown>)) {
      if (!Array.isArray(list)) continue;
      const indexes = list.filter((n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0);
      if (indexes.length) ticks[id] = [...new Set(indexes)].sort((a, b) => a - b);
    }
  }
  const skipped = Array.isArray(value.skipped)
    ? value.skipped.filter((id): id is string => typeof id === 'string')
    : [];
  return { at, ticks, skipped: [...new Set(skipped)] };
}

export function readDoState(job: string): DoState | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(key(job));
    return raw ? sane(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function writeDoState(job: string, state: DoState): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(key(job), JSON.stringify(state));
  } catch {
  }
}

export { blank as blankDoState };
