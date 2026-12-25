---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - The basic white hit: the default M1 impact.
> - 6 emitters, 36 particles
> - Watched + read 2026-12-09

# HT-06 Normal Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | The basic white hit: the default M1 impact. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Normal Hit** |
| **Built from** | Part 1x1x1, attachment ATM, 6 emitters, a BillboardGui label. |
| **Layers** | 6 emitters, 36 particles per play (EmitCount sum) |
| **Colours** | `ffffff` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A white 6-point star flash, then white blobs, lines and curved crescents swirl out (0.03–0.13 s). It leaves a faint grey ring with white dots until ~0.33 s. White only.

**Video:** `batch2 kit close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-06 Normal Hit.jpg`

**How it's built**
- 6 layers, all `ffffff`. `Glow` 14006332061 (Brightness 10), `Impact` 13417032203 (size 3.7 → 0, life 0.1–0.2, LightEmission 1), `Crescents` 16822259518, `Lines` 9208578430, `Squares` 1195495135 and `Dots` 1084982817 (speed 20–40).
- No coloured layer at all. The other kit hits are this one with colour and an extra icon or ring.

**Worth reusing**
- Keep a white base hit, then make each hit type by recolouring it and adding one signature layer (shield, ring, star).

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 6 | 36 | Squares, Dots, Lines, Crescents, Glow, Impact |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Squares | 1195495135 square | 10 | 0 | ffffff | 0:0 0.2:0.1±0.1 1:0 | 0.2-0.4 | 20-40 | FacingCamera | 0 / 5 | 20 |
| Dots | 1084982817 dot | 10 | 0 | ffffff | 0:0 0.2:0.1±0.1 1:0 | 0.2-0.4 | 20-40 | FacingCamera | 0 / 5 | 20 |
| Lines | 9208578430 dot | 5 | 0 | ffffff | 0:0 → 1:0 | 0.3 | 10-35 | VelParallel | 0 / 5 | 15 |
| Crescents | 16822259518 crescent | 5 | 0 | ffffff | 0:0±1.5 → 1:2±1.5 | 0.2-0.4 | 0.1 | VelPerpendicular | 0 / 5 | 0 |
| Glow | 14006332061 ring | 1 | 0 | ffffff | 0:0 → 1:2 | 0.2-0.4 | 0 | FacingCamera | 0 / 10 | 0 |
| Impact | 13417032203 streak | 5 | 0 | ffffff | 0:3.71±0.88 1:0 | 0.1-0.2 | 0 | VelPerpendicular | 1 / 1 | 0 |

Raw dump: `structure/Normal_Hit.txt` (every property).

Back to [[Hits]]
