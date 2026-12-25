---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A dash-through finisher: trail along the dash, then an X cut that lingers.
> - 54 emitters, 896 particles
> - Watched + read 2026-12-09

# SL-08 Azure X Finisher

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A dash-through finisher: trail along the dash, then an X cut that lingers. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Special Slashes > **Azure X Finisher** (old name `LastCombo`) |
| **Built from** | Part 40x10x10 (the dash length). Attachments at 20 studs (`BLINKATM`, `SlashL`, `SlashR`) and 30 studs (`SlashCutL/R`, `ATMDL/R`). 54 emitters. |
| **Layers** | 54 emitters, 896 particles per play (EmitCount sum) |
| **Colours** | `435cff` `0e1334` `0d1130` `232d76` `4e63ff` `4f61ff` `101010` `0c173d` `000000` `222f81` `4b63ff` `0e1335` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A dash-through finisher that starts after ~0.6 s. A trail of blue sparks and smoke along a 40-stud line, crescent swings at the end, then a big blue X cross-cut with black ink smoke blowing off the blade tips. A glowing blue X mark stays on the ground and fades by ~1.1 s.

**Video:** `8 LastCombo (Special).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/8 LastCombo (Special) shot2.jpg`, `sheets/8 LastCombo (Special) shot3.jpg`

**How it's built**
- **Timing is staggered in steps of 0.01–0.03 s:**
  - 0.60: blink;
  - 0.61: trail along the box;
  - 0.63: the two crossing slashes and cuts;
  - 0.65: the after-glow;
  - 0.68: the lingering X.
- **The trail:** the part-level layers emit from the whole **40-stud box volume**, so they fill the dash line.
  - Mist, ink chunks, Dust, Specs and Crescents.
  - `Miscs` has Acceleration x -150, so it is dragged back along the dash.
- **The blink:** `BLINKATM` fires comet streaks (16924356946) at speed up to 640 with a **0.07 s life**, plus 2x2 shockwave arcs.
- **The X:**
  - `SlashL` and `SlashR` are the same attachment rotated **-45° and +45°**. Each has 3 arcs:
    - `Slash`: blue 13780268621;
    - `Slash2`: the black cyan-rim arc 13780281187, at ZOffset -1;
    - `Slash3`: the dark-blue baked arc 13805828128.
  - Each also has ink crescents and a black ring (`BG2`, Brightness 0).
- **The lingering X mark:** `ATMDL`/`ATMDR` (rotated ±45°) emit needle streaks (16924383752).
  - Size is up to 15 and **life 1.5 s**, with speed 0–150 and Drag 20.
  - They shoot out and freeze, then fade slowly. That is the glowing X that stays.
  - Each has a black twin (`101010`) underneath for contrast.

**Worth reusing**
- An X is one slash attachment copied and rotated ±45°.
- A long box emitting from its volume makes a dash trail with no Beam or Trail.
- High-drag streaks with a long life make a mark that "stays" without a decal.

**Recolour:** blue `435cff`/`4b63ff` and navy (`0e1334`, `0d1130`, `1f2974`, `0c2874`); the blacks stay.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.60 | 3 | 58 | Main2, Main, ShockWave |
| 0.61 | 11 | 220 | Miscs, BG, Crescents2, Mist3, Wave, Specs, Specs2, Crescents, Mist, Mist2 ... |
| 0.63 | 30 | 368 | Miscs ×2, Main ×2, BackGround ×2, Miscs2 ×2, Smoke2 ×2, Smoke ×2, Specs ×2, Main2 ×2, Slash2 ×2, Crescents2 ×2 ... |
| 0.65 | 2 | 50 | AfterEffect ×2 |
| 0.68 | 8 | 200 | Main2 ×2, Main ×2, Specs ×2, Specs2 ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Miscs | 16822377172 4x4/OneShot ink | 25 | 0.61 | 435cff | 0:0±2 → 1:1±2 | 0.2-0.5 | 0-90 | FacingCamera | 0 / 5 | 15 |
| BG | 8133065785 ring | 15 | 0.61 | 0e1334 | 0:0±3 → 1:9±3 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Crescents2 | 10176632695 ring | 15 | 0.61 | 0d1130 | 0:0±2 → 1:7±2 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| Mist3 | 11389369395 4x4/OneShot smoke | 25 | 0.61 | 0d1130 | 0:0±5 → 1:8±5 | 0.2-0.6 | 0 | FacingCamera | 0 / 1 | 10 |
| Wave | 12994153008 4x4/OneShot impact | 10 | 0.61 | 4b63ff | 0:0±3 → 1:6±3 | 0.15-0.3 | 0 | FacingCamera | 1 / 5 | 0 |
| Specs | 867619398 glow | 25 | 0.61 | 435cff | 0:0 0.17:0.52±0.52 1:0 | 0.15-0.3 | 10-40 | VelParallel | 0 / 7 | 5 |
| Specs2 | 16857590333 dot | 25 | 0.61 | 435cff | 0:0.49±0.49 → 1:0 | 0.2-0.4 | 10-40 | FacingCamera | 0 / 5 | 5 |
| Crescents | 12957162958 ring | 10 | 0.61 | 435cff | 0:0±2 → 1:7±2 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 5 | 0 |
| Mist | 13365068138 8x8/OneShot smoke | 25 | 0.61 | 0e1335 | 0:0±5 → 1:6±5 | 0.2-0.5 | 0-20 | FacingCamera | 0 / 1 | 15 |
| Mist2 | 14727016281 8x8/OneShot smoke | 20 | 0.61 | 435cff | 0:0±5 → 1:6±5 | 0.2-0.5 | 0-20 | FacingCamera | 0 / 15 | 15 |
| Dust | 11974712699 4x4/OneShot smoke | 25 | 0.61 | 455eff | 0:0±5 → 1:4±5 | 0.2-0.4 | 20 | FacingCamera | 0 / 1 | 5 |

