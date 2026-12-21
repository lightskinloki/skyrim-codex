# Skyrim Codex — Codex Context File

**This file is maintained by Codex instances across sessions. Update the "Current State" and "Next Steps" sections at the end of every work session so the next instance can orient immediately.**

---

## Quick Orientation

This is a React/TypeScript/Vite/Tailwind web app — a TTRPG character manager and GM tool for a custom Skyrim tabletop RPG system. It has two modes: Player (character sheet, combat portal) and GM (combat tracker, campaign tools). There is no backend, no database, no API — everything is local state and localStorage. Read `README.md` for the full product vision before making any decisions.

**Live URL:** https://skyrim-codex.frankbrown8810.workers.dev/
**Runtime:** Bun (not Node). Dev server: `bun run dev`. Build: `bun run build`.
**Type check:** `node node_modules\typescript\bin\tsc --noEmit` (node/npx not in PATH — use this exact command on Windows).

---

## Design Principles (Non-Negotiable)

These govern every feature decision. Read `README.md` for full detail.

1. **Player Vision** — A player can play an entire campaign without ever opening the rulebook.
2. **GM Vision** — The GM's only job at the table is to decide what happens. The app handles everything else.
3. **Mirror Principle** — Every AI feature has an excellent non-AI equivalent built first. AI is opt-in enhancement, never a requirement.
4. **Privacy by Design** — All AI runs locally in-browser (WebLLM/Transformers.js). No data ever leaves the device. No API keys. This is architectural, not a policy promise.
5. **User-Account / `$0` Server Cost Mandate (Legacy AI Stage 2 Portraits)** — The default Character Creator renders layered pixel-art portraits live 100% client-side with no AI required. The opt-in legacy AI upscaling flow (`/legacy-creator`, Stage 2) runs strictly through the user's own browser Google session via Google Search AI Mode (`Nano Banana`) and the Chrome companion extension (`render-bridge-extension/`). NEVER add server-side AI endpoints, paid/developer-billed API bindings (e.g., Cloudflare Workers AI, OpenAI, or shared Gemini API keys), or global quota pools charged to the project owner.
6. **Director Approval Before Architectural Changes** — The project owner is the director. NEVER switch image models, rewrite prompt schemas, alter backend/billing bindings, or push UX/architectural pivots without first discussing options, costs, and trade-offs with the owner and getting explicit approval. If a step requires owner credentials/action (e.g., Chrome Web Store publish), stop and state that plainly.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite + `@vitejs/plugin-react-swc` |
| Styling | Tailwind CSS + shadcn/ui components |
| Routing | react-router-dom v6 |
| Forms | react-hook-form + zod |
| State | Local React state only (no Redux/Zustand) — all character state lives in `Index.tsx`, passed via props |
| Storage | localStorage via `characterStorage.ts` |
| Runtime | Bun |

**Path alias:** `@/` maps to `src/`

---

## Architecture Map

### Entry & Routing
```
src/pages/Index.tsx          — App root. Holds all top-level state (appMode, currentCharacter).
                               Renders ModeSelector → CharacterDashboard or GMDashboard.
src/App.tsx                  — Just wraps Index with router/providers.
```

### Player Side
```
src/components/character/
  CharacterDashboard.tsx     — Main player shell. Header, all tabs, modals.
                               All character state flows through here via onUpdateCharacter prop.
  AbilityTracker.tsx         — Tracks limited-use abilities (per-combat / per-adventure)
  CustomAbilityManager.tsx   — CRUD for player-defined abilities
  AdvancementModal.tsx        — Spend AP to advance skills/stats
  EquipmentManager.tsx        — Add/edit/remove equipment with enchantment support

src/components/combat/player/
  PlayerCombatPortal.tsx     — The "Command Center" 4-column action picker.
                               Reads character.usedAbilities for limited-use enforcement.
                               IMPORTANT: merge all onUpdateCharacter calls into ONE to avoid race conditions.
```

### GM Side
```
src/components/gm/
  GMDashboard.tsx            — GM shell. Holds combatState. Renders tracker + tabs + log.
  GMCombatTracker.tsx        — Card-based combatant view (left panel)
  TacticalTable.tsx          — Dense table + inspector (alternative view, currently not wired in)
  EnemyManager.tsx           — Add enemies: templates, custom form, load saved players
  EffectApplicator.tsx       — Apply status effects to multiple targets
  InitiativeEditor.tsx       — Roll/sort/edit initiative
  CombatLog.tsx              — Round-grouped combat event log with undo
```

