
import { noteBlocks } from '../audit/helpers.js';
import { GLOSSARY_TERMS } from '../audit/glossary.js';
import type { GlossaryEntry } from '../audit/glossary.js';

export function clean(s: string): string {
  return s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sentence(raw: string): string {
  const s = clean(raw);
  const re = /([.!?])\s+(?=[A-Z0-9"“‘'])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    const before = s.slice(0, m.index + 1);
    if (/(\b(e\.g|i\.e|etc|vs|No)\.|\b[A-Z]\.)$/.test(before)) continue;
    return before;
  }
  return s;
}

const unlist = (l: string) => l.replace(/^(\d+\.|-)\s+/, '');

export interface CardText {
  why: string;
  doIt: string;
  doLabel: string | null;
  safety: { label: string; text: string } | null;
}

interface ItemLike {
  threat_narrative: string;
  sensitive?: boolean;
  platform_notes?: Record<string, string>;
}

function howBlocks(item: ItemLike) {
  const notes = item.platform_notes;
  if (!notes) return [];
  const key = notes.all !== undefined ? 'all' : Object.keys(notes)[0];
  return key ? noteBlocks(notes[key]) : [];
}

export function cardText(item: ItemLike): CardText {
  const whyAll = clean(item.threat_narrative ?? '');
  let why = sentence(whyAll);
  if (why.length < 60) {
    const two = sentence(whyAll.slice(why.length).trim());
    if (two && (why + ' ' + two).length <= 240) why = why + ' ' + two;
  }
  const blocks = howBlocks(item);
  const doBlock = blocks.find(b => /^do this$/i.test(b.heading ?? ''));
  const first = doBlock ?? blocks[0];
  const doIt = first ? sentence(unlist(first.lines[0])) : '';
  let safety: CardText['safety'] = null;
  const lead = blocks[0];
  if (item.sensitive && lead && lead !== doBlock && lead.heading) {
    safety = { label: lead.heading, text: sentence(unlist(lead.lines[0])) };
  }
  return { why, doIt, doLabel: doBlock?.heading ?? null, safety };
}

export interface Seg { t: string; g?: boolean }

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RX = new RegExp('(?<![\\w-])(' + GLOSSARY_TERMS.map(n => esc(n.match)).join('|') + ')(?![\\w-])', 'gi');
const BY_NAME = new Map(GLOSSARY_TERMS.map(n => [n.match.toLowerCase(), n.entry]));

export function mark(s: string, used: Map<string, GlossaryEntry>): Seg[] {
  const seen = new Set<string>();
  const out: Seg[] = [];
  let last = 0;
  RX.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = RX.exec(s))) {
    const entry = BY_NAME.get(m[1].toLowerCase());
    if (!entry || seen.has(entry.term)) continue;
    seen.add(entry.term);
    used.set(entry.term, entry);
    if (m.index > last) out.push({ t: s.slice(last, m.index) });
    out.push({ t: m[1], g: true });
    last = m.index + m[1].length;
  }
  if (last < s.length) out.push({ t: s.slice(last) });
  return out;
}
