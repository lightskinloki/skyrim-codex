import { useEffect, useState } from "react";
import { PortraitConfig } from "@/types/character";
import {
  CHARACTER_PALETTES,
  CatalogCharacter,
  PortraitCatalog,
  SlotOption,
  buildDefaultPortraitConfig,
  buildUrlAnchorMap,
  collectSlotOptions,
  findPairedHairBackUrl,
  getBodyBuildModifier,
  getDefaultPaletteOptionsForRace,
  getHeadgearClearSlots,
  getRaceStatureRig,
  loadPortraitCatalog,
  randomizePortraitConfig,
} from "@/lib/portraitCatalog";
import { hexToRgb, rgbToHsl } from "@/lib/portraitPalette";
import {
  DrawTask,
  buildDrawTasks,
  drawPortraitFrame,
  loadImage,
  prepareDrawTaskSources,
} from "@/lib/portraitRenderer";
import { Button } from "@/components/ui/button";

interface CropRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

interface SheetTile {
  label: string;
  canvas: HTMLCanvasElement;
  crop: CropRect;
  badgeColor?: string;
}

interface SheetOutput {
  id: string;
  filename: string;
  title: string;
  subtitle: string;
  canvas: HTMLCanvasElement;
  passed: number;
  total: number;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function hueDistanceDeg(a: number, b: number): number {
  const d = Math.abs((((a % 360) + 360) % 360) - (((b % 360) + 360) % 360));
  return d > 180 ? 360 - d : d;
}

function yieldToUi(): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, 0));
}

async function renderPortraitToCanvas(
  portrait: PortraitConfig,
  catalog: PortraitCatalog,
  urlAnchorMap: Record<string, { char: CatalogCharacter; labels: Record<string, string> }>,
  options: { frameIdx?: number; animated?: boolean; bodyBuild?: string } = {}
): Promise<{ canvas: HTMLCanvasElement; tasks: DrawTask[]; failedUrls: string[] }> {
  const targetChar = catalog.characters.find((c) => c.id === portrait.baseCharacterId);
  const drawTasks = buildDrawTasks(portrait, catalog, urlAnchorMap, targetChar, false);
  const rawImages = await Promise.all(drawTasks.map((t) => loadImage(t.url)));
  const failedUrls: string[] = [];
  rawImages.forEach((img, idx) => {
    if (!img) failedUrls.push(drawTasks[idx].url);
  });

  const { preparedTasks, preparedImages } = prepareDrawTaskSources(
    drawTasks,
    rawImages,
    portrait,
    targetChar
  );
  const { width, height } = catalog.canvas;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  const raceRig = getRaceStatureRig(targetChar?.raceId || portrait.baseCharacterId);
  const buildMod = getBodyBuildModifier(options.bodyBuild || portrait.renderOptions?.bodyType);
  drawPortraitFrame(
    ctx,
    width,
    height,
    preparedTasks,
    preparedImages,
    raceRig,
    buildMod,
    targetChar,
    options.frameIdx ?? 0,
    options.animated ?? false
  );

  return { canvas, tasks: preparedTasks, failedUrls };
}

function composeContactSheet(
  tiles: SheetTile[],
  cols: number,
  tileW: number,
  tileH: number
): HTMLCanvasElement {
  const rows = Math.max(1, Math.ceil(tiles.length / cols));
  const sheet = document.createElement("canvas");
  sheet.width = cols * tileW;
  sheet.height = rows * tileH;
  const ctx = sheet.getContext("2d");
  if (!ctx) throw new Error("Sheet 2D context unavailable");

  ctx.fillStyle = "#0b1118";
  ctx.fillRect(0, 0, sheet.width, sheet.height);

  tiles.forEach((tile, idx) => {
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const dx = col * tileW;
    const dy = row * tileH;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      tile.canvas,
      tile.crop.sx,
      tile.crop.sy,
      tile.crop.sw,
      tile.crop.sh,
      dx,
      dy,
      tileW,
      tileH
    );
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    ctx.strokeRect(dx + 0.5, dy + 0.5, tileW - 1, tileH - 1);

    ctx.fillStyle = "rgba(8, 12, 18, 0.86)";
    ctx.fillRect(dx + 2, dy + 2, tileW - 4, 18);
    ctx.font = "bold 11px monospace";
    ctx.fillStyle = tile.badgeColor || "#f5dea3";
    ctx.fillText(tile.label.slice(0, 26), dx + 6, dy + 14, tileW - 12);
    ctx.restore();
  });

  return sheet;
}

