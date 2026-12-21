import { PortraitConfig, PortraitTint } from "@/types/character";
import { canonicalArmorUrl, isLegacyPurgedPortraitUrl } from "@/lib/canonicalGear";
import {
  BACKDROP_OPTIONS,
  BodyBuildModifier,
  CatalogCharacter,
  PortraitCatalog,
  RELIEF_SLICE_SLOTS,
  RaceStatureRig,
  SLOT_Z_DEPTH,
  TintGroup,
  buildUrlAnchorMap,
  computeAutoAlignmentOffset,
  findPairedHairBackUrl,
  getArgonianHornOverlayUrl,
  getBodyBuildModifier,
  getEffectiveTintGroup,
  getHeadgearClearSlots,
  getRaceHeadgearFarOverlayUrl,
  getRaceStatureRig,
  isArgonianUnderCrestHeadgear,
  isKhajiitFarWingHeadgear,
  isPointedEarRace,
  resolveRaceHeadgearAssetUrl,
} from "@/lib/portraitCatalog";
import {
  LayerDepthSlice,
  prepareProcessedLayerSources,
  prepareProcessedLayerSourcesAsync,
} from "@/lib/portraitPalette";

export const FPS_15_STEP_MS = 1000 / 15;
const NECK_SPLIT_Y = 665;
const NECK_OVERLAP_PX = 16;
const TORSO_PIVOT_Y = 665;
const HEAD_PIVOT_Y = 665;

const HEAD_PARALLAX_SLOTS = new Set<string>([
  "02_hair_back.png",
  "03b_ears.png",
  "05_nose.png",
  "06_mouth.png",
  "07_tusks_whiskers.png",
  "08_eyes.png",
  "09_eyebrows.png",
  "10_face_markings.png",
  "11_facial_hair.png",
  "12_earring_ears.png",
  "15_hair_front.png",
  "16_headgear_horns.png",
]);

const EMBER_SEEDS = [
  { xFrac: 0.14, yStart: 0.88, speed: 0.042, swayFreq: 1.7, phase: 0.3, size: 3, color: "#ff9b42" },
  { xFrac: 0.24, yStart: 0.72, speed: 0.036, swayFreq: 2.1, phase: 1.4, size: 2, color: "#ffd27a" },
  { xFrac: 0.81, yStart: 0.84, speed: 0.048, swayFreq: 1.5, phase: 2.7, size: 3, color: "#ff8c38" },
  { xFrac: 0.74, yStart: 0.61, speed: 0.034, swayFreq: 2.3, phase: 4.1, size: 2, color: "#ffe099" },
  { xFrac: 0.19, yStart: 0.45, speed: 0.031, swayFreq: 1.9, phase: 5.0, size: 2, color: "#7be0ff" },
  { xFrac: 0.86, yStart: 0.49, speed: 0.039, swayFreq: 1.4, phase: 0.9, size: 2, color: "#ff9b42" },
  { xFrac: 0.32, yStart: 0.95, speed: 0.045, swayFreq: 2.0, phase: 3.3, size: 2, color: "#ffb86c" },
  { xFrac: 0.68, yStart: 0.91, speed: 0.041, swayFreq: 1.8, phase: 2.1, size: 3, color: "#7be0ff" },
];

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();
const resolvedImageCache = new Map<string, HTMLImageElement>();

export function getLoadedImageSync(url: string): HTMLImageElement | null {
  return resolvedImageCache.get(url) ?? null;
}

export function loadImage(url: string): Promise<HTMLImageElement | null> {
  const cachedSync = resolvedImageCache.get(url);
  if (cachedSync) return Promise.resolve(cachedSync);

  const existing = imageCache.get(url);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      resolvedImageCache.set(url, img);
      resolve(img);
    };
    img.onerror = () => {
      // Evict transient/failed entries so fixed or retried assets can reload cleanly
      imageCache.delete(url);
      resolvedImageCache.delete(url);
      resolve(null);
    };
    img.src = url;
  });
  imageCache.set(url, promise);
  return promise;
}