### Data (all static TypeScript, no server)
```
src/data/
  spells.ts                  — All 81 spells, 5 schools, Novice–Master. FP costs CORRECT.
  skills.ts                  — 15 skills, all perk tiers with FP costs and descriptions.
  equipment.ts               — All armor, shields, weapons. Damage values CORRECT (v1.4 patch).
                               IMPORTANT: shield `dr` field = bracing bonus, NOT worn DR.
  enemies.ts                 — Enemy templates + summon stat blocks. Values CORRECT (v1.4 patch).
  races.ts                   — 10 races with stat bonuses and racial abilities.
  standingStones.ts          — 13 standing stones with stat arrays and abilities.
```

### Types
```
src/types/
  character.ts               — Character interface. CustomAbility has `limitation?: 'per combat' | 'per adventure'`.
  combat.ts                  — Combatant, CombatState, StatusEffectInstance, CombatLogEntry.
  spell.ts                   — Spell interface.
```

### Utilities
```
src/utils/
  combatManager.ts           — All combat state mutations (initializeCombat, nextTurn, applyDamage, etc.)
  characterCalculations.ts   — performLongRest (clears ALL usedAbilities), calculateDerivedStats, etc.
  characterStorage.ts        — localStorage read/write for saved characters.
  actionUtils.ts             — getBonusActions, getValidMajorActions, getPerCombatAbilityIds.
                               IMPORTANT: per-combat ability IDs are stone-{id}, racial-{raceId},
                               perk-{skillId}-{perkName}, custom-{id}. Always use getPerCombatAbilityIds(),
                               never hand-roll string matching.
```

---

## Key Patterns & Conventions

### State updates — the single-call rule
**Never call `onUpdateCharacter` more than once in the same handler.** Multiple calls from the same stale `character` prop cause race conditions where the last call wins and earlier changes are lost. Always merge all changes into one object and make one call:
```typescript
// ✅ correct
const updated = { ...character, resources: newResources, usedAbilities: newUsed };
onUpdateCharacter(updated);

// ❌ wrong — second call overwrites first
onUpdateCharacter({ ...character, resources: newResources });
onUpdateCharacter({ ...character, usedAbilities: newUsed });
```

### UI components
- All UI primitives come from `@/components/ui/` (shadcn/ui). Use existing Button, Dialog, Badge, Card, Tabs, etc. Never install new UI libraries.
- Headings use `font-cinzel` class for the Skyrim fantasy aesthetic.
- Primary accent color: `text-primary` / `border-primary` (golden amber tone from the CSS theme).
- Notifications: `useToast()` from `@/hooks/use-toast`. Import `ToastAction` from `@/components/ui/toast` for inline actions.
- Lucide icons only — already installed, consistent set.

### Data access
- Never fetch data. Everything is imported directly from `src/data/*.ts`.
- `allSkills` from skills.ts, `spells` from spells.ts, `officialEquipment` from equipment.ts, `enemyTemplates` from enemies.ts, etc.
- Character data persists via `characterStorage.saveCharacter(character)` and `characterStorage.getCharacters()`.

### Styling conventions
- Mobile-first responsive but desktop is primary (mobile polish is Phase 7).
- Dark theme throughout — `bg-background`, `text-foreground`, `border-border` from CSS variables.
- Combat status colors: player = blue, enemy = red, ally = green, dead = reduced opacity.

---

## Known Gotchas & Anti-Patterns

1. **Bun, not Node.** `node` and `npx` are not in PATH. Use `bun run dev` / `bun run build`. For TypeScript checks use `node node_modules\typescript\bin\tsc --noEmit` (node is available on Windows separately from bun in this setup — if that also fails, do a visual syntax check instead).

2. **Shield DR is bracing bonus.** `equipment.ts` shield entries have a `dr` field that means "bonus DR gained when using the Brace Minor Action", not base worn DR. Do not display it as armor DR.

3. **Race condition on character updates.** Described above in Key Patterns. This caused real bugs — stay vigilant.

4. **Per-combat ability ID format.** Always `stone-{stoneId}`, `racial-{raceId}`, `perk-{skillId}-{perkName}`, `custom-{abilityId}`. Use `getPerCombatAbilityIds(character)` from actionUtils.ts — never reconstruct these strings manually elsewhere.

5. **TacticalTable is orphaned.** `src/components/gm/TacticalTable.tsx` exists but is not currently wired into GMDashboard. It's a more feature-rich view than GMCombatTracker. Note for Phase 5F work.

6. **Don't touch the player side when working on GM.** These are independent modes. Changes to shared utilities (`characterCalculations.ts`, `characterStorage.ts`) need care, but the UI components are fully separate.