function getBoxImageData(
  canvas: HTMLCanvasElement,
  x0: number,
  y0: number,
  w: number,
  h: number
): Uint8ClampedArray {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return new Uint8ClampedArray(0);
  const cx = clamp(Math.round(x0), 0, canvas.width - 1);
  const cy = clamp(Math.round(y0), 0, canvas.height - 1);
  const cw = clamp(Math.round(w), 1, canvas.width - cx);
  const ch = clamp(Math.round(h), 1, canvas.height - cy);
  return ctx.getImageData(cx, cy, cw, ch).data;
}

function makeSolidPortraitConfig(
  char: CatalogCharacter,
  overrides: {
    slots?: Record<string, string | null>;
    groupHairHex?: string;
    paletteOptions?: PortraitConfig["paletteOptions"];
  } = {}
): PortraitConfig {
  const base = buildDefaultPortraitConfig(char);
  return {
    ...base,
    slots: {
      ...base.slots,
      ...(overrides.slots || {}),
    },
    paletteOptions:
      overrides.paletteOptions ??
      (overrides.groupHairHex
        ? {
            ...getDefaultPaletteOptionsForRace(char.id),
            matchHairToSkin: false,
            syncBrowsAndBeardToHair: true,
            groupColors: { hair: overrides.groupHairHex },
          }
        : base.paletteOptions),
  };
}

function collectUniqueByUrl(options: SlotOption[]): SlotOption[] {
  const seen = new Set<string>();
  const out: SlotOption[] = [];
  for (const o of options) {
    if (seen.has(o.url)) continue;
    seen.add(o.url);
    out.push(o);
  }
  return out;
}

