---
tags: [rules, vfx]
---
# VFX Rules

## How every effect is made
0. **Viewer first (P-016, 2026-12-21).** Every effect is made and checked in the VFX Viewer (`tools/vfx-viewer`) before it goes into Studio. You can watch it there too: the "VFX Viewer" icon on your desktop.
1. Read [[PREFERENCES]] and apply every entry whose scope covers the job. Never widen a scope. ([[VFX Preferences Index]])
2. Follow [[CREATE]]: brief, 2 to 4 references, original build, controls, verify, record. Full checklist: [[Perfect VFX]].
3. **Original work.** Take traits from references and change them; never copy or stack whole effects (P-002).
   - Exception: unit kits may use your OS studio effects whole or combined (P-201).
   - Exception 12-09: "if u need u can use existing vfx" for Skills.
4. **Originals are read-only.** New work goes in its own folder (P-003).
5. **Only your assets.** Texture/mesh ids from your places or `zonito_catalogue.tsv`; never invent an id (P-004).
6. **Say what was seen.** "Looks like" only for watched effects; otherwise **unverified** (P-005, ACCESS).
7. **After feedback,** save the correction and its scope in PREFERENCES the same day (P-006).

## Forge
- Every effect is Forge-compatible: `EmitCount`, `EmitDelay`, `EmitDuration` on every emitter (P-001, [[FORGE_VFX]]).
- In the game, **every effect plays through Forge emit** (forge-vfx-ingame).
- Controls on the root: `FX_Scale`, `FX_TimeScale`, `FX_Intensity`, `FX_Color`, `FX_Direction`.

## Skills and ultimates in matches
- Skill effects are **client-side only**; the server calls `VFXService` (skill-effects-client-side).
- Every area Skill draws your Circle / Cone / Rectangle indicator, and the hit test matches the drawing (skill-indicators).
- Kits use the real unit (RealCaster) (real-caster-kits).
- Max 4 Skills per unit; every Skill gets a name; names and numbers wait for your OK (skills-system).
- Make and test Skills in the showcase.
- Ult subtitles use TekrinnDialogue (ult-subtitles-tekrinn).

## UI glows
- Glows are `UIShadow`, never stroke glows ([[UI Rules]]).

- **Ask how to make it first (P-007, 2026-12-09).** Before building an effect, ask: remake + recolour an existing one (name the candidates), make my own, or a **mix** (existing pieces recoloured + my own layers)? Keep asking while building.
- **Unit kits: existing effects first (P-217, 2026-12-11).** Read `vfx-library/OWNER_SWAPS.md`, show 2-3 existing candidates side by side (other units' kits, OS library, Owner Picks), recommended first. Make my own only if picked. Log every "use X" / "change Y" in OWNER_SWAPS the same day.
- **Making my own: read `vfx-library/MAKING_MY_OWN.md` (2026-12-11).** Claude's own playbook: why own builds got replaced, the 5-line brief, the craft from the owner's favourites, technical gotchas, a self-review before sending. Updated after every lesson.
- **"Change X" = only X (P-218, 2026-12-11).** Swap only the named piece's named property; keep everything else exactly as it was. Extra tweaks are asked about, never folded in.
- **Circles: ask magic or normal (P-210, 2026-12-09).** Pick from [[Magic Circles]] (16 named owner circles).
- **Floor effects sit on the floor (N-009, 2026-12-09).** Ground rays skip Allies/Enemies; test dummies go in `workspace.Enemies`, or the floor layers float on their heads.
- **Slashes: ask about the Tip (P-202, 2026-12-09).** Ask whether to add a Tip (the weapon tip/edge flare) so it's a full slash.
- **Slash mistakes list (P-204, 2026-12-09).** Read `vfx-library/COMMON_SLASH_MISTAKES.md` before any slash; write every new mistake there the same day.
- **Explosion mistakes list (2026-12-09).** Read `vfx-library/COMMON_EXPLOSION_MISTAKES.md` before any explosion. The target look is the owner's favourites, Ember Shock Blast (was Boom) and White Axe Slam (was AxeSlam): monochrome with one colour attachment, everything at EmitDelay 0, burst-and-freeze smoke, and the ground as its own layer.
- **Sword-slash sparks fly all round (P-203, 2026-12-09).**
- **Recommend the best option (P-206, 2026-12-09).** In every VFX question, mark the option I think gives the best result as (Recommended), with why.
- **Missed the first time? Use an existing piece (P-207, 2026-12-09).** If my own part fails on its first watched try, recommend copying and recolouring an owner piece instead of iterating.
- **Layers are parts (P-212).** One layer of an owner effect (a ring, crack, spark or smoke) can be used on its own for something else, and one effect can fit several moments. Search layers too, and name the effect each layer came from.
- **Hits read ~1 s (P-211)** and **never yellow or brown smoke (N-012).**
