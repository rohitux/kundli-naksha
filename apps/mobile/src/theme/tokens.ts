/** Kundli Naksha 2026 tokens, mirrored from apps/web/src/app/globals.css so both apps match. */

export const light = {
  scheme: "light" as const,
  bg: "#f2f2f6",
  card: "#ffffff",
  card2: "#f4f4f8",
  card3: "#ebebf1",
  fill: "rgba(16,17,30,0.05)",
  fill2: "rgba(16,17,30,0.09)",
  glassBorder: "rgba(16,17,30,0.06)",
  text: "#0d0e16",
  text2: "rgba(48,49,66,0.72)",
  text3: "rgba(48,49,66,0.48)",
  line: "rgba(16,17,30,0.07)",
  line2: "rgba(16,17,30,0.12)",
  primary: "#0d0e16",
  onPrimary: "#ffffff",
  violet: "#7b6bff",
  blue: "#3f7bff",
  sky: "#1fb3f5",
  teal: "#12b8a0",
  mint: "#2fbf77",
  sun: "#f5a716",
  coral: "#ff7146",
  rose: "#f2467a",
  now: "#ff6a3d",
  chartLine: "rgba(16,17,30,0.14)",
  moonDark1: "#8f92aa",
  moonDark2: "#5f6280",
  moonRim: "rgba(16,17,30,0.12)",
  auroraOpacity: 0.5,
  shadow: "rgba(16,17,30,0.18)",
};

export type Palette = { [K in keyof typeof light]: (typeof light)[K] extends number ? number : K extends "scheme" ? "light" | "dark" : string };

export const dark: Palette = {
  scheme: "dark",
  bg: "#06070c",
  card: "#12131c",
  card2: "#191a25",
  card3: "#20212e",
  fill: "rgba(255,255,255,0.06)",
  fill2: "rgba(255,255,255,0.11)",
  glassBorder: "rgba(255,255,255,0.08)",
  text: "#f4f4f8",
  text2: "rgba(232,232,245,0.64)",
  text3: "rgba(232,232,245,0.4)",
  line: "rgba(255,255,255,0.07)",
  line2: "rgba(255,255,255,0.12)",
  primary: "#ffffff",
  onPrimary: "#08090f",
  violet: "#9b8cff",
  blue: "#6b97ff",
  sky: "#5cc8ff",
  teal: "#3ad9bf",
  mint: "#5be49b",
  sun: "#ffc94a",
  coral: "#ff8a5b",
  rose: "#ff6b98",
  now: "#ff8a5b",
  chartLine: "rgba(255,255,255,0.13)",
  moonDark1: "#2a2b3a",
  moonDark2: "#15161f",
  moonRim: "rgba(255,255,255,0.08)",
  auroraOpacity: 0.85,
  shadow: "rgba(0,0,0,0.6)",
};

export const radius = { xl: 32, lg: 26, md: 20, sm: 14, pill: 999 };

export const font = {
  regular: "Figtree_400Regular",
  medium: "Figtree_500Medium",
  semibold: "Figtree_600SemiBold",
  bold: "Figtree_700Bold",
};

/** Type scale (size, line height, letter spacing) matching the web scale. */
export const type = {
  display: { fontSize: 40, lineHeight: 42, letterSpacing: -1.6, fontFamily: font.semibold },
  title1: { fontSize: 30, lineHeight: 34, letterSpacing: -0.9, fontFamily: font.semibold },
  title2: { fontSize: 22, lineHeight: 27, letterSpacing: -0.5, fontFamily: font.semibold },
  title3: { fontSize: 18, lineHeight: 23, letterSpacing: -0.3, fontFamily: font.semibold },
  bodyLg: { fontSize: 17, lineHeight: 25, letterSpacing: -0.1, fontFamily: font.regular },
  body: { fontSize: 16, lineHeight: 23, letterSpacing: -0.05, fontFamily: font.regular },
  bodySm: { fontSize: 14, lineHeight: 20, letterSpacing: 0, fontFamily: font.regular },
  caption: { fontSize: 12.5, lineHeight: 17, letterSpacing: 0.05, fontFamily: font.medium },
  micro: { fontSize: 11, lineHeight: 14, letterSpacing: 0.2, fontFamily: font.semibold },
} as const;

export type TypeVariant = keyof typeof type;
