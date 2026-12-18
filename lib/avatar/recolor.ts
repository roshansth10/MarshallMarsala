/**
 * Texture-space recolouring for the bridal avatar GLB.
 *
 * `bridal-model.glb` ships as a single combined mesh whose baked base-colour
 * atlas (2048² JPEG) contains the dress, skin, hair, jewellery and makeup in
 * one image. This module re-skins **only** the dress and skin regions of that
 * atlas at runtime, leaving hair, eyes, lips, pearls and gold embroidery on
 * their original pixels.
 *
 * Region membership comes from a prebuilt mask asset
 * (`public/3d/avatar/bridal-masks.png`, R = skin, G = dress) generated offline
 * from the same atlas. The calibration statistics below were measured on that
 * atlas and must be regenerated together with the mask if the GLB changes —
 * see `scripts/build-avatar-mask.mjs`.
 */

/** Region mask aligned 1:1 with the GLB's base-colour atlas. */
export const AVATAR_MASK_URL = "/3d/avatar/bridal-masks.png";

/** HSV statistics of the skin regions of the original atlas. */
const SKIN_STATS = {
  /** Median value (brightness) of skin pixels — target for exact swatch match. */
  refV: 0.8117647058823529,
  /** Median HSV saturation of skin pixels. */
  medSHsv: 0.4,
  /** Median hue (degrees) of skin pixels. */
  medH: 24,
};

/** HSL statistics of the dress regions of the original atlas. */
const DRESS_STATS = {
  /** 2nd percentile lightness — the darkest dress pixels sit here. */
  p02: 0.1803921568627451,
  /** Median lightness — pivot the recolour re-centres the span on. */
  p50: 0.3058823529411765,
  /** 98th percentile lightness — the brightest dress pixels sit here. */
  p98: 0.7019607843137254,
  /** Median HSL saturation of dress pixels. */
  medSHsl: 0.44,
  /** Median hue (degrees) of dress pixels. */
  medH: 13,
};

/**
 * Fraction of the original tonal span a recolour may span below the target
 * lightness. Tuned so Charcoal (`#242020`) reproduces its calibrated range
 * (`[0.06, 0.33]`) while light swatches keep visible shadow detail.
 */
const DRESS_SPAN_DOWN = 0.55;
/** Same, above the target lightness — capped so highlights never dominate. */
const DRESS_SPAN_UP_MAX = 0.5;
/** Floor on lightness-dependent chroma scaling (see {@link applyRecolor}). */
const DRESS_CHROMA_DENOM_FLOOR = 0.25;

/** Region classes stored in {@link RecolorPlan.region}. */
export const REGION_NONE = 0;
export const REGION_SKIN = 1;
export const REGION_DRESS = 2;

const HUE_TO_U8 = 255 / 360;
const U8_TO_HUE = 360 / 255;

export interface RecolorPlan {
  width: number;
  height: number;
  /** Per-pixel region class (REGION_*). */
  region: Uint8Array;
  /** Quantised source hue (0-255 ⇒ 0-360°) of classified pixels. */
  hue: Uint8Array;
  /** Quantised source saturation (0-255 ⇒ 0-1) of classified pixels. */
  sat: Uint8Array;
  /** Quantised source value (skin) / lightness (dress), 0-255 ⇒ 0-1. */
  lvl: Uint8Array;
  /** Untouched original pixels — also supplies the unclassified background. */
  base: ImageData;
  /** Reusable output buffer (base copy + recoloured regions). */
  out: ImageData;
}

/* ------------------------------------------------------------------ */
/* Colour helpers                                                      */
/* ------------------------------------------------------------------ */

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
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

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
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

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function hsvToRgbInto(h: number, s: number, v: number, out: Uint8ClampedArray, p: number) {
  h = ((h % 360) + 360) % 360;
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r: number;
  let g: number;
  let b: number;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  out[p] = (r + m) * 255;
  out[p + 1] = (g + m) * 255;
  out[p + 2] = (b + m) * 255;
}

function hue2rgb(p: number, q: number, t: number): number {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}

