/**
 * Local-first store on the device (AsyncStorage). Same shape and API as the web
 * store, so screens and shared logic read the same state on both platforms.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { type AppState, DEFAULT_SETTINGS, type JournalEntry, type Profile, type Settings } from "@naksha/core/types";
import { useSyncExternalStore } from "react";

const KEYS = ["profiles", "activeProfileId", "settings", "conversations", "matches", "uploads", "insights", "learn", "visits", "journal", "reminders"] as const;
type PersistedKey = (typeof KEYS)[number];
const PREFIX = "naksha:";

const initial: AppState = {
  ready: false,
  profiles: [],
  activeProfileId: null,
  settings: DEFAULT_SETTINGS,
  conversations: [],
  matches: [],
  uploads: [],
  insights: [],
  learn: { completed: [], quizScores: {} },
  visits: [],
  journal: [],
  reminders: { festivals: [], dailyBrief: false, dailyBriefTime: "07:00" },
};

let state: AppState = initial;
const listeners = new Set<() => void>();
let loadStarted = false;

function emit() {
  for (const l of listeners) l();
}

async function load() {
  if (loadStarted) return;
  loadStarted = true;
  try {
    const pairs = await AsyncStorage.multiGet(KEYS.map((k) => PREFIX + k));
    const next: AppState = { ...state, ready: true };
    for (const [key, raw] of pairs) {
      if (raw == null) continue;
      try {
        (next as unknown as Record<string, unknown>)[key.slice(PREFIX.length)] = JSON.parse(raw);
      } catch {}
    }
    next.settings = { ...DEFAULT_SETTINGS, ...next.settings };
    state = next;
  } catch {
    state = { ...state, ready: true };
  }
  emit();
}

function persist(keys: PersistedKey[]) {
  void AsyncStorage.multiSet(keys.map((k) => [PREFIX + k, JSON.stringify(state[k])])).catch(() => {});
}

export const store = {
  get: () => state,
  load,
  subscribe(listener: () => void) {
    listeners.add(listener);
    void load();
    return () => listeners.delete(listener);
  },
  update(patch: Partial<Omit<AppState, "ready">>) {
    state = { ...state, ...patch };
    persist(Object.keys(patch) as PersistedKey[]);
    emit();
  },
  setSettings(patch: Partial<Settings>) {
    store.update({ settings: { ...state.settings, ...patch } });
  },
  upsertProfile(p: Profile) {
    const exists = state.profiles.some((x) => x.id === p.id);
    const profiles = exists ? state.profiles.map((x) => (x.id === p.id ? p : x)) : [...state.profiles, p];
    store.update({ profiles, activeProfileId: state.activeProfileId ?? p.id });
  },
  markVisit(date: string) {
    if (state.visits.includes(date)) return;
    store.update({ visits: [...state.visits, date].slice(-120) });
  },
  addJournal(entry: JournalEntry) {
    const journal = [entry, ...state.journal.filter((j) => !(j.profileId === entry.profileId && j.date === entry.date))].slice(0, 1000);
    store.update({ journal });
  },
  removeJournal(id: string) {
    store.update({ journal: state.journal.filter((j) => j.id !== id) });
  },
  removeProfile(id: string) {
    const profiles = state.profiles.filter((p) => p.id !== id);
    store.update({
      profiles,
      activeProfileId: state.activeProfileId === id ? (profiles[0]?.id ?? null) : state.activeProfileId,
      conversations: state.conversations.filter((c) => c.profileId !== id),
      matches: state.matches.filter((m) => m.brideId !== id && m.groomId !== id),
      insights: state.insights.filter((i) => i.profileId !== id),
      journal: state.journal.filter((j) => j.profileId !== id),
    });
  },
  async clearAll() {
    await AsyncStorage.multiRemove(KEYS.map((k) => PREFIX + k)).catch(() => {});
    state = { ...initial, ready: true };
    emit();
  },
};

export function useAppState<T>(selector: (s: AppState) => T): T {
  return useSyncExternalStore(
    store.subscribe,
    () => selector(state),
    () => selector(initial),
  );
}

export function useActiveProfile(): Profile | null {
  return useAppState((s) => s.profiles.find((p) => p.id === s.activeProfileId) ?? s.profiles[0] ?? null);
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
