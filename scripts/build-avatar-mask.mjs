/**
 * Regenerates the avatar recolour region mask + calibration statistics.
 *
 *   node scripts/build-avatar-mask.mjs
 *
 * Reads the baked base-colour atlas straight out of
 * `public/3d/avatar/bridal-model.glb`, classifies every pixel as skin /
 * dress / untouched using the calibrated rules below, then writes:
 *
 *   - public/3d/avatar/bridal-masks.png   (R = skin, G = dress)
 *   - a stats JSON on stdout — paste into `lib/avatar/recolor.ts`
 *     (SKIN_STATS / DRESS_STATS) whenever the GLB changes.
 *
 * Requires `sharp` (already present via Next.js; install with
 * `npm i -D sharp` if the import fails).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("sharp is required to run this script: npm i -D sharp");
  process.exit(1);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const GLB_PATH = path.join(ROOT, "public/3d/avatar/bridal-model.glb");
const MASK_PATH = path.join(ROOT, "public/3d/avatar/bridal-masks.png");

/* ------------------------------------------------------------------ */
/* GLB container parsing                                               */
/* ------------------------------------------------------------------ */

function extractBaseColorJpeg(glb) {
  if (glb.readUInt32LE(0) !== 0x46546c67) throw new Error("not a GLB file");
  let offset = 12;
  let json = null;
  let bin = null;
  while (offset + 8 <= glb.length) {
    const len = glb.readUInt32LE(offset);
    const type = glb.readUInt32LE(offset + 4);
    const chunk = glb.subarray(offset + 8, offset + 8 + len);
    if (type === 0x4e4f534a) json = JSON.parse(chunk.toString("utf8"));
    else if (type === 0x004e4942) bin = chunk;
    offset += 8 + len;
  }
  if (!json || !bin) throw new Error("GLB missing JSON/BIN chunk");

  const material = json.materials?.[0];
  const texIdx = material?.pbrMetallicRoughness?.baseColorTexture?.index;
  if (texIdx === undefined) throw new Error("material 0 has no baseColor texture");
  const sourceIdx = json.textures?.[texIdx]?.source;
  if (sourceIdx === undefined) throw new Error("texture has no image source");
  const image = json.images?.[sourceIdx];
  if (!image) throw new Error("image not found");

  if (image.bufferView !== undefined) {
    const bv = json.bufferViews[image.bufferView];
    const start = bv.byteOffset ?? 0;
    return Buffer.from(bin.subarray(start, start + bv.byteLength));
  }
  if (image.uri?.startsWith("data:")) {
    return Buffer.from(image.uri.split(",")[1], "base64");
  }
  if (image.uri) {
    return fs.readFileSync(path.join(path.dirname(GLB_PATH), decodeURIComponent(image.uri)));
  }
  throw new Error("unsupported image storage");
}

/* ------------------------------------------------------------------ */
/* Calibrated classifier (keep in sync with the shipped mask)          */
/* ------------------------------------------------------------------ */

// Skin islands of the 2048² atlas (arm/hand, neck/chest, belly, faces).
const SKIN_RECTS = [
  [0, 0, 350, 330],
  [1780, 140, 2048, 700],
  [185, 1540, 510, 2048],
  [0, 1760, 190, 2048],
  [960, 1700, 1700, 2048],
];
// Lip zones block DRESS recolour only (skin around them still recolours).
const LIP_RECTS = [
  [1170, 1875, 1212, 1910],
  [1098, 1912, 1145, 1948],
  [8, 1955, 58, 2005],
];

function inAny(x, y, rects) {
  for (const [x0, y0, x1, y1] of rects)
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  return false;
}

function rgbToHsv(r, g, b) {
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const d = mx - mn;
  let h = 0;
  if (d !== 0) {
    if (mx === r) h = ((g - b) / d) % 6;
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, mx === 0 ? 0 : d / mx, mx / 255];
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  let h = 0;
  let s = 0;
  const d = mx - mn;
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    if (mx === r) h = ((g - b) / d) % 6;
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, s, l];
}

