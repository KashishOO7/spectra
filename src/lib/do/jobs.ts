export const WHOS = ['me', 'child', 'parent', 'other'] as const;
export const DEVICES = ['phone', 'computer', 'tablet'] as const;

export type Who = (typeof WHOS)[number];
export type Device = (typeof DEVICES)[number];

export interface JobRef {
  who: Who;
  device: Device;
  job: string;
}

export function parseJob(job: string): JobRef | null {
  const m = /^(me|child|parent|other)-(phone|computer|tablet)$/.exec(job);
  if (!m) return null;
  return { who: m[1] as Who, device: m[2] as Device, job };
}
