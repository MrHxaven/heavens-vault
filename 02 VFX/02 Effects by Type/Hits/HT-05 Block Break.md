---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - Guard broken: the shield splits in two, in red.
> - 9 emitters, 48 particles
> - Watched + read 2026-12-09

# HT-05 Block Break

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | Guard broken: the shield splits in two, in red. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Block Break** |
| **Built from** | Part 1x1x1, attachment ATM, 9 emitters, a BillboardGui label. |
| **Layers** | 9 emitters, 48 particles per play (EmitCount sum) |
| **Colours** | `ff4343` `ff3d3d` `ff4b4b` `ff4a4a` `ff5353` `ff4040` `ff3535` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A red flash with cracked ring outlines. Long red rays cross through (0.07–0.17 s). Red fragments fly, and a red ring with dots lingers until ~0.33 s. Red, with a white-hot centre.

**Video:** `batch2 kit close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-05 Block Break.jpg`

**How it's built**
- **The shield breaks in halves.** `BreakLeft` 18692179165 and `BreakRight` 18692072001 are the two halves of a shield. Each has speed 10, so the halves fly apart.
- It reuses the kit's Glow, Squares, Rays, BigLines and Crescents (16822259518), plus `Waves` 14624767785 rings and `Impact` 695499847 ×15 (Brightness 15).
- Red: `ff4343`, `ff4040`, `ff5353`.

**Worth reusing**
- Show a break by splitting the icon: two half-textures, each emitted with a little speed.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 48 | Glow, Squares, Waves, Crescents, Rays, BreakLeft, Impact, BreakRight, BigLines |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 6679618752 glow | 1 | 0 | ff4343 | 0:0 1:7.33 | 0.15-0.2 | 0 | FacingCamera | 1 / 5 | 0 |
| Squares | 9499725747 4x4/OneShot flipbook | 10 | 0 | ff3d3d | 0:0 0.19:0.26±0.17 1:0 | 0.5 | 20-45 | FacingCamera | 3 / 5 | 20 |
| Waves | 14624767785 4x4/OneShot flipbook | 3 | 0 | ff4b4b | 0:0±1 → 1:3±1 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Crescents | 16822259518 crescent | 5 | 0 | ff4a4a | 0:0±1 → 1:3±1 | 0.2-0.4 | 0.1 | VelPerpendicular | 0 / 10 | 0 |
| Rays | 8700410994 streak | 7 | 0 | ff5353 | 0:0 0.22:4±1.5 1:0 | 0.2-0.4 | 0.01 | VelPerpendicular | 0 / 5 | 0 |
| BreakLeft | 18692179165 icon | 1 | 0 | ff4040 | 0:0 → 1:0 | 0.2-0.3 | 10 | FacingCamera | 0 / 5 | 15 |
| Impact | 695499847 streak | 15 | 0 | ff3535 | 0:0 0.48:1.34±0.98 1:0 | 0.2-0.3 | 0 | FacingCamera | 0 / 15 | 0 |
| BreakRight | 18692072001 icon | 1 | 0 | ff4040 | 0:0 → 1:0 | 0.2-0.3 | 10 | FacingCamera | 0 / 5 | 15 |
| BigLines | 13417032203 streak | 5 | 0 | ff4343 | 0:0 → 1:0 | 0.3 | 10-35 | VelParallel | 0 / 5 | 15 |

Raw dump: `structure/Block_Break.txt` (every property).

Back to [[Hits]]
