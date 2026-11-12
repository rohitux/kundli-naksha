// Generates the world-tool glass icons (same two-blob glass style as /icons/ui).
// Glyphs: lucide line icons, a few hand-drawn paths, or Chinese characters.
const path = require("path");
const ROOT = path.resolve(__dirname, "../../..");
const req = (m) => require(path.join(ROOT, "node_modules", m));
const React = req("react");
const { renderToStaticMarkup } = req("react-dom/server");
const L = req("lucide-react");
const sharp = req("sharp");
const OUT = path.join(ROOT, "apps/web/public/icons/world");
require("fs").mkdirSync(OUT, { recursive: true });

const C = {
  violet: ["#c4b5fd", "#8b6cff", "#6d4ee8"],
  rose: ["#fbcfe8", "#f472b6", "#db2777"],
  gold: ["#fde68a", "#fbbf24", "#e39b0b"],
  indigo: ["#c7d2fe", "#7c8cff", "#4f5fe0"],
  coral: ["#fed7c3", "#ff9466", "#f0622f"],
  orange: ["#fed7aa", "#fb9a3c", "#ea7a12"],
  sky: ["#bae6fd", "#38bdf8", "#0b8fd0"],
  teal: ["#99f6e4", "#2dd4bf", "#0f9e8c"],
  blue: ["#bfdbfe", "#5b8def", "#2f62d6"],
  mint: ["#bbf7d0", "#4ade80", "#1fa954"],
  magenta: ["#f5d0fe", "#e070f5", "#b02ed0"],
  red: ["#fecaca", "#f87171", "#dc3c3c"],
  amber: ["#fde68a", "#f6b73c", "#d98a06"],
};

// Hand-drawn glyphs on a 24-unit grid, lucide-style strokes.
const CUSTOM = {
  crystal: '<circle cx="12" cy="10" r="6.5"/><path d="M7.5 20.5h9l-1.6-3.2H9.1z"/><path d="M9.6 8.2a3 3 0 0 1 2.4-1.7"/>',
  card: '<rect x="6.5" y="3" width="11" height="18" rx="2"/><path d="m12 8.2 1.15 2.35 2.6.38-1.88 1.83.44 2.59L12 14.13l-2.31 1.22.44-2.59-1.88-1.83 2.6-.38z"/>',
  halo: '<ellipse cx="12" cy="5" rx="5.5" ry="1.8"/><path d="M12 11c-2-2.6-5.6-3.4-8.4-2.4.6 3.4 3.6 6.4 8.4 6.9 4.8-.5 7.8-3.5 8.4-6.9-2.8-1-6.4-.2-8.4 2.4z"/><path d="M12 11v8"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2M8.8 15.2l-3.2 3.2"/>',
  rings: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>',
  venn: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/><path d="M12 9.6v4.8M9.6 12h4.8"/>',
  saturn: '<circle cx="12" cy="12" r="5"/><path d="M4.2 15.8c-1.6 1.6-2 3-1.2 3.7 1.4 1.4 6.4-1.3 11-5.9s7.3-9.6 5.9-11c-.7-.8-2.1-.4-3.7 1.2"/>',
  bodygraph: '<path d="M12 2.5 15 7H9z"/><rect x="9.5" y="9" width="5" height="4" rx=".6"/><path d="m12 14.5 2.5 2.5-2.5 2.5-2.5-2.5z"/><path d="M12 7v2M12 13v1.5"/>',
  lantern: '<path d="M12 1.8v1.7"/><rect x="8.6" y="3.5" width="6.8" height="2.2" rx=".8"/><path d="M8.6 5.7C5.6 7.6 4.6 9.8 4.6 12s1 4.4 4 6.3h6.8c3-1.9 4-4.1 4-6.3s-1-4.4-4-6.3"/><path d="M10.2 5.9C9 7.8 8.6 9.9 8.6 12s.4 4.2 1.6 6.1M13.8 5.9c1.2 1.9 1.6 4 1.6 6.1s-.4 4.2-1.6 6.1"/><rect x="8.6" y="18.3" width="6.8" height="2" rx=".8"/><path d="M12 20.3v2.2"/>',
  dots: [4.5, 12, 19.5].flatMap((y) => [4.5, 12, 19.5].map((x) => `<circle cx="${x}" cy="${y}" r="1.9" fill="white" stroke="none"/>`)).join(""),
  cycle: '<circle cx="12" cy="12" r="3.2"/><path d="M12 5.2v1M12 17.8v1M5.2 12h1M17.8 12h1"/><path d="M20.5 9A9 9 0 1 0 21 13"/><path d="m21 5.5-.5 3.5-3.5-.5"/>',
};

const lucide = (name) => {
  const s = renderToStaticMarkup(React.createElement(L[name], { size: 24, color: "white", strokeWidth: 2 }));
  return s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
};

