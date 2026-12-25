---
tags: [vfx, library]
---
# Common Explosion Mistakes

Ask the owner the questions in `Handbook/VFX/Explosion Questions.md` first. Then read this **before building any explosion**: it is the explosion twin of `COMMON_SLASH_MISTAKES.md` (owner, 2026-12-09, P-204). Add every new mistake the same day, with what went wrong, how it showed, and the fix. Target look: the owner's favourites **Ember Shock Blast** (was Boom) and **White Axe Slam** (was AxeSlam); see `study/explosions-2026-12-09/STUDY.md`.

| # | Mistake | How it showed | Fix | Found in |
|---|---|---|---|---|
| 1 | Trusting dump positions (`at=`, `rot=`) as world positions | Axe Slam's meshes looked flat in the dump, but they **stand vertical** in the world: the model pivot is rotated (0,0,90). | Dump positions are relative to the root's pivot. Check the pivot's rotation first, or read `GetPivot()` and the world CFrames. | Explosion study, AxeSlam |
| 2 | Staging with `PivotTo(CFrame.new(pos))` | It wipes the pivot's rotation, so the effect plays **lying on its side**. | Move by translation only: `PivotTo(pivot + (pos - pivot.Position))`. | Explosion study, AxeSlam |
| 3 | Anchoring the stage on the model pivot when the effect sits on a **Handler** part | The camera filmed empty floor; the effect played far off screen. | Find the part the emitters actually sit on (the Handler) and put **that** on the stage mark. | Explosion study, AxeSlam |
| 4 | Expecting Forge mesh **decals** to show as stored | They are saved at Transparency 1, so the mesh layers were **invisible**. | Forge fades decals from Decal_StartTransparency (default 0) to Decal_EndTransparency (default 1). Play them through Forge, or copy that fade. The part stays at Transparency 1; its decals still draw. | Explosion study, AxeSlam |
| 5 | Making the explosion in the element colour all over | The owner's favourites are **monochrome** (white, grey `747474` / `4a4a4a`, black) with the colour on few layers, or none. | Build it white, grey and black first. Put the element colour on **one** attachment (Boom: `Attachment1` + `Attachment2`). | Explosion study, Boom |
| 6 | One bright flash layer | A single big glow washes the screen and hides the shape. | Use Boom's 3-layer flash: a starburst at Brightness 25 (life < 0.1 s), a FacingCamera flash (0.05 s), and a black-disc ring in the element colour at Brightness 100 (0.14 s). Very bright hit flipbooks get LightEmission **-5** (Axe Slam: Brightness 155), so they stay solid. | Explosion study, Boom + AxeSlam |
| 7 | Timing beats with EmitDelay | 10 of 12 explosions, both favourites included, use **EmitDelay 0 everywhere**. Delays made a slow, staggered blast. | Fire everything at once. Order the beats by **Lifetime**: flash 0.03–0.14 s, rings 0.1–0.8 s, smoke 1–8 s, scar 2–3 s. Use EmitDelay only for a charge-up (starsplosion) or a second stage (Fireworks). | Explosion study |
| 8 | Smoke and debris that drift | It looked floaty, not like a blast. | Use high speed (30–300) with high Drag (6–27): burst and freeze. Keep one long-life copy (3–8 s) to linger, with a **looping** flipbook so it keeps moving. | Explosion study, Boom + AxeSlam |
| 9 | Forgetting the ground | The blast floats over the map. | Give the floor its own attachment: dark grey flat rings, one ring with LightEmission -2 to darken the floor, dark smoke racing outward, and a black crack + crater that lasts longest (life 2–3). | Explosion study, Boom + AxeSlam |
| 10 | Treating a fractional EmitCount as broken | Boom and Axe Slam use 0.5, 1.35, 1.4 and 2.7. | They are the owner's real values (Forge). How Forge rounds them is **unverified**; my stage rounded up. Copy them as they are when using these layers. | Explosion study |
| 11 | Turning a **glowing crack** white (Crack3 at Brightness 100) | It became a flat **white patch** on the floor for ~1.5 s, not a crack. Owner: "change the floor into a floor crack" (P-118). | In a white explosion, use a **dark** crack: White Axe Slam's two black crack layers (life 3). | NEW-023 v1 |
| 12 | Trusting the study's "colour is on one attachment" for Boom | 30 of 126 layers carry colour, 9 of them outside Attachment1/2. | Recolour by script: every emitter whose ColorSequence is not grey. Then list what changed. | NEW-023 v1 |
| 13 | Study parser dropping layers named like `BlitzLightning5 [5]` | The study counted 121 emitters in Boom instead of 126 and missed its lightning and blossom-crack layers. | Fixed in `tools/vfx-study/parse_dump.py` (class names start with a letter). Cross-check the emitter count in Studio. | NEW-023 v1 |
| 14 | Using the chunky cartoon smoke clumps `138231890129613` / `117501948203370` in my own explosion | Owner: don't use that smoke (N-008). It reads as hard blobs. | Soft wispy smoke, e.g. `12823974848` (Violet Crystal Burst). | NEW-024 v1 |

## Open question

- Slash mistake #1 says flat layers with Speed 0 were invisible (NEW-022). Boom's shock rings are flat with Speed 0, and they **showed** on the stage. So Speed 0 is not always the problem. Until this is checked, keep Speed 0.1 on new flat layers; it is safe either way.

## Methods that worked

- **Recording explosions:**
  1. Copy all of them into `ReplicatedStorage.ClaudeStageCopy` in Edit.
  2. Start the playtest.
  3. On the client, clone one, anchor it, and move the Handler to the stage by translation only (#2, #3).
  4. Play it the Forge way: meshes tween Start → End with decals fading, emitters wait EmitDelay and Emit EmitCount.
  5. Film 3 angles: front-high, top-down, side.
  6. Use `lift` to aim the camera above the ground for tall effects (Axe Slam 15, Atomic Bomb 50).