function hslToRgbInto(h: number, s: number, l: number, out: Uint8ClampedArray, p: number) {
  h = ((h % 360) + 360) % 360;
  if (s === 0) {
    const v = l * 255;
    out[p] = v;
    out[p + 1] = v;
    out[p + 2] = v;
    return;
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const pL = 2 * l - q;
  const hk = h / 360;
  out[p] = hue2rgb(pL, q, hk + 1 / 3) * 255;
  out[p + 1] = hue2rgb(pL, q, hk) * 255;
  out[p + 2] = hue2rgb(pL, q, hk - 1 / 3) * 255;
}

/* ------------------------------------------------------------------ */
/* Plan construction                                                   */
/* ------------------------------------------------------------------ */

/**
 * Builds a reusable recolour plan from the original base-colour pixels and
 * the region mask. Returns `null` when the mask does not align with the
 * texture (wrong asset), in which case callers keep the original texture.
 */
export function buildRecolorPlan(base: ImageData, mask: ImageData): RecolorPlan | null {
  const { width: w, height: h } = base;
  if (mask.width !== w || mask.height !== h) return null;

  const n = w * h;
  const md = mask.data;
  const bd = base.data;
  const region = new Uint8Array(n);
  const hue = new Uint8Array(n);
  const sat = new Uint8Array(n);
  const lvl = new Uint8Array(n);

  for (let i = 0, p = 0; i < n; i++, p += 4) {
    const cls = md[p] > 127 ? REGION_SKIN : md[p + 1] > 127 ? REGION_DRESS : REGION_NONE;
    if (cls === REGION_NONE) continue;
    region[i] = cls;
    if (cls === REGION_SKIN) {
      const [hh, ss, vv] = rgbToHsv(bd[p], bd[p + 1], bd[p + 2]);
      hue[i] = Math.round(hh * HUE_TO_U8);
      sat[i] = Math.round(ss * 255);
      lvl[i] = Math.round(vv * 255);
    } else {
      const [hh, ss, ll] = rgbToHsl(bd[p], bd[p + 1], bd[p + 2]);
      hue[i] = Math.round(hh * HUE_TO_U8);
      sat[i] = Math.round(ss * 255);
      lvl[i] = Math.round(ll * 255);
    }
  }

  return {
    width: w,
    height: h,
    region,
    hue,
    sat,
    lvl,
    base,
    out: new ImageData(new Uint8ClampedArray(bd), w, h),
  };
}

/* ------------------------------------------------------------------ */
/* Recolour application                                                */
/* ------------------------------------------------------------------ */

interface DressParams {
  /** Target hue (degrees). */
  th: number;
  /** Target lightness — the anchor the original span is re-centred on. */
  tl: number;
  /**
   * RGB chroma (max − min channel) of the target swatch. HSL saturation alone
   * is misleading here: a near-white swatch such as `#F8F4ED` reports
   * `s = 0.44`, which — applied at a mid lightness — renders as saturated
   * orange. Re-expressing the target's chroma at each pixel's new lightness
   * keeps light swatches pale and dark swatches deep.
   */
  chroma: number;
  /** Lightness scale for pixels darker than the median. */
  sDown: number;
  /** Lightness scale for pixels brighter than the median. */
  sUp: number;
  /** Median original lightness — the pivot of the remap. */
  p50: number;
  medS: number;
  medH: number;
}

interface SkinParams {
  th: number;
  ts: number;
  k: number;
  medS: number;
  medH: number;
}

function compileDress(hex: string): DressParams {
  const [th, ts, tl] = rgbToHsl(...hexToRgb(hex));
  const below = Math.max(1e-4, DRESS_STATS.p50 - DRESS_STATS.p02);
  const above = Math.max(1e-4, DRESS_STATS.p98 - DRESS_STATS.p50);
  return {
    th,
    tl,
    chroma: (1 - Math.abs(2 * tl - 1)) * ts,
    sDown: Math.min(1, (DRESS_SPAN_DOWN * tl) / below),
    sUp: Math.min(DRESS_SPAN_UP_MAX, (DRESS_SPAN_DOWN * (1 - tl)) / above),
    p50: DRESS_STATS.p50,
    medS: DRESS_STATS.medSHsl,
    medH: DRESS_STATS.medH,
  };
}

function compileSkin(hex: string): SkinParams {
  const [th, ts, tv] = rgbToHsv(...hexToRgb(hex));
  return {
    th,
    ts,
    k: tv / Math.max(0.05, SKIN_STATS.refV),
    medS: SKIN_STATS.medSHsv,
    medH: SKIN_STATS.medH,
  };
}

/** Soft-highlight clip so bright speculars stay creamy instead of clipping flat. */
function softClip(x: number): number {
  return x <= 0.85 ? x : 0.85 + 0.15 * Math.tanh((x - 0.85) / 0.15);
}

/**
 * Writes a recoloured copy of the plan's original pixels into `plan.out`.
 * Unclassified pixels (hair, eyes, lips, jewellery, padding) keep their
 * original colour. `dressHex` / `skinHex` may be `null` to leave that region
 * untouched. Returns the populated output buffer, or `null` when neither
 * region is customised.
 */
export function applyRecolor(
  plan: RecolorPlan,
  dressHex: string | null,
  skinHex: string | null
): ImageData | null {
  if (!dressHex && !skinHex) return null;

  const rd = dressHex ? compileDress(dressHex) : null;
  const rs = skinHex ? compileSkin(skinHex) : null;

  const { region, hue, sat, lvl, out } = plan;
  const d = out.data;
  d.set(plan.base.data);

  const n = plan.width * plan.height;
  for (let i = 0, p = 0; i < n; i++, p += 4) {
    const cls = region[i];
    if (cls === REGION_SKIN) {
      if (!rs) continue;
      const oh = hue[i] * U8_TO_HUE;
      const os = sat[i] / 255;
      const ov = lvl[i] / 255;
      const nv = Math.min(1, softClip(ov * rs.k));
      const ns = Math.min(1, rs.ts * (rs.medS > 0.01 ? os / rs.medS : 1));
      hsvToRgbInto(rs.th + (oh - rs.medH), ns, nv, d, p);
    } else if (cls === REGION_DRESS) {
      if (!rd) continue;
      const oh = hue[i] * U8_TO_HUE;
      const os = sat[i] / 255;
      const ol = lvl[i] / 255;
      // Re-centre the original tonal span on the target lightness: pixels at
      // the median land exactly on the swatch, shadows/highlights keep their
      // relative spread, and neither end clamps flat.
      const nl = Math.min(
        1,
        Math.max(
          0,
          ol > rd.p50
            ? rd.tl + (ol - rd.p50) * rd.sUp
            : rd.tl - (rd.p50 - ol) * rd.sDown
        )
      );
      // Carry the target's RGB chroma across to the new lightness so pale
      // swatches stay pale instead of saturating into mid-tones.
      const denom = Math.max(
        DRESS_CHROMA_DENOM_FLOOR,
        1 - Math.abs(2 * nl - 1)
      );
      const rel = rd.medS > 0.01 ? os / rd.medS : 1;
      const ns = Math.min(1, (rd.chroma * rel) / denom);
      hslToRgbInto(rd.th + (oh - rd.medH), ns, nl, d, p);
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Asset loading & caching                                             */
/* ------------------------------------------------------------------ */

function drawToImageData(img: CanvasImageSource): ImageData | null {
  try {
    // Structural check: SVG elements expose `width` as SVGAnimatedLength.
    const probe = img as { width?: unknown; height?: unknown };
    const w = typeof probe.width === "number" ? probe.width : 0;
    const h = typeof probe.height === "number" ? probe.height : 0;
    if (!w || !h) return null;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }
}

let maskPromise: Promise<ImageData | null> | null = null;

/** Loads (once) and decodes the region mask aligned with the base-colour atlas. */
export function loadAvatarMask(): Promise<ImageData | null> {
  if (!maskPromise) {
    maskPromise = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(drawToImageData(img));
      img.onerror = () => resolve(null);
      img.src = AVATAR_MASK_URL;
    });
  }
  return maskPromise;
}

const imageDataCache = new WeakMap<object, ImageData | null>();
const planCache = new WeakMap<object, RecolorPlan | null>();

/**
 * Resolves a recolour plan for the GLB's base-colour image, decoding the
 * mask once and caching the (expensive) per-pixel precomputation across
 * mounts. Resolves `null` when assets are missing or misaligned — callers
 * then keep the original texture.
 */
export async function getRecolorPlan(img: CanvasImageSource): Promise<RecolorPlan | null> {
  const cached = planCache.get(img as object);
  if (cached) return cached;

  let base = imageDataCache.get(img as object);
  if (!base) {
    base = drawToImageData(img);
    if (base) imageDataCache.set(img as object, base); // only cache successes
  }

  const mask = await loadAvatarMask();
  const plan = base && mask ? buildRecolorPlan(base, mask) : null;
  if (plan) planCache.set(img as object, plan);
  return plan;
}