function buildFilterString(tint?: PortraitTint, extraFilter = ""): string {
  const base =
    !tint || (tint.hueRotate === 0 && tint.saturate === 100 && tint.brightness === 100)
      ? ""
      : `hue-rotate(${tint.hueRotate}deg) saturate(${tint.saturate}%) brightness(${tint.brightness}%)`;
  const combined = [base, extraFilter].filter(Boolean).join(" ").trim();
  return combined || "none";
}

function combineFilterWithBrightness(baseFilter: string, brightnessPct: number): string {
  const b = `brightness(${Math.round(brightnessPct)}%)`;
  return baseFilter === "none" ? b : `${baseFilter} ${b}`;
}

export interface DrawTask {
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

function isTorsoSlot(slotKey: string): boolean {
  return (
    slotKey === "01b_weapon_back.png" ||
    slotKey === "01b_offhand_weapon.png" ||
    slotKey === "01c_shield_back.png" ||
    slotKey === "04_body_markings.png" ||
    slotKey === "13_armor_torso.png" ||
    slotKey === "14_cloak_mantle.png"
  );
}

export function buildDrawTasks(
  portrait: PortraitConfig,
  catalog: PortraitCatalog,
  urlAnchorMap: Record<string, { char: CatalogCharacter; labels: Record<string, string> }>,
  targetChar: CatalogCharacter | undefined,
  includeFrame: boolean
): DrawTask[] {
  const rawTasks: DrawTask[] = [];
  const earOrder = portrait.earLayerOrder || "over";
  const hasEarOverlay = Boolean(targetChar?.earOverlayUrl);
  const gender: "female" | "male" = portrait.baseCharacterId.endsWith("_male") ? "male" : "female";

  const activeHgUrl = portrait.slots?.["16_headgear_horns.png"];
  const activeHgClearSlots = getHeadgearClearSlots(catalog, activeHgUrl, targetChar?.raceId);
  const hidesEarsForHeadgear =
    activeHgClearSlots.includes("12_earring_ears.png") ||
    activeHgClearSlots.includes("15_hair_front.png");

  const rawFrontHairUrl = portrait.slots?.["15_hair_front.png"];
  const effectiveHairFrontUrl = activeHgClearSlots.includes("15_hair_front.png") || !rawFrontHairUrl
    ? null
    : isLegacyPurgedPortraitUrl(rawFrontHairUrl) || !urlAnchorMap[rawFrontHairUrl]
    ? targetChar?.variants.find((v) => v.layers["15_hair_front.png"])?.layers["15_hair_front.png"] ?? null
    : rawFrontHairUrl;

  catalog.layerOrder.forEach((slotKey, orderIdx) => {
    let zDepth = SLOT_Z_DEPTH[slotKey] ?? 0;
    if (slotKey === "12_earring_ears.png" && hasEarOverlay) {
      zDepth = earOrder === "over" ? 3.7 : 3.35;
    }

    if (slotKey === "01_background.png") {
      const bgUrl = targetChar?.baseLayers[slotKey] || "/character-layers/shared/01_background.png";
      const bgStyle = BACKDROP_OPTIONS.find((b) => b.id === (portrait.backdropStyle || "rune"));
      rawTasks.push({
        slotKey,
        url: bgUrl,
        filter: bgStyle?.tintFilter || "none",
        dx: 0,
        dy: 0,
        zDepth,
        orderIdx,
        tintGroup: "none",
      });
      return;
    }

    if (slotKey === "17_frame.png") {
      if (!includeFrame) return;
      const frameUrl = targetChar?.baseLayers[slotKey] || "/character-layers/shared/17_frame.png";
      rawTasks.push({
        slotKey,
        url: frameUrl,
        filter: "none",
        dx: 0,
        dy: 0,
        zDepth,
        orderIdx,
        tintGroup: "none",
      });
      return;
    }

    // Defense-in-depth: suppress slots hidden by active enclosed headgear
    if (activeHgClearSlots.includes(slotKey)) {
      return;
    }
    if (slotKey === "12_earring_ears.png" && hidesEarsForHeadgear) {
      return;
    }

    const coreFaceSlots = new Set([
      "03_body_head_base.png",
      "05_nose.png",
      "06_mouth.png",
      "08_eyes.png",
    ]);

    let rawUrl = portrait.slots?.[slotKey];
    if (slotKey === "13_armor_torso.png") {
      if (!rawUrl || isLegacyPurgedPortraitUrl(rawUrl) || !urlAnchorMap[rawUrl]) {
        rawUrl = canonicalArmorUrl("common_clothes", gender);
      }
    } else if (coreFaceSlots.has(slotKey)) {
      if (!rawUrl || !urlAnchorMap[rawUrl]) {
        rawUrl = targetChar?.baseLayers?.[slotKey] || null;
      }
      if (!rawUrl) return;
    } else if (slotKey === "15_hair_front.png") {
      rawUrl = effectiveHairFrontUrl;
      if (!rawUrl) return;
    } else if (slotKey === "02_hair_back.png") {
      // Strictly pair back hair to active front hair so mismatched or orphan back hair cannot render
      rawUrl =
        effectiveHairFrontUrl && !hidesEarsForHeadgear
          ? findPairedHairBackUrl(catalog, effectiveHairFrontUrl)
          : null;
      if (!rawUrl) return;
    } else if (!rawUrl || isLegacyPurgedPortraitUrl(rawUrl) || !urlAnchorMap[rawUrl]) {
      return;
    }

    // Substitute tucked ear base AFTER validating base/catalog URL presence
    const effectiveUrl =
      slotKey === "03_body_head_base.png" && hidesEarsForHeadgear && targetChar?.baseTuckedUrl
        ? targetChar.baseTuckedUrl
        : rawUrl;

    const meta = catalog.slots[slotKey];
    const sourceEntry = urlAnchorMap[rawUrl];
    const sourceChar = sourceEntry?.char;
    const rawLabel = sourceEntry?.labels?.[slotKey];
    const baseTintGroup: TintGroup = slotKey === "03_body_head_base.png" ? "skin" : meta?.tintGroup || "none";
    const tintGroup = getEffectiveTintGroup(slotKey, rawLabel, baseTintGroup);
    const tint =
      slotKey === "01b_weapon_back.png"
        ? portrait.weaponTint
        : tintGroup !== "none"
        ? portrait.tints?.[tintGroup]
        : undefined;
    const autoOffset = computeAutoAlignmentOffset(targetChar, sourceChar, meta);
    const userOffset =
      slotKey === "02_hair_back.png"
        ? portrait.slotOffsets?.["15_hair_front.png"] ?? portrait.slotOffsets?.[slotKey]
        : portrait.slotOffsets?.[slotKey];

    const isBeastCrest =
      (slotKey === "15_hair_front.png" || slotKey === "02_hair_back.png") &&
      (sourceChar?.raceId === "argonian" ||
        sourceChar?.raceId === "khajiit" ||
        targetChar?.raceId === "argonian" ||
        targetChar?.raceId === "khajiit");

    const isArgonianCrest =
      (slotKey === "15_hair_front.png" || slotKey === "02_hair_back.png") &&
      (sourceChar?.raceId === "argonian" || (!sourceChar && targetChar?.raceId === "argonian"));

    const baseTask: DrawTask = {
      slotKey,
      url: effectiveUrl,
      filter: buildFilterString(tint),
      dx: autoOffset.dx + (userOffset?.dx || 0),
      dy: autoOffset.dy + (userOffset?.dy || 0),
      zDepth,
      orderIdx,
      tintGroup,
      appliedTint: tint,
      isBeastCrest,
      isArgonianCrest,
    };

    if (slotKey === "16_headgear_horns.png") {
      const resolvedHgUrl = resolveRaceHeadgearAssetUrl(rawUrl, targetChar?.raceId);
      const farHgUrl = getRaceHeadgearFarOverlayUrl(rawUrl, targetChar?.raceId);
      if (farHgUrl) {
        rawTasks.push(
          {
            ...baseTask,
            url: farHgUrl,
            zDepth: -0.5,
            orderIdx,
          },
          {
            ...baseTask,
            url: resolvedHgUrl,
            zDepth: 4,
            orderIdx: orderIdx + 0.1,
          }
        );
        return;
      }

      if (resolvedHgUrl !== rawUrl) {
        rawTasks.push({
          ...baseTask,
          url: resolvedHgUrl,
          zDepth: 4,
        });
        return;
      }

      if (
        targetChar?.raceId === "argonian" &&
        effectiveHairFrontUrl &&
        !activeHgClearSlots.includes("15_hair_front.png") &&
        isKhajiitFarWingHeadgear(rawUrl)
      ) {
        rawTasks.push(
          {
            ...baseTask,
            zDepth: -0.5,
            orderIdx,
            depthSlice: "hg_far_wing",
          },
          {
            ...baseTask,
            zDepth: 4,
            orderIdx: orderIdx + 0.1,
            depthSlice: "hg_front_body",
          }
        );
        return;
      }

      if (targetChar?.raceId === "khajiit" && !hidesEarsForHeadgear && isKhajiitFarWingHeadgear(rawUrl)) {
        rawTasks.push(
          {
            ...baseTask,
            zDepth: -0.5,
            orderIdx,
            depthSlice: "hg_far_wing",
          },
          {
            ...baseTask,
            zDepth: 4,
            orderIdx: orderIdx + 0.1,
            depthSlice: "hg_front_body",
          }
        );
        return;
      }
    }

    if (
      slotKey === "15_hair_front.png" &&
      isArgonianCrest &&
      activeHgUrl &&
      !activeHgClearSlots.includes("15_hair_front.png") &&
      isArgonianUnderCrestHeadgear(activeHgUrl)
    ) {
      const hornOverlayUrl = getArgonianHornOverlayUrl(effectiveHairFrontUrl);
      if (hornOverlayUrl) {
        rawTasks.push(baseTask, {
          ...baseTask,
          url: hornOverlayUrl,
          zDepth: 4.15,
          orderIdx: orderIdx + 0.2,
        });
        return;
      }
    }

    rawTasks.push(baseTask);
  });

  if (portrait.offhandWeaponUrl && !portrait.slots?.["01c_shield_back.png"]) {
    rawTasks.push({
      slotKey: "01b_offhand_weapon.png",
      url: portrait.offhandWeaponUrl,
      filter: buildFilterString(portrait.offhandWeaponTint),
      dx: 0,
      dy: 0,
      zDepth: -1.8,
      orderIdx: 50,
      flipX: true,
      tintGroup: "none",
      appliedTint: portrait.offhandWeaponTint,
    });
  }

  if (targetChar?.earOverlayUrl && !hidesEarsForHeadgear) {
    const earTaskBase: Omit<DrawTask, "zDepth" | "orderIdx" | "depthSlice"> = {
      slotKey: "03b_ears.png",
      url: targetChar.earOverlayUrl,
      filter: buildFilterString(portrait.tints?.skin),
      dx: 0,
      dy: 0,
      tintGroup: "skin",
      appliedTint: portrait.tints?.skin,
    };
    if (earOrder === "over" && targetChar.raceId === "khajiit") {
      rawTasks.push(
        { ...earTaskBase, zDepth: 3.3, orderIdx: 998, depthSlice: "ear_far" },
        { ...earTaskBase, zDepth: 3.6, orderIdx: 999, depthSlice: "ear_near" }
      );
    } else if (earOrder === "over" && isPointedEarRace(targetChar.raceId)) {
      rawTasks.push(
        { ...earTaskBase, zDepth: 3.3, orderIdx: 998, depthSlice: "ear_root" },
        { ...earTaskBase, zDepth: 3.6, orderIdx: 999, depthSlice: "ear_tip" }
      );
    } else {
      rawTasks.push({
        ...earTaskBase,
        zDepth: earOrder === "over" ? 3.6 : 3.3,
        orderIdx: 999,
      });
    }
  }

  // Sort along forward +Z camera stack while keeping catalog order for equal Z depths
  rawTasks.sort((a, b) => a.zDepth - b.zDepth || a.orderIdx - b.orderIdx);
  return rawTasks;
}

function drawEmbers(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  tSec: number,
  animated: boolean
) {
  for (let i = 0; i < EMBER_SEEDS.length; i++) {
    const e = EMBER_SEEDS[i];
    const drift = animated ? tSec * e.speed : 0;
    const yNorm = (((e.yStart - drift) % 0.85) + 0.85) % 0.85 + 0.06;
    const xSway = animated ? Math.sin(tSec * e.swayFreq + e.phase) * 9 : 0;
    const px = Math.round(e.xFrac * width + xSway);
    const py = Math.round(yNorm * height);
    const flicker = animated ? 0.5 + 0.35 * Math.sin(tSec * 4.5 + e.phase) : 0.65;

    ctx.save();
    ctx.globalAlpha = Math.max(0.25, Math.min(0.9, flicker));
    ctx.fillStyle = e.color;
    ctx.fillRect(px, py, e.size, e.size);
    ctx.restore();
  }
}

interface DrawTransformedSliceParams {
  ctx: CanvasRenderingContext2D;
  img: HTMLImageElement | HTMLCanvasElement;
  filter: string;
  dx: number;
  dy: number;
  width: number;
  height: number;
  pivotY: number;
  scaleX: number;
  scaleY: number;
  cropSy?: number;
  cropSh?: number;
  flipX?: boolean;
}

function drawTransformedSlice({
  ctx,
  img,
  filter,
  dx,
  dy,
  width,
  height,
  pivotY,
  scaleX,
  scaleY,
  cropSy = 0,
  cropSh,
  flipX = false,
}: DrawTransformedSliceParams) {
  const pivotX = width / 2;
  const imgW = img instanceof HTMLCanvasElement ? img.width : img.naturalWidth || width;
  const imgH = img instanceof HTMLCanvasElement ? img.height : img.naturalHeight || height;
  const syPx = (cropSy / height) * imgH;
  const shPx = ((cropSh ?? height) / height) * imgH;
  const destH = cropSh ?? height;

  const drawX = Math.round(pivotX + (dx - pivotX) * scaleX);
  const drawY = Math.round(pivotY + (dy + cropSy - pivotY) * scaleY);
  const drawW = Math.round(width * scaleX);
  const drawH = Math.round(destH * scaleY);

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.filter = filter;
  if (flipX) {
    ctx.translate(drawX + drawW / 2, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, syPx, imgW, shPx, -drawW / 2, drawY, drawW, drawH);
  } else {
    ctx.drawImage(img, 0, syPx, imgW, shPx, drawX, drawY, drawW, drawH);
  }
  ctx.restore();
}

export function prepareDrawTaskSources(
  tasks: DrawTask[],
  rawImages: Array<HTMLImageElement | null>,
  portrait: PortraitConfig,
  targetChar: CatalogCharacter | undefined,
  baseTuckedImg?: HTMLImageElement | null
): { preparedTasks: DrawTask[]; preparedImages: Array<HTMLImageElement | HTMLCanvasElement | null> } {
  const { preparedTasks, preparedImages } = prepareProcessedLayerSources(
    tasks,
    rawImages,
    portrait,
    targetChar,
    baseTuckedImg
  );
  return {
    preparedTasks: preparedTasks as DrawTask[],
    preparedImages,
  };
}

export async function prepareDrawTaskSourcesAsync(
  tasks: DrawTask[],
  rawImages: Array<HTMLImageElement | null>,
  portrait: PortraitConfig,
  targetChar: CatalogCharacter | undefined,
  baseTuckedImg?: HTMLImageElement | null,
  options?: { channelId?: string }
): Promise<{
  preparedTasks: DrawTask[];
  preparedImages: Array<HTMLImageElement | HTMLCanvasElement | null>;
  superseded?: boolean;
}> {
  const { preparedTasks, preparedImages, superseded } = await prepareProcessedLayerSourcesAsync(
    tasks,
    rawImages,
    portrait,
    targetChar,
    baseTuckedImg,
    options
  );
  return {
    preparedTasks: preparedTasks as DrawTask[],
    preparedImages,
    superseded,
  };
}

export function drawPortraitFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  tasks: DrawTask[],
  images: Array<HTMLImageElement | HTMLCanvasElement | null>,
  raceRig: RaceStatureRig,
  buildMod: BodyBuildModifier,
  targetChar: CatalogCharacter | undefined,
  frameIdx: number,
  animated: boolean
) {
  ctx.clearRect(0, 0, width, height);
  ctx.imageSmoothingEnabled = false;

  const tSec = animated ? frameIdx / 15 : 0;
  const breathWave = animated ? Math.sin(tSec * 1.96) : 0;
  const breathY = Math.round(breathWave * 1.6);
  const breathScaleX = animated ? 1 + breathWave * 0.004 : 1;
  const headBobY = animated ? Math.round(Math.sin(tSec * 1.96 - 0.65) * 1.2) : 0;
  const camSway = animated ? Math.sin(tSec * 0.98) : 0;
  const cloakHairSwayX = animated ? Math.round(Math.sin(tSec * 1.45 - 0.4) * 1.1) : 0;
  const isBlinking = animated && (frameIdx % 63 === 58 || frameIdx % 63 === 59);
  const glowPulse = animated ? 100 + Math.round(Math.sin(tSec * 2.4) * 8) : 100;

  let embersDrawn = false;

  const torsoScaleX = raceRig.torsoScaleX * buildMod.torsoScaleX * breathScaleX;
  const torsoScaleY = raceRig.torsoScaleY * buildMod.torsoScaleY;
  const sharedBuildY = Math.round(buildMod.shoulderOffsetY * 0.35);
  const torsoOffsetY = Math.round(raceRig.verticalOffsetY + sharedBuildY + breathY);

  const headScaleX = raceRig.headScaleX * buildMod.jawScaleX;
  const headScaleY = raceRig.headScaleY;
  const headOffsetY = Math.round(
    raceRig.verticalOffsetY + sharedBuildY + Math.round(raceRig.neckOffsetY * 0.25) + headBobY
  );

  tasks.forEach((task, idx) => {
    const img = images[idx];
    if (!img) return;

    const effectiveZParallax = HEAD_PARALLAX_SLOTS.has(task.slotKey) ? 0 : task.zDepth;
    const parallaxX = animated ? Math.round(camSway * effectiveZParallax * 0.45) : 0;
    const isRelief = RELIEF_SLICE_SLOTS.has(task.slotKey) && task.depthSlice !== "hg_far_wing";

    if (task.slotKey === "01_background.png" || task.slotKey === "17_frame.png") {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.filter = task.filter;
      ctx.drawImage(img, Math.round(task.dx), Math.round(task.dy), width, height);
      ctx.restore();

      if (task.slotKey === "01_background.png") {
        drawEmbers(ctx, width, height, tSec, animated);
        embersDrawn = true;
      }
      return;
    }

    if (!embersDrawn && task.zDepth >= -1) {
      drawEmbers(ctx, width, height, tSec, animated);
      embersDrawn = true;
    }

    // Split body base, headgear/hoods, long hair, and long beards across NECK_SPLIT_Y so the upper skull
    // follows head scale/bob while shoulders, draped locks, and cowls track torso scale/breathing
    if (
      task.slotKey === "03_body_head_base.png" ||
      task.slotKey === "16_headgear_horns.png" ||
      task.slotKey === "15_hair_front.png" ||
      task.slotKey === "02_hair_back.png" ||
      task.slotKey === "11_facial_hair.png"
    ) {
      const splitTop = NECK_SPLIT_Y - NECK_OVERLAP_PX;
      const drawSplitSlices = (sliceFilter: string, reliefOffset: number) => {
        drawTransformedSlice({
          ctx,
          img,
          filter: sliceFilter,
          dx: task.dx + (reliefOffset === 0 ? parallaxX : 0),
          dy: task.dy + torsoOffsetY + reliefOffset,
          width,
          height,
          pivotY: TORSO_PIVOT_Y,
          scaleX: torsoScaleX,
          scaleY: torsoScaleY,
          cropSy: splitTop,
          cropSh: height - splitTop,
          flipX: task.flipX,
        });
        drawTransformedSlice({
          ctx,
          img,
          filter: sliceFilter,
          dx: task.dx + (reliefOffset === 0 ? parallaxX : 0),
          dy: task.dy + headOffsetY + reliefOffset,
          width,
          height,
          pivotY: HEAD_PIVOT_Y,
          scaleX: headScaleX,
          scaleY: headScaleY,
          cropSy: 0,
          cropSh: NECK_SPLIT_Y + NECK_OVERLAP_PX,
          flipX: task.flipX,
        });
      };

      if (isRelief) {
        drawSplitSlices(combineFilterWithBrightness(task.filter, 58), 1);
      }
      drawSplitSlices(task.filter, 0);
      return;
    }

    const useTorso = isTorsoSlot(task.slotKey);
    const scaleX = useTorso ? torsoScaleX : headScaleX;
    const scaleY = useTorso ? torsoScaleY : headScaleY;
    const baseOffsetY = useTorso ? torsoOffsetY : headOffsetY;
    const pivotY = useTorso ? TORSO_PIVOT_Y : HEAD_PIVOT_Y;
    // Only cloaks sway gently; keep hair locked rigidly to head transform so crown & back locks never shear
    const extraSwayX = task.slotKey === "14_cloak_mantle.png" ? cloakHairSwayX : 0;

    if (task.slotKey === "08_eyes.png" && isBlinking && task.blinkImage) {
      drawTransformedSlice({
        ctx,
        img: task.blinkImage,
        filter: "none",
        dx: task.dx + parallaxX,
        dy: task.dy + baseOffsetY,
        width,
        height,
        pivotY,
        scaleX,
        scaleY,
        flipX: task.flipX,
      });
      return;
    }

    const activeFilter =
      task.slotKey === "08_eyes.png" || task.slotKey === "10_face_markings.png"
        ? combineFilterWithBrightness(task.filter, glowPulse)
        : task.filter;

    if (isRelief) {
      drawTransformedSlice({
        ctx,
        img,
        filter: combineFilterWithBrightness(activeFilter, 58),
        dx: task.dx + extraSwayX,
        dy: task.dy + baseOffsetY + 1,
        width,
        height,
        pivotY,
        scaleX,
        scaleY,
        flipX: task.flipX,
      });
    }

    drawTransformedSlice({
      ctx,
      img,
      filter: activeFilter,
      dx: task.dx + parallaxX + extraSwayX,
      dy: task.dy + baseOffsetY,
      width,
      height,
      pivotY,
      scaleX,
      scaleY,
      flipX: task.flipX,
    });
  });
}

