import type { Platform } from '$lib/types.js';
import type { Device } from './jobs.js';
import { noteBlocks } from '$lib/audit/helpers.js';

export interface DoSection {
  label: string;
  lines: string[];
}

export interface DoPlan {
  actions: DoSection[];
  more: DoSection[];
}

const FAMILY: Record<Device, Platform[]> = {
  phone: ['ios', 'android', 'any_mobile'],
  tablet: ['ios', 'android', 'any_mobile'],
  computer: ['windows', 'macos', 'linux', 'any_desktop']
};

export function platformFor(how: Record<string, string>, device: Device, mine: Platform[] = []): string {
  const keys = Object.keys(how ?? {});
  if (!keys.length) return '';
  if (keys.includes('all')) return 'all';
  const preferred = mine.find(p => keys.includes(p) && FAMILY[device].includes(p));
  if (preferred) return preferred;
  return keys.find(k => FAMILY[device].includes(k as Platform)) ?? keys[0];
}

type Family = 'mobile' | 'desktop';
const DEVICE_LINE = /^-\s*(iPhone|Android|Any phone|Windows|Mac|Linux)\s*:/i;

function familyOfLine(line: string): Family | null {
  const m = DEVICE_LINE.exec(line);
  if (!m) return null;
  const name = m[1]?.toLowerCase();
  return name === 'windows' || name === 'mac' || name === 'linux' ? 'desktop' : 'mobile';
}

function familyOf(device: Device): Family {
  return device === 'computer' ? 'desktop' : 'mobile';
}

export function fitsDevice(how: Record<string, string>, device: Device): boolean {
  const family = familyOf(device);
  const lines = Object.values(how ?? {}).flatMap(body => (body ?? '').split('\n'));
  let named = false;
  for (const line of lines) {
    const kind = familyOfLine(line.trim());
    if (!kind) continue;
    named = true;
    if (kind === family) return true;
  }
  return !named;
}

const LINK = /\[([^\]]+)\]\([^)\s]+\)/g;
const MARKER = /^((?:\d+\.|-)\s+)/;
function plainWords(text: string): string {
  return text.replace(LINK, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').trim();
}
function firstSentence(text: string): [string, string] {
  const m = text.match(/^([\s\S]*?[.!?])(?:\s+|$)([\s\S]*)$/);
  return m ? [m[1] ?? '', m[2] ?? ''] : [text, ''];
}

function firstAction(section: { heading: string | null; lines: string[] }): DoSection {
  const [head, ...rest] = section.lines;
  if (head === undefined) return { label: plainWords(section.heading ?? ''), lines: [] };
  const marker = MARKER.exec(head)?.[1] ?? '';
  const body = plainWords(head.slice(marker.length));
  const [sentence, left] = firstSentence(body);
  return {
    label: sentence.trim(),
    lines: [...(left.trim() ? [left.trim()] : []), ...rest]
  };
}

export function planFor(body: string, device: Device): DoPlan {
  const family = familyOf(device);
  const kept = noteBlocks(body ?? '')
    .map((block, index) => {
      const hadDevice = block.lines.some(line => familyOfLine(line) !== null);
      const lines = block.lines.filter(line => {
        const kind = familyOfLine(line);
        return kind === null || kind === family;
      });
      return {
        index,
        heading: block.heading,
        lines,
        hadDevice,
        keptDevice: lines.some(line => familyOfLine(line) !== null)
      };
    })
    .filter(section => !section.hadDevice || section.keptDevice);

  const actions: DoSection[] = [];
  const more: DoSection[] = [];
  const first = kept[0];
  let firstIsPlainDo = !!first && first.index === 0 && !first.hadDevice
    && (first.heading ?? 'do this').trim().toLowerCase() === 'do this';
  for (const section of kept) {
    const isFirst = section.index === 0;
    const isTest = (section.heading ?? '').trim().toLowerCase() === 'test it';
    if (isFirst) actions.push(firstAction(section));
    else if (section.keptDevice && actions.length === 1 && more.length === 0 && firstIsPlainDo) {
      actions[0].lines.push(...(section.heading ? [section.heading] : []), ...section.lines);
      firstIsPlainDo = false;
    }
    else if (section.keptDevice || isTest) {
      actions.push({ label: section.heading ?? '', lines: section.lines });
    } else {
      more.push({ label: section.heading ?? '', lines: section.lines });
    }
  }
  return { actions, more };
}
