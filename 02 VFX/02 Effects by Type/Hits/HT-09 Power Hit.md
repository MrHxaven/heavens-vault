---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A charged or heavy hit: a blue star with rings.
> - 10 emitters, 54 particles
> - Watched + read 2026-12-09

# HT-09 Power Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A charged or heavy hit: a blue star with rings. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Power Hit** |
| **Built from** | Part 1x1x1, attachment ATM, 10 emitters, a BillboardGui label. |
| **Layers** | 10 emitters, 54 particles per play (EmitCount sum) |
| **Colours** | `6b7aff` `707aff` `818eff` `5381ff` `4970ff` `5c87ff` `3560fd` `3e71ff` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A long blue-white star streak, then a white burst with blue ring arcs. Blue squares, dots and long petal shapes fly out (0.07–0.17 s). A soft blue ring and dots linger until ~0.33 s.

**Video:** `batch2 kit close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-09 Power Hit.jpg`

**How it's built**
- It is Normal Hit in blue, with `Star` 14006783533 (size 0 → 6.5), `Crescents` 14117827133 (4x4 flipbook), `Squares2` ×15 and a bigger `Glow` (size 10).
- Blue: `5c87ff`, `5381ff`.

**Worth reusing**
- Make a "strong" version of a hit by adding a star layer and more particles (×15 instead of ×10).

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 10 | 54 | Squares, Squares2, Lines, Crescents, Impact, Star, Glow ×2, Crescents2, BackGround |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Squares | 1195495135 square | 15 | 0 | 6b7aff | 0:0 0.2:0.1±0.1 1:0 | 0.2-0.4 | 25-45 | FacingCamera | 0 / 5 | 20 |
| Squares2 | 1084982817 dot | 15 | 0 | 707aff | 0:0 0.2:0.1±0.1 1:0 | 0.2-0.4 | 25-50 | FacingCamera | 0 / 5 | 20 |
| Lines | 9208578430 dot | 5 | 0 | 818eff | 0:0 → 1:0 | 0.3 | 10-35 | VelParallel | 0 / 5 | 15 |
| Crescents | 14117827133 4x4/OneShot flipbook | 3 | 0 | 5381ff | 0:0±1 → 1:3±1 | 0.2-0.4 | 0.1 | VelPerpendicular | 0 / 10 | 0 |
| Impact | 13417032203 streak | 5 | 0 | 4970ff | 0:4.63±1.82 1:0 | 0.13-0.22 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Star | 14006783533 flare | 1 | 0 | 5c87ff | 0:0 1:6.51 | 0.15-0.35 | 0 | FacingCamera | 0 / 5 | 0 |
| Glow | 14006332061 ring | 1 | 0 | 5c87ff | 0:0 → 1:2 | 0.2-0.4 | 0 | FacingCamera | 0 / 10 | 0 |
| Crescents2 | 16822259518 crescent | 5 | 0 | 5381ff | 0:0±1.5 → 1:2±1.5 | 0.2-0.4 | 0.1 | VelPerpendicular | 0 / 5 | 0 |
| BackGround | 8494150181 ring | 1 | 0 | 3560fd | 0:1.21 1:3 | 0.2 | 0 | FacingCamera | 0 / 4 | 0 |
| Glow | 6679618752 glow | 3 | 0 | 3e71ff | 0:0 1:10 | 0.2-0.4 | 0 | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Power_Hit.txt` (every property).

Back to [[Hits]]
