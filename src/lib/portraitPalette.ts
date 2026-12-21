import { PortraitConfig, PortraitPaletteOptions, PortraitTint } from "@/types/character";
import { TintGroup, getDefaultPaletteOptionsForRace } from "@/lib/portraitCatalog";
import type { CatalogCharacter } from "@/lib/portraitCatalog";

export interface SkinColorRamp {
  h: number;
  s: number;
  l: number;
  r: number;
  g: number;
  b: number;
  hex: string;
}

export type LayerDepthSlice =
  | "ear_root"
  | "ear_tip"
  | "ear_far"
  | "ear_near"
  | "hg_far_wing"
  | "hg_front_body";

export interface PaletteLayerTask {
  slotKey: string;
  url: string;
  filter: string;
  dx: number;
  dy: number;
  zDepth: number;
  orderIdx: number;
  flipX?: boolean;
  tintGroup: TintGroup;
  appliedTint?: PortraitTint;
  isBeastCrest?: boolean;
  isArgonianCrest?: boolean;
  depthSlice?: LayerDepthSlice;
  blinkImage?: HTMLCanvasElement | null;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return [r, g, b];
  }
  return null;
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) {
    h = (gn - bn) / d + (gn < bn ? 6 : 0);
  } else if (max === gn) {
    h = (bn - rn) / d + 2;
  } else {
    h = (rn - gn) / d + 4;
  }
  return [h * 60, s, l];
}

function hue2rgb(p: number, q: number, t: number): number {
  let tt = t;
  if (tt < 0) tt += 1;
  if (tt > 1) tt -= 1;
  if (tt < 1 / 6) return p + (q - p) * 6 * tt;
  if (tt < 1 / 2) return q;
  if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
  return p;
}

export function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = clamp(s, 0, 1);
  const ln = clamp(l, 0, 1);
  if (sn === 0) {
    const v = Math.round(ln * 255);
    return [v, v, v];
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  return [
    Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, hn) * 255),
    Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  ];
}

function isDefaultTint(tint?: PortraitTint): boolean {
  return !tint || (tint.hueRotate === 0 && tint.saturate === 100 && tint.brightness === 100);
}

/** Matches browser CSS `hue-rotate() saturate() brightness()` matrix closely in pixel space. */
export function applyTintToRgb(
  r: number,
  g: number,
  b: number,
  tint?: PortraitTint
): [number, number, number] {
  if (!tint || isDefaultTint(tint)) return [r, g, b];

  let nr = r;
  let ng = g;
  let nb = b;

  if (tint.hueRotate !== 0) {
    const rad = (tint.hueRotate * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const lumR = 0.213;
    const lumG = 0.715;
    const lumB = 0.072;
    const m00 = lumR + cos * (1 - lumR) + sin * -lumR;
    const m01 = lumG + cos * -lumG + sin * -lumG;
    const m02 = lumB + cos * -lumB + sin * (1 - lumB);
    const m10 = lumR + cos * -lumR + sin * 0.143;
    const m11 = lumG + cos * (1 - lumG) + sin * 0.14;
    const m12 = lumB + cos * -lumB + sin * -0.283;
    const m20 = lumR + cos * -lumR + sin * -(1 - lumR);
    const m21 = lumG + cos * -lumG + sin * lumG;
    const m22 = lumB + cos * (1 - lumB) + sin * lumB;
    const tr = nr * m00 + ng * m01 + nb * m02;
    const tg = nr * m10 + ng * m11 + nb * m12;
    const tb = nr * m20 + ng * m21 + nb * m22;
    nr = tr;
    ng = tg;
    nb = tb;
  }

  if (tint.saturate !== 100) {
    const s = Math.max(0, tint.saturate / 100);
    const gray = 0.2126 * nr + 0.7152 * ng + 0.0722 * nb;
    nr = gray + (nr - gray) * s;
    ng = gray + (ng - gray) * s;
    nb = gray + (nb - gray) * s;
  }

  if (tint.brightness !== 100) {
    const br = Math.max(0, tint.brightness / 100);
    nr *= br;
    ng *= br;
    nb *= br;
  }

  return [clamp(Math.round(nr), 0, 255), clamp(Math.round(ng), 0, 255), clamp(Math.round(nb), 0, 255)];
}

export function applyTintToPixels(data: Uint8ClampedArray, tint?: PortraitTint): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data);
  if (!tint || isDefaultTint(tint)) return out;

  const hasHue = tint.hueRotate !== 0;
  let m00 = 1, m01 = 0, m02 = 0;
  let m10 = 0, m11 = 1, m12 = 0;
  let m20 = 0, m21 = 0, m22 = 1;
  if (hasHue) {
    const rad = (tint.hueRotate * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const lumR = 0.213;
    const lumG = 0.715;
    const lumB = 0.072;
    m00 = lumR + cos * (1 - lumR) + sin * -lumR;
    m01 = lumG + cos * -lumG + sin * -lumG;
    m02 = lumB + cos * -lumB + sin * (1 - lumB);
    m10 = lumR + cos * -lumR + sin * 0.143;
    m11 = lumG + cos * (1 - lumG) + sin * 0.14;
    m12 = lumB + cos * -lumB + sin * -0.283;
    m20 = lumR + cos * -lumR + sin * -(1 - lumR);
    m21 = lumG + cos * -lumG + sin * lumG;
    m22 = lumB + cos * (1 - lumB) + sin * lumB;
  }

  const hasSat = tint.saturate !== 100;
  const s = hasSat ? Math.max(0, tint.saturate / 100) : 1;
  const hasBright = tint.brightness !== 100;
  const br = hasBright ? Math.max(0, tint.brightness / 100) : 1;

  for (let i = 0; i < out.length; i += 4) {
    if (out[i + 3] < 10) continue;
    let nr = out[i];
    let ng = out[i + 1];
    let nb = out[i + 2];

    if (hasHue) {
      const tr = nr * m00 + ng * m01 + nb * m02;
      const tg = nr * m10 + ng * m11 + nb * m12;
      const tb = nr * m20 + ng * m21 + nb * m22;
      nr = tr;
      ng = tg;
      nb = tb;
    }

    if (hasSat) {
      const gray = 0.2126 * nr + 0.7152 * ng + 0.0722 * nb;
      nr = gray + (nr - gray) * s;
      ng = gray + (ng - gray) * s;
      nb = gray + (nb - gray) * s;
    }

    if (hasBright) {
      nr *= br;
      ng *= br;
      nb *= br;
    }

    out[i] = clamp(Math.round(nr), 0, 255);
    out[i + 1] = clamp(Math.round(ng), 0, 255);
    out[i + 2] = clamp(Math.round(nb), 0, 255);
  }
  return out;
}

export function sampleSkinRampFromPixels(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  skinTint?: PortraitTint,
  skinTargetHex?: string
): SkinColorRamp {
  const xStart = Math.floor(width * 0.44);
  const xEnd = Math.floor(width * 0.73);
  const yStart = Math.floor(height * 0.34);
  const yEnd = Math.floor(height * 0.57);

  const eyeLeftX0 = Math.floor(width * 0.51);
  const eyeLeftX1 = Math.floor(width * 0.61);
  const eyeRightX0 = Math.floor(width * 0.67);
  const eyeRightX1 = Math.floor(width * 0.75);
  const eyeY0 = Math.floor(height * 0.39);
  const eyeY1 = Math.floor(height * 0.45);

  const sats: number[] = [];
  const lums: number[] = [];
  let sinSum = 0;
  let cosSum = 0;
  let totalWeight = 0;

  const step = width > 200 ? 2 : 1;
  for (let y = yStart; y < yEnd; y += step) {
    for (let x = xStart; x < xEnd; x += step) {
      if (y >= eyeY0 && y <= eyeY1 && ((x >= eyeLeftX0 && x <= eyeLeftX1) || (x >= eyeRightX0 && x <= eyeRightX1))) {
        continue;
      }
      const idx = (y * width + x) * 4;
      if (data[idx + 3] < 200) continue;
      const [r, g, b] = applyTintToRgb(data[idx], data[idx + 1], data[idx + 2], skinTint);
      const [h, s, l] = rgbToHsl(r, g, b);
      if (l < 0.16 || l > 0.88) continue;
      const w = 0.25 + s;
      const rad = (h * Math.PI) / 180;
      sinSum += Math.sin(rad) * w;
      cosSum += Math.cos(rad) * w;
      totalWeight += w;
      sats.push(s);
      lums.push(l);
    }
  }

  // Fallback across whole opaque sprite if face box was empty (e.g., synthetic tests)
  if (lums.length === 0) {
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 180) continue;
      const [r, g, b] = applyTintToRgb(data[i], data[i + 1], data[i + 2], skinTint);
      const [h, s, l] = rgbToHsl(r, g, b);
      if (l < 0.14 || l > 0.90) continue;
      const w = 0.25 + s;
      const rad = (h * Math.PI) / 180;
      sinSum += Math.sin(rad) * w;
      cosSum += Math.cos(rad) * w;
      totalWeight += w;
      sats.push(s);
      lums.push(l);
    }
  }

  sats.sort((a, b) => a - b);
  lums.sort((a, b) => a - b);
  const midIdx = Math.floor(sats.length / 2);
  let meanH = totalWeight > 0 ? (Math.atan2(sinSum, cosSum) * 180) / Math.PI : 128;
  if (meanH < 0) meanH += 360;
  let medS = sats.length > 0 ? sats[midIdx] : 0.48;
  let medL = lums.length > 0 ? lums[midIdx] : 0.42;

  const targetRgb = skinTargetHex ? hexToRgb(skinTargetHex) : null;
  if (targetRgb) {
    const [th, ts, tl] = rgbToHsl(targetRgb[0], targetRgb[1], targetRgb[2]);
    meanH = th;
    medS = ts;
    medL = tl * 0.6 + medL * 0.4;
  }

  const [sr, sg, sb] = hslToRgb(meanH, medS, medL);
  return {
    h: meanH,
    s: medS,
    l: medL,
    r: sr,
    g: sg,
    b: sb,
    hex: rgbToHex(sr, sg, sb),
  };
}

