# The manuscript direction: research and spec

Written 13 Nov 2026. The brief: a paid report should feel like a janam patri a
family would keep, not a SaaS PDF. This is what the sources actually show, and
the rules we take from them.

## Sources read

| Source | What it gives |
|---|---|
| [Penn Ms. Indic 3](https://colenda.library.upenn.edu/catalog/81431-p3f082) — janmapatrikā, 1770 | 30 sheets joined, 11.3 m × 28 cm; black and red Devanagari; yellow floral margins down **both** sides; 29 painted figures interleaved through the text, never appended |
| [V&A horoscope scroll](https://collections.vam.ac.uk/item/O403672/manuscript-scroll/), Mumbai 1850 | 19 cm wide; head panel in the order kalasha → Ganesha → Gajalakshmi |
| [V&A Kalpasutra folio](https://collections.vam.ac.uk/item/O140370/kalpasutra-manuscript-page-unknown/) | Double-ruled red margins; colophon in red; central lozenge decorated but unpierced; folio number at the foot of the right margin |
| [JAINpedia, how to read a manuscript](https://jainpedia.org/resources/how-to-read-a-jain-manuscript) | Red is reserved for the auspicious sign, the danda, verse numbers, section titles, the colophon and the margin discs |
| [Tiro Devanagari Sanskrit](https://www.tiro.com/fonts/tiro-devanagari-sanskrit) | Fiona Ross and John Hudson, commissioned for the Murty Classical Library; styled on the Nirnaya Sagar Press metal types; traditional conjuncts; Latin subset carries full IAST |
| [Castoro](https://www.tiro.com/fonts/castoro) | Tiro's own Latin companion for their Indic faces; shares their vertical metrics, so one size and one line-height serve both scripts |

## Palette (all contrast figures measured)

| Token | Paper | Lamp black | Job |
|---|---|---|---|
| `--paper` | `#f6eedf` | `#14110d` | Ground. Burnished kagazi, never `#fff` |
| `--paper-2` | `#efe3ce` | `#1d1912` | Table header bands, head panel |
| `--ink` | `#1c1a16` | `#efe6d4` | Every word of prose, every chart stroke. 15.07:1 / 15.18:1 |
| `--ink-2` | `#4a443a` | `#bdb19a` | Secondary prose. 8.36:1 / 8.89:1 |
| `--ink-3` | `#7a7265` | `#8e856f` | Folio furniture, captions. 4.12:1 — 14 px+ only |
| `--hingul` | `#b3291e` | `#e2593f` | Vermilion. **Structure only**: headings, dandas, verse numerals, rules, colophon. 5.60:1 / 5.14:1 |
| `--sindura` | `#c04a1e` | `#e8845a` | Red lead. Cover title and the 12 % heading wash. Never at body size |
| `--ochre` | `#d9a520` | `#d9a520` | The two margin bands. Identical in both modes — they are the document's identity |
| `--indigo` | `#233a5e` | `#7fa8c9` | The one cool ink: transliteration, chart sign numerals |

No third and fourth ink for status. Green-benefic / amber-caution is the most
SaaS thing available; the tradition carries a judgement as a red mark or a size
step.

## Type

- Devanagari and all Sanskrit: **Tiro Devanagari Sanskrit**, `line-height: 1.85`
  minimum (tighter clips the matras), `font-synthesis: none` (one weight — a
  faked bold smears the script).
- Latin: **Castoro**. One stack, `'Castoro','Tiro Devanagari Sanskrit',serif`,
  no per-script size override.
- Hindi copy gets **Tiro Devanagari Hindi** via `[lang="hi"]`; the Sanskrit
  conjuncts are subtly wrong for Hindi.
- Figtree stays for buttons and form fields only. Pairing Devanagari with a
  geometric sans is the single choice that makes every Vedic site read as a
  dashboard.

## Page furniture

- **Margin bands** run unbroken the whole length and never turn a corner. Two
  running bands are a roll; a four-sided frame with corner ornaments is a
  diploma.
- **One divider in the whole system**: hairline black / vermilion / hairline
  black. Section breaks, margin rules, chart frame and table heads all use it.
- **The lozenge** — the vestigial palm-leaf string hole — once per section,
  centred, and kept empty. An om or a logo inside turns furniture into a badge.
- **Flanked numerals** `॥ 7 ॥` in place of "7." for section numbering.
- **Tables are the Panchang register**: hairline rules on every cell edge,
  12.5 px, no zebra striping, no card, tabular numerals, red at row level only.
- **Colophon** closes the document in vermilion: calculation system, the date in
  both Samvat and CE, and the report ID as a shelfmark.
- **Print**: A4 portrait, `margin: 0`, `print-color-adjust: exact`, bands bleeding
  to the sheet edge on every page, hairlines re-emitted at 0.25 mm or they
  disappear on paper.

## Do not

Mandala or jaali wallpaper behind text · gold gradients and glow · `#FF9933` and
the tricolour · faux-Devanagari Latin faces (Samarkan and clones) · Devanagari
paired with Inter/Poppins/Montserrat · status colours · four-sided frames with
corner flourishes · rounded corners, card shadows, status pills, progress meters
· purple starfields and 360° zodiac wheels (Jyotisha uses square and diamond
charts) · deity clipart sprinkled as accent icons — the deity appears once, at
the head, at full width · tiled parchment JPEGs, sepia, torn edges · centring
everything · a shloka set as a centred italic pull-quote · a 40-page PDF with a
page-number footer.

## Demos

Three directions at `/reports/design-demo` (noindex): **Janam Patri** (the full
roll), **Pothi** (the Murty book page), **Panchang** (the almanac register).
Each has a Paper / Lamp black switch. Delete the route once one is chosen.

Still to commission in ChatGPT, in the `/icons/ui` style: kalasha, Shri Ganesha
and Gajalakshmi for the head panel, and the cover seal.