function svg({ color, glyph, char }) {
  const [hi, mid, deep] = C[color];
  const inner = char
    ? `<text x="110" y="110" text-anchor="middle" dominant-baseline="central" font-family="PingFang SC, Hiragino Sans GB, Heiti SC, sans-serif" font-size="74" font-weight="600" fill="white" filter="url(#glow)">${char}</text>`
    : `<g transform="translate(72 71) scale(3.15)" fill="none" stroke="white" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)">${glyph}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" viewBox="0 0 192 192">
  <defs>
    <linearGradient id="back" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/></linearGradient>
    <linearGradient id="front" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="${hi}" stop-opacity="0.96"/><stop offset="0.55" stop-color="${mid}" stop-opacity="0.9"/><stop offset="1" stop-color="${deep}" stop-opacity="0.92"/></linearGradient>
    <radialGradient id="shine" cx="0.32" cy="0.18" r="0.75"><stop offset="0" stop-color="white" stop-opacity="0.75"/><stop offset="0.45" stop-color="white" stop-opacity="0.12"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
    <radialGradient id="bottom" cx="0.6" cy="1.05" r="0.6"><stop offset="0" stop-color="white" stop-opacity="0.35"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4" result="b"/><feFlood flood-color="white" flood-opacity="0.65"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2"/></filter>
  </defs>
  <rect x="14" y="20" width="118" height="112" rx="46" transform="rotate(-10 73 76)" fill="url(#back)"/>
  <rect x="42" y="42" width="136" height="134" rx="50" fill="url(#front)"/>
  <rect x="42" y="42" width="136" height="134" rx="50" fill="url(#shine)"/>
  <rect x="42" y="42" width="136" height="134" rx="50" fill="url(#bottom)"/>
  <rect x="43" y="43" width="134" height="132" rx="49" fill="none" stroke="white" stroke-opacity="0.55" stroke-width="1.6" filter="url(#soft)"/>
  ${inner}
</svg>`;
}

const ICONS = {
  // tools
  tarot: { color: "violet", glyph: CUSTOM.crystal },
  yesno: { color: "rose", glyph: CUSTOM.card },
  angel: { color: "gold", glyph: CUSTOM.halo },
  dream: { color: "indigo", glyph: lucide("CloudMoon") },
  palm: { color: "coral", glyph: lucide("Hand") },
  horoscope: { color: "orange", glyph: lucide("Sun") },
  chart: { color: "violet", glyph: CUSTOM.wheel },
  rising: { color: "coral", glyph: lucide("Sunrise") },
  compat: { color: "rose", glyph: CUSTOM.rings },
  synastry: { color: "magenta", glyph: CUSTOM.venn },
  venus: { color: "rose", glyph: lucide("Venus") },
  moon: { color: "sky", glyph: lucide("MoonStar") },
  mercury: { color: "teal", glyph: lucide("RotateCcw") },
  saturn: { color: "blue", glyph: CUSTOM.saturn },
  solar: { color: "amber", glyph: CUSTOM.cycle },
  hd: { color: "mint", glyph: CUSTOM.bodygraph },
  lifepath: { color: "violet", glyph: lucide("Route") },
  name: { color: "sky", glyph: lucide("Tag") },
  loshu: { color: "gold", glyph: CUSTOM.dots },
  chinese: { color: "red", glyph: CUSTOM.lantern },
};
const ANIMALS = { rat: "鼠", ox: "牛", tiger: "虎", rabbit: "兔", dragon: "龙", snake: "蛇", horse: "马", goat: "羊", monkey: "猴", rooster: "鸡", dog: "狗", pig: "猪" };
const ANIMAL_COLOR = ["indigo", "amber", "orange", "rose", "red", "teal", "coral", "mint", "gold", "magenta", "blue", "violet"];
Object.entries(ANIMALS).forEach(([slug, ch], i) => (ICONS[`animal-${slug}`] = { color: ANIMAL_COLOR[i], char: ch }));
const DREAM = {
  snake: ["Worm", "teal"], falling: ["ArrowDown", "sky"], "teeth-falling-out": ["Smile", "blue"], water: ["Waves", "sky"], death: ["Hourglass", "indigo"],
  "being-chased": ["Footprints", "coral"], flying: ["Bird", "sky"], pregnancy: ["Egg", "rose"], ex: ["HeartCrack", "rose"], dog: ["Dog", "amber"],
  cat: ["Cat", "violet"], money: ["Coins", "gold"], house: ["House", "orange"], wedding: ["Gem", "magenta"], baby: ["Baby", "rose"],
  fire: ["Flame", "red"], spider: ["Bug", "indigo"], exam: ["NotebookPen", "blue"], car: ["Car", "coral"], hair: ["Scissors", "violet"],
  temple: ["Landmark", "amber"], god: ["HandHeart", "gold"], elephant: ["Crown", "indigo"], cow: ["Milk", "mint"], lion: ["PawPrint", "orange"],
  rain: ["CloudRain", "blue"], blood: ["Droplets", "red"], mirror: ["ScanFace", "sky"], naked: ["Eye", "magenta"], school: ["School", "blue"],
  fish: ["Fish", "teal"], moon: ["Moon", "indigo"], sun: ["Sun", "orange"], mountain: ["Mountain", "mint"], train: ["TrainFront", "violet"], flowers: ["Flower2", "rose"],
};
Object.entries(DREAM).forEach(([slug, [icon, color]]) => (ICONS[`dream-${slug}`] = { color, glyph: lucide(icon) }));

(async () => {
  for (const [name, spec] of Object.entries(ICONS)) {
    await sharp(Buffer.from(svg(spec))).resize(192, 192).png({ compressionLevel: 9 }).toFile(path.join(OUT, `${name}.png`));
  }
  // Contact sheet for review.
  const names = Object.keys(ICONS);
  const per = 12, cell = 100;
  const comps = await Promise.all(names.map(async (n, i) => ({ input: await sharp(path.join(OUT, `${n}.png`)).resize(cell - 8, cell - 8).toBuffer(), left: (i % per) * cell + 4, top: Math.floor(i / per) * cell + 4 })));
  await sharp({ create: { width: per * cell, height: Math.ceil(names.length / per) * cell, channels: 4, background: { r: 18, g: 19, b: 28, alpha: 1 } } }).composite(comps).png().toFile(path.join(require("os").tmpdir(), "world-icons-sheet.png"));
  console.log("icons:", names.length);
})();