/**
 * Samples the dominant pigmented hair ramp from an isolated hair or beard sprite,
 * ignoring dark pixel-art outlines and tiny bright specular highlights.
 */
export function sampleHairRampFromPixels(
  data: Uint8ClampedArray,
  _width: number,
  _height: number,
  hairTint?: PortraitTint
): SkinColorRamp {
  const sats: number[] = [];
  const lums: number[] = [];
  let sinSum = 0;
  let cosSum = 0;
  let count = 0;
  const step = data.length > 40000 ? 8 : 4;

  for (let i = 0; i < data.length; i += step) {
    if (data[i + 3] < 200) continue;
    const [r, g, b] = applyTintToRgb(data[i], data[i + 1], data[i + 2], hairTint);
    const [h, s, l] = rgbToHsl(r, g, b);
    if (l < 0.06 || l > 0.94) continue;
    const w = 0.3 + s;
    const rad = (h * Math.PI) / 180;
    sinSum += Math.sin(rad) * w;
    cosSum += Math.cos(rad) * w;
    sats.push(s);
    lums.push(l);
    count++;
  }

  sats.sort((a, b) => a - b);
  lums.sort((a, b) => a - b);
  const midIdx = Math.floor(sats.length / 2);
  let meanH = count > 0 ? (Math.atan2(sinSum, cosSum) * 180) / Math.PI : 32;
  if (meanH < 0) meanH += 360;
  const medS = sats.length > 0 ? sats[midIdx] : 0.25;
  const medL = lums.length > 0 ? lums[midIdx] : 0.35;
  const [sr, sg, sb] = hslToRgb(meanH, medS, medL);
  return {
    h: meanH,
    s: medS,
    l: medL,
    r: sr,
    g: sg,
    b: sb,
    hex: rgbToHex(sr, sg, sb),
  };
}

export interface RemapPixelOptions {
  preserveAccents?: boolean;
  accentHex?: string;
  eyesMode?: boolean;
  skipEyelidSkinMask?: boolean;
  hairMatchMode?: boolean;
  matchSkinRamp?: SkinColorRamp;
  rawSkinRamp?: SkinColorRamp;
  skinOverrideHex?: string;
  skinTint?: PortraitTint;
  irisTint?: PortraitTint;
  width?: number;
  height?: number;
}

function hueDistDeg(a: number, b: number): number {
  const d = Math.abs((((a % 360) + 360) % 360) - (((b % 360) + 360) % 360));
  return d > 180 ? 360 - d : d;
}

/**
 * Generates closed skin-toned eyelids with a dark curved lash crease matching the open eye contour,
 * avoiding squash distortion or bare skull eye-socket exposure during blink frames.
 */
export function buildClosedEyelidPixels(
  eyeData: Uint8ClampedArray,
  width: number,
  height: number,
  skinRamp: SkinColorRamp
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(eyeData.length);
  const colMin = new Int16Array(width).fill(height);
  const colMax = new Int16Array(width).fill(-1);

  for (let y = 0; y < height; y++) {
    const rowOff = y * width;
    for (let x = 0; x < width; x++) {
      if (eyeData[(rowOff + x) * 4 + 3] >= 15) {
        if (y < colMin[x]) colMin[x] = y;
        if (y > colMax[x]) colMax[x] = y;
      }
    }
  }

  for (let x = 0; x < width; x++) {
    const y0 = colMin[x];
    const y1 = colMax[x];
    if (y1 < y0) continue;
    const span = Math.max(1, y1 - y0);
    for (let y = y0; y <= y1; y++) {
      const p = (y * width + x) * 4;
      const alpha = eyeData[p + 3];
      if (alpha < 15) continue;
      const yNorm = (y - y0) / span;
      let rgb: [number, number, number];
      if (yNorm >= 0.62 && yNorm <= 0.85) {
        rgb = hslToRgb(skinRamp.h, skinRamp.s * 0.5, 0.10);
      } else if (yNorm < 0.62) {
        const lidL = clamp(
          skinRamp.l * (0.7 + 0.3 * Math.sin(Math.min(1, yNorm / 0.62) * Math.PI * 0.85)),
          0.12,
          0.90
        );
        rgb = hslToRgb(skinRamp.h, skinRamp.s * 0.92, lidL);
      } else {
        rgb = hslToRgb(skinRamp.h, skinRamp.s * 0.88, clamp(skinRamp.l * 0.72, 0.10, 0.85));
      }
      out[p] = rgb[0];
      out[p + 1] = rgb[1];
      out[p + 2] = rgb[2];
      out[p + 3] = alpha;
    }
  }

  return out;
}

function computeHairLuminanceStats(data: Uint8ClampedArray): {
  inkCut: number;
  q50: number;
  span: number;
} {
  const rawLums: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 15) continue;
    const [, , l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    if (l >= 0.045) rawLums.push(l);
  }
  if (rawLums.length === 0) {
    return { inkCut: 0.13, q50: 0.45, span: 0.25 };
  }
  rawLums.sort((a, b) => a - b);
  const rawP50 = rawLums[Math.floor((rawLums.length - 1) * 0.5)];
  const inkCut = rawP50 < 0.22 ? 0.052 : rawP50 < 0.35 ? 0.075 : 0.105;
  const bodyLums = rawLums.filter((v) => v >= inkCut);
  if (bodyLums.length === 0) {
    return { inkCut, q50: rawP50, span: 0.15 };
  }
  const q10 = bodyLums[Math.floor((bodyLums.length - 1) * 0.1)];
  const q50 = bodyLums[Math.floor((bodyLums.length - 1) * 0.5)];
  const q90 = bodyLums[Math.floor((bodyLums.length - 1) * 0.9)];
  return { inkCut, q50, span: Math.max(0.06, (q90 - q10) * 0.5) };
}

/**
 * Marks pixels sitting inside an open eye fissure (horizontally flanked by bright sclera within
 * the same horizontal band) so brown/golden irises matching skin hue are still treated as iris
 * while periorbital eyelid skin above, below, and outside the corners remains protected.
 */
function computeEyeSlitMask(data: Uint8ClampedArray, width: number, height: number): Uint8Array {
  const mask = new Uint8Array(width * height);
  const isScleraRow = new Uint8Array(width * height);
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    if (data[i + 3] < 20) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    if (minC > 152 && maxC - minC < 42) {
      isScleraRow[p] = 1;
    }
  }
  const maxSpan = 26;
  for (let y = 0; y < height; y++) {
    let rowHasSclera = false;
    const rowOff = y * width;
    for (let x = 0; x < width; x++) {
      if (isScleraRow[rowOff + x]) {
        rowHasSclera = true;
        break;
      }
    }
    if (!rowHasSclera) continue;
    for (let x = 0; x < width; x++) {
      const p = rowOff + x;
      if (data[p * 4 + 3] < 15) continue;
      let hasLeft = false;
      for (let dx = 1; dx <= maxSpan && x - dx >= 0; dx++) {
        const lp = rowOff + (x - dx);
        if (data[lp * 4 + 3] < 15) break;
        if (isScleraRow[lp] || (y > 0 && isScleraRow[lp - width]) || (y + 1 < height && isScleraRow[lp + width])) {
          hasLeft = true;
          break;
        }
      }
      if (!hasLeft) continue;
      let hasRight = false;
      for (let dx = 1; dx <= maxSpan && x + dx < width; dx++) {
        const rp = rowOff + (x + dx);
        if (data[rp * 4 + 3] < 15) break;
        if (isScleraRow[rp] || (y > 0 && isScleraRow[rp - width]) || (y + 1 < height && isScleraRow[rp + width])) {
          hasRight = true;
          break;
        }
      }
      if (hasRight) {
        mask[p] = 1;
      }
    }
  }
  return mask;
}

