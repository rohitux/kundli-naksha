/**
 * Slice a ChatGPT icon sheet into individual transparent 192px PNGs.
 *
 * The sheet arrives as a grid of glass icons on a flat or checkerboard
 * background. Two steps make this robust even when the grid is uneven:
 *  1. Background is flood-filled from the border through "neutral and bright"
 *     pixels, so white glyphs INSIDE an icon are kept (they are enclosed by
 *     saturated colour and never reached from the edge).
 *  2. Each icon is found as its own connected shape, then shapes are sorted
 *     into reading order — never cropped on a fixed grid, which clips
 *     neighbours when the model spaces the icons unevenly.
 *
 * Usage: node slice-icon-sheet.cjs <sheet.png> <cols> <rows> <outDir> name1,name2,...
 */
const path = require("path");
const sharp = require(path.join(__dirname, "../../../node_modules/sharp"));

const [, , file, colsS, rowsS, outDir, namesS] = process.argv;
const cols = Number(colsS);
const rows = Number(rowsS);
const names = namesS.split(",");

const NEUTRAL = 20; // max channel spread still counted as grey
const BRIGHT = 180; // minimum brightness for background

(async () => {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const bgLike = (i) => {
    if (data[i + 3] < 24) return true;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    return Math.max(r, g, b) - Math.min(r, g, b) <= NEUTRAL && (r + g + b) / 3 >= BRIGHT;
  };

  // 1. Flood fill the background inwards from every border pixel.
  const bg = new Uint8Array(W * H);
  let stack = [];
  const push = (x, y) => {
    const p = y * W + x;
    if (bg[p] || !bgLike(p * 4)) return;
    bg[p] = 1;
    stack.push(p);
  };
  for (let x = 0; x < W; x++) (push(x, 0), push(x, H - 1));
  for (let y = 0; y < H; y++) (push(0, y), push(W - 1, y));
  while (stack.length) {
    const p = stack.pop();
    const x = p % W, y = (p / W) | 0;
    if (x > 0) push(x - 1, y);
    if (x < W - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < H - 1) push(x, y + 1);
  }

  // Clear the background; soften the one-pixel rim so edges stay smooth.
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const p = y * W + x;
      const i = p * 4;
      if (bg[p]) {
        data[i + 3] = 0;
        continue;
      }
      let touching = 0;
      if (x > 0 && bg[p - 1]) touching++;
      if (x < W - 1 && bg[p + 1]) touching++;
      if (y > 0 && bg[p - W]) touching++;
      if (y < H - 1 && bg[p + W]) touching++;
      if (touching) data[i + 3] = Math.min(data[i + 3], 255 - touching * 40);
    }
  }

  // 2. Label connected shapes (8-connectivity) over everything still opaque.
  const seen = new Uint8Array(W * H);
  const shapes = [];
  const solid = (p) => data[p * 4 + 3] > 40;
  for (let sy = 0; sy < H; sy++) {
    for (let sx = 0; sx < W; sx++) {
      const start = sy * W + sx;
      if (seen[start] || !solid(start)) continue;
      let x0 = sx, y0 = sy, x1 = sx, y1 = sy, area = 0;
      seen[start] = 1;
      stack = [start];
      while (stack.length) {
        const p = stack.pop();
        const x = p % W, y = (p / W) | 0;
        area++;
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
            const np = ny * W + nx;
            if (!seen[np] && solid(np)) {
              seen[np] = 1;
              stack.push(np);
            }
          }
        }
      }
      shapes.push({ x0, y0, x1, y1, area });
    }
  }

  // Keep real icons: a cell is roughly (W/cols)², so anything under 8% of that is a speck.
  const cellArea = (W / cols) * (H / rows);
  let icons = shapes.filter((s) => s.area > cellArea * 0.08);

  // Merge shapes whose boxes overlap (a detached highlight or stray sparkle).
  let merged = true;
  while (merged) {
    merged = false;
    outer: for (let i = 0; i < icons.length; i++) {
      for (let j = i + 1; j < icons.length; j++) {
        const a = icons[i], b = icons[j];
        if (a.x0 <= b.x1 && b.x0 <= a.x1 && a.y0 <= b.y1 && b.y0 <= a.y1) {
          icons[i] = { x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1), area: a.area + b.area };
          icons.splice(j, 1);
          merged = true;
          break outer;
        }
      }
    }
  }

  // Sort into reading order: band by row (centre y), then left to right.
  icons.forEach((s) => {
    s.cx = (s.x0 + s.x1) / 2;
    s.cy = (s.y0 + s.y1) / 2;
  });
  icons.sort((a, b) => a.cy - b.cy);
  const bands = [];
  const bandH = H / rows;
  for (const s of icons) {
    const band = bands.find((b) => Math.abs(b.cy - s.cy) < bandH * 0.45);
    if (band) {
      band.items.push(s);
      band.cy = band.items.reduce((t, x) => t + x.cy, 0) / band.items.length;
    } else bands.push({ cy: s.cy, items: [s] });
  }
  const ordered = bands.flatMap((b) => b.items.sort((a, c) => a.cx - c.cx));
  console.log(`found ${ordered.length} icons in ${bands.length} rows (expected ${names.length} in ${rows})`);
  if (ordered.length !== names.length) console.log("WARNING: count mismatch — check the sheet before using these files");

  for (let k = 0; k < ordered.length && k < names.length; k++) {
    const s = ordered[k];
    const side = Math.max(s.x1 - s.x0, s.y1 - s.y0) + 1;
    const box = Math.round(side * 1.06); // small, even breathing room
    const left = Math.max(0, Math.round((s.x0 + s.x1) / 2 - box / 2));
    const top = Math.max(0, Math.round((s.y0 + s.y1) / 2 - box / 2));
    await sharp(Buffer.from(data), { raw: { width: W, height: H, channels: 4 } })
      .extract({ left, top, width: Math.min(box, W - left), height: Math.min(box, H - top) })
      .resize(192, 192, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(path.join(outDir, `${names[k]}.png`));
    console.log("wrote", names[k], `${s.x1 - s.x0 + 1}x${s.y1 - s.y0 + 1}`);
  }
})();