7. **combatState lives in GMDashboard, not Index.** Unlike character state (which lives in Index.tsx), all GM combat state is local to GMDashboard.tsx and managed via combatManager.ts.

---

## Current State

**Scene workspace — 2026-12-19:** Live Play and Forge rehearsal now render one
complete scene through `SceneWorkspaceView` (the `FlowRunsheetView` export remains
compatible). Stops do not paginate. Responses and director nodes open in place;
same-scene search reveals ancestors and cross-scene references leave the scene
mounted. Scene context is editable in Forge. Per-campaign/module runtime state,
records, promises, findings and drafts use `utils/sceneWorkspace.ts`; old flow
saves migrate without overwriting their key. JSON import/export preserves context,
block placement and separated GM handout text. Generated campaign data, combat IDs,
networking and player sheets are unchanged. Read `docs/GM-LIVE-FLOW.md` for the
current model; the older moment-page notes below are historical. No commit/push
or hosted publication was requested in this work turn.

Verification on 19 December: application TypeScript check, production build,
14 workspace state/source tests, 14 legacy-flow compatibility checks and all
11 isolated-browser scenarios passed. Browser checks include the actual
Ivarstead scene, nested answers, reading return, refresh, legacy migration,
position export/import, deferred promises, unfinished drafts, inline director
state, Forge parity and optional-widget read-only safety. Artifacts/report:
`C:/Users/fbrown/.codex/worktrees/8d78/Frogs-5-skyrim/scratch/workspace-tests/`.
The workspace itself fits 1024/736/360px; the pre-existing GM application header
still causes 45px document overflow at 360px. Do not call the whole mobile app
fixed. The first real Ivarstead run remains the table-usability test.
Final audit added eight passing browser regressions: malformed JSON and malformed
v2 save preservation, independent legacy fallback, closed director-answer search,
mustSayNote retention, reference-parent inheritance, and safe optional-director
search in Live/rehearsal. Damaged saved payloads block automatic writes and expose
a visible recovery warning; malformed imports are rejected. Final typecheck and
production build passed after these fixes.
The final combined browser rerun also passed all 19 scenarios with zero failures
or page errors. `workspace-browser-test.json` is that final report; the eight-case
review report is preserved as `workspace-browser-review-eight.json`.

**Live navigation — 2026-12-17:** Live Play and Forge Try it out now share
`FlowRunsheetView`, backed by `utils/moduleFlow.ts`. The ordered scene blocks
remain authoritative; optional `module.flow` (version1/start/groups) and
`block.flow` (title/breakAfter) are native, editable metadata. Export/import
module JSON is lossless; legacy markdown is not. Migration preserves flow.
Live cursor, preview and Played are separate; progress persists per campaign
and module. Preview/practice/source inspection do not mount live encounter or
director persistence hooks. Existing combat/character data and IDs stay intact.
Full design/limits: `docs/GM-LIVE-FLOW.md`. Tests: `scripts/test-flow.ts` and
`scripts/test-flow-browser.cjs`. This work is local; no commit/push/deploy.
The existing dirty `src/data/bleedingStairReturn.ts` was preserved unchanged.

**Current session edition — 2026-12-09:** `src/data/bleedingStairReturn.ts`
exports `bleeding-return:finale-2026-12-09`, titled
"The Bleeding Stair — TONIGHT · 9 December · Three Rounds".
This supersedes the November library editions below, which are historical.
The approved table address opens the module. Pickup: Ismara next,175 shared
array HP (GM recollection), three full initiative cycles remaining. Varon's
cure and Nora's parental contact are already played; do not replay them.
The final sequence is explicitly self-sustaining unless shared HP reaches0.
The countdown field is manual; Advance round does not decrement it.
18 native scenes; typecheck/build and isolated-browser navigation/persistence
checks passed. Existing user saves and combat engine are untouched.
Campaign source: `build_final_three_rounds.ts`, portable Final Three Rounds
module, and `TONIGHT - DECEMBER 9 GM PREP.txt` in choice gate3.
User explicitly requested publication to main so this can run on the hosted
app. Do not leave requested session delivery sequestered to localhost.

