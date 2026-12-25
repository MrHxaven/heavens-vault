---
tags: [vfx, effect, pillar, studied]
---
> [!tldr] TL;DR
> - A looping purple flame pillar with rings at the base. Meteor fall or a summon column.
> - 30 emitters, 75 particles
> - Watched + read 2026-12-10

# PS-12 Violet Flame Pillar

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Pillar |
| **Use** | A looping purple flame pillar with rings at the base. Meteor fall or a summon column. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Violet Flame Pillar` (was `Meteor`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part `Meteor` (28 studs, visible ball, Transparency 0) with Front, Middle, Star attachments, 4 `BeamBottom` attachments and `MainBeamEnd`, 2 PointLights. 17 emitters and 15 Beams. |
| **Layers** | 30 emitters, 75 particles per play (EmitCount sum) |
| **Colours** | `4513d8` `d2d2d7` `511bd8` `641bd8` `8e23d8` `661bff` `c36cf6` `501bf6` `4316d7` `8e34e1` `6023d9` `6111f6` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A looping purple flame pillar rises, with ground rings at the start. A grey ball (the 28-stud Part, Transparency 0) sits in the middle. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Flame Pillar refilm.jpg`):** White glowing orb on a violet floor glow with white-violet flames rising up; from above a violet ring around a white core.

**Video:** `videos/batch06.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0286 angles.jpg`

**How it's built**
- **The pillar is Beams.** Four `BeamBottom` attachments each hold `Wind`, `Wind1` and `Test` Beams, plus three on `MainBeamEnd`. Textures 13105589524, 12171850345, 13105633098, 12823611043.
- Ring layers on `Front`: `Circle`, `Shockwave`, `Crecent` at speed 34–50 and delay 0.2.
- `Star` layers have `EmitDelay` **10** (they never fired in my 3 s cap).
- Purple `4513d8`–`c36cf6`.

**Worth reusing**
- A pillar = several Beam sets around the base, each with 2–3 tiling textures.
- Hide the 28-stud ball before use.

ChatGPT check: labelled "lingering fire pool". Wrong: it is a pillar.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 15 | 0 | Wind ×5, Wind1 ×5, Test ×4, Wind2 |
| 0.03 | 2 | 26 | Crecent3, Crecent1 |
| 0.20 | 9 | 27 | Circle, Circle1, Shockwave2, Shockwave, Shockwave1, Glow, Shard, Spec, Shard1 |
| 1.70 | 2 | 20 | Smoke, Smoke1 |
| 10.00 | 2 | 2 | Star1, Star |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Front**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Circle | 10269309720 ring | 3 | 0.2 | 4513d8 | 0:0 → 1:0 | 0.8 | 41 | VelPerpendicular | 0 / 16 | 0 |
| Circle1 | 10269309720 ring | 3 | 0.2 | 4513d8 | 0:0 → 1:33.64±1.19 | 0.8 | 34 | VelPerpendicular | 1 / 0.05 | 0 |
| Shockwave2 | 12216496300 ring | 3 | 0.2 | d2d2d7 | 0:0 → 1:33.64±1.19 | 0.7 | 34 | VelPerpendicular | 1 / 0.05 | 0 |
| Crecent3 | 10558425570 crescent | 13 | 0.03 | 511bd8 | 0:0 → 1:36.15±2.17 | 0.7-1 | 35 | VelPerpendicular | 1 / 20 | 0 |
| Shockwave | 13875556025 burst | 3 | 0.2 | 641bd8 | 0:0 → 1:61.5±1.9 | 0.8 | 50 | VelPerpendicular | 1 / 0.07 | 0 |
| Shockwave1 | 10269759573 burst | 3 | 0.2 | 8e23d8 | 0:0 → 1:48.68±1.9 | 0.8 | 50 | VelPerpendicular | 1 / 0.2 | 0 |
| Crecent1 | 10558425570 crescent | 13 | 0.03 | 511bd8 | 0:0 → 1:36.15±2.17 | 0.7-1 | 50 | VelPerpendicular | 1 / 15 | 0 |

**Middle**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 13875556025 burst | 3 | 0.2 | 641bd8 | 0:0 → 1:37.58±1.9 | 0.8 | 0.01 | FacingCamera | 1 / 0.25 | 0 |

**BeamBottom1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 13105589524 smoke | ? | 0 | 661bff |  | None | None | FacingCamera | 0.5 / 1 | 0 |
| Wind1 | 12171850345 streak | ? | 0 | c36cf6 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Test | 13105633098 beam | ? | 0 | 501bf6 |  | None | None | FacingCamera | 1 / 1 | 0 |

**BeamBottom2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 13105589524 smoke | ? | 0 | 661bff |  | None | None | FacingCamera | 0.5 / 1 | 0 |
| Wind1 | 12171850345 streak | ? | 0 | c36cf6 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Test | 13105633098 beam | ? | 0 | 501bf6 |  | None | None | FacingCamera | 1 / 1 | 0 |

**BeamBottom**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 13105589524 smoke | ? | 0 | 661bff |  | None | None | FacingCamera | 0.5 / 1 | 0 |
| Wind1 | 12171850345 streak | ? | 0 | c36cf6 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Test | 13105633098 beam | ? | 0 | 501bf6 |  | None | None | FacingCamera | 1 / 1 | 0 |

**BeamBotto3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 13105589524 smoke | ? | 0 | 661bff |  | None | None | FacingCamera | 0.5 / 1 | 0 |
| Wind1 | 12171850345 streak | ? | 0 | c36cf6 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Test | 13105633098 beam | ? | 0 | 501bf6 |  | None | None | FacingCamera | 1 / 1 | 0 |

**Star**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shard | 7545397747 streak | 3 | 0.2 | 4513d8 | 0:0 → 1:8.04±0.71 | 0.7 | 80 | VelParallel | 1 / 8 | 6 |
| Spec | 8662188503 dot | 3 | 0.2 | 4316d7 | 0:0 → 1:0 | 1.1-1.7 | 80 | FacingCamera | 0.5 / 13 | 6 |
| Star1 | 2038571567 streak | 1 | 10 | 8e34e1 | 0:6 1:6 | 1.01 | 0 | FacingCamera | 1 / 10 | 0 |
| Star | 2038571567 streak | 1 | 10 | 8e34e1 | 0:15 1:15 | 1.01 | 0 | FacingCamera | 1 / 10 | 0 |
| Shard1 | 7545397747 streak | 3 | 0.2 | 4513d8 | 0:0 → 1:8.04±0.71 | 0.7 | 50 | VelParallel | 1 / 8 | 2 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Smoke | 13181197865 4x4/Loop@12 flipbook | 10 | 1.7 | 6023d9 | 0:0 → 1:26.66±1.82 | 0.7-1 | 0.01 | FacingCameraWorldUp | 0.95 / 0.07 | 1 |
| Smoke1 | 13181197865 4x4/Loop@12 flipbook | 10 | 1.7 | 6023d9 | 0:0 → 1:17.11±1.82 | 0.7-1 | 30-70 | FacingCameraWorldUp | 0.95 / 0.07 | 1 |

**MainBeamEnd**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 12823611043 smoke | ? | 0 | 0:6111f6 0.39:2600ef 1:6111f6 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Wind1 | 13105589524 smoke | ? | 0 | 0:6111f6 0.39:2600ef 1:6111f6 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Wind2 | 12191903502 smoke | ? | 0 | 722fef |  | None | None | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Violet_Flame_Pillar.txt` (every property).

Back to [[Pillars]]
