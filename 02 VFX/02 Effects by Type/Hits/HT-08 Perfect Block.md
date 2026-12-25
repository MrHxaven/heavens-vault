---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A perfect block: a purple shield with a burst behind it.
> - 9 emitters, 32 particles
> - Watched + read 2026-12-09

# HT-08 Perfect Block

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A perfect block: a purple shield with a burst behind it. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Perfect Block** |
| **Built from** | Part 1x1x1, attachment ATM, 9 emitters, a BillboardGui label. |
| **Layers** | 9 emitters, 32 particles per play (EmitCount sum) |
| **Colours** | `8935ff` `925cff` `9463ff` `7b39ff` `964bff` `7d33fd` `9557ff` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A pink-white jagged burst (0 s) turns into a glowing purple shield with rays and squares around it (0.07–0.2 s). The shield turns see-through and breaks into purple lines. Purple square dots float off until ~0.4 s.

**Video:** `batch2 kit close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-08 Perfect Block.jpg`

**How it's built**
- It is Block, upgraded. There are two shields: `MainBlock` (Brightness 5) and `BGBlock` (Brightness 1, bigger), both 7948615765. `Impact` 12800351103 (2x2 flipbook, size 4.7 → 0) gives the jagged first flash. There are three `BackGround` layers (12385813444, 13712007548, 8494150181).
- Purple: `9463ff`, `925cff`, `964bff`, `9557ff`.

**Worth reusing**
- Make an upgraded version of a hit by doubling its icon (a sharp copy over a soft, bigger copy) and adding a jagged first flash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 32 | Impact, BackGround, BGBlock, Squares, MainBlock, BackGround2, Crescents, BackGround3, Rays |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Impact | 12800351103 2x2/OneShot burst | 1 | 0 | 8935ff | 0:4.66 0.59:0 1:0 | 0.15-0.2 | 0 | FacingCamera | 1 / 5 | 0 |
| BackGround | 12385813444 burst | 3 | 0 | 925cff | 0:0±2 → 1:3±2 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| BGBlock | 7948615765 icon | 1 | 0 | 9463ff | 0:0 → 1:2 | 0.2-0.4 | 0 | FacingCamera | 0 / 1 | 0 |
| Squares | 9499725747 4x4/OneShot flipbook | 10 | 0 | 7b39ff | 0:0 0.19:0.26±0.17 1:0 | 0.5 | 20-45 | FacingCamera | 3 / 5 | 20 |
| MainBlock | 7948615765 icon | 1 | 0 | 9463ff | 0:0 → 1:1.5 | 0.2-0.4 | 0 | FacingCamera | 0 / 5 | 0 |
| BackGround2 | 13712007548 burst | 3 | 0 | 925cff | 0:0±2 → 1:3±2 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| Crescents | 16822259518 crescent | 5 | 0 | 964bff | 0:0±1 → 1:3±1 | 0.2-0.4 | 0.1 | VelPerpendicular | 0 / 5 | 0 |
| BackGround3 | 8494150181 ring | 1 | 0 | 7d33fd | 0:0 → 1:4 | 0.2 | 0 | FacingCamera | 0 / 4 | 0 |
| Rays | 8700410994 streak | 7 | 0 | 9557ff | 0:0 0.22:4±1.5 1:0 | 0.2-0.4 | 0.01 | VelPerpendicular | 0 / 5 | 0 |

Raw dump: `structure/Perfect_Block.txt` (every property).

Back to [[Hits]]
