---
tags: [vfx, effect, dash, studied]
---
> [!tldr] TL;DR
> - Grey wind rings for a dash.
> - 13 emitters, 104 particles
> - Watched + read 2026-12-10

# GD-58 Wind Ult Dash Rings

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Dash |
| **Use** | Grey wind rings for a dash. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Wind Ult Dash Rings` (was `WindUltDash`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part WindUltDash (0.25 x 0.19 x 134.13). 13 emitters. |
| **Layers** | 13 emitters, 104 particles per play (EmitCount sum) |
| **Colours** | `4c4c4c` `6f6f6f` `b5b5b5` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 200 studs: at ~0.35 s faint grey wind rings; gone by ~1 s.

**Video:** `videos/batch54.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0391 angles.jpg`

**How it's built**
- 13 emitters, speed -100 / -10.

**Worth reusing**
- Dash rings.

ChatGPT check: the gallery called it a "tornado". A dash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 13 | 104 | Main swirl effect ×2, Windsfr ×7, smoke1, smoke2, smoke3, smoke4 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Main swirl effect | 8746501634 crescent | 7 | 0 | 4c4c4c | 0:10±20 → 1:130±20 | 0.3-1.8 | -100 | VelPerpendicular | 1 / 5 | 5 |
| Main swirl effect | 8746501634 crescent | 7 | 0 | 4c4c4c | 0:10±20 → 1:130±20 | 0.3-1.8 | -100 | VelPerpendicular | 1 / 5 | 5 |
| Windsfr | 15602640682 smoke | 10 | 0 | 6f6f6f | 0:10±20 → 1:130±20 | 0.2-0.4 | -10 | VelPerpendicular | 1 / 1 | 0 |
| Windsfr | 16877832428 4x4/OneShot flipbook | 10 | 0 | 6f6f6f | 0:10±20 → 1:130±20 | 0.2-0.4 | -10 | VelPerpendicular | 1 / 2 | 7 |
| Windsfr | 108126894652583 ring | 10 | 0 | 6f6f6f | 0:10±20 → 1:130±20 | 0.2-0.4 | -10 | VelPerpendicular | 1 / 1 | 0 |
| Windsfr | 17006200673 4x4/OneShot flipbook | 10 | 0 | 6f6f6f | 0:10±20 → 1:130±20 | 0.2-0.4 | -10 | VelPerpendicular | 1 / 2 | 7 |
| Windsfr | 124524993547748 4x4/OneShot flipbook | 10 | 0 | 6f6f6f | 0:10±20 → 1:130±20 | 0.2-0.4 | -10 | VelPerpendicular | 1 / 2 | 7 |
| Windsfr | 17006200673 4x4/OneShot flipbook | 10 | 0 | 6f6f6f | 0:10±20 → 1:130±20 | 0.2-0.4 | -10 | VelPerpendicular | 1 / 2 | 7 |
| Windsfr | 139882555533361 ring | 10 | 0 | 6f6f6f | 0:10±20 → 1:130±20 | 0.2-0.4 | -10 | VelPerpendicular | 1 / 1 | 0 |
| smoke1 | 98792625311685 sphere | 5 | 0 | b5b5b5 | 0:10±20 → 1:130±20 | 0.3-1.8 | 55 | FacingCamera | 0.5 / 1 | 8 |
| smoke2 | 13401485455 swirl | 5 | 0 | b5b5b5 | 0:10±20 → 1:130±20 | 0.3-1.8 | 55 | FacingCamera | 1 / 1 | 8 |
| smoke3 | 93245648535243 sphere | 5 | 0 | b5b5b5 | 0:10±20 → 1:130±20 | 0.3-1.8 | 55 | FacingCamera | 1 / 1 | 8 |
| smoke4 | 11355872735 8x8/Loop@5-10 flipbook | 5 | 0 | b5b5b5 | 0:10±20 → 1:130±20 | 0.3-1.8 | 55 | FacingCamera | 1 / 0.1 | 8 |

Raw dump: `structure/Wind_Ult_Dash_Rings.txt` (every property).

Back to [[Dashes]]