**SlashCutR**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Miscs | 16822377172 4x4/OneShot ink | 15 | 0.63 | 435cff | 0:0±2 → 1:2±2 | 0.4-0.6 | 0-300 | FacingCamera | 0 / 5 | 15 |
| Main | 16924383752 spark | 20 | 0.63 | 435cff | 0:0 0.19:6.91±0.36 1:0 | 0.4 | 0-270 | VelParallel | 0 / 10 | 19 |
| BackGround | 14550142746 4x4/OneShot ink | 1 | 0.63 | 435cff | 0:0 → 1:10 | 0.3 | 0 | VelParallel | 0 / 5 | 0 |
| Miscs2 | 13973332586 4x4/OneShot ink | 15 | 0.63 | 0:232d76 0.52:4e63ff 1:4f61ff | 0:0±4 → 1:4±4 | 0.4-0.6 | 0-250 | VelParallel | 0 / 5 | 15 |
| AfterEffect | 867619398 glow | 25 | 0.65 | 101010 | 0:0 0.19:8.5±0.41 1:0 | 0.7 | 0-300 | VelParallel | 0 / 1 | 20 |
| Smoke2 | 12441202218 8x8/OneShot smoke | 25 | 0.63 | 0c173d | 0:0±4 → 1:7±4 | 0.4-0.6 | 0-320 | FacingCamera | 0 / 1 | 16 |
| Smoke | 14166133842 4x4/OneShot ink | 25 | 0.63 | 000000 | 0:0±4 → 1:7±4 | 0.4-0.6 | 0-320 | FacingCamera | 0 / 1 | 16 |
| Specs | 867619398 glow | 25 | 0.63 | 435cff | 0:0 0.17:0.52±0.52 1:0 | 0.2-0.4 | 10-400 | VelParallel | 0 / 7 | 15 |
| Main2 | 16924383752 spark | 25 | 0.63 | 435cff | 0:0 0.19:8.5±0.41 1:0 | 0.35 | 0-300 | VelParallel | 0 / 1 | 20 |

**BLINKATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Main2 | 16924356946 spark | 25 | 0.6 | 000000 | 0:0.49±0.49 → 1:5.08 | 0.07 | 0-640 | VelParallel | 0 / 5 | 15 |
| Main | 16924356946 spark | 25 | 0.6 | 435cff | 0:0.49±0.49 → 1:5.08 | 0.07 | 0-500 | VelParallel | 0 / 5 | 5 |
| ShockWave | 13450910969 2x2/OneShot ring | 8 | 0.6 | 435cff | 0:0 → 1:12 | 0.25 | 0 | FacingCamera | 0 / 10 | 0 |

**ATMDL**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Main2 | 16924383752 spark | 25 | 0.68 | 101010 | 0:0 0.1:15 1:0 | 1.5 | 0-150 | VelParallel | 0 / 1 | 20 |
| Main | 16924383752 spark | 25 | 0.68 | 435cff | 0:0 0.11:7.85 1:0 | 1.5 | 0-150 | VelParallel | 0 / 5 | 20 |
| Specs | 867619398 glow | 25 | 0.68 | 435cff | 0:0 0.17:1.47±0.52 1:0 | 0.2-0.4 | 10-250 | VelParallel | 0 / 7 | 15 |
| Specs2 | 867619398 glow | 25 | 0.68 | 222f81 | 0:0 0.17:1.04±0.52 1:0 | 0.2-0.4 | 10-250 | VelParallel | 0 / 5 | 15 |

