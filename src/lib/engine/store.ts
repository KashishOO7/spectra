import type { UserProfile, AssessmentResult, TimelineEvent, SEQuizResult, AdversaryType, Track, Harm } from '../types.js';
import { HARM_ADVERSARIES } from '../audit/constants.js';
import names from '#spectra-wiki/page/names';
import { text } from '../wiki/page.js';

const DB_NAME = 'spectra';
const DB_VERSION = 1;
const PROFILE_STORE = 'profile';
const RESULTS_STORE = 'results';
const PROFILE_KEY = 'user_default';

type LifeEventAdditions = Record<string, { adversaries?: AdversaryType[]; tracks?: Track[] }>;
type ProfileWithLifeEventAdditions = UserProfile & { life_event_additions?: LifeEventAdditions };

let dbHandle: Promise<IDBDatabase> | null = null;

function openDB(): Promise<IDBDatabase> {
  if (dbHandle) return dbHandle;
  dbHandle = new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(PROFILE_STORE)) {
        db.createObjectStore(PROFILE_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(RESULTS_STORE)) {
        db.createObjectStore(RESULTS_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onversionchange = () => { db.close(); dbHandle = null; };
      db.onclose = () => { dbHandle = null; };
      resolve(db);
    };
    req.onerror = () => { dbHandle = null; reject(req.error); };
  });
  return dbHandle;
}

async function closeDB(): Promise<void> {
  if (!dbHandle) return;
  try { (await dbHandle).close(); } catch {  }
  dbHandle = null;
}

async function idbGet<T>(store: string, key: string): Promise<T | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result as T || null);
    req.onerror = () => reject(req.error);
  });
}

async function idbPut<T>(store: string, item: T): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error('write aborted'));
    tx.objectStore(store).put(item);
  });
}


export function derivedAdversaries(harms: Harm[] | undefined): AdversaryType[] {
  return [...new Set((harms ?? []).flatMap(h => HARM_ADVERSARIES[h] ?? []))];
}

export function computeAdversaries(profile: UserProfile): AdversaryType[] {
  return [...new Set([
    ...derivedAdversaries(profile.harms),
    ...(profile.adversariesManual ?? [])
  ])];
}

export function migrate(stored: UserProfile): { profile: UserProfile; changed: boolean } {
  if (Array.isArray(stored.adversariesManual)) return { profile: stored, changed: false };

  const derived = new Set(derivedAdversaries(stored.harms));
  const manual = (stored.adversaries ?? []).filter(a => !derived.has(a));

  if (manual.length > 0) stored.adversariesManual = manual;
  return { profile: stored, changed: manual.length > 0 };
}

export async function backfillImplementedVersions(
  versionOf: (itemId: string) => string | undefined
): Promise<void> {
  await updateProfile(profile => {
    const done = Object.entries(profile.implemented ?? {}).filter(([, v]) => v).map(([id]) => id);
    const known = profile.implemented_versions ?? {};
    const missing = done.filter(id => !known[id]);
    if (missing.length === 0) return false;

    profile.implemented_versions = { ...known };
    for (const id of missing) {
      const v = versionOf(id);
      if (v) profile.implemented_versions[id] = v;
    }
  }, { create: false });
}

function prepare(stored: UserProfile): { profile: UserProfile; changed: boolean } {
  const repaired = stored.harms !== undefined && !Array.isArray(stored.harms);
  if (repaired) stored.harms = [];
  const { profile, changed } = migrate(stored);
  profile.adversaries = computeAdversaries(profile);
  return { profile, changed: changed || repaired };
}

export async function loadProfile(): Promise<UserProfile | null> {
  const stored = await idbGet<UserProfile>(PROFILE_STORE, PROFILE_KEY);
  if (!stored) return null;
  const { profile, changed } = prepare(stored);
  if (changed) await updateProfile(() => {}, { create: false, touch: false });
  return profile;
}