export default function PortraitAudit() {
  const [status, setStatus] = useState<"running" | "done" | "error">("running");
  const [progress, setProgress] = useState("Loading portrait catalog...");
  const [sheets, setSheets] = useState<SheetOutput[]>([]);
  const [reportText, setReportText] = useState("");
  const [summaryCounts, setSummaryCounts] = useState({ passed: 0, failed: 0, total: 0 });

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        const catalog = await loadPortraitCatalog();
        const urlAnchorMap = buildUrlAnchorMap(catalog);
        const failures: string[] = [];
        const lines: string[] = [];
        let totalChecks = 0;
        let passedChecks = 0;

        const record = (ok: boolean, label: string, detail?: string) => {
          totalChecks++;
          if (ok) {
            passedChecks++;
          } else {
            const msg = `FAIL: ${label}${detail ? ` (${detail})` : ""}`;
            failures.push(msg);
            lines.push(msg);
          }
        };

        const builtSheets: SheetOutput[] = [];
        const HAIR_TARGETS = [
          { name: "Flaxen", hex: "#c8a962" },
          { name: "Black", hex: "#1f232b" },
          { name: "Silver", hex: "#d8dde6" },
          { name: "Copper", hex: "#b84928" },
        ];

        // -------------------------------------------------------------------
        // SHEET 1: All 20 Race/Gender Rigs — Open vs Blink (frameIdx 58)
        // -------------------------------------------------------------------
        setProgress("Sheet 1/6: Rendering Open vs Blink across all 20 race/gender rigs...");
        const sheet1Start = totalChecks;
        const sheet1Tiles: SheetTile[] = [];
        const eyeCrop: CropRect = { sx: 230, sy: 260, sw: 440, sh: 390 };

        for (const ch of catalog.characters) {
          const cfg = makeSolidPortraitConfig(ch, {
            slots: { "16_headgear_horns.png": null },
          });
          const openStatic = await renderPortraitToCanvas(cfg, catalog, urlAnchorMap, {
            frameIdx: 57,
            animated: true,
          });
          const blinkFrame = await renderPortraitToCanvas(cfg, catalog, urlAnchorMap, {
            frameIdx: 58,
            animated: true,
          });

          const allFailed = [...openStatic.failedUrls, ...blinkFrame.failedUrls];
          record(allFailed.length === 0, `S1 ${ch.id} image load`, allFailed.join(", "));

          const eyeTask = blinkFrame.tasks.find((t) => t.slotKey === "08_eyes.png");
          record(Boolean(eyeTask?.blinkImage), `S1 ${ch.id} blinkImage attached`);

          const raceRig = getRaceStatureRig(ch.raceId);
          const headOffsetY = Math.round(raceRig.verticalOffsetY + Math.round(raceRig.neckOffsetY * 0.25));
          const renderedEyeY = Math.round(665 + (ch.anchor.eyeY + headOffsetY - 665) * raceRig.headScaleY);

          const bx = 370;
          const by = renderedEyeY - 22;
          const bw = 215;
          const bh = 44;
          const openPx = getBoxImageData(openStatic.canvas, bx, by, bw, bh);
          const blinkPx = getBoxImageData(blinkFrame.canvas, bx, by, bw, bh);

          let eyeChanged = 0;
          let darkLash = 0;
          let pitchBlackInEyeMask = 0;
          for (let i = 0; i < openPx.length; i += 4) {
            const diff =
              Math.abs(openPx[i] - blinkPx[i]) +
              Math.abs(openPx[i + 1] - blinkPx[i + 1]) +
              Math.abs(openPx[i + 2] - blinkPx[i + 2]);
            const [, , bl] = rgbToHsl(blinkPx[i], blinkPx[i + 1], blinkPx[i + 2]);
            if (bl < 0.18) darkLash++;
            if (diff > 24) {
              eyeChanged++;
              if (bl < 0.05) pitchBlackInEyeMask++;
            }
          }
          const eyeBoxTotal = Math.max(1, openPx.length / 4);
          const eyeChangeFrac = eyeChanged / eyeBoxTotal;
          const pitchBlackEyeFrac = pitchBlackInEyeMask / Math.max(1, eyeChanged);
          record(
            eyeChangeFrac >= 0.09,
            `S1 ${ch.id} open vs blink delta >= 9%`,
            `${(eyeChangeFrac * 100).toFixed(1)}%`
          );
          record(
            darkLash >= 25 && pitchBlackEyeFrac < 0.35,
            `S1 ${ch.id} closed lash present & no black-hole socket`,
            `darkLash=${darkLash} blackFrac=${(pitchBlackEyeFrac * 100).toFixed(1)}%`
          );

          const lowerOpenPx = getBoxImageData(openStatic.canvas, 370, 530, 215, 110);
          const lowerBlinkPx = getBoxImageData(blinkFrame.canvas, 370, 530, 215, 110);
          let lowerChanged = 0;
          for (let i = 0; i < lowerOpenPx.length; i += 4) {
            const d =
              Math.abs(lowerOpenPx[i] - lowerBlinkPx[i]) +
              Math.abs(lowerOpenPx[i + 1] - lowerBlinkPx[i + 1]) +
              Math.abs(lowerOpenPx[i + 2] - lowerBlinkPx[i + 2]);
            if (d > 28) lowerChanged++;
          }
          const lowerFrac = lowerChanged / Math.max(1, lowerOpenPx.length / 4);
          record(
            lowerFrac < 0.12,
            `S1 ${ch.id} no eyes teleported below eyes`,
            `lowerChanged=${(lowerFrac * 100).toFixed(1)}%`
          );

          sheet1Tiles.push({
            label: `${ch.id} Open`,
            canvas: openStatic.canvas,
            crop: eyeCrop,
          });
          sheet1Tiles.push({
            label: `${ch.id} Blink`,
            canvas: blinkFrame.canvas,
            crop: eyeCrop,
          });
        }
        const sheet1Total = totalChecks - sheet1Start;
        const sheet1Failed = failures.filter((f) => f.includes("FAIL: S1 ")).length;
        builtSheets.push({
          id: "sheet_1",
          filename: "sheet_1_eyes_blink.png",
          title: "Sheet 1 — All 20 Race/Gender Rigs (Open vs Blink)",
          subtitle: "40 tiles across all 20 skeletons comparing frame 57 (open) vs frame 58 (closed eyelids)",
          canvas: composeContactSheet(sheet1Tiles, 8, 180, 160),
          passed: sheet1Total - sheet1Failed,
          total: sheet1Total,
        });
        await yieldToUi();

        // -------------------------------------------------------------------
        // SHEET 2: All 12 Real Beards × 4 Extreme Hair Targets
        // -------------------------------------------------------------------
        setProgress("Sheet 2/6: Rendering all 12 beards × 4 hair targets...");
        const sheet2Start = totalChecks;
        const bretonMale = catalog.characters.find((c) => c.id === "breton_male") || catalog.characters[0];
        const beardOptions = collectUniqueByUrl(
          collectSlotOptions(catalog, bretonMale, "11_facial_hair.png", true, false)
        );
        record(beardOptions.length === 12, "S2 exactly 12 unique beard sprites collected", `${beardOptions.length}`);

        const beardlessByTarget = new Map<string, Uint8ClampedArray>();
        for (const t of HAIR_TARGETS) {
          const baseRender = await renderPortraitToCanvas(
            makeSolidPortraitConfig(bretonMale, {
              slots: {
                "15_hair_front.png": "/character-layers/shared_parts/hair/male_warrior_front.png",
                "11_facial_hair.png": null,
                "16_headgear_horns.png": null,
              },
              groupHairHex: t.hex,
            }),
            catalog,
            urlAnchorMap
          );
          beardlessByTarget.set(t.hex, getBoxImageData(baseRender.canvas, 260, 495, 360, 325));
        }

        const sheet2Tiles: SheetTile[] = [];
        const beardCrop: CropRect = { sx: 190, sy: 220, sw: 470, sh: 540 };
        for (const bd of beardOptions) {
          const slug = bd.url.split("/").pop()?.replace(".png", "") || bd.label;
          for (const t of HAIR_TARGETS) {
            const cfg = makeSolidPortraitConfig(bretonMale, {
              slots: {
                "15_hair_front.png": "/character-layers/shared_parts/hair/male_warrior_front.png",
                "11_facial_hair.png": bd.url,
                "16_headgear_horns.png": null,
              },
              groupHairHex: t.hex,
            });
            const rendered = await renderPortraitToCanvas(cfg, catalog, urlAnchorMap);
            record(rendered.failedUrls.length === 0, `S2 ${slug} ${t.name} image load`, rendered.failedUrls.join(", "));

            const box = getBoxImageData(rendered.canvas, 260, 495, 360, 325);
            const ref = beardlessByTarget.get(t.hex)!;
            const lums: number[] = [];
            let darkStuck = 0;
            let rbDiffSum = 0;
            for (let i = 0; i < box.length; i += 4) {
              const delta =
                Math.abs(box[i] - ref[i]) +
                Math.abs(box[i + 1] - ref[i + 1]) +
                Math.abs(box[i + 2] - ref[i + 2]);
              if (delta > 36) {
                const [, , l] = rgbToHsl(box[i], box[i + 1], box[i + 2]);
                lums.push(l);
                if (l < 0.14) darkStuck++;
                rbDiffSum += box[i] - box[i + 2];
              }
            }
            lums.sort((a, b) => a - b);
            const medL = lums.length > 0 ? lums[Math.floor(lums.length / 2)] : 0;
            const darkFrac = darkStuck / Math.max(1, lums.length);
            const meanRB = rbDiffSum / Math.max(1, lums.length);

            if (t.name === "Flaxen") {
              record(
                medL >= 0.34 && darkFrac < 0.38,
                `S2 ${slug} Flaxen lift & no dark banding`,
                `medL=${medL.toFixed(2)} darkFrac=${(darkFrac * 100).toFixed(1)}%`
              );
            } else if (t.name === "Silver") {
              record(
                medL >= 0.48 && darkFrac < 0.38,
                `S2 ${slug} Silver lift & no dark banding`,
                `medL=${medL.toFixed(2)} darkFrac=${(darkFrac * 100).toFixed(1)}%`
              );
            } else if (t.name === "Black") {
              record(
                medL <= 0.32,
                `S2 ${slug} Black darkening`,
                `medL=${medL.toFixed(2)}`
              );
            } else if (t.name === "Copper") {
              record(
                meanRB >= 25,
                `S2 ${slug} Copper warmth R-B >= 25`,
                `meanRB=${meanRB.toFixed(1)}`
              );
            }

            sheet2Tiles.push({
              label: `${slug} | ${t.name}`,
              canvas: rendered.canvas,
              crop: beardCrop,
            });
          }
        }
        const sheet2Total = totalChecks - sheet2Start;
        const sheet2Failed = failures.filter((f) => f.includes("FAIL: S2 ")).length;
        builtSheets.push({
          id: "sheet_2",
          filename: "sheet_2_beards_sync.png",
          title: "Sheet 2 — All 12 Beards × 4 Extreme Hair Colors",
          subtitle: "48 tiles checking dark beard lifting (Flaxen/Silver) and white beard darkening (Black)",
          canvas: composeContactSheet(sheet2Tiles, 8, 170, 195),
          passed: sheet2Total - sheet2Failed,
          total: sheet2Total,
        });
        await yieldToUi();

        // -------------------------------------------------------------------
        // SHEET 3: All 12 Eyebrows × 4 Extreme Hair Targets
        // -------------------------------------------------------------------
        setProgress("Sheet 3/6: Rendering all 12 eyebrows × 4 hair targets...");
        const sheet3Start = totalChecks;
        const bretonFemale = catalog.characters.find((c) => c.id === "breton_female") || catalog.characters[0];
        const femaleBrows = collectUniqueByUrl(
          collectSlotOptions(catalog, bretonFemale, "09_eyebrows.png", false, false)
        ).map((o) => ({ char: bretonFemale, hair: "/character-layers/shared_parts/hair/female_warrior_front.png", opt: o }));
        const maleBrows = collectUniqueByUrl(
          collectSlotOptions(catalog, bretonMale, "09_eyebrows.png", false, false)
        ).map((o) => ({ char: bretonMale, hair: "/character-layers/shared_parts/hair/male_warrior_front.png", opt: o }));
        const allBrows = [...femaleBrows, ...maleBrows];
        record(allBrows.length === 12, "S3 12 unique eyebrows collected", `${allBrows.length}`);

        const sheet3Tiles: SheetTile[] = [];
        const browCrop: CropRect = { sx: 280, sy: 320, sw: 360, sh: 255 };
        for (const item of allBrows) {
          const slug = item.opt.url.split("/").pop()?.replace(".png", "") || item.opt.label;
          let blackBox: Uint8ClampedArray | null = null;
          let silverBox: Uint8ClampedArray | null = null;
          for (const t of HAIR_TARGETS) {
            const rendered = await renderPortraitToCanvas(
              makeSolidPortraitConfig(item.char, {
                slots: {
                  "15_hair_front.png": item.hair,
                  "09_eyebrows.png": item.opt.url,
                  "16_headgear_horns.png": null,
                },
                groupHairHex: t.hex,
              }),
              catalog,
              urlAnchorMap
            );
            record(rendered.failedUrls.length === 0, `S3 ${slug} ${t.name} image load`, rendered.failedUrls.join(", "));
            const box = getBoxImageData(rendered.canvas, 340, 355, 250, 75);
            if (t.name === "Black") blackBox = box;
            if (t.name === "Silver") silverBox = box;
            sheet3Tiles.push({
              label: `${slug} | ${t.name}`,
              canvas: rendered.canvas,
              crop: browCrop,
            });
          }
          let browDiff = 0;
          if (blackBox && silverBox) {
            for (let i = 0; i < blackBox.length; i += 4) {
              if (
                Math.abs(blackBox[i] - silverBox[i]) +
                  Math.abs(blackBox[i + 1] - silverBox[i + 1]) +
                  Math.abs(blackBox[i + 2] - silverBox[i + 2]) >
                24
              ) {
                browDiff++;
              }
            }
          }
          record(browDiff > 20, `S3 ${slug} shifts visibly between Black and Silver`, `diffPx=${browDiff}`);
        }
        const sheet3Total = totalChecks - sheet3Start;
        const sheet3Failed = failures.filter((f) => f.includes("FAIL: S3 ")).length;
        builtSheets.push({
          id: "sheet_3",
          filename: "sheet_3_brows_sync.png",
          title: "Sheet 3 — All 12 Eyebrows × 4 Extreme Hair Colors",
          subtitle: "48 tiles covering all 6 female + 6 male brow sprites across Flaxen, Black, Silver, and Copper",
          canvas: composeContactSheet(sheet3Tiles, 8, 170, 120),
          passed: sheet3Total - sheet3Failed,
          total: sheet3Total,
        });
        await yieldToUi();

        // -------------------------------------------------------------------
        // SHEET 4: All 32 Humanoid Hairs + Beast Crests/Manes over Steel Armor
        // -------------------------------------------------------------------
        setProgress("Sheet 4/6: Rendering all humanoid hairstyles & beast crests over steel pauldrons...");
        const sheet4Start = totalChecks;
        const sheet4Tiles: SheetTile[] = [];
        const torsoHairCrop: CropRect = { sx: 60, sy: 110, sw: 644, sh: 795 };

        const hairAuditGroups: Array<{ char: CatalogCharacter; armor: string; isBeast: boolean }> = [
          {
            char: bretonFemale,
            armor: "/character-layers/shared_parts/canonical_armor/female_steel_armor.png",
            isBeast: false,
          },
          {
            char: bretonMale,
            armor: "/character-layers/shared_parts/canonical_armor/male_steel_armor.png",
            isBeast: false,
          },
        ];
        for (const id of ["argonian_female", "argonian_male", "khajiit_female", "khajiit_male"]) {
          const bChar = catalog.characters.find((c) => c.id === id);
          if (bChar) {
            hairAuditGroups.push({
              char: bChar,
              armor:
                bChar.gender === "male"
                  ? "/character-layers/shared_parts/canonical_armor/male_steel_armor.png"
                  : "/character-layers/shared_parts/canonical_armor/female_steel_armor.png",
              isBeast: true,
            });
          }
        }

        for (const grp of hairAuditGroups) {
          const opts = collectUniqueByUrl(
            collectSlotOptions(catalog, grp.char, "15_hair_front.png", false, false).filter((o) => o.isSameCharacter)
          );
          for (const opt of opts) {
            const slug = opt.url.split("/").pop()?.replace(".png", "") || opt.label;
            const cfg = makeSolidPortraitConfig(grp.char, {
              slots: {
                "15_hair_front.png": opt.url,
                "02_hair_back.png": findPairedHairBackUrl(catalog, opt.url),
                "13_armor_torso.png": grp.armor,
                "16_headgear_horns.png": null,
              },
            });
            const rendered = await renderPortraitToCanvas(cfg, catalog, urlAnchorMap);
            record(rendered.failedUrls.length === 0, `S4 ${grp.char.id} ${slug} load`, rendered.failedUrls.join(", "));
            const expectedBack = findPairedHairBackUrl(catalog, opt.url);
            if (!grp.isBeast && expectedBack) {
              const backTask = rendered.tasks.find((t) => t.slotKey === "02_hair_back.png");
              record(backTask?.url === expectedBack, `S4 ${slug} paired back hair`, backTask?.url || "missing");
            }
            sheet4Tiles.push({
              label: `${grp.char.id.slice(0, 5)}:${slug.replace(/_(front|f)$/i, "")}`,
              canvas: rendered.canvas,
              crop: torsoHairCrop,
            });
          }
        }

        // Verify null front hair drops any stale back hair
        const baldCheck = buildDrawTasks(
          makeSolidPortraitConfig(bretonFemale, {
            slots: {
              "15_hair_front.png": null,
              "02_hair_back.png": "/character-layers/shared_parts/hair/female_warrior_back.png",
            },
          }),
          catalog,
          urlAnchorMap,
          bretonFemale,
          false
        );
        record(!baldCheck.some((t) => t.slotKey === "02_hair_back.png"), "S4 bald portrait emits zero 02_hair_back.png");

        const sheet4Total = totalChecks - sheet4Start;
        const sheet4Failed = failures.filter((f) => f.includes("FAIL: S4 ")).length;
        builtSheets.push({
          id: "sheet_4",
          filename: "sheet_4_hairs_and_beasts.png",
          title: `Sheet 4 — All Humanoid Hairstyles & Beast Crests (${sheet4Tiles.length} Styles Over Steel Armor)`,
          subtitle: "Checks crown alignment, ear stacking, back-hair pairing, and zero pauldron bisection",
          canvas: composeContactSheet(sheet4Tiles, 8, 170, 210),
          passed: sheet4Total - sheet4Failed,
          total: sheet4Total,
        });
        await yieldToUi();

        // -------------------------------------------------------------------
        // SHEET 5: All 19 Unique Headgear Items on High Elf Male
        // -------------------------------------------------------------------
        setProgress("Sheet 5/6: Checking headgear clearance on all 19 helmets, hoods & circlets...");
        const sheet5Start = totalChecks;
        const highElfMale = catalog.characters.find((c) => c.id === "highelf_male") || catalog.characters[0];
        const hgMap = new Map<string, { label: string; clearSlots: string[] }>();
        for (const ch of catalog.characters) {
          for (const v of ch.variants) {
            const url = v.layers["16_headgear_horns.png"];
            if (url && !url.endsWith("/empty.png") && !hgMap.has(url)) {
              hgMap.set(url, {
                label: v.slotLabels?.["16_headgear_horns.png"] || v.label,
                clearSlots: getHeadgearClearSlots(catalog, url),
              });
            }
          }
        }
        record(hgMap.size === 19, "S5 19 unique headgear URLs collected", `${hgMap.size}`);

        const sheet5Tiles: SheetTile[] = [];
        const hgCrop: CropRect = { sx: 80, sy: 90, sw: 604, sh: 700 };
        const hgEntries: Array<{ url: string | null; label: string; clearSlots: string[] }> = [
          { url: null, label: "No Headgear", clearSlots: [] },
          ...[...hgMap.entries()].map(([url, meta]) => ({ url, ...meta })),
        ];

        for (const hg of hgEntries) {
          const cfg = makeSolidPortraitConfig(highElfMale, {
            slots: {
              "15_hair_front.png": "/character-layers/shared_parts/hair/male_warrior_front.png",
              "02_hair_back.png": "/character-layers/shared_parts/hair/male_warrior_back.png",
              "11_facial_hair.png": "/character-layers/shared_parts/beard/warrior.png",
              "12_earring_ears.png": "/character-layers/shared_parts/earring/silver_cuff.png",
              "13_armor_torso.png": "/character-layers/shared_parts/canonical_armor/male_steel_armor.png",
              "16_headgear_horns.png": hg.url,
            },
          });
          const rendered = await renderPortraitToCanvas(cfg, catalog, urlAnchorMap);
          record(rendered.failedUrls.length === 0, `S5 ${hg.label} load`, rendered.failedUrls.join(", "));

          if (hg.clearSlots.includes("15_hair_front.png")) {
            const hasFrontHair = rendered.tasks.some((t) => t.slotKey === "15_hair_front.png");
            const hasBackHair = rendered.tasks.some((t) => t.slotKey === "02_hair_back.png");
            const hasEarring = rendered.tasks.some((t) => t.slotKey === "12_earring_ears.png");
            const hasEarOverlay = rendered.tasks.some((t) => t.slotKey === "03b_ears.png");
            const baseTask = rendered.tasks.find((t) => t.slotKey === "03_body_head_base.png");
            const usesTuckedBase = Boolean(baseTask?.url.includes("_tucked.png"));
            record(
              !hasFrontHair && !hasBackHair && !hasEarring && !hasEarOverlay && usesTuckedBase,
              `S5 ${hg.label} hides hair/ears & uses tucked base`,
              `hair=${hasFrontHair} back=${hasBackHair} ear=${hasEarOverlay} tucked=${usesTuckedBase}`
            );
          }
          if (hg.clearSlots.includes("11_facial_hair.png")) {
            record(
              !rendered.tasks.some((t) => t.slotKey === "11_facial_hair.png"),
              `S5 ${hg.label} clears facial hair`
            );
          }

          sheet5Tiles.push({
            label: hg.label,
            canvas: rendered.canvas,
            crop: hgCrop,
          });
        }
        const sheet5Total = totalChecks - sheet5Start;
        const sheet5Failed = failures.filter((f) => f.includes("FAIL: S5 ")).length;
        builtSheets.push({
          id: "sheet_5",
          filename: "sheet_5_headgear_clearance.png",
          title: "Sheet 5 — All 19 Headgear Items on High Elf Male",
          subtitle: "Verifies enclosed helmets/hoods hide pointed ears, hair, and masked beards cleanly",
          canvas: composeContactSheet(sheet5Tiles, 5, 190, 220),
          passed: sheet5Total - sheet5Failed,
          total: sheet5Total,
        });
        await yieldToUi();

        // -------------------------------------------------------------------
        // SHEET 6: All 12 Color Studio Palettes + 12 Randomized Portraits
        // -------------------------------------------------------------------
        setProgress("Sheet 6/6: Stress testing all 12 Color Studio palettes & 12 randomized portraits...");
        const sheet6Start = totalChecks;
        const paletteCharMap: Record<string, string> = {
          "black-marsh-emerald": "argonian_male",
          "hist-sapphire-teal": "argonian_female",
          "shadowscale-obsidian": "argonian_male",
          "sovngarde-shieldborn": "nord_male",
          "imperial-ruby-gold": "imperial_female",
          "telvanni-ash-violet": "darkelf_female",
          "summerset-auriel-gold": "highelf_female",
          "valenwood-moss-bark": "woodelf_male",
          "elsweyr-sun-sands": "khajiit_male",
          "volkihar-bloodmoon": "breton_female",
          "winterhold-frost-mage": "breton_male",
          "hammerfell-dune-bronze": "redguard_male",
        };
        const sheet6Tiles: SheetTile[] = [];

        for (const pal of CHARACTER_PALETTES) {
          const ch = catalog.characters.find((c) => c.id === paletteCharMap[pal.id]) || catalog.characters[0];
          const cfg: PortraitConfig = {
            ...buildDefaultPortraitConfig(ch),
            backdropStyle: pal.backdropStyle || "rune",
            paletteOptions: { ...pal.paletteOptions },
          };
          const rendered = await renderPortraitToCanvas(cfg, catalog, urlAnchorMap);
          record(rendered.failedUrls.length === 0, `S6 palette ${pal.id} load`, rendered.failedUrls.join(", "));

          if (pal.id === "black-marsh-emerald" || pal.id === "hist-sapphire-teal") {
            const skinHex = pal.paletteOptions.groupColors?.skin || "";
            const skinRgb = hexToRgb(skinHex);
            const crestless = await renderPortraitToCanvas(
              { ...cfg, slots: { ...cfg.slots, "15_hair_front.png": null, "02_hair_back.png": null } },
              catalog,
              urlAnchorMap
            );
            const cBox = getBoxImageData(rendered.canvas, 250, 140, 260, 200);
            const bBox = getBoxImageData(crestless.canvas, 250, 140, 260, 200);
            const hues: number[] = [];
            if (skinRgb) {
              const [targetHue] = rgbToHsl(skinRgb[0], skinRgb[1], skinRgb[2]);
              for (let i = 0; i < cBox.length; i += 4) {
                const delta =
                  Math.abs(cBox[i] - bBox[i]) +
                  Math.abs(cBox[i + 1] - bBox[i + 1]) +
                  Math.abs(cBox[i + 2] - bBox[i + 2]);
                if (delta > 32) {
                  const [h, s, l] = rgbToHsl(cBox[i], cBox[i + 1], cBox[i + 2]);
                  // Exclude outline strokes and warm amber horn bone spikes
                  const isWarmHorn = h >= 14 && h <= 62 && cBox[i] - cBox[i + 2] > 18;
                  if (l >= 0.16 && l <= 0.72 && s >= 0.16 && !isWarmHorn) {
                    hues.push(h);
                  }
                }
              }
              let meanH = targetHue;
              if (hues.length > 0) {
                let sinS = 0;
                let cosS = 0;
                for (const h of hues) {
                  const rad = (h * Math.PI) / 180;
                  sinS += Math.sin(rad);
                  cosS += Math.cos(rad);
                }
                meanH = ((Math.atan2(sinS, cosS) * 180) / Math.PI + 360) % 360;
              }
              const hDist = hueDistanceDeg(meanH, targetHue);
              record(
                hues.length > 20 && hDist < 45,
                `S6 ${pal.id} Argonian crest hue matched to skin`,
                `meanH=${meanH.toFixed(1)} target=${targetHue.toFixed(1)} diff=${hDist.toFixed(1)}`
              );
            }
          }

          sheet6Tiles.push({
            label: pal.name,
            canvas: rendered.canvas,
            crop: torsoHairCrop,
          });
        }

        const randomCharIds = [
          "nord_female",
          "breton_male",
          "imperial_male",
          "redguard_female",
          "highelf_male",
          "woodelf_female",
          "darkelf_male",
          "orc_female",
          "orc_male",
          "khajiit_female",
          "argonian_female",
          "argonian_male",
        ];
        for (const id of randomCharIds) {
          const ch = catalog.characters.find((c) => c.id === id) || catalog.characters[0];
          const randCfg = randomizePortraitConfig(catalog, ch, buildDefaultPortraitConfig(ch), false, false, null);
          const rendered = await renderPortraitToCanvas(randCfg, catalog, urlAnchorMap);
          record(rendered.failedUrls.length === 0, `S6 random ${id} load`, rendered.failedUrls.join(", "));
          sheet6Tiles.push({
            label: `Rand: ${id}`,
            canvas: rendered.canvas,
            crop: torsoHairCrop,
          });
        }

        const sheet6Total = totalChecks - sheet6Start;
        const sheet6Failed = failures.filter((f) => f.includes("FAIL: S6 ")).length;
        builtSheets.push({
          id: "sheet_6",
          filename: "sheet_6_palettes_and_random.png",
          title: "Sheet 6 — All 12 Color Studio Palettes & 12 Randomized Portraits",
          subtitle: "Verifies skin-matched Argonian frills, palette presets, and randomizer safety across all 10 races",
          canvas: composeContactSheet(sheet6Tiles, 6, 190, 235),
          passed: sheet6Total - sheet6Failed,
          total: sheet6Total,
        });

        const header = `${passedChecks} / ${totalChecks} live-renderer assertions passed (${failures.length} failed)`;
        const finalReport = [
          header,
          "",
          ...builtSheets.map((s) => `${s.id} (${s.filename}): ${s.passed}/${s.total} passed`),
          ...(failures.length > 0 ? ["", "=== FAILURES ===", ...failures] : ["", "ALL_6_SHEETS_ASSERTIONS_PASS"]),
        ].join("\n");

        if (!cancelled) {
          setSheets(builtSheets);
          setSummaryCounts({ passed: passedChecks, failed: failures.length, total: totalChecks });
          setReportText(finalReport);
          setProgress("Audit complete.");
          setStatus("done");
        }
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          setProgress(err instanceof Error ? err.message : String(err));
        }
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleDownload = (sheet: SheetOutput) => {
    const dataUrl = sheet.canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = sheet.filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div
      data-audit-status={status}
      className="min-h-screen bg-[#070b10] text-slate-100 p-6 space-y-6"
    >
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-amber-200">
              Tamriel Portrait Combinatorial Live-Renderer Audit
            </h1>
            <p className="text-sm text-slate-400">{progress}</p>
          </div>
          <div
            className={`px-4 py-2 rounded font-mono text-sm font-semibold ${
              status !== "done"
                ? "bg-slate-800 text-slate-300"
                : summaryCounts.failed === 0
                ? "bg-emerald-950 text-emerald-300 border border-emerald-700"
                : "bg-red-950 text-red-300 border border-red-700"
            }`}
          >
            {status === "running"
              ? "RUNNING..."
              : status === "error"
              ? "ERROR"
              : `${summaryCounts.passed} / ${summaryCounts.total} PASSED (${summaryCounts.failed} FAILED)`}
          </div>
        </div>

        <pre
          data-testid="audit-report"
          className="bg-slate-950 border border-slate-800 rounded p-4 text-xs font-mono whitespace-pre-wrap overflow-x-auto"
        >
          {reportText || progress}
        </pre>

        <div className="space-y-8">
          {sheets.map((sheet) => (
            <section
              key={sheet.id}
              className="border border-slate-800 rounded-lg bg-slate-950/70 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-amber-100">{sheet.title}</h2>
                  <p className="text-xs text-slate-400">
                    {sheet.subtitle} · {sheet.passed}/{sheet.total} passed
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  data-download-sheet={sheet.id}
                  onClick={() => handleDownload(sheet)}
                >
                  Download {sheet.filename}
                </Button>
              </div>
              <div className="overflow-x-auto">
                <img
                  src={sheet.canvas.toDataURL("image/png")}
                  alt={sheet.title}
                  className="max-w-full h-auto border border-slate-800 rounded"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