export async function renderCleanPreRenderDataUrl(
  portrait: PortraitConfig,
  catalog: PortraitCatalog,
  options: { includeFrame?: boolean; bodyBuild?: string } = {}
): Promise<string> {
  const { includeFrame = false, bodyBuild } = options;
  const urlAnchorMap = buildUrlAnchorMap(catalog);
  const targetChar = catalog.characters.find((c) => c.id === portrait.baseCharacterId);
  const drawTasks = buildDrawTasks(portrait, catalog, urlAnchorMap, targetChar, includeFrame);
  const [rawImages, tuckedImg] = await Promise.all([
    Promise.all(drawTasks.map((t) => loadImage(t.url))),
    targetChar?.baseTuckedUrl ? loadImage(targetChar.baseTuckedUrl) : Promise.resolve(null),
  ]);
  const { preparedTasks, preparedImages } = prepareDrawTaskSources(drawTasks, rawImages, portrait, targetChar, tuckedImg);
  const { width, height } = catalog.canvas;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  const raceRig = getRaceStatureRig(targetChar?.raceId || portrait.baseCharacterId);
  const buildMod = getBodyBuildModifier(bodyBuild || portrait.renderOptions?.bodyType);
  drawPortraitFrame(ctx, width, height, preparedTasks, preparedImages, raceRig, buildMod, targetChar, 0, false);

  return canvas.toDataURL("image/png");
}
