import type { Ayanamsha, BirthDetails, NodeType } from "@naksha/engine";

export type Locale = "en" | "hi" | "bn" | "mr" | "gu" | "ta" | "te" | "kn" | "ml" | "pa";
export type ExplainMode = "simple" | "advanced";
export type ChartStyle = "north" | "south";
export type ThemePref = "system" | "light" | "dark";
export type Relation = "self" | "partner" | "child" | "parent" | "sibling" | "family" | "friend";

export type Interest =
  | "understand"
  | "career"
  | "love"
  | "marriage"
  | "daily"
  | "learn"
  | "dashas";

export interface Profile {
  id: string;
  name: string;
  relation: Relation;
  /** Only used where a traditional calculation needs it (e.g. matching roles). Optional. */
  gender: "female" | "male" | "other" | null;
  birth: BirthDetails;
  /** For profiles of other people: the user confirmed they have permission to store this. */
  consentConfirmed: boolean;
  source: "entered" | "uploaded";
  uploadId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Settings {
  locale: Locale;
  mode: ExplainMode;
  chartStyle: ChartStyle;
  theme: ThemePref;
  ayanamsha: Ayanamsha;
  node: NodeType;
  interests: Interest[];
  onboarded: boolean;
  /** Keep conversation history to give follow-up answers context. */
  aiMemory: boolean;
  /** Where Panchang and sunrise are calculated. Defaults to the active profile's birthplace. */
  dailyPlace: { name: string; latitude: number; longitude: number; timeZone: string } | null;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  /** Which engine answered: the language model or the on-device interpreter. */
  answeredBy?: "ai" | "interpreter" | "safety";
  /** Chart references the answer used, for tappable chips. */
  refs?: Array<{ kind: "planet" | "house" | "nakshatra" | "dasha" | "yoga"; id: string; label: string }>;
  followUps?: string[];
}

export interface Conversation {
  id: string;
  profileId: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface SavedMatch {
  id: string;
  brideId: string;
  groomId: string;
  total: number;
  createdAt: string;
}

export interface UploadRecord {
  id: string;
  fileName: string;
  mimeType: string;
  size: number;
  createdAt: string;
  /** The original file stays on this device (IndexedDB). */
  blobKey: string;
  profileId?: string;
}

export interface SavedInsight {
  id: string;
  profileId: string;
  text: string;
  why: string;
  date: string;
}

/** One-tap daily check-in, stored with the sky of that day so patterns can be found later. */
export interface JournalEntry {
  id: string;
  profileId: string;
  /** Local date, YYYY-MM-DD. */
  date: string;
  /** 1 (rough) to 5 (great). */
  mood: 1 | 2 | 3 | 4 | 5;
  tags: string[];
  note?: string;
  sky: { tithi: number; nakshatra: number; moonSign: number; weekday: number; dasha?: string };
  createdAt: string;
}

export interface LearnProgress {
  completed: string[];
  quizScores: Record<string, number>;
}

export interface AppState {
  ready: boolean;
  profiles: Profile[];
  activeProfileId: string | null;
  settings: Settings;
  conversations: Conversation[];
  matches: SavedMatch[];
  uploads: UploadRecord[];
  insights: SavedInsight[];
  learn: LearnProgress;
  /** Local dates (YYYY-MM-DD) on which the person opened Today. */
  visits: string[];
  journal: JournalEntry[];
  /** Festival and vrat reminders the person turned on, by festival id. */
  reminders: { festivals: string[]; dailyBrief: boolean; dailyBriefTime: string };
}

export const DEFAULT_SETTINGS: Settings = {
  locale: "en",
  mode: "simple",
  chartStyle: "north",
  theme: "system",
  ayanamsha: "lahiri",
  node: "mean",
  interests: [],
  onboarded: false,
  aiMemory: true,
  dailyPlace: null,
};

/** Names of the glass icon set shared by web and mobile. */
export type GlassIconName = "today" | "kundli" | "ask" | "match" | "learn" | "panchang" | "upload" | "profile" | "settings" | "bell" | "dasha" | "nakshatra" | "transit" | "insight" | "yoga" | "shield";
