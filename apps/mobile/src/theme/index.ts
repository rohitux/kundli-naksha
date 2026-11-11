import { useColorScheme } from "react-native";
import { useAppState } from "@/lib/store";
import { dark, light, type Palette } from "./tokens";

export * from "./tokens";

/** Active palette: the in-app theme setting wins, otherwise the system appearance (dark by default). */
export function useTheme(): Palette {
  const pref = useAppState((s) => s.settings.theme);
  const system = useColorScheme();
  const isDark = pref === "dark" || (pref === "system" && system !== "light");
  return isDark ? dark : light;
}

/** `#rrggbb` + opacity → rgba(). Leaves rgba() and other values untouched. */
export function alpha(color: string, a: number): string {
  if (!color.startsWith("#") || (color.length !== 7 && color.length !== 4)) return color;
  const hex = color.length === 4 ? color.slice(1).split("").map((ch) => ch + ch).join("") : color.slice(1);
  const n = parseInt(hex, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/** Shared logic speaks in CSS variables (`var(--sky)`); map them onto the active palette. */
export function resolveColor(c: Palette, value: string): string {
  const m = /^var\(--([a-z0-9-]+)\)$/.exec(value);
  if (!m) return value;
  const key = m[1]!.replace(/-([a-z0-9])/g, (_, ch: string) => ch.toUpperCase()) as keyof Palette;
  const v = c[key];
  return typeof v === "string" ? v : value;
}