**Adventure review updated 2026-11-30:** `src/data/bleedingStairReturn.ts`
now exposes `bleeding-return:continuation-review-2026-11-30`, titled
"The Bleeding Stair — Continuation · GM REVIEW". This is content only.
It opens on three unresolved GM decisions: shared-array conversion,
needle-control implementation, and Nora's Soul Cairn contact. Nora's
spoken exchange is not yet built; do not label this ready to run.
Campaign source/build: `NEXT SESSION - COMPANION AND COMBAT REVIEW.txt`,
`build_continuation_review.ts`, and `NEXT SESSION - PREP STATUS.txt`
in the campaign repo's choice gate 3 folder. Varon scenes and historical
recap preserved verbatim. New module identity; no real browser save,
networking, combat engine, or UI changes. Prior editions remain available.

**Adventure content updated 2026-11-24:** `src/data/bleedingStairReturn.ts`
now exposes the separate `bleeding-return:next-prep-2026-11-24` module,
"The Bleeding Stair — Next Session · Varon · IN PREPARATION". V1/V2 contain
Varon's unconditional cure, developing Free Form, and retention/departure.
Source, generator and validation are in the campaign repo's choice gate 3
folder: `VARON - FREEDOM OF FORM.txt`, `build_varon_prep.ts`, and
`NEXT SESSION - PREP STATUS.txt`. The old November 23 artifacts remain.
No browser/campaign saves, networking, UI or combat engine were changed.
The whole next-session sheet is NOT certified ready: other companions,
shared-pool weather/disruption and the needle ladder still need work.

**Session content added 2026-11-23:** `src/data/bleedingStairReturn.ts` is the
Torygg's Legacy return-session module, linked into the existing Forge library by
`ModuleBuilder.tsx`. Content source/build and verification live in the campaign
repo under `Toryggs legacy/Adventure modules/choice gate 3/` (TONIGHT README).
The running8080 checkout is `C:/Users/fbrown/skyrim-codex`, not the older Projects
copy. This addition changes no networking, combat engine, or UI architecture.

**Last worked on:** Phase 5F — Combat Tracker Improvements

**Recently completed:**
- Data accuracy patch (v1.4): all weapon damages, shield DR, summon stat blocks corrected to rulebook values
- New summons added: Reanimated Corpse, Dread Zombie
- README rewritten with full GM vision, Design Principles, and complete Phase 5–9 roadmap
- AGENTS.md created
- **Phase 5F complete:** Multi-target damage/healing, direct HP input, combatant notes
  - `applyBulkDamage`, `applyBulkHealing`, `setHP`, `setCombatantNotes` added to combatManager
  - `CombatantCard` now has: selection checkbox, click-to-edit HP bar, collapsible notes panel
  - `GMCombatTracker` now has: selectedIds state, sticky bulk action bar, `renderCard` helper

**Current phase:** Phase 5F complete. Next: Phase 5A (Universal Compendium).

---

## Next Steps

Work through Phase 5 in this order:

### Immediate — Phase 5A: Universal Compendium *(Phase 5F complete ✅)*
Most impactful GM tool. Build a slide-out panel (Sheet component from shadcn/ui) accessible via Ctrl+K keyboard shortcut from anywhere in the GM Dashboard.
- Index all data from spells.ts, skills.ts, equipment.ts, enemies.ts, races.ts, standingStones.ts into a flat searchable array
- Each entry has: name, category, tags, full description/stat block
- Fuzzy search on name + tags
- Recently viewed list (session-scoped)
- Pinnable entries
- Displays inline without navigating away from combat

### After 5A — Phase 5B: Encounter Composer
- Scaled Enemy Builder (select Party Tier + TL + Archetype → stats auto-fill from creation table)
- Encounter presets (save/load named encounters)
- Balance indicator
- Launch encounter into combat tracker
- JSON export/import for custom enemies

### Then — Phase 5C, 5D, 5E
Campaign Dashboard, Session Management, NPC Manager (in that order).

---

## Files Most Likely to Change Per Phase

| Phase | Primary Files |
|---|---|
| 5F Combat | `src/components/gm/GMCombatTracker.tsx`, `src/utils/combatManager.ts` |
| 5A Compendium | New: `src/components/gm/Compendium.tsx`, `src/utils/compendiumIndex.ts` |
| 5B Encounter | New: `src/components/gm/EncounterComposer.tsx`, update `src/components/gm/EnemyManager.tsx` |
| 5C Dashboard | New: `src/components/gm/CampaignDashboard.tsx`, update `src/components/gm/GMDashboard.tsx` |
| 5D Session | New: `src/components/gm/SessionManager.tsx`, `src/utils/sessionStorage.ts` |
| 5E NPC | New: `src/components/gm/NPCManager.tsx`, `src/utils/npcStorage.ts` |
| 6 AI Layer | New: `src/utils/compendiumIndex.ts` (keyword index), `src/components/gm/AISettings.tsx` |