const skinColorTest = (h, s, v) => h >= 6 && h <= 37 && s <= 0.65 && v >= 0.33;

function classify(x, y, r, g, b) {
  const [h, s, v] = rgbToHsv(r, g, b);
  const inRect = inAny(x, y, SKIN_RECTS);
  if (inRect && skinColorTest(h, s, v)) return 1;
  if (h >= 38 && h <= 85 && s <= 0.8 && v >= 0.3) return 0; // gold/pearl/cream
  const dress = inRect
    ? r - g >= 28 && v >= 0.2
    : r - g >= 18 && r >= b * 0.9 && v >= 0.22;
  if (dress && !inAny(x, y, LIP_RECTS)) return 2;
  return 0;
}

function percentile(hist, q) {
  const total = hist.reduce((a, b) => a + b, 0);
  let acc = 0;
  for (let i = 0; i < hist.length; i++) {
    acc += hist[i];
    if (acc >= total * q) return i;
  }
  return hist.length - 1;
}

function skinStats(region, data, w, ch) {
  const vHist = new Uint32Array(256);
  const sHist = new Uint32Array(101);
  const hHist = new Uint32Array(361);
  let n = 0;
  for (let i = 0, p = 0; i < region.length; i++, p += ch) {
    if (region[i] !== 1) continue;
    const [h, s, v] = rgbToHsv(data[p], data[p + 1], data[p + 2]);
    vHist[Math.round(v * 255)]++;
    sHist[Math.round(s * 100)]++;
    hHist[Math.round(h)]++;
    n++;
  }
  return {
    n,
    refV: percentile(vHist, 0.5) / 255,
    medSHsv: percentile(sHist, 0.5) / 100,
    medH: percentile(hHist, 0.5),
  };
}

function dressStats(region, data, w, ch) {
  const lHist = new Uint32Array(256);
  const sHist = new Uint32Array(101);
  const hHist = new Uint32Array(361);
  let n = 0;
  for (let i = 0, p = 0; i < region.length; i++, p += ch) {
    if (region[i] !== 2) continue;
    const [h, s, l] = rgbToHsl(data[p], data[p + 1], data[p + 2]);
    lHist[Math.round(l * 255)]++;
    sHist[Math.round(s * 100)]++;
    hHist[Math.round(h)]++;
    n++;
  }
  return {
    n,
    p02: percentile(lHist, 0.02) / 255,
    p50: percentile(lHist, 0.5) / 255,
    p98: percentile(lHist, 0.98) / 255,
    medSHsl: percentile(sHist, 0.5) / 100,
    medH: percentile(hHist, 0.5),
  };
}

/* ------------------------------------------------------------------ */

(async () => {
  const jpeg = extractBaseColorJpeg(fs.readFileSync(GLB_PATH));
  const { data, info } = await sharp(jpeg).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: ch } = info;

  const region = new Uint8Array(w * h);
  const mask = Buffer.alloc(w * h * 3);
  for (let y = 0, p = 0, q = 0; y < h; y++) {
    for (let x = 0; x < w; x++, p += ch, q += 3) {
      const cls = classify(x, y, data[p], data[p + 1], data[p + 2]);
      region[y * w + x] = cls;
      if (cls === 1) mask[q] = 255;
      else if (cls === 2) mask[q + 1] = 255;
    }
  }

  const skin = skinStats(region, data, w, ch);
  const dress = dressStats(region, data, w, ch);

  await sharp(mask, { raw: { width: w, height: h, channels: 3 } })
    .png({ compressionLevel: 9, palette: true })
    .toFile(MASK_PATH);

  console.log("wrote", path.relative(ROOT, MASK_PATH).replace(/\\/g, "/"));
  console.log("skin  px %", ((skin.n / (w * h)) * 100).toFixed(1));
  console.log("dress px %", ((dress.n / (w * h)) * 100).toFixed(1));
  console.log("paste these into lib/avatar/recolor.ts:");
  console.log(JSON.stringify({ SKIN_STATS: skin, DRESS_STATS: dress }, null, 2));
})();
