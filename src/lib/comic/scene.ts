import type { Part, WikiPage } from '$lib/wiki/page.js';
import { DRAWINGS, type DrawingName } from './drawings.js';

export type Line = Part[];
export type Role = 'button' | 'primary' | 'close' | 'answer' | 'decline' | 'end';
export interface Go { label: string; to: string; primary: boolean; role?: Role }
export interface Clue { text: string; note: string }
export interface Screen {
  id: string;
  kind: 'prompt' | 'message' | 'page' | 'lock' | 'call' | 'result';
  app?: string; title?: string; from?: string; time?: string; address?: string; status?: string;
  notify?: string; ask?: string; mark?: 'good' | 'bad';
  fields: { label: string; value: string }[];
  body: Line[];
  buttons: Go[];
  link?: Go;
  choices: Go[];
  clues: Clue[];
  outcome?: Line;
}
export interface Practice { set: Line[]; screens: Screen[]; rule: Line[]; next: string }
export interface Scene { bubble: string; story: { art: DrawingName; caption: Line }[]; next: string[]; practices: Practice[] }

const KINDS = ['prompt', 'message', 'page', 'lock', 'call', 'result'] as const;
const FIELD = /^([a-z]+): (.*)$/;
export const plain = (line: Line) => line.map(p => p.value).join('');

