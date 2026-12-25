---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - A small round orange fireball burst. Owner: "good, but wouldn't really recommend."
> - 9 emitters, 75 particles
> - Watched + read 2026-12-10

# GD-15 Orange Fire Ball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | A small round orange fireball burst. Owner: "good, but wouldn't really recommend." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Explosion Practice.Orange Fire Ball` (was `Fire`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Fire (1 x 1 x 1). 9 emitters. |
| **Layers** | 9 emitters, 75 particles per play (EmitCount sum) |
| **Colours** | `ff7c30` `ff3503` `ff791a` `ff5703` `ff3e03` `ff5a08` `ff430a` `ff4d07` `ff4f0a` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s an orange fire ball with a ring; it stays as a glowing ball to ~1.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Orange Fire Ball refilm.jpg`):** Bright orange-yellow fireball with a thin orange orbit ring; loops.

**Video:** `videos/batch23.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0128 angles.jpg`

**How it's built**
- 9 emitters: `Fire` ×2 4x4, `Whirls`/`Whirls2`, `Specs` 30, `BG2`, `Crescents`.

**Worth reusing**
- A practice fireball (from the owner's "Explosion Practice" folder).

ChatGPT check: the gallery called it an "explosion". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 75 | Fire ×2, Whirls, Whirls2, Specs, BG2, Crescents, Glow, Mist2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire | 13765238618 4x4/OneShot flipbook | ? | 0 | 0:ff7c30 1:ff3503 | 0:0±1 → 1:0.5±1 | 0.4-0.7 | 0-20 | FacingCamera | 1 / 5 | 15 |
| Fire | 11822996479 4x4/OneShot flipbook | ? | 0 | 0:ff7c30 1:ff3503 | 0:0±1 → 1:0.5±1 | 0.4-0.7 | 0-20 | FacingCamera | 0 / 5 | 15 |
| Whirls | 12817881196 4x4/OneShot flipbook | 5 | 0 | ff791a | 0:0±1 → 1:2.5±1 | 0.3-0.8 | 0.01 | VelPerpendicular | 0 / 15 | 7 |
| Whirls2 | 14006234837 4x4/OneShot flipbook | 10 | 0 | ff5703 | 0:0±1 → 1:2.5±1 | 0.5-0.7 | 0 | VelPerpendicular | 0 / 100 | 0 |
| Specs | 16171528032 dot | 30 | 0 | 0:ff7c30 1:ff3e03 | 0:0 0.28:0.26±0.14 1:0 | 0.5-1 | 10-40 | FacingCamera | 1 / 15 | 18 |
| BG2 | 12403112662 ring | 10 | 0 | ff5a08 | 0:0±1 → 1:3±1 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Crescents | 10176632695 ring | 5 | 0 | ff430a | 0:0±1 → 1:3±1 | 0.2-0.4 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| Glow | 9973574373 ring | ? | 0 | ff4d07 | 0:3.5 1:3.5 | 0.4 | 0.01 | FacingCamera | 1 / 1 | 0 |
| Mist2 | 14727016281 8x8/OneShot smoke | 15 | 0 | ff4f0a | 0:0±1 → 1:3±1 | 0.4-0.5 | 10-20 | FacingCamera | 0 / 15 | 20 |

Raw dump: `structure/Orange_Fire_Ball.txt` (every property).

Back to [[Explosions]]
