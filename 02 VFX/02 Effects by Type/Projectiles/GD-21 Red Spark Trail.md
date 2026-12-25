---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - A red projectile trail: four trails and a spark.
> - 5 emitters, 15 particles
> - Watched + read 2026-12-10

# GD-21 Red Spark Trail

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | A red projectile trail: four trails and a spark. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Changli.Red Spark Trail` (was `trailbig`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part trailbig (3 x 3 x 3). 1 emitters. |
| **Layers** | 5 emitters, 15 particles per play (EmitCount sum) |
| **Colours** | `ff3c3c` `ff1a1a` `ff6565` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Refilmed 12-10 in VFX Obsidian with the part **moving** 40 studs (the spark and all 4 trails start Enabled, so they were left on, not emitted): a red-pink four-point star sparkle travels with a short pink streak behind it; the trail is thin and only a few studs long. From the top the streak shows best. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Red Spark Trail switched on.jpg`):** While moving: a big red-pink four-point star flare with a short pink trail.

**Video:** `videos/batch58.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0141 angles.jpg`

**How it's built**
- 1 emitter (`6`, 15 sparks) and 4 `Trail2` trails (10718317753, 13712010449, 13712011229, 9169424761).

**Worth reusing**
- Four stacked trail textures on one projectile; seen moving in the 12-10 refilm (short pink streak).

ChatGPT check: the gallery called it a "projectile trail". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 5 | 15 | 6, Trail2 ×4 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | 16009847884 star | 15 | 0 | ff3c3c | 0:0 → 1:0 | 0.1-0.34 | 0 | FacingCamera | 0.2 / 15 | 55 |

**AttachmentT0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail2 | 9169424761 shape | ? | 0 | 0:ff1a1a 1:ff6565 |  | 0.2 | None | FacingCamera | None / 1 | 0 |
| Trail2 | 10718317753 texture | ? | 0 | 0:ff1a1a 1:ff6565 |  | 0.6 | None | FacingCamera | None / 1 | 0 |

**a0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail2 | 13712010449 texture | ? | 0 | 0:ff1a1a 1:ff6565 |  | 0.5 | None | FacingCamera | None / 1 | 0 |
| Trail2 | 13712011229 streak | ? | 0 | 0:ff1a1a 1:ff6565 |  | 0.5 | None | FacingCamera | None / 1 | 0 |

Raw dump: `structure/Red_Spark_Trail.txt` (every property).

Back to [[Projectiles]]