export function parseScene(note: WikiPage, file: string): Scene {
  const fail = (why: string): never => { throw new Error(`${file}: ${why}`); };
  const one = (key: string) => {
    const b = note[key];
    if (!b || b.lines.length !== 1) fail(`"## ${key}" needs exactly one line`);
    return plain(b.lines[0]);
  };

  const story = (note.story?.items ?? []).map(it => {
    if (!(DRAWINGS as readonly string[]).includes(it.title)) fail(`story panel "${it.title}" names no drawing (src/lib/comic/drawings.ts: ${DRAWINGS.join(', ')})`);
    if (it.lines.length !== 1) fail(`story panel "${it.title}" needs one caption line`);
    return { art: it.title as DrawingName, caption: it.lines[0] };
  });
  if (!story.length) fail('"## story" needs at least one panel');
  const next = (note.next?.lines ?? []).map(plain);
  if (next.length !== story.length) fail(`"## next" needs ${story.length} lines, one under each panel (the last leads to the first practice)`);

  const practiceKeys = Object.keys(note).filter(k => /^practice-\d+$/.test(k)).sort((a, b) => +a.split('-')[1] - +b.split('-')[1]);
  const practices = practiceKeys.map(key => {
    const where = `## ${key}`;
    const items = note[key].items;
    const get = (title: string) => items.find(i => i.title === title)?.lines ?? fail(`${where} has no "### ${title}"`);
    const go = (v: string, primary: boolean): Go => {
      const m = v.match(/^(.+?) -> ([a-z0-9-]+)$/) ?? fail(`${where}: "${v}" should read "<label> -> <screen>"`);
      return { label: m[1], to: m[2], primary };
    };
    const screens: Screen[] = items.filter(i => i.title.startsWith('screen ')).map(it => {
      const s: Screen = { id: it.title.slice(7), kind: 'result', fields: [], body: [], buttons: [], choices: [], clues: [] };
      let kind: string | undefined;
      for (const line of it.lines) {
        const head = line[0]?.kind === 'text' ? line[0].value.match(FIELD) : null;
        if (!head) { s.body.push(line); continue; }
        const [, k, rest] = head;
        const v = plain(line).slice(k.length + 2);
        switch (k) {
          case 'kind': kind = v; break;
          case 'app': case 'title': case 'from': case 'time': case 'address': case 'notify': case 'ask': case 'status': s[k] = v; break;
          case 'mark': if (v !== 'good' && v !== 'bad') fail(`${where} / ${it.title}: mark is good or bad`); s.mark = v as 'good' | 'bad'; break;
          case 'field': { const [label, value] = v.split(' = '); if (value === undefined) fail(`${where} / ${it.title}: field reads "<label> = <value>"`); s.fields.push({ label, value }); break; }
          case 'button': s.buttons.push({ ...go(v, false), role: 'button' }); break;
          case 'primary': s.buttons.push({ ...go(v, true), role: 'primary' }); break;
          case 'close': case 'answer': case 'decline': case 'end': s.buttons.push({ ...go(v, false), role: k as Role }); break;
          case 'clue': { const at = v.indexOf(' = '); if (at < 1) fail(`${where} / ${it.title}: clue reads "<words on the screen> = <note>"`); s.clues.push({ text: v.slice(0, at), note: v.slice(at + 3) }); break; }
          case 'link': s.link = go(v, false); break;
          case 'choice': s.choices.push(go(v, false)); break;
          case 'outcome': s.outcome = ([{ kind: 'text', value: rest } as Part, ...line.slice(1)]).filter(p => p.value !== ''); break;
          default: fail(`${where} / ${it.title}: unknown field "${k}:"`);
        }
      }
      if (!KINDS.includes(kind as Screen['kind'])) fail(`${where} / ${it.title}: kind is one of ${KINDS.join(', ')}`);
      s.kind = kind as Screen['kind'];
      if (s.kind === 'result' && !s.outcome) fail(`${where} / ${it.title}: a result needs an outcome`);
      if (s.choices.length && !s.ask) fail(`${where} / ${it.title}: choices need an ask line`);
      for (const g of s.buttons) {
        if (g.role === 'close' && s.kind !== 'page') fail(`${where} / ${it.title}: close is for a page`);
        if ((g.role === 'answer' || g.role === 'decline' || g.role === 'end') && s.kind !== 'call') fail(`${where} / ${it.title}: ${g.role} is for a call`);
      }
      if (['page', 'call', 'prompt'].includes(s.kind) && !s.buttons.length && !s.link)
        fail(`${where} / ${it.title}: a ${s.kind} needs something on the phone to tap (button:, primary:, close:, answer:)`);
      const said = clueText(s);
      for (const c of s.clues) {
        const n = said.filter(t => t.includes(c.text)).length;
        if (n !== 1) fail(`${where} / ${it.title}: clue "${c.text}" should appear on exactly one line of the screen, and appears on ${n}`);
        if ([...s.buttons, ...(s.link ? [s.link] : [])].some(g => g.label.includes(c.text))) fail(`${where} / ${it.title}: clue "${c.text}" is a button's or link's words; a clue is a part to look at, not to press`);
      }
      return s;
    });
    if (!screens.length) fail(`${where} has no screens`);
    const ids = new Set(screens.map(s => s.id));
    for (const s of screens) for (const g of [...s.buttons, ...s.choices, ...(s.link ? [s.link] : [])]) {
      if (!ids.has(g.to)) fail(`${where} / screen ${s.id}: "${g.label}" goes to "${g.to}", which is not a screen`);
    }
    if (!screens.some(s => s.kind === 'result')) fail(`${where} ends in no result`);
    const nextLines = get('next');
    if (nextLines.length !== 1) fail(`${where} / next needs one line`);
    return { set: get('set'), screens, rule: get('rule'), next: plain(nextLines[0]) };
  });
  if (!practices.length) fail('a scene needs at least one "## practice-1"');

  return { bubble: one('bubble'), story, next, practices };
}

export const clueText = (s: Screen): string[] => [s.from, s.address, s.title, s.notify, ...s.body.map(plain)].filter((t): t is string => !!t);

export function endings(p: Practice, s: Screen): Go[] {
  const gos = [...s.buttons, ...s.choices];
  return gos.filter(g => p.screens.find(x => x.id === g.to)?.kind === 'result');
}

export interface PhoneWords {
  now: string; today: string; phone: string; other: string;
  hint: string; ready: string; miss: string; tally: Part[]; missed: string; see: string;
}
