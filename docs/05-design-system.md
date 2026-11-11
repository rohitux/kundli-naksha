# Design system: "Kundli Naksha 2026"

Replaces the first "Yantra" system (serif display type, paper and plate panels), which the founder rejected as dated. The new direction comes from the founder's reference boards: cosmic glass apps, Proxima-style chat, a journey-style daily view and WHOOP-style daily summary rings.

## Concept

A calm night sky that you can touch. Content sits on soft frosted surfaces over a slowly drifting aurora. 3D glass icons, planet orbs and zodiac art make every screen feel made, not assembled. Motion is springy and always optional.

## Colour

Tokens live in `apps/web/src/app/globals.css` and swap under `[data-theme="dark"]`.

- Surfaces: `bg`, `card`, `card-2`, `card-3` (light `#f2f2f6` / `#fff` / `#f4f4f8` / `#ebebf1`; dark `#06070c` / `#12131c` / `#191a25` / `#20212e`).
- Text: `ink`, `ink-2`, `ink-3`. Lines: `line`, `line-2`.
- Primary action is monochrome: black pill on light, white pill on dark (`primary` / `on-primary`).
- Accents, used for meaning and art only: violet, blue, sky, teal, mint (good), sun (check), coral, rose (caution), `now` (live / current).
- Moon discs: `--moon-dark-1/2`, `--moon-rim` per theme.

## Typography

- Figtree (variable) for Latin; Poppins Devanagari subset for Hindi. No serif.
- Scale: `display`, `title-1…3`, `body-lg`, `body`, `body-sm`, `caption`, `micro`, each with tuned letter-spacing. Hero headlines use tight tracking (−0.035 to −0.05em).
- Numbers use `tnum`.

## Surfaces and shape

- `.surface` (solid card with hairline), `.glass` and `.glass-strong` (frosted, for floating UI: tab bar, rail, sheets, chips over art).
- Radii 32 / 26 / 20 / 14 (`--radius-xl/lg/md/sm`). Pills everywhere for buttons, tabs and chips.
- `Aurora` per screen with a tone: dawn (Today), violet (Kundli, Ask, Calendar), ocean (Upload, Settings), rose (Match), teal (Learn), gold (Profiles).

## Art assets

All generated in the founder's ChatGPT thread, then sliced and cleaned locally.

- 16 glass UI icons, light and dark versions: `public/icons/ui/{name}-{light|dark}.png`, used through `<GlassIcon name>`.
- 12 zodiac icons: `public/icons/zodiac/*.png`, through `<ZodiacIcon sign>`.
- 9 planet orbs: `public/planets/*.png`, through `<PlanetOrb id>`; also drawn inside the North and South charts.
- `art/orb.png` (assistant and brand orb), `art/sky-dark.jpg`, `art/sky-light.jpg`.

## Signature components

- Daily summary card with three animated rings (Moon strength, Tara, Tithi), a sun-path arc and a journey timeline (Today).
- Proxima-style chat: large gradient greeting, suggestion tiles with glass icons, rounded composer with attach and voice, answer actions (helpful, copy, read aloud) and chart-reference chips (Ask).
- Upload drop zone with orbiting planets, document scan animation, planet tiles for review and a match ring (Upload).
- Pair picker with swap animation, gradient Guna gauge, colour-coded koota bars (Match).
- Winding lesson path with progress line, pulsing current node and a quiz celebration (Learn).
- Moon-phase month grid with observance filters and a day detail card (Calendar).
- Pill tab bars with a shared `layoutId` thumb (Kundli tabs, calendar filters, segmented controls).

## Motion

- `motion/react`, wrapped in `<MotionConfig reducedMotion="user">`: transforms stop when the user prefers reduced motion.
- Defaults: spring, ~0.5s, low bounce. Entrances fade, rise and un-blur (`Rise`). Press feedback is `scale(0.96)` (`.pressable`).
- Ambient motion (aurora drift, orbiting planets, floating chips) is slow (14–60s loops) and CSS or transform based.

## Accessibility

- Every icon image is decorative (`aria-hidden`) unless it carries meaning; controls keep text labels.
- Focus rings use `--focus`. Radio and switch patterns keep native semantics (`role="radio"`, `role="switch"`, `aria-pressed`).
- Contrast checked in both themes; moon discs were darkened in light mode for legibility.

## Component states

Buttons: primary, secondary, ghost, glass, danger; sizes sm, md, lg. Tags: neutral, now, sun, sky, mint, rose, violet. Inputs: 56px tall, `card-2` fill, 18px radius.