async function updateProfile(
  change: (profile: UserProfile) => void | false,
  { create = true, touch = true }: { create?: boolean; touch?: boolean } = {}
): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PROFILE_STORE, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error('write aborted'));
    const store = tx.objectStore(PROFILE_STORE);
    const req = store.get(PROFILE_KEY);
    req.onsuccess = () => {
      try {
        const profile = req.result ? prepare(req.result as UserProfile).profile : create ? createDefaultProfile() : null;
        if (!profile || change(profile) === false) return;
        if (touch) profile.last_active = new Date().toISOString();
        store.put(stripComputed(profile));
      } catch (error) {
        reject(error);
        tx.abort();
      }
    };
  });
}

function stripComputed(profile: UserProfile): Omit<UserProfile, 'adversaries'> {
  const { adversaries: _computed, ...rest } = profile;
  return rest;
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  profile.last_active = new Date().toISOString();
  profile.adversaries = computeAdversaries(profile);
  await idbPut(PROFILE_STORE, stripComputed(profile));
}

const STEP_EVENT_TYPES = ['implemented', 'unimplemented', 'skipped', 'unskipped'];
const STEP_EVENT_WINDOW_MS = 5000;

function stepEventNear(
  profile: UserProfile, type: string, itemId: string, at: number
): TimelineEvent | undefined {
  if (!STEP_EVENT_TYPES.includes(type)) return undefined;
  let latest: TimelineEvent | undefined;
  let latestAt = -Infinity;
  for (const e of profile.timeline ?? []) {
    if (e.item_id !== itemId || !STEP_EVENT_TYPES.includes(e.type)) continue;
    const t = new Date(e.timestamp).getTime();
    if (t >= latestAt) { latest = e; latestAt = t; }
  }
  if (!latest || latest.type !== type) return undefined;
  if (Math.abs(at - latestAt) > STEP_EVENT_WINDOW_MS) return undefined;
  return latest;
}

function recordStepEvent(profile: UserProfile, type: string, itemId: string): void {
  if (!profile.timeline) profile.timeline = [];
  const at = Date.now();
  if (stepEventNear(profile, type, itemId, at)) return;
  profile.timeline.unshift({
    id: crypto.randomUUID(),
    timestamp: new Date(at).toISOString(),
    type,
    item_id: itemId
  } as TimelineEvent);
}

export async function markImplemented(
  itemId: string,
  isImplemented: boolean,
  itemVersion?: string
): Promise<void> {
  await updateProfile(profile => {
    if (!profile.implemented) profile.implemented = {};
    profile.implemented[itemId] = isImplemented;

    if (!profile.implemented_versions) profile.implemented_versions = {};
    if (isImplemented) {
      if (itemVersion) profile.implemented_versions[itemId] = itemVersion;
    } else {
      delete profile.implemented_versions[itemId];
    }
    if (profile.skipped) delete profile.skipped[itemId];
    if (profile.snoozed) delete profile.snoozed[itemId];
    recordStepEvent(profile, isImplemented ? 'implemented' : 'unimplemented', itemId);
  });
}

export async function markSnoozed(itemId: string, isSnoozed: boolean): Promise<void> {
  await updateProfile(profile => {
    if (!profile.snoozed) profile.snoozed = {};
    if (isSnoozed) {
      profile.snoozed[itemId] = new Date().toISOString();
    } else {
      delete profile.snoozed[itemId];
    }
  });
}

export async function markSkipped(itemId: string, reason: string): Promise<void> {
  await updateProfile(profile => {
    if (!profile.skipped) profile.skipped = {};
    if (reason) {
      profile.skipped[itemId] = reason;
      if (profile.implemented) profile.implemented[itemId] = false;
      if (profile.snoozed) delete profile.snoozed[itemId];
    } else {
      delete profile.skipped[itemId];
    }
    recordStepEvent(profile, reason ? 'skipped' : 'unskipped', itemId);
  });
}

