import type { PlanetId } from "@naksha/engine";
import type { GlassIconName } from "@naksha/core/types";

/** Static requires: Metro needs literal paths to bundle images. */
export const GLASS_ICONS: Record<GlassIconName, { light: number; dark: number }> = {
  today: { light: require("@/assets/icons/ui/today-light.png"), dark: require("@/assets/icons/ui/today-dark.png") },
  kundli: { light: require("@/assets/icons/ui/kundli-light.png"), dark: require("@/assets/icons/ui/kundli-dark.png") },
  ask: { light: require("@/assets/icons/ui/ask-light.png"), dark: require("@/assets/icons/ui/ask-dark.png") },
  match: { light: require("@/assets/icons/ui/match-light.png"), dark: require("@/assets/icons/ui/match-dark.png") },
  learn: { light: require("@/assets/icons/ui/learn-light.png"), dark: require("@/assets/icons/ui/learn-dark.png") },
  panchang: { light: require("@/assets/icons/ui/panchang-light.png"), dark: require("@/assets/icons/ui/panchang-dark.png") },
  upload: { light: require("@/assets/icons/ui/upload-light.png"), dark: require("@/assets/icons/ui/upload-dark.png") },
  profile: { light: require("@/assets/icons/ui/profile-light.png"), dark: require("@/assets/icons/ui/profile-dark.png") },
  settings: { light: require("@/assets/icons/ui/settings-light.png"), dark: require("@/assets/icons/ui/settings-dark.png") },
  bell: { light: require("@/assets/icons/ui/bell-light.png"), dark: require("@/assets/icons/ui/bell-dark.png") },
  dasha: { light: require("@/assets/icons/ui/dasha-light.png"), dark: require("@/assets/icons/ui/dasha-dark.png") },
  nakshatra: { light: require("@/assets/icons/ui/nakshatra-light.png"), dark: require("@/assets/icons/ui/nakshatra-dark.png") },
  transit: { light: require("@/assets/icons/ui/transit-light.png"), dark: require("@/assets/icons/ui/transit-dark.png") },
  insight: { light: require("@/assets/icons/ui/insight-light.png"), dark: require("@/assets/icons/ui/insight-dark.png") },
  yoga: { light: require("@/assets/icons/ui/yoga-light.png"), dark: require("@/assets/icons/ui/yoga-dark.png") },
  shield: { light: require("@/assets/icons/ui/shield-light.png"), dark: require("@/assets/icons/ui/shield-dark.png") },
};

export const PLANETS: Record<PlanetId, number> = {
  sun: require("@/assets/planets/sun.png"),
  moon: require("@/assets/planets/moon.png"),
  mars: require("@/assets/planets/mars.png"),
  mercury: require("@/assets/planets/mercury.png"),
  jupiter: require("@/assets/planets/jupiter.png"),
  venus: require("@/assets/planets/venus.png"),
  saturn: require("@/assets/planets/saturn.png"),
  rahu: require("@/assets/planets/rahu.png"),
  ketu: require("@/assets/planets/ketu.png"),
};

export const ZODIAC: number[] = [
  require("@/assets/icons/zodiac/aries.png"),
  require("@/assets/icons/zodiac/taurus.png"),
  require("@/assets/icons/zodiac/gemini.png"),
  require("@/assets/icons/zodiac/cancer.png"),
  require("@/assets/icons/zodiac/leo.png"),
  require("@/assets/icons/zodiac/virgo.png"),
  require("@/assets/icons/zodiac/libra.png"),
  require("@/assets/icons/zodiac/scorpio.png"),
  require("@/assets/icons/zodiac/sagittarius.png"),
  require("@/assets/icons/zodiac/capricorn.png"),
  require("@/assets/icons/zodiac/aquarius.png"),
  require("@/assets/icons/zodiac/pisces.png"),
];

export const ART = {
  orb: require("@/assets/art/orb.png") as number,
  skyDark: require("@/assets/art/sky-dark.jpg") as number,
  skyLight: require("@/assets/art/sky-light.jpg") as number,
};

export const TAB_ICONS = {
  today: { light: require("@/assets/icons/tab/today-light.png"), dark: require("@/assets/icons/tab/today-dark.png") },
  kundli: { light: require("@/assets/icons/tab/kundli-light.png"), dark: require("@/assets/icons/tab/kundli-dark.png") },
  ask: { light: require("@/assets/icons/tab/ask-light.png"), dark: require("@/assets/icons/tab/ask-dark.png") },
  match: { light: require("@/assets/icons/tab/match-light.png"), dark: require("@/assets/icons/tab/match-dark.png") },
  more: { light: require("@/assets/icons/tab/more-light.png"), dark: require("@/assets/icons/tab/more-dark.png") },
} as const;
