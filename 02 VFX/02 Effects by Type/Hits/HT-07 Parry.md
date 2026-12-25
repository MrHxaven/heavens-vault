---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A perfect parry: a gold flash with a ring.
> - 10 emitters, 54 particles
> - Watched + read 2026-12-09

# HT-07 Parry

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A perfect parry: a gold flash with a ring. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Parry** |
| **Built from** | Part 1x1x1, attachment ATM, 10 emitters, a BillboardGui label. |
| **Layers** | 10 emitters, 54 particles per play (EmitCount sum) |
| **Colours** | `ff7839` `ff6f27` `ff9225` `ffa82f` `ff9e30` `ff8f33` `ffc567` `ffc96b` `ff8d2f` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A tall gold-white streak flash, then a big gold-white burst with a soft brown haze behind (0.07–0.13 s). Orange sparks and petal shapes fly out. Orange dots drift until ~0.4 s. Gold and orange, the brightest of the kit.

**Video:** `batch2 kit close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-07 Parry.jpg`

**How it's built**
- It has the most layers in the kit (10). `Ring` 13450910969 (2x2 flipbook, ×8, ZOffset 16 so it draws on top), `Impact` 17317368055 (4x4 flipbook, life 0.5), two `BackGround` layers (9281305957, 12524497040) and `Crescents` 11950076234, plus the kit set.
- Colours: `ff7839` to `ffc96b` (gold).

**Worth reusing**
- Give the best outcome (parry) the most layers and the brightest colour, so it feels like a reward.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 10 | 54 | Glow, Squares, Rays, BackGround, Crescents, Ring, Impact2, Lines, Impact, BackGround2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 6679618752 glow | 1 | 0 | ff7839 | 0:0 1:9.61 | 0.15-0.2 | 0 | FacingCamera | 1 / 5 | 0 |
| Squares | 9499725747 4x4/OneShot flipbook | 15 | 0 | ff7839 | 0:0 0.19:0.26±0.17 1:0 | 0.5 | 20-60 | FacingCamera | 3 / 5 | 20 |
| Rays | 8700410994 streak | 7 | 0 | ff6f27 | 0:0 0.22:4±1.5 1:0 | 0.2-0.4 | 0.01 | VelPerpendicular | 0 / 10 | 0 |
| BackGround | 9281305957 ring | 5 | 0 | ff9225 | 0:0±2 → 1:3±2 | 0.2-0.3 | 0 | VelPerpendicular | 1 / 1 | 0.65 |
| Crescents | 11950076234 crescent | 5 | 0 | ffa82f | 0:0±2 → 1:3±2 | 0.2-0.4 | 0-1 | VelPerpendicular | 1 / 2 | 0 |
| Ring | 13450910969 2x2/OneShot ring | 8 | 0 | ff9e30 | 0:5.05 1:3.32 | 0.2-0.3 | 0 | FacingCamera | 1 / 10 | 0 |
| Impact2 | 13417032203 streak | 5 | 0 | ff8f33 | 0:4.63±1.82 1:0 | 0.13-0.22 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Lines | 9208578430 dot | 5 | 0 | ffc567 | 0:0 → 1:0 | 0.3 | 10-40 | VelParallel | 0 / 5 | 15 |
| Impact | 17317368055 4x4/OneShot flipbook | 1 | 0 | ffc96b | 0:0 0.15:4.01±1.52 1:5.7 | 0.5 | 2.98 | FacingCamera | 1 / 3 | 5 |
| BackGround2 | 12524497040 burst | 2 | 0 | ff8d2f | 0:0±2 → 1:3±2 | 0.2-0.4 | 0 | FacingCamera | 1 / 1 | 2.35 |

Raw dump: `structure/Parry.txt` (every property).

Back to [[Hits]]