**SlashCutL**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Main2 | 16924383752 spark | 25 | 0.63 | 435cff | 0:0 0.19:8.5±0.41 1:0 | 0.35 | 0-300 | VelParallel | 0 / 1 | 20 |
| Specs | 867619398 glow | 25 | 0.63 | 435cff | 0:0 0.17:0.52±0.52 1:0 | 0.2-0.4 | 10-400 | VelParallel | 0 / 7 | 15 |
| Main | 16924383752 spark | 20 | 0.63 | 435cff | 0:0 0.19:6.91±0.36 1:0 | 0.4 | 0-270 | VelParallel | 0 / 10 | 19 |
| Miscs | 16822377172 4x4/OneShot ink | 15 | 0.63 | 435cff | 0:0±2 → 1:2±2 | 0.4-0.6 | 0-300 | FacingCamera | 0 / 5 | 15 |
| BackGround | 14550142746 4x4/OneShot ink | 1 | 0.63 | 435cff | 0:0 → 1:10 | 0.3 | 0 | VelParallel | 0 / 5 | 0 |
| Miscs2 | 13973332586 4x4/OneShot ink | 15 | 0.63 | 0:232d76 0.52:4e63ff 1:4f61ff | 0:0±4 → 1:4±4 | 0.4-0.6 | 0-250 | VelParallel | 0 / 5 | 15 |
| AfterEffect | 867619398 glow | 25 | 0.65 | 101010 | 0:0 0.19:8.5±0.41 1:0 | 0.7 | 0-300 | VelParallel | 0 / 1 | 20 |
| Smoke | 14166133842 4x4/OneShot ink | 25 | 0.63 | 000000 | 0:0±4 → 1:7±4 | 0.4-0.6 | 0-320 | FacingCamera | 0 / 1 | 16 |
| Smoke2 | 12441202218 8x8/OneShot smoke | 25 | 0.63 | 0c173d | 0:0±4 → 1:7±4 | 0.4-0.6 | 0-320 | FacingCamera | 0 / 1 | 16 |

**ATMDR**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Main2 | 16924383752 spark | 25 | 0.68 | 101010 | 0:0 0.1:15 1:0 | 1.5 | 0-150 | VelParallel | 0 / 1 | 20 |
| Main | 16924383752 spark | 25 | 0.68 | 435cff | 0:0 0.11:7.85 1:0 | 1.5 | 0-150 | VelParallel | 0 / 5 | 20 |
| Specs | 867619398 glow | 25 | 0.68 | 435cff | 0:0 0.17:1.47±0.52 1:0 | 0.2-0.4 | 10-250 | VelParallel | 0 / 7 | 15 |
| Specs2 | 867619398 glow | 25 | 0.68 | 222f81 | 0:0 0.17:1.04±0.52 1:0 | 0.2-0.4 | 10-250 | VelParallel | 0 / 5 | 15 |

**SlashL**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Slash2 | 13780281187 4x4/OneShot slash | 1 | 0.63 | 000000 | 0:18 1:18 | 0.2 | 0.1 | VelPerpendicular | 0 / 2.26 | 0 |
| Crescents2 | 16822259518 crescent | 5 | 0.63 | 0d1130 | 0:0±3 → 1:16±3 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| Crescents | 16822259518 crescent | 15 | 0.63 | 1f2974 | 0:0±3 → 1:16±3 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| Slash3 | 13805828128 4x4/OneShot slash | 1 | 0.63 | 0c2874 | 0:18 1:18 | 0.2 | 0.1 | VelPerpendicular | 0 / 3.04 | 0 |
| BG2 | 12403112662 ring | 5 | 0.63 | ffffff | 0:0±3 → 1:16±3 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Slash | 13780268621 4x4/OneShot slash | 1 | 0.63 | 435cff | 0:18 1:18 | 0.2 | 0.1 | VelPerpendicular | 0 / 5 | 0 |
| BG | 8133065785 ring | 5 | 0.63 | 0e1334 | 0:0±3 → 1:16±3 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 1 | 0 |

**SlashR**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Crescents | 16822259518 crescent | 15 | 0.63 | 1f2974 | 0:0±3 → 1:16±3 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| Slash | 13780268621 4x4/OneShot slash | 1 | 0.63 | 435cff | 0:18 1:18 | 0.2 | 0.1 | VelPerpendicular | 0 / 5 | 0 |
| Slash3 | 13805828128 4x4/OneShot slash | 1 | 0.63 | 0c2874 | 0:18 1:18 | 0.2 | 0.1 | VelPerpendicular | 0 / 3.04 | 0 |
| BG2 | 12403112662 ring | 5 | 0.63 | ffffff | 0:0±3 → 1:16±3 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Crescents2 | 16822259518 crescent | 5 | 0.63 | 0d1130 | 0:0±3 → 1:16±3 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| BG | 8133065785 ring | 5 | 0.63 | 0e1334 | 0:0±3 → 1:16±3 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Slash2 | 13780281187 4x4/OneShot slash | 1 | 0.63 | 000000 | 0:18 1:18 | 0.2 | 0.1 | VelPerpendicular | 0 / 2.26 | 0 |

Raw dump: `structure/Azure_X_Finisher.txt` (every property).

## Video







Back to [[Slashes]]