export async function saveNote(itemId: string, note: string): Promise<void> {
  await updateProfile(profile => {
    if (!profile.notes) profile.notes = {};
    profile.notes[itemId] = note;
  });
}

export async function addTimelineEvent(event: Omit<TimelineEvent, 'timestamp' | 'id'> & { timestamp?: string, id?: string }): Promise<void> {
  await updateProfile(profile => {
    if (!profile.timeline) profile.timeline = [];

    const fullEvent = {
      ...event,
      id: event.id || crypto.randomUUID(),
      timestamp: event.timestamp || new Date().toISOString()
    } as TimelineEvent;

    if (fullEvent.item_id) {
      const same = stepEventNear(
        profile, fullEvent.type, fullEvent.item_id, new Date(fullEvent.timestamp).getTime()
      );
      if (same) {
        const { id: _id, ...rest } = fullEvent;
        Object.assign(same, rest);
        return;
      }
    }

    profile.timeline.unshift(fullEvent);
  });
}

export async function saveSEQuizResult(result: SEQuizResult): Promise<void> {
  await updateProfile(profile => {
    profile.se_quiz = result;
  });
}

export async function saveStart(start: NonNullable<UserProfile['start']>): Promise<void> {
  await updateProfile(profile => {
    profile.start = start;
  });
}

export async function saveLastOpen(id: string): Promise<void> {
  await updateProfile(profile => {
    profile.last_open = { id, at: new Date().toISOString() };
  });
}

type Progress = NonNullable<UserProfile['in_progress']>;

export async function saveProgress<K extends keyof Progress>(kind: K, state: Progress[K] | null): Promise<void> {
  await updateProfile(profile => {
    const next: Progress = { ...(profile.in_progress ?? {}) };
    if (state) next[kind] = state;
    else delete next[kind];
    profile.in_progress = next;
  }, { create: !!state });
}

export async function applyLifeEvent(
  eventId: string,
  label: string,
  adversaryDelta: AdversaryType[],
  trackDelta: Track[],
  sensitive = false
): Promise<void> {
  await updateProfile(profile => {
    if (!profile.adversariesManual) profile.adversariesManual = [];
    if (!profile.tracks) profile.tracks = ['general'];
    const manual = profile.adversariesManual;
    const tracks = profile.tracks;

    const addedAdversaries = adversaryDelta.filter(a => !manual.includes(a));
    const addedTracks = trackDelta.filter(t => !tracks.includes(t));
    for (const adv of addedAdversaries) manual.push(adv);
    for (const track of addedTracks) tracks.push(track);

    if (!profile.life_events_applied) profile.life_events_applied = [];
    if (!profile.life_events_applied.includes(eventId)) {
      profile.life_events_applied.push(eventId);
      const stored = profile as ProfileWithLifeEventAdditions;
      const additions = (stored.life_event_additions ??= {});
      additions[eventId] = { adversaries: addedAdversaries, tracks: addedTracks };
    }

  });

  await addTimelineEvent({
    type: 'life_event',
    life_event_label: sensitive ? text(names, 'life-event-private') : label,
    timestamp: new Date().toISOString()
  });
}

export async function revertLifeEvent(
  eventId: string,
  adversaryDelta: AdversaryType[],
  trackDelta: Track[],
  stillNeeded: { adversaries: AdversaryType[]; tracks: Track[] }
): Promise<void> {
  await updateProfile(profile => {
    const stored = profile as ProfileWithLifeEventAdditions;
    const added = stored.life_event_additions?.[eventId];
    const withdrawAdversaries = added?.adversaries ?? adversaryDelta;
    const withdrawTracks = added?.tracks ?? trackDelta;

    profile.adversariesManual = (profile.adversariesManual ?? []).filter(
      a => !withdrawAdversaries.includes(a) || stillNeeded.adversaries.includes(a)
    );
    profile.tracks = (profile.tracks ?? ['general']).filter(
      t => t === 'general' || !withdrawTracks.includes(t) || stillNeeded.tracks.includes(t)
    );
    profile.life_events_applied = (profile.life_events_applied ?? []).filter(id => id !== eventId);
    if (stored.life_event_additions) delete stored.life_event_additions[eventId];

  });
}