export function remapPixelsToColor(
  data: Uint8ClampedArray,
  targetHex: string,
  options: RemapPixelOptions = {}
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data);
  const ramp = options.matchSkinRamp;
  const targetRgb = ramp ? [ramp.r, ramp.g, ramp.b] : targetHex ? hexToRgb(targetHex) : null;
  if (!targetRgb && !options.eyesMode) return out;

  const targetHsl = targetRgb
    ? ramp
      ? ([ramp.h, ramp.s, ramp.l] as [number, number, number])
      : rgbToHsl(targetRgb[0], targetRgb[1], targetRgb[2])
    : null;
  const accentRgb = options.accentHex ? hexToRgb(options.accentHex) : null;
  const accentHsl = accentRgb ? rgbToHsl(accentRgb[0], accentRgb[1], accentRgb[2]) : null;
  const rawSkin = options.rawSkinRamp;
  const skinOverrideRgb = options.skinOverrideHex ? hexToRgb(options.skinOverrideHex) : null;
  const skinOverrideHsl = skinOverrideRgb ? rgbToHsl(skinOverrideRgb[0], skinOverrideRgb[1], skinOverrideRgb[2]) : null;
  const eyeSlitMask =
    options.eyesMode && rawSkin && options.width && options.height && data.length === options.width * options.height * 4
      ? computeEyeSlitMask(data, options.width, options.height)
      : null;
  const isSkinMatch = Boolean(ramp);
  const midLRef = 0.44;
  const hairStats = options.hairMatchMode ? computeHairLuminanceStats(out) : null;
  const inkCut = hairStats ? hairStats.inkCut : 0.13;

  for (let i = 0, p = 0; i < out.length; i += 4, p++) {
    if (out[i + 3] < 15) continue;
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];

    const [h, s, l] = rgbToHsl(r, g, b);

    // Keep crisp dark pixel-art ink outlines intact (using adaptive floor for naturally jet-black beards/brows)
    if (l < inkCut) continue;

    if (!options.eyesMode) {
      if (!targetHsl) continue;
      const [tH, tS, tL] = targetHsl;

      // Keep neutral silver/steel jewelry piercings untouched when preserving accents on crests
      if (options.preserveAccents && Math.max(r, g, b) - Math.min(r, g, b) <= 14 && l > 0.34) {
        continue;
      }

      // Detect ivory/bone/gold horn & jewelry accents to preserve or route to accentHex (excluding bright orange feathers)
      const isWarmAccent =
        options.preserveAccents && h >= 22 && h <= 56 && r - b > 10 && s > 0.10 && s < 0.62 && l > 0.22;
      if (isWarmAccent) {
        if (accentHsl) {
          const [ah, as, al] = accentHsl;
          const nextS = clamp(as * (0.72 + 0.32 * Math.min(1, s / 0.5)), 0.08, 0.94);
          const nextL = clamp(l * 0.68 + al * 0.32, 0.14, 0.92);
          const [nr, ng, nb] = hslToRgb(ah, nextS, nextL);
          out[i] = nr;
          out[i + 1] = ng;
          out[i + 2] = nb;
        }
        continue;
      }

      let nr: number;
      let ng: number;
      let nb: number;
      if (options.hairMatchMode && hairStats) {
        const z = clamp((l - hairStats.q50) / hairStats.span, -1.15, 1.05);
        const hiRange = Math.min(0.20, Math.max(0.06, Math.min(0.90 - tL, tL * 1.15) * 0.62));
        const loRange = Math.min(0.22, Math.max(0.06, (tL - 0.09) * 0.65));
        const nextL = clamp(tL + z * (z >= 0 ? hiRange : loRange), 0.09, 0.94);
        const satCurve = z > 0.6 ? 1.0 - (z - 0.6) * 0.22 : z < -0.6 ? 1.0 - (-z - 0.6) * 0.15 : 1.04;
        const nextS = clamp(tS * satCurve, 0.02, 0.92);
        [nr, ng, nb] = hslToRgb(tH, nextS, nextL);
      } else if (isSkinMatch) {
        const nextS = clamp(tS * (0.78 + 0.28 * Math.min(1, s / 0.55)), 0.06, 0.92);
        const scaleL = clamp(l * (0.86 + 0.22 * (tL / Math.max(0.24, midLRef))), 0.12, 0.93);
        const nextL = l > 0.86 ? l : scaleL;
        [nr, ng, nb] = hslToRgb(tH, nextS, nextL);
      } else {
        const nextS = clamp(tS * (0.65 + 0.45 * Math.min(1, s / 0.5)), 0.05, 0.96);
        const shiftedL = clamp(l * 0.65 + tL * 0.35, 0.12, 0.92);
        const nextL = l > 0.88 ? l : shiftedL;
        [nr, ng, nb] = hslToRgb(tH, nextS, nextL);
      }
      out[i] = nr;
      out[i + 1] = ng;
      out[i + 2] = nb;
      continue;
    }

    // Eyes mode: protect sclera, dark pupil/lashes, and periorbital eyelid skin; remap only true iris pixels
    if (options.skipEyelidSkinMask) {
      if (l < 0.19 || (l > 0.88 && s < 0.15)) {
        continue;
      }
    } else {
      if (l < 0.19 || (s < 0.24 && l > 0.54)) {
        continue;
      }
      const inEyeSlit = eyeSlitMask ? eyeSlitMask[p] === 1 : false;
      const isWarmSkinTone =
        rawSkin !== undefined &&
        hueDistDeg(h, rawSkin.h) < 34 &&
        Math.abs(s - rawSkin.s) < 0.28 &&
        l >= 0.16 &&
        l <= 0.86;
      const isNeutralShadowLid = s < 0.18 && !(r - g > 20 && r - b > 20);
      const isEyelidSkin = !inEyeSlit && (isWarmSkinTone || isNeutralShadowLid);
      if (isEyelidSkin) {
        if (skinOverrideHsl) {
          const [sh, ss, sl] = skinOverrideHsl;
          const nextS = clamp(ss * (0.65 + 0.45 * Math.min(1, s / 0.5)), 0.05, 0.94);
          const nextL = clamp(l * 0.68 + sl * 0.32, 0.14, 0.90);
          const [nr, ng, nb] = hslToRgb(sh, nextS, nextL);
          out[i] = nr;
          out[i + 1] = ng;
          out[i + 2] = nb;
        } else if (options.skinTint && !isDefaultTint(options.skinTint)) {
          const [nr, ng, nb] = applyTintToRgb(r, g, b, options.skinTint);
          out[i] = nr;
          out[i + 1] = ng;
          out[i + 2] = nb;
        }
        continue;
      }
    }
    if (targetHsl) {
      const [tH, tS, tL] = targetHsl;
      const irisS = clamp(Math.max(tS, 0.42), 0.18, 0.96);
      const irisL = clamp(l * 0.72 + tL * 0.28, 0.18, 0.86);
      const [nr, ng, nb] = hslToRgb(tH, irisS, irisL);
      out[i] = nr;
      out[i + 1] = ng;
      out[i + 2] = nb;
    } else if (options.irisTint && !isDefaultTint(options.irisTint)) {
      const [nr, ng, nb] = applyTintToRgb(r, g, b, options.irisTint);
      out[i] = nr;
      out[i + 1] = ng;
      out[i + 2] = nb;
    }
  }
  return out;
}

export interface RootSeamBlendOptions {
  radius?: number;
  isBeastCrest?: boolean;
}

/**
 * Smoothly blends the inner root boundary of frills, crests, manes, or beards into the underlying
 * head/skin pixels so features grow organically out of the skull rather than sitting on a hard seam.
 */
