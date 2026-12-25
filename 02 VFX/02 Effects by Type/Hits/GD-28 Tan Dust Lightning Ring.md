---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A tan dust ring with air waves and lightning.
> - 12 emitters, 484 particles
> - Watched + read 2026-12-10

# GD-28 Tan Dust Lightning Ring

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A tan dust ring with air waves and lightning. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Tan Dust Lightning Ring` (was `Lightning Thing`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Lightning Thing (5 x 0.15 x 5). 12 emitters. |
| **Layers** | 12 emitters, 484 particles per play (EmitCount sum) |
| **Colours** | `aa9374` `83755c` `6c654e` `ffffff` `7070ff` `999999` `667dff` `817dff` `a1aaff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.4 s a tan dust ring spreads; at ~0.8 s faint specks. Gone by ~1.2 s.

**Video:** `videos/batch29.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0166 angles.jpg`

**How it's built**
- 12 emitters: `Dust Wave` ×2, `Smoke Dust` ×2 65 each, `Air Wave` ×2 110 each, `Lightning`.

**Worth reusing**
- Note the dust colour (`aa9374`): tan, close to N-012's yellow/brown.

ChatGPT check: the gallery called it a "chain / lightning arc". A dust hit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 12 | 484 | Dust Wave ×2, Smoke Dust ×2, Air Wave ×2, Lightning, Shockwave ×3, Line, Specs |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**GroundFx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dust Wave | 86965530099016 ring | 15 | 0 | aa9374 | 0:7.99±2.75 → 1:23.05±5 | 0.1-0.95 | 0.02-2.31 | VelPerpendicular | 0 / 1 | 0 |
| Dust Wave | 103720348370302 crescent | 15 | 0 | 83755c | 0:7.99±2.75 → 1:23.05±5 | 0.1-1 | 0.02-2.31 | VelPerpendicular | 0 / 5 | 0 |
| Smoke Dust | 97915851442680 smoke | 65 | 0 | 6c654e | 0:2.64 1:2.64 | 0.1-1 | 85.96-145.48 | FacingCamera | 0.25 / 2 | 15 |
| Smoke Dust | 93664055593757 smoke | 65 | 0 | 6c654e | 0:2.64 1:2.64 | 0.1-1 | 85.96-145.48 | FacingCamera | 0.25 / 2 | 15 |

**Extras**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Air Wave | 89549145262314 4x4/OneShot flipbook | 110 | 0 | ffffff | 0:5 1:5 | 0.1-1 | 70-85 | VelPerpendicular | 1 / 15 | 15 |
| Air Wave | 90308712766170 4x4/OneShot flipbook | 110 | 0 | ffffff | 0:5 1:5 | 0.1-1 | 70-85 | VelPerpendicular | 1 / 15 | 15 |
| Lightning | 134727453410277 4x4/OneShot flipbook | 5 | 0 | 7070ff | 0:4.39 1:15±4.64 | 0.1-0.2 | 35-90 | FacingCamera | 1 / 15 | 5 |

**Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shockwave | 102506323802085 ring | 15 | 0 | 999999 | 0:5.91±3.42 → 1:15.03±4.12 | 0.1-1 | 0.01 | VelPerpendicular | 1 / 3 | 0 |
| Shockwave | 102063172782166 ring | 5 | 0 | 999999 | 0:8.99±5.2 → 1:22.86±6.26 | 0.1-1 | 0.02 | VelPerpendicular | 1 / 3 | 0 |
| Line | 112193382181313 4x4/OneShot flipbook | 1 | 0 | 667dff | 0:50.44 0.48:0 1:0 | 0.15 | 0.01 | FacingCameraWorldUp | 0 / 15 | 0 |
| Shockwave | 98956404387215 4x4/OneShot flipbook | 3 | 0 | 817dff | 0:6.56±5.2 → 1:19.91±5.02 | 0.1-1 | 0.02 | VelPerpendicular | 1 / 15 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs | 88904784684287 dot | 75 | 0 | a1aaff | 0:0.44±0.56 → 1:0 | 0.1-2 | 45-160 | FacingCamera | 1 / 15 | 15 |

Raw dump: `structure/Tan_Dust_Lightning_Ring.txt` (every property).

Back to [[Hits]]