export async function deleteTimelineEvent(eventId: string): Promise<void> {
  await updateProfile(profile => {
    if (!profile.timeline) return false;
    profile.timeline = profile.timeline.filter(e => e.id !== eventId);
  });
}

export function createDefaultProfile(): UserProfile {
  return {
    id: PROFILE_KEY,
    created_at: new Date().toISOString(),
    last_active: new Date().toISOString(),
    assessment_started: new Date().toISOString(),
    assessment_version: '1.0.0',
    use_cases: [],
    adversaries: [],
    platforms: [],
    tracks: ['general'],
    implemented: {},
    skipped: {},
    snoozed: {},
    notes: {},
    timeline: [],
    life_events_applied: [],
    easy_mode: true
  };
}

export type ClearPart = 'cache' | 'worker' | 'database';
export class ClearIncompleteError extends Error {
  readonly parts: ClearPart[];
  constructor(parts: ClearPart[]) {
    super(`clear incomplete: ${parts.join(', ')}`);
    this.name = 'ClearIncompleteError';
    this.parts = parts;
  }
}

export async function clearAllData(): Promise<void> {
  const problems: ClearPart[] = [];

  if (typeof caches !== 'undefined') {
    try {
      for (const key of await caches.keys()) await caches.delete(key);
    } catch { problems.push('cache'); }
  }

  if (typeof navigator !== 'undefined' && navigator.serviceWorker) {
    try {
      for (const reg of await navigator.serviceWorker.getRegistrations()) await reg.unregister();
    } catch { problems.push('worker'); }
  }

  try {
    const ours = Object.keys(localStorage).filter(k => k.toLowerCase().startsWith('spectra'));
    for (const key of ours) localStorage.removeItem(key);
    sessionStorage.clear();
  } catch {  }

  await closeDB();

  await new Promise<void>((resolve, reject) => {
    const req = indexedDB.deleteDatabase(DB_NAME);
    req.onsuccess = () => resolve();
    req.onerror   = () => reject(req.error);
    req.onblocked = () => { problems.push('database'); resolve(); };
  });

  if (problems.length) throw new ClearIncompleteError(problems);
}

export async function exportProfile(): Promise<string> {
  return serializeProfile((await loadProfile()) ?? createDefaultProfile());
}

export function serializeProfile(profile: UserProfile | null): string {
  return JSON.stringify(profile, null, 2);
}

export class InvalidProfileError extends Error {
  constructor() {
    super('invalid profile');
    this.name = 'InvalidProfileError';
  }
}

export async function importProfile(jsonStr: string): Promise<void> {
  await saveProfile(parseProfile(jsonStr));
}

export function parseProfile(jsonStr: string): UserProfile {
  const data: unknown = JSON.parse(jsonStr);
  if (
    !data ||
    typeof data !== 'object' ||
    (data as Record<string, unknown>).id !== PROFILE_KEY ||
    !Array.isArray((data as Record<string, unknown>).tracks) ||
    !Array.isArray((data as Record<string, unknown>).platforms) ||
    ['harms', 'adversariesManual'].some(k => {
      const v = (data as Record<string, unknown>)[k];
      return v !== undefined && !Array.isArray(v);
    })
  ) {
    throw new InvalidProfileError();
  }
  const profile = data as UserProfile;
  if (!Array.isArray(profile.tracks) || !profile.tracks.includes('general')) {
    profile.tracks = ['general', ...(profile.tracks ?? []).filter(t => t !== 'general')];
  }
  return profile;
}