export function applyRootSeamBlend(
  layerData: Uint8ClampedArray,
  baseHeadData: Uint8ClampedArray,
  width: number,
  height: number,
  strength01: number,
  options: RootSeamBlendOptions = {}
): Uint8ClampedArray {
  const sNorm = clamp(strength01, 0, 1);
  if (sNorm <= 0.005) return new Uint8ClampedArray(layerData);

  const out = new Uint8ClampedArray(layerData);
  const radius = options.radius ?? 10;
  const weightScale = options.isBeastCrest ? 0.42 : 0.38;
  const maxD = radius + 2;

  // Tight bounding box of pixels where layer overlaps opaque baseHeadData
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    const rowOff = y * width;
    for (let x = 0; x < width; x++) {
      const p = (rowOff + x) * 4;
      if (out[p + 3] > 20 && baseHeadData[p + 3] > 180) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return out;

  const pad = 2;
  const bx0 = Math.max(0, minX - pad);
  const by0 = Math.max(0, minY - pad);
  const bx1 = Math.min(width - 1, maxX + pad);
  const by1 = Math.min(height - 1, maxY + pad);
  const bw = bx1 - bx0 + 1;
  const bh = by1 - by0 + 1;

  // Distance to nearest non-overlapping / transparent layer pixel inside baseHead
  const dist = new Int16Array(bw * bh);
  for (let ly = 0; ly < bh; ly++) {
    const y = by0 + ly;
    for (let lx = 0; lx < bw; lx++) {
      const x = bx0 + lx;
      const p = (y * width + x) * 4;
      const isRootCandidate = out[p + 3] > 20 && baseHeadData[p + 3] > 180;
      dist[ly * bw + lx] = isRootCandidate ? maxD : 0;
    }
  }

  for (let ly = 0; ly < bh; ly++) {
    for (let lx = 0; lx < bw; lx++) {
      const i = ly * bw + lx;
      if (dist[i] === 0) continue;
      let d = dist[i];
      if (lx > 0) d = Math.min(d, dist[i - 1] + 1);
      if (ly > 0) d = Math.min(d, dist[i - bw] + 1);
      dist[i] = d;
    }
  }
  for (let ly = bh - 1; ly >= 0; ly--) {
    for (let lx = bw - 1; lx >= 0; lx--) {
      const i = ly * bw + lx;
      if (dist[i] === 0) continue;
      let d = dist[i];
      if (lx + 1 < bw) d = Math.min(d, dist[i + 1] + 1);
      if (ly + 1 < bh) d = Math.min(d, dist[i + bw] + 1);
      dist[i] = d;
    }
  }

  for (let ly = 0; ly < bh; ly++) {
    const y = by0 + ly;
    for (let lx = 0; lx < bw; lx++) {
      const d = dist[ly * bw + lx];
      if (d <= 0 || d > radius) continue;
      const x = bx0 + lx;
      const p = (y * width + x) * 4;
      if (out[p + 3] < 20 || baseHeadData[p + 3] < 180) continue;

      const r = out[p];
      const g = out[p + 1];
      const b = out[p + 2];
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      const falloff = Math.pow(1 - (d - 1) / radius, 1.4);
      const tRaw = falloff * sNorm * weightScale;
      const t = lum < 0.11 ? tRaw * 0.2 : tRaw;

      const br = baseHeadData[p];
      const bg = baseHeadData[p + 1];
      const bb = baseHeadData[p + 2];
      out[p] = clamp(Math.round(r * (1 - t) + br * t), 0, 255);
      out[p + 1] = clamp(Math.round(g * (1 - t) + bg * t), 0, 255);
      out[p + 2] = clamp(Math.round(b * (1 - t) + bb * t), 0, 255);
    }
  }

  return out;
}

/**
 * Unifies lighting shadows/midtones across separate art pieces toward one shared ambient temperature
 * and gently reins in hyper-saturated spikes while keeping pixel-art outlines sharp.
 */
export function applyPaletteSmoothingToPixels(
  data: Uint8ClampedArray,
  strength01: number,
  harmonizeRgb: [number, number, number]
): Uint8ClampedArray {
  const sNorm = clamp(strength01, 0, 1);
  if (sNorm <= 0.005) return new Uint8ClampedArray(data);

  const out = new Uint8ClampedArray(data);
  const [hH, hS] = rgbToHsl(harmonizeRgb[0], harmonizeRgb[1], harmonizeRgb[2]);
  const tintW = 0.08 * sNorm;
  const ambR = harmonizeRgb[0] * 0.25 * tintW;
  const ambG = harmonizeRgb[1] * 0.25 * tintW;
  const ambB = harmonizeRgb[2] * 0.25 * tintW;

  for (let i = 0; i < out.length; i += 4) {
    if (out[i + 3] < 15) continue;
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];
    const [h, s, l] = rgbToHsl(r, g, b);
    if (l < 0.12) {
      out[i] = clamp(Math.round(r * (1 - tintW) + ambR), 0, 255);
      out[i + 1] = clamp(Math.round(g * (1 - tintW) + ambG), 0, 255);
      out[i + 2] = clamp(Math.round(b * (1 - tintW) + ambB), 0, 255);
    } else {
      let nextS = s;
      if (nextS > 0.82) {
        nextS = nextS - (nextS - 0.78) * Math.min(1, sNorm * 1.1);
      }
      const hueBlend = (l < 0.38 ? 0.24 : 0.11) * sNorm;
      let dH = hH - h;
      if (dH > 180) dH -= 360;
      if (dH < -180) dH += 360;
      const nextH = hS > 0.05 ? h + dH * hueBlend : h;
      const nextSWithAmb = nextS * (1 - hueBlend * 0.35) + hS * (hueBlend * 0.35);
      const [nr, ng, nb] = hslToRgb(nextH, clamp(nextSWithAmb, 0, 0.94), l);
      out[i] = nr;
      out[i + 1] = ng;
      out[i + 2] = nb;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Browser Canvas Pixel Extraction & LRU Cache (no-op in pure Node tests)
// ---------------------------------------------------------------------------

const MAX_LAYER_CACHE = 144;
const processedLayerCache = new Map<string, HTMLCanvasElement>();
const rawPixelCache = new WeakMap<HTMLImageElement, { data: Uint8ClampedArray; width: number; height: number }>();
let scratchReadCanvas: HTMLCanvasElement | null = null;

function getCacheEntry(key: string): HTMLCanvasElement | undefined {
  const hit = processedLayerCache.get(key);
  if (hit) {
    processedLayerCache.delete(key);
    processedLayerCache.set(key, hit);
  }
  return hit;
}

function setCacheEntry(key: string, canvas: HTMLCanvasElement): void {
  if (processedLayerCache.has(key)) processedLayerCache.delete(key);
  processedLayerCache.set(key, canvas);
  while (processedLayerCache.size > MAX_LAYER_CACHE) {
    const oldest = processedLayerCache.keys().next().value;
    if (oldest !== undefined) processedLayerCache.delete(oldest);
    else break;
  }
}

function readImagePixels(img: HTMLImageElement): { data: Uint8ClampedArray; width: number; height: number } | null {
  if (typeof document === "undefined") return null;
  const cached = rawPixelCache.get(img);
  if (cached) return cached;

  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  if (!w || !h || !img.complete) return null;

  if (!scratchReadCanvas) {
    scratchReadCanvas = document.createElement("canvas");
  }
  if (scratchReadCanvas.width !== w || scratchReadCanvas.height !== h) {
    scratchReadCanvas.width = w;
    scratchReadCanvas.height = h;
  }
  const ctx = scratchReadCanvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.clearRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0, w, h);
  try {
    const imgData = ctx.getImageData(0, 0, w, h);
    const entry = { data: new Uint8ClampedArray(imgData.data), width: w, height: h };
    rawPixelCache.set(img, entry);
    return entry;
  } catch {
    return null;
  }
}

function pixelsToCanvas(data: Uint8ClampedArray, width: number, height: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const ctx = c.getContext("2d");
  if (ctx) {
    const imgData = ctx.createImageData(width, height);
    imgData.data.set(data);
    ctx.putImageData(imgData, 0, 0);
  }
  return c;
}

function isPaletteEngineActive(opts: PortraitPaletteOptions | undefined, targetChar: CatalogCharacter | undefined): boolean {
  const isBeastRace = targetChar?.raceId === "argonian" || targetChar?.raceId === "khajiit";
  if (!isBeastRace && (opts?.syncBrowsAndBeardToHair ?? true)) return true;
  if (!opts) return false;
  if (opts.matchHairToSkin) return true;
  if ((opts.seamBlend || 0) > 0) return true;
  if ((opts.paletteSmoothing || 0) > 0) return true;
  if (opts.groupColors && Object.values(opts.groupColors).some(Boolean)) return true;
  return false;
}

function isHairOrBeastSlot(slotKey: string): boolean {
  return slotKey === "15_hair_front.png" || slotKey === "02_hair_back.png";
}

function isSeamBlendSlot(slotKey: string): boolean {
  return slotKey === "15_hair_front.png" || slotKey === "11_facial_hair.png";
}

function shiftPixelsByOffset(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  dx: number,
  dy: number
): Uint8ClampedArray {
  if (dx === 0 && dy === 0) return data;
  const shifted = new Uint8ClampedArray(data.length);
  const ix = Math.round(dx);
  const iy = Math.round(dy);
  for (let y = 0; y < height; y++) {
    const sy = y - iy;
    if (sy < 0 || sy >= height) continue;
    for (let x = 0; x < width; x++) {
      const sx = x - ix;
      if (sx < 0 || sx >= width) continue;
      const dst = (y * width + x) * 4;
      const src = (sy * width + sx) * 4;
      shifted[dst] = data[src];
      shifted[dst + 1] = data[src + 1];
      shifted[dst + 2] = data[src + 2];
      shifted[dst + 3] = data[src + 3];
    }
  }
  return shifted;
}

/**
 * Masks `layerData` against `maskData`'s alpha silhouette in portrait space so body markings
 * drawn from a wider reference torso cannot spill outside narrower body silhouettes.
 */
export function clipPixelsToAlphaMask(
  layerData: Uint8ClampedArray,
  maskData: Uint8ClampedArray,
  width: number,
  height: number,
  dx = 0,
  dy = 0,
  maskOffsetX = 0,
  maskOffsetY = 0
): Uint8ClampedArray {
  return clipFaceMarkingsToEarlessMask(
    layerData,
    maskData,
    null,
    width,
    height,
    dx,
    dy,
    maskOffsetX,
    maskOffsetY
  );
}

/**
 * Clips `layerData` against `faceMaskData`'s alpha silhouette while subtracting any opaque
 * `earMaskData` pixels so facial warpaint cannot bleed onto pointed or feline ears.
 */
export function clipFaceMarkingsToEarlessMask(
  layerData: Uint8ClampedArray,
  faceMaskData: Uint8ClampedArray,
  earMaskData: Uint8ClampedArray | null | undefined,
  width: number,
  height: number,
  dx = 0,
  dy = 0,
  maskOffsetX = 0,
  maskOffsetY = 0
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(layerData.length);
  const shiftX = Math.round(dx - maskOffsetX);
  const shiftY = Math.round(dy - maskOffsetY);
  const hasEarMask = Boolean(earMaskData && earMaskData.length === layerData.length);

  for (let y = 0; y < height; y++) {
    const my = y + shiftY;
    if (my < 0 || my >= height) continue;
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const a = layerData[idx + 3];
      if (a === 0) continue;

      const mx = x + shiftX;
      if (mx < 0 || mx >= width) continue;

      const maskIdx = (my * width + mx) * 4 + 3;
      const maskA = faceMaskData[maskIdx];
      if (maskA === 0) continue;
      if (hasEarMask && earMaskData![maskIdx] > 15) continue;

      out[idx] = layerData[idx];
      out[idx + 1] = layerData[idx + 1];
      out[idx + 2] = layerData[idx + 2];
      out[idx + 3] = maskA >= 255 ? a : Math.round((a * maskA) / 255);
    }
  }
  return out;
}

/**
 * Partitions pointed Elf/Orc ears into an inner ear root (`dist <= radiusPx` from the earless
 * skull contour, layered behind front hair) and an outer pointed ear tip (layered in front of hair).
 */
export function splitEarRootAndTipPixels(
  earData: Uint8ClampedArray,
  tuckedMaskData: Uint8ClampedArray | null | undefined,
  width: number,
  height: number,
  part: "ear_root" | "ear_tip",
  radiusPx = 12
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(earData.length);

  if (!tuckedMaskData || tuckedMaskData.length !== earData.length) {
    for (let y = 0; y < height; y++) {
      const rowOff = y * width;
      for (let x = 0; x < width; x++) {
        const p = (rowOff + x) * 4;
        if (earData[p + 3] === 0) continue;
        const isRoot = x >= 242;
        if ((part === "ear_root") === isRoot) {
          out[p] = earData[p];
          out[p + 1] = earData[p + 1];
          out[p + 2] = earData[p + 2];
          out[p + 3] = earData[p + 3];
        }
      }
    }
    return out;
  }

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    const rowOff = y * width;
    for (let x = 0; x < width; x++) {
      if (earData[(rowOff + x) * 4 + 3] > 0) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return out;

  const pad = radiusPx + 2;
  const bx0 = Math.max(0, minX - pad);
  const by0 = Math.max(0, minY - pad);
  const bx1 = Math.min(width - 1, maxX + pad);
  const by1 = Math.min(height - 1, maxY + pad);
  const bw = bx1 - bx0 + 1;
  const bh = by1 - by0 + 1;
  const maxD = radiusPx + 2;

  const dist = new Int16Array(bw * bh);
  for (let ly = 0; ly < bh; ly++) {
    const y = by0 + ly;
    for (let lx = 0; lx < bw; lx++) {
      const x = bx0 + lx;
      dist[ly * bw + lx] = tuckedMaskData[(y * width + x) * 4 + 3] > 15 ? 0 : maxD;
    }
  }

  for (let ly = 0; ly < bh; ly++) {
    for (let lx = 0; lx < bw; lx++) {
      const i = ly * bw + lx;
      if (dist[i] === 0) continue;
      let d = dist[i];
      if (lx > 0) d = Math.min(d, dist[i - 1] + 1);
      if (ly > 0) d = Math.min(d, dist[i - bw] + 1);
      dist[i] = d;
    }
  }
  for (let ly = bh - 1; ly >= 0; ly--) {
    for (let lx = bw - 1; lx >= 0; lx--) {
      const i = ly * bw + lx;
      if (dist[i] === 0) continue;
      let d = dist[i];
      if (lx + 1 < bw) d = Math.min(d, dist[i + 1] + 1);
      if (ly + 1 < bh) d = Math.min(d, dist[i + bw] + 1);
      dist[i] = d;
    }
  }

  for (let y = minY; y <= maxY; y++) {
    const ly = y - by0;
    for (let x = minX; x <= maxX; x++) {
      const p = (y * width + x) * 4;
      if (earData[p + 3] === 0) continue;
      const isRoot = dist[ly * bw + (x - bx0)] <= radiusPx;
      if ((part === "ear_root") === isRoot) {
        out[p] = earData[p];
        out[p + 1] = earData[p + 1];
        out[p + 2] = earData[p + 2];
        out[p + 3] = earData[p + 3];
      }
    }
  }
  return out;
}

/** Partitions Khajiit ears into near side (`x < splitX`) and far side (`x >= splitX`). */
export function splitKhajiitEarPixels(
  earData: Uint8ClampedArray,
  width: number,
  height: number,
  part: "ear_far" | "ear_near",
  splitX = 450
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(earData.length);
  const wantNear = part === "ear_near";
  for (let y = 0; y < height; y++) {
    const rowOff = y * width;
    for (let x = 0; x < width; x++) {
      const p = (rowOff + x) * 4;
      if (earData[p + 3] === 0) continue;
      if ((x < splitX) === wantNear) {
        out[p] = earData[p];
        out[p + 1] = earData[p + 1];
        out[p + 2] = earData[p + 2];
        out[p + 3] = earData[p + 3];
      }
    }
  }
  return out;
}

/**
 * Partitions winged/horned headgear on 3/4-view Khajiit portraits so far-side upper wings, antlers,
 * and laurel tips wrap behind the far ear and far skull instead of stabbing in front of the head.
 */
export function splitKhajiitFarHeadgearPixels(
  hgData: Uint8ClampedArray,
  width: number,
  height: number,
  url: string,
  part: "hg_far_wing" | "hg_front_body"
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(hgData.length);
  const basename = url.split("/").pop()?.toLowerCase() || "";
  const farCutX = basename === "valkyrie_circlet.png" ? 482 : 493;
  const farCutY = basename === "winged_circlet.png" ? 310 : basename === "antlers.png" ? 288 : 292;
  const isWinged = basename === "winged_circlet.png";
  const wantFarWing = part === "hg_far_wing";

  for (let y = 0; y < height; y++) {
    const rowOff = y * width;
    for (let x = 0; x < width; x++) {
      const p = (rowOff + x) * 4;
      if (hgData[p + 3] === 0) continue;
      const inFarWing = (x >= farCutX && y < farCutY) || (isWinged && x >= 540 && y < 326);
      if (inFarWing === wantFarWing) {
        out[p] = hgData[p];
        out[p + 1] = hgData[p + 1];
        out[p + 2] = hgData[p + 2];
        out[p + 3] = hgData[p + 3];
      }
    }
  }
  return out;
}

const FULL_IRIS_RACES = new Set<string>([
  "argonian",
  "khajiit",
  "highelf",
  "woodelf",
  "darkelf",
  "orc",
]);

export interface WorkerRawPixels {
  data: Uint8ClampedArray;
  width: number;
  height: number;
}

export interface WorkerLayerJob {
  taskIdx: number;
  cacheKey: string;
  url: string;
  slotKey: string;
  dx: number;
  dy: number;
  tintGroup: TintGroup;
  appliedTint?: PortraitTint;
  depthSlice?: LayerDepthSlice;
  isBeastCrest: boolean;
  preserveArgonianHornAccents: boolean;
  directGroupHex: string;
  applySkinMatchHere: boolean;
  applyHairSyncHere: boolean;
  applyEyeSkinSync: boolean;
  applyBaseMaskClip: boolean;
  applySeamHere: boolean;
  applySmoothHere: boolean;
  isFullIrisRace: boolean;
}

export interface WorkerLayerBatchPayload {
  baseUrl: string;
  baseOffset: { dx: number; dy: number };
  baseSkinTargetHex: string;
  baseSkinTint?: PortraitTint;
  baseSmoothStrength: number;
  harmonizeRgb: [number, number, number];
  isBeastRace: boolean;
  skinRamp: SkinColorRamp;
  rawSkinRamp: SkinColorRamp;
  syncedHairRamp: SkinColorRamp | null;
  seamStrength: number;
  smoothStrength: number;
  accentHex: string;
  tuckedUrl: string;
  earOverlayUrl: string;
  jobs: WorkerLayerJob[];
}

export interface WorkerLayerBatchRequest extends WorkerLayerBatchPayload {
  rawMap: Map<string, WorkerRawPixels>;
}

export interface WorkerLayerBatchResultItem {
  taskIdx: number;
  cacheKey: string;
  width: number;
  height: number;
  data: Uint8ClampedArray | null;
}

/**
 * Pure, worker-safe batch processor shared by both the Web Worker and the synchronous fallback.
 * Computes the processed base head at most once and reuses it for both the base layer output
 * and root seam blending.
 */
export function processPortraitLayerBatch(req: WorkerLayerBatchRequest): WorkerLayerBatchResultItem[] {
  const {
    baseUrl,
    baseOffset,
    baseSkinTargetHex,
    baseSkinTint,
    baseSmoothStrength,
    harmonizeRgb,
    isBeastRace,
    skinRamp,
    rawSkinRamp,
    syncedHairRamp,
    seamStrength,
    accentHex,
    tuckedUrl,
    earOverlayUrl,
    rawMap,
    jobs,
  } = req;

  const baseRaw = rawMap.get(baseUrl) ?? null;
  const tuckedRaw = tuckedUrl ? rawMap.get(tuckedUrl) ?? null : null;
  const earRaw = earOverlayUrl ? rawMap.get(earOverlayUrl) ?? null : null;

  let baseProcessedPixels: Uint8ClampedArray | null = null;
  let baseProcessedForSeam: Uint8ClampedArray | null = null;

  const ensureBaseProcessed = (): Uint8ClampedArray | null => {
    if (baseProcessedPixels) return baseProcessedPixels;
    if (!baseRaw) return null;
    let buf = baseSkinTargetHex
      ? remapPixelsToColor(baseRaw.data, baseSkinTargetHex)
      : applyTintToPixels(baseRaw.data, baseSkinTint);
    if (baseSmoothStrength > 0) {
      buf = applyPaletteSmoothingToPixels(buf, baseSmoothStrength, harmonizeRgb);
    }
    baseProcessedPixels = buf;
    return baseProcessedPixels;
  };

  const ensureBaseForSeam = (): Uint8ClampedArray | null => {
    if (baseProcessedForSeam) return baseProcessedForSeam;
    const processed = ensureBaseProcessed();
    if (!processed || !baseRaw) return null;
    baseProcessedForSeam = shiftPixelsByOffset(processed, baseRaw.width, baseRaw.height, baseOffset.dx, baseOffset.dy);
    return baseProcessedForSeam;
  };

  const results: WorkerLayerBatchResultItem[] = [];

  for (const job of jobs) {
    const rawPx = rawMap.get(job.url);
    if (!rawPx) {
      results.push({ taskIdx: job.taskIdx, cacheKey: job.cacheKey, width: 0, height: 0, data: null });
      continue;
    }

    let work: Uint8ClampedArray;
    const isReusableBaseHead =
      job.slotKey === "03_body_head_base.png" &&
      job.url === baseUrl &&
      !job.applySkinMatchHere &&
      !job.applyHairSyncHere &&
      !job.applySeamHere &&
      !job.applyBaseMaskClip &&
      !job.depthSlice &&
      ((job.directGroupHex === baseSkinTargetHex && Boolean(baseSkinTargetHex)) ||
        (!job.directGroupHex && !baseSkinTargetHex)) &&
      ((job.applySmoothHere ? req.smoothStrength : 0) === baseSmoothStrength);

    if (isReusableBaseHead) {
      const reused = ensureBaseProcessed();
      // Copy so transferring this result's buffer in the worker never detaches the cached base buffer
      work = reused ? new Uint8ClampedArray(reused) : new Uint8ClampedArray(rawPx.data);
    } else {
      work = rawPx.data;
      if (job.applySkinMatchHere) {
        work = remapPixelsToColor(work, skinRamp.hex, {
          preserveAccents: job.preserveArgonianHornAccents,
          accentHex: job.preserveArgonianHornAccents ? accentHex || undefined : undefined,
          matchSkinRamp: skinRamp,
        });
      } else if (job.applyHairSyncHere && syncedHairRamp) {
        work = remapPixelsToColor(work, syncedHairRamp.hex, {
          hairMatchMode: true,
          matchSkinRamp: syncedHairRamp,
        });
      } else if (job.directGroupHex || job.applyEyeSkinSync) {
        if (job.slotKey === "08_eyes.png") {
          work = remapPixelsToColor(work, job.directGroupHex, {
            eyesMode: true,
            skipEyelidSkinMask: job.isFullIrisRace,
            rawSkinRamp,
            skinOverrideHex: baseSkinTargetHex || undefined,
            skinTint: baseSkinTargetHex ? undefined : baseSkinTint,
            irisTint: job.directGroupHex ? undefined : job.appliedTint,
            width: rawPx.width,
            height: rawPx.height,
          });
        } else {
          work = remapPixelsToColor(work, job.directGroupHex, {
            hairMatchMode: job.tintGroup === "hair",
          });
        }
      } else if (job.appliedTint && !isDefaultTint(job.appliedTint)) {
        work = applyTintToPixels(work, job.appliedTint);
      }

      if (job.applySeamHere) {
        const baseData = ensureBaseForSeam();
        if (baseData && baseData.length === work.length) {
          const alignedLayer =
            job.dx !== 0 || job.dy !== 0
              ? shiftPixelsByOffset(work, rawPx.width, rawPx.height, job.dx, job.dy)
              : work;
          const isCrest =
            job.isBeastCrest ||
            (isBeastRace && (job.slotKey === "15_hair_front.png" || job.slotKey === "02_hair_back.png"));
          const blendedAligned = applyRootSeamBlend(alignedLayer, baseData, rawPx.width, rawPx.height, seamStrength, {
            radius: 10,
            isBeastCrest: isCrest,
          });
          work =
            job.dx !== 0 || job.dy !== 0
              ? shiftPixelsByOffset(blendedAligned, rawPx.width, rawPx.height, -job.dx, -job.dy)
              : blendedAligned;
        }
      }

      if (job.applySmoothHere) {
        work = applyPaletteSmoothingToPixels(work, req.smoothStrength, harmonizeRgb);
      }

      if (job.applyBaseMaskClip && baseRaw && baseRaw.width === rawPx.width && baseRaw.height === rawPx.height) {
        if (job.slotKey === "10_face_markings.png") {
          const faceMaskData =
            tuckedRaw && tuckedRaw.width === rawPx.width && tuckedRaw.height === rawPx.height
              ? tuckedRaw.data
              : baseRaw.data;
          const earMaskData =
            earRaw && earRaw.width === rawPx.width && earRaw.height === rawPx.height
              ? earRaw.data
              : null;
          work = clipFaceMarkingsToEarlessMask(
            work,
            faceMaskData,
            earMaskData,
            rawPx.width,
            rawPx.height,
            job.dx,
            job.dy,
            baseOffset.dx,
            baseOffset.dy
          );
        } else {
          work = clipPixelsToAlphaMask(
            work,
            baseRaw.data,
            rawPx.width,
            rawPx.height,
            job.dx,
            job.dy,
            baseOffset.dx,
            baseOffset.dy
          );
        }
      }

      if (job.depthSlice) {
        if (job.depthSlice === "ear_root" || job.depthSlice === "ear_tip") {
          const tuckedData =
            tuckedRaw && tuckedRaw.width === rawPx.width && tuckedRaw.height === rawPx.height
              ? tuckedRaw.data
              : null;
          work = splitEarRootAndTipPixels(work, tuckedData, rawPx.width, rawPx.height, job.depthSlice, 12);
        } else if (job.depthSlice === "ear_far" || job.depthSlice === "ear_near") {
          work = splitKhajiitEarPixels(work, rawPx.width, rawPx.height, job.depthSlice, 450);
        } else if (job.depthSlice === "hg_far_wing" || job.depthSlice === "hg_front_body") {
          work = splitKhajiitFarHeadgearPixels(work, rawPx.width, rawPx.height, job.url, job.depthSlice);
        }
      }

      // Ensure output owns its buffer before returning (never expose rawMap's backing buffer)
      if (work === rawPx.data) {
        work = new Uint8ClampedArray(work);
      }
    }

    results.push({
      taskIdx: job.taskIdx,
      cacheKey: job.cacheKey,
      width: rawPx.width,
      height: rawPx.height,
      data: work,
    });
  }

  return results;
}

interface PreparedLayerPlan {
  preparedTasks: PaletteLayerTask[];
  preparedImages: Array<HTMLImageElement | HTMLCanvasElement | null>;
  payload: WorkerLayerBatchPayload | null;
  urlImages: Map<string, HTMLImageElement>;
}

function buildPreparedLayerPlan(
  tasks: PaletteLayerTask[],
  rawImages: Array<HTMLImageElement | null>,
  portrait: PortraitConfig,
  targetChar: CatalogCharacter | undefined,
  baseTuckedImg?: HTMLImageElement | null
): PreparedLayerPlan {
  const urlImages = new Map<string, HTMLImageElement>();
  const defaultOpts = targetChar ? getDefaultPaletteOptionsForRace(targetChar.id) : undefined;
  const opts = portrait.paletteOptions ?? defaultOpts;
  const groupColors = opts?.groupColors || {};

  const baseTaskIdx = tasks.findIndex((t) => t.slotKey === "03_body_head_base.png");
  const baseImg = baseTaskIdx >= 0 ? rawImages[baseTaskIdx] : null;
  const baseRawPixels = baseImg ? readImagePixels(baseImg) : null;
  if (!baseRawPixels || !baseImg) {
    return { preparedTasks: tasks, preparedImages: rawImages, payload: null, urlImages };
  }

  const tuckedRawPixels = baseTuckedImg ? readImagePixels(baseTuckedImg) : null;
  const earOverlayTaskIdx = tasks.findIndex((t) => t.slotKey === "03b_ears.png");
  const earOverlayImg = earOverlayTaskIdx >= 0 ? rawImages[earOverlayTaskIdx] : null;
  const earRawPixels = earOverlayImg ? readImagePixels(earOverlayImg) : null;

  const skinTint = portrait.tints?.skin;
  const skinTintActive = Boolean(skinTint && !isDefaultTint(skinTint));
  const skinTargetHex = groupColors.skin || "";
  const rawSkinRamp = sampleSkinRampFromPixels(baseRawPixels.data, baseRawPixels.width, baseRawPixels.height);
  const skinRamp = sampleSkinRampFromPixels(
    baseRawPixels.data,
    baseRawPixels.width,
    baseRawPixels.height,
    skinTargetHex ? undefined : skinTint,
    skinTargetHex || undefined
  );

  // Build cached skin-toned closed eyelids matching exact eye fissure silhouette for blink frames
  const eyeTaskIdx = tasks.findIndex((t) => t.slotKey === "08_eyes.png");
  const eyeImg = eyeTaskIdx >= 0 ? rawImages[eyeTaskIdx] : null;
  let blinkCanvas: HTMLCanvasElement | null = null;
  if (eyeTaskIdx >= 0 && eyeImg) {
    const blinkCacheKey = `blink|${tasks[eyeTaskIdx].url}|${skinRamp.hex}`;
    blinkCanvas = getCacheEntry(blinkCacheKey) ?? null;
    if (!blinkCanvas) {
      const eyePx = readImagePixels(eyeImg);
      if (eyePx) {
        const lidPixels = buildClosedEyelidPixels(eyePx.data, eyePx.width, eyePx.height, skinRamp);
        blinkCanvas = pixelsToCanvas(lidPixels, eyePx.width, eyePx.height);
        setCacheEntry(blinkCacheKey, blinkCanvas);
      }
    }
  }

  const preparedTasks = tasks.map((t, idx) =>
    idx === eyeTaskIdx && blinkCanvas ? { ...t, blinkImage: blinkCanvas } : { ...t }
  );

  const needsGeometryPass = preparedTasks.some(
    (t) => t.slotKey === "04_body_markings.png" || t.slotKey === "10_face_markings.png" || Boolean(t.depthSlice)
  );
  if (!isPaletteEngineActive(opts, targetChar) && !needsGeometryPass) {
    return { preparedTasks, preparedImages: rawImages, payload: null, urlImages };
  }

  const matchHairToSkin = Boolean(opts?.matchHairToSkin);
  const seamStrength = clamp((opts?.seamBlend || 0) / 100, 0, 1);
  const smoothStrength = clamp((opts?.paletteSmoothing || 0) / 100, 0, 1);
  const accentHex = opts?.hairAccentHex || "";
  const isBeastRace = targetChar?.raceId === "argonian" || targetChar?.raceId === "khajiit";
  const syncBrowsAndBeard = !isBeastRace && (opts?.syncBrowsAndBeardToHair ?? true);

  let syncedHairRamp: SkinColorRamp | null = null;
  let syncedHairSourceUrl = "";
  if (syncBrowsAndBeard && !matchHairToSkin && !groupColors.hair) {
    const hairTaskIdx = tasks.findIndex((t) => t.slotKey === "15_hair_front.png");
    const hairImg = hairTaskIdx >= 0 ? rawImages[hairTaskIdx] : null;
    const hairPx = hairImg ? readImagePixels(hairImg) : null;
    if (hairPx) {
      syncedHairSourceUrl = tasks[hairTaskIdx].url;
      syncedHairRamp = sampleHairRampFromPixels(hairPx.data, hairPx.width, hairPx.height, portrait.tints?.hair);
    }
  }

  let harmonizeRgb: [number, number, number] = hexToRgb(opts?.harmonizeHex || "") || [
    skinRamp.r,
    skinRamp.g,
    skinRamp.b,
  ];
  if (harmonizeRgb[0] === 0 && harmonizeRgb[1] === 0 && harmonizeRgb[2] === 0) {
    harmonizeRgb = [skinRamp.r, skinRamp.g, skinRamp.b];
  }

  const baseUrl =
    baseTaskIdx >= 0 ? tasks[baseTaskIdx].url : targetChar?.baseLayers?.["03_body_head_base.png"] || "";
  const baseOffset = baseTaskIdx >= 0 ? { dx: tasks[baseTaskIdx].dx, dy: tasks[baseTaskIdx].dy } : { dx: 0, dy: 0 };
  const skinTintKey = skinTint ? `${skinTint.hueRotate}:${skinTint.saturate}:${skinTint.brightness}` : "none";
  const tuckedUrl = tuckedRawPixels && targetChar?.baseTuckedUrl ? targetChar.baseTuckedUrl : "";
  const earOverlayUrl = earRawPixels && targetChar?.earOverlayUrl ? targetChar.earOverlayUrl : "";

  const jobs: WorkerLayerJob[] = [];
  const preparedImages: Array<HTMLImageElement | HTMLCanvasElement | null> = rawImages.map((img, idx) => {
    if (!img) return null;
    const task = preparedTasks[idx];
    if (task.slotKey === "01_background.png" || task.slotKey === "17_frame.png") {
      return img;
    }

    const directGroupHex = task.tintGroup !== "none" ? groupColors[task.tintGroup] || "" : "";
    const applySkinMatchHere =
      matchHairToSkin &&
      (isHairOrBeastSlot(task.slotKey) ||
        (!isBeastRace && (task.slotKey === "09_eyebrows.png" || task.slotKey === "11_facial_hair.png")));
    const applyHairSyncHere =
      !matchHairToSkin &&
      !directGroupHex &&
      syncedHairRamp !== null &&
      (task.slotKey === "09_eyebrows.png" || task.slotKey === "11_facial_hair.png");
    const isFullIrisRace = Boolean(targetChar?.raceId && FULL_IRIS_RACES.has(targetChar.raceId));
    const applyEyeSkinSync =
      task.slotKey === "08_eyes.png" && !isFullIrisRace && (Boolean(skinTargetHex) || skinTintActive);
    const applyBaseMaskClip =
      task.slotKey === "04_body_markings.png" || task.slotKey === "10_face_markings.png";
    const applyDepthSlice = Boolean(task.depthSlice);
    const applySeamHere = seamStrength > 0 && isSeamBlendSlot(task.slotKey);
    const applySmoothHere = smoothStrength > 0 && task.slotKey !== "08_eyes.png";

    if (
      !directGroupHex &&
      !applySkinMatchHere &&
      !applyHairSyncHere &&
      !applySeamHere &&
      !applySmoothHere &&
      !applyEyeSkinSync &&
      !applyBaseMaskClip &&
      !applyDepthSlice
    ) {
      return img;
    }

    const preserveArgonianHornAccents =
      task.isArgonianCrest !== undefined
        ? Boolean(task.isArgonianCrest)
        : targetChar?.raceId === "argonian" && isHairOrBeastSlot(task.slotKey);

    const tintKey =
      directGroupHex || applySkinMatchHere || applyHairSyncHere
        ? "custom"
        : task.appliedTint
        ? `${task.appliedTint.hueRotate}:${task.appliedTint.saturate}:${task.appliedTint.brightness}`
        : "none";

    const cacheKey = [
      task.url,
      task.slotKey,
      task.depthSlice
        ? `ds:${task.depthSlice}:${
            task.depthSlice === "ear_root" || task.depthSlice === "ear_tip" ? targetChar?.baseTuckedUrl || "" : ""
          }`
        : "",
      task.isBeastCrest ? "b1" : "b0",
      preserveArgonianHornAccents ? "a1" : "a0",
      directGroupHex,
      applySkinMatchHere ? `${skinRamp.hex}|${preserveArgonianHornAccents ? accentHex : ""}` : "",
      applyHairSyncHere && syncedHairRamp ? `hs:${syncedHairSourceUrl}:${syncedHairRamp.hex}` : "",
      applySeamHere
        ? `sb:${seamStrength.toFixed(2)}:${baseUrl}:${baseOffset.dx},${baseOffset.dy}:${skinTargetHex}:${skinTintKey}:${smoothStrength.toFixed(2)}:${harmonizeRgb.join(",")}:${task.dx},${task.dy}`
        : "",
      task.slotKey === "08_eyes.png"
        ? `eye:${isFullIrisRace ? "full" : "slit"}:${rawSkinRamp.hex}|${skinTargetHex}|${skinTintKey}`
        : "",
      applyBaseMaskClip
        ? `bm:${task.slotKey === "10_face_markings.png" ? targetChar?.baseTuckedUrl || baseUrl : baseUrl}:${
            task.slotKey === "10_face_markings.png" ? targetChar?.earOverlayUrl || "" : ""
          }:${baseOffset.dx},${baseOffset.dy}:${task.dx},${task.dy}`
        : "",
      applySmoothHere ? `sm:${smoothStrength.toFixed(2)}:${harmonizeRgb.join(",")}` : "",
      tintKey,
    ].join("|");

    // Pre-clear CSS filter because the cached canvas bakes exact pixel colors + tint
    task.filter = "none";

    const cached = getCacheEntry(cacheKey);
    if (cached) {
      return cached;
    }

    urlImages.set(task.url, img);
    jobs.push({
      taskIdx: idx,
      cacheKey,
      url: task.url,
      slotKey: task.slotKey,
      dx: task.dx,
      dy: task.dy,
      tintGroup: task.tintGroup,
      appliedTint: task.appliedTint,
      depthSlice: task.depthSlice,
      isBeastCrest: Boolean(task.isBeastCrest),
      preserveArgonianHornAccents,
      directGroupHex,
      applySkinMatchHere,
      applyHairSyncHere,
      applyEyeSkinSync,
      applyBaseMaskClip,
      applySeamHere,
      applySmoothHere,
      isFullIrisRace,
    });
    return img;
  });

  if (jobs.length === 0) {
    return { preparedTasks, preparedImages, payload: null, urlImages };
  }

  urlImages.set(baseUrl, baseImg);
  if (tuckedUrl && baseTuckedImg) urlImages.set(tuckedUrl, baseTuckedImg);
  if (earOverlayUrl && earOverlayImg) urlImages.set(earOverlayUrl, earOverlayImg);

  const payload: WorkerLayerBatchPayload = {
    baseUrl,
    baseOffset,
    baseSkinTargetHex: skinTargetHex,
    baseSkinTint: skinTint,
    baseSmoothStrength: smoothStrength,
    harmonizeRgb,
    isBeastRace,
    skinRamp,
    rawSkinRamp,
    syncedHairRamp,
    seamStrength,
    smoothStrength,
    accentHex,
    tuckedUrl,
    earOverlayUrl,
    jobs,
  };

  return { preparedTasks, preparedImages, payload, urlImages };
}

export function prepareProcessedLayerSources(
  tasks: PaletteLayerTask[],
  rawImages: Array<HTMLImageElement | null>,
  portrait: PortraitConfig,
  targetChar: CatalogCharacter | undefined,
  baseTuckedImg?: HTMLImageElement | null
): { preparedTasks: PaletteLayerTask[]; preparedImages: Array<HTMLImageElement | HTMLCanvasElement | null> } {
  if (typeof document === "undefined") {
    return { preparedTasks: tasks, preparedImages: rawImages };
  }

  const plan = buildPreparedLayerPlan(tasks, rawImages, portrait, targetChar, baseTuckedImg);
  if (!plan.payload) {
    return { preparedTasks: plan.preparedTasks, preparedImages: plan.preparedImages };
  }

  const rawMap = new Map<string, WorkerRawPixels>();
  for (const [url, img] of plan.urlImages.entries()) {
    const px = readImagePixels(img);
    if (px) rawMap.set(url, px);
  }

  const results = processPortraitLayerBatch({ ...plan.payload, rawMap });
  for (const item of results) {
    if (!item.data || !item.width || !item.height) continue;
    const outCanvas = pixelsToCanvas(item.data, item.width, item.height);
    setCacheEntry(item.cacheKey, outCanvas);
    plan.preparedImages[item.taskIdx] = outCanvas;
  }

  return { preparedTasks: plan.preparedTasks, preparedImages: plan.preparedImages };
}

// ---------------------------------------------------------------------------
// Singleton Web Worker Client with Raw-Buffer Upload Cache & Click Coalescing
// ---------------------------------------------------------------------------

interface WorkerQueueEntry {
  channelId: string;
  payload: WorkerLayerBatchPayload;
  urlImages: Map<string, HTMLImageElement>;
  resolve: (results: WorkerLayerBatchResultItem[] | null) => void;
  reject: (err: unknown) => void;
}

const MAX_UPLOADED_URLS = 48; // Strictly below worker's 64-entry LRU
let paletteWorker: Worker | null = null;
let workerDisabled = false;
let workerNextReqId = 1;
const workerUploadedUrls = new Set<string>();
let workerInFlight: { id: number; entry: WorkerQueueEntry } | null = null;
const workerPendingByChannel = new Map<string, WorkerQueueEntry>();

function touchUploadedUrl(url: string): void {
  if (workerUploadedUrls.has(url)) workerUploadedUrls.delete(url);
  workerUploadedUrls.add(url);
  while (workerUploadedUrls.size > MAX_UPLOADED_URLS) {
    const oldest = workerUploadedUrls.values().next().value;
    if (oldest !== undefined) workerUploadedUrls.delete(oldest);
    else break;
  }
}

function failWorkerAndReset(err: unknown): void {
  workerDisabled = true;
  if (paletteWorker) {
    try {
      paletteWorker.terminate();
    } catch {
      // ignore
    }
    paletteWorker = null;
  }
  workerUploadedUrls.clear();
  if (workerInFlight) {
    const inflight = workerInFlight;
    workerInFlight = null;
    inflight.entry.reject(err);
  }
  const pending = Array.from(workerPendingByChannel.values());
  workerPendingByChannel.clear();
  for (const entry of pending) {
    entry.reject(err);
  }
}

function ensurePaletteWorker(): Worker | null {
  if (workerDisabled || typeof Worker === "undefined") return null;
  if (paletteWorker) return paletteWorker;
  try {
    const w = new Worker(new URL("./portraitPaletteWorker.ts", import.meta.url), { type: "module" });
    w.onmessage = (event: MessageEvent<{ id: number; results?: WorkerLayerBatchResultItem[]; error?: string }>) => {
      const { id, results, error } = event.data;
      if (!workerInFlight || workerInFlight.id !== id) {
        return;
      }
      const finished = workerInFlight.entry;
      workerInFlight = null;
      if (error) {
        finished.reject(new Error(error));
      } else {
        finished.resolve(results ?? []);
      }
      flushNextWorkerJob();
    };
    w.onerror = (event) => {
      failWorkerAndReset(event.error || new Error(event.message || "Portrait palette worker failed"));
    };
    paletteWorker = w;
    return w;
  } catch {
    workerDisabled = true;
    return null;
  }
}

function flushNextWorkerJob(): void {
  if (workerInFlight || workerPendingByChannel.size === 0) return;
  const w = ensurePaletteWorker();
  if (!w) {
    const pending = Array.from(workerPendingByChannel.values());
    workerPendingByChannel.clear();
    for (const entry of pending) entry.reject(new Error("Worker unavailable"));
    return;
  }

  const nextIter = workerPendingByChannel.entries().next();
  if (nextIter.done) return;
  const [channelId, entry] = nextIter.value;
  workerPendingByChannel.delete(channelId);

  const uploads: Array<{ url: string; width: number; height: number; buffer: ArrayBuffer }> = [];
  const transferables: Transferable[] = [];
  for (const [url, img] of entry.urlImages.entries()) {
    if (workerUploadedUrls.has(url)) {
      touchUploadedUrl(url);
      continue;
    }
    const px = readImagePixels(img);
    if (!px) continue;
    // Copy before transferring so the main-thread rawPixelCache buffer is never detached
    const copy = new Uint8ClampedArray(px.data);
    uploads.push({ url, width: px.width, height: px.height, buffer: copy.buffer });
    transferables.push(copy.buffer);
    touchUploadedUrl(url);
  }

  const id = workerNextReqId++;
  workerInFlight = { id, entry };
  try {
    w.postMessage({ id, uploads, payload: entry.payload }, transferables);
  } catch (err) {
    failWorkerAndReset(err);
  }
}

function runWorkerBatch(
  channelId: string,
  payload: WorkerLayerBatchPayload,
  urlImages: Map<string, HTMLImageElement>
): Promise<WorkerLayerBatchResultItem[] | null> {
  return new Promise((resolve, reject) => {
    const existing = workerPendingByChannel.get(channelId);
    if (existing) {
      // Latest-wins coalescing: supersede older queued click for this canvas channel
      workerPendingByChannel.delete(channelId);
      existing.resolve(null);
    }
    workerPendingByChannel.set(channelId, { channelId, payload, urlImages, resolve, reject });
    flushNextWorkerJob();
  });
}

export async function prepareProcessedLayerSourcesAsync(
  tasks: PaletteLayerTask[],
  rawImages: Array<HTMLImageElement | null>,
  portrait: PortraitConfig,
  targetChar: CatalogCharacter | undefined,
  baseTuckedImg?: HTMLImageElement | null,
  options?: { channelId?: string }
): Promise<{
  preparedTasks: PaletteLayerTask[];
  preparedImages: Array<HTMLImageElement | HTMLCanvasElement | null>;
  superseded?: boolean;
}> {
  if (typeof document === "undefined") {
    return { preparedTasks: tasks, preparedImages: rawImages };
  }

  const plan = buildPreparedLayerPlan(tasks, rawImages, portrait, targetChar, baseTuckedImg);
  if (!plan.payload) {
    return { preparedTasks: plan.preparedTasks, preparedImages: plan.preparedImages };
  }

  if (!ensurePaletteWorker()) {
    const fallback = prepareProcessedLayerSources(tasks, rawImages, portrait, targetChar, baseTuckedImg);
    return fallback;
  }

  try {
    const channelId = options?.channelId || "default";
    const results = await runWorkerBatch(channelId, plan.payload, plan.urlImages);
    if (results === null) {
      return { preparedTasks: plan.preparedTasks, preparedImages: plan.preparedImages, superseded: true };
    }
    for (const item of results) {
      if (!item.data || !item.width || !item.height) continue;
      const outCanvas = pixelsToCanvas(item.data, item.width, item.height);
      setCacheEntry(item.cacheKey, outCanvas);
      plan.preparedImages[item.taskIdx] = outCanvas;
    }
    return { preparedTasks: plan.preparedTasks, preparedImages: plan.preparedImages };
  } catch {
    return prepareProcessedLayerSources(tasks, rawImages, portrait, targetChar, baseTuckedImg);
  }
}
