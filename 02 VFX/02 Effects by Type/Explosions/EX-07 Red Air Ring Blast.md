---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Wide area blast with a big air ring; the groundcrack kit plus air waves.
> - 35 emitters, 702 particles
> - Watched + read 2026-12-09

# EX-07 Red Air Ring Blast

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Wide area blast with a big air ring; the groundcrack kit plus air waves. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Only Floor > **Red Air Ring Blast** (old name `AoE33`) |
| **Built from** | Root plus attachments 0, 1, Extras, Fx, GroundFx and down2. 35 emitters. |
| **Layers** | 35 emitters, 702 particles per play (EmitCount sum) |
| **Colours** | `ffd8c5` `ff6430` `ff6d0b` `4c0e04` `000000` `ff8e0c` `ff4221` `ff8157` `ff5930` `ff5a07` `ffa962` `ff6b08` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** Big white broken wind rings spread over a faint red-orange glow, with an orange flame streak on one ring and tiny red specks scattering. Faint overall; ~1 s.

**Video:** `07 AoE33.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/07 AoE33 shot2.jpg`, `sheets/07 AoE33 shot3.jpg`, `sheets/07 AoE33 shot4.jpg`

**How it's built**
- It contains the whole groundcrack layer set (Shad2–4, Shockwave1, Spec1–3, Smoke1/2).
- On top: `Air Wave` ×110 ×2 (Brightness 15), `Smoke Dust` ×65 ×2, `Specs` ×75, `Line` ×20, and number-named layers (`.3`, `.23`, `-.3`) at Brightness 12–30.
- All EmitDelay 0.

**Worth reusing**
- Many air-wave particles (×110) make a wide, soft ring that reads as range without a mesh.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 35 | 702 | Shad2, Shad3, Shad4, Shockwave1, Wave2, Wave3, ShWave1, Spec1, Spec2, Spec3 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shad2 | 13782885260 4x4/OneShot flipbook | 3 | 0 | 0:ffd8c5 0.22:ff6430 0.36:ff6d | 0:25±5 → 1:25±5 | 1-2 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Shad3 | 15107926359 4x4/OneShot flipbook | 2 | 0 | 000000 | 0:25±5 → 1:25±5 | 2-3 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Shad4 | 13452217224 4x4/OneShot flipbook | 2 | 0 | 000000 | 0:25±5 → 1:25±5 | 2-3 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Shockwave1 | 13712007548 burst | 5 | 0 | 0:ff8e0c 1:ff4221 | 0:0±7.59 → 1:30.38±7.59 | 0.25-0.75 | 0.05 | VelPerpendicular | 0 / 5 | 0 |
| Wave2 | 9464170229 ring | 1 | 0 | ff8157 | 0:4±5 → 1:100±5 | 0.25-0.5 | 0.06 | VelPerpendicular | 0 / 5 | 0 |
| Wave3 | 16074687112 ring | 1 | 0 | ff5930 | 0:4±5 → 1:100±5 | 0.25-0.5 | 0.07 | VelPerpendicular | 0 / 5 | 0 |
| ShWave1 | 16074687112 ring | 4 | 0 | ff5a07 | 0:4±5 → 1:100±5 | 0.25-0.5 | 0.07 | VelPerpendicular | 0 / 5 | 0 |
| Spec1 | 15887200134 2x2/Loop@0 dots | 15 | 0 | 0:ffa962 0.1:ff6b08 1:320501 | 0:2±0.2 → 1:0±0.2 | 1-2.5 | 50-150 | FacingCamera | 0 / 8 | 8 |
| Spec2 | 15887200134 2x2/Loop@0 dots | 25 | 0 | 000000 | 0:2±0.2 → 1:0±0.2 | 1-2.5 | 50-150 | FacingCamera | 0 / 8 | 8 |
| Spec3 | 15887200134 2x2/Loop@0 dots | 5 | 0 | ff995e | 0:2±0.2 → 1:0±0.2 | 1-2.5 | 50-150 | FacingCamera | 0 / 8 | 8 |
| .87 | 17585857014 4x4/OneShot flipbook | 1 | 0 | af3118 | 0:4±5 → 1:100±5 | 0.1-0.2 | 0 | VelPerpendicular | 0.3 / 40 | 0 |
| ParticleEmitter | 18255237647 crescent | 2 | 0 | 838383 | 0:4±5 → 1:100±5 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 12 | 0 |

**1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flare | 13909361910 smoke | 5 | 0 | ff4010 | 0:44.29±1.77 → 1:44.29±1.77 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| Glow | 13712004045 glow | 1 | 0 | ff4010 | 0:48.07±1.92 → 1:48.07±1.92 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Smoke1 | 13712007292 4x4/Loop@5-10 flipbook | 15 | 0 | 0:ffbe9d 0.05:fd2f0b 0.13:7d43 | 0:0±4.59 → 1:22.97±4.59 | 1-2 | 0 | FacingCamera | 0 / 3 | 0 |
| Smoke2 | 13712007292 4x4/Loop@5-10 flipbook | 15 | 0 | 0:ffbe9d 0.05:fd2f0b 0.13:7d43 | 0:0±4.59 → 1:22.97±4.59 | 1-2 | 0-25 | FacingCamera | 0 / 3 | 0 |
| Specs | 88904784684287 dot | 75 | 0 | ff9e15 | 0:0.44±0.56 → 1:0 | 0.1-2 | 45-160 | FacingCamera | 1 / 15 | 15 |

**down2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| .3 | 16797881832 4x4/OneShot flipbook | 8 | 0 | cf391f | 0:4 1:4 | 0.6-0.8 | 100-180 | VelParallel | 0.3 / 25.8 | 6 |
| .45 | 17061913962 icon | 8 | 0 | ff3c15 | 0:0 0.3:1.25±0.5 1:0 | 1-1.5 | 48-100 | FacingCamera | 0.6 / 8.8 | 4 |
| .23 | 7246982406 streak | 6 | 0 | ff3c1a | 0:0 → 1:0 | 0.6-0.8 | 72-100 | VelParallel | 0.3 / 30 | 3.4 |
| -.3 | 13712007292 4x4/OneShot flipbook | 12 | 0 | ff3c15 | 0:4 → 1:8 | 1-1.5 | 48-100 | FacingCamera | 0.3 / 12 | 4 |
| .5 | 16860424478 4x4/OneShot flipbook | 8 | 0 | c83b18 | 0:0 → 1:5.75±0.25 | 0.6-0.8 | 100-180 | VelParallel | 0.3 / 28 | 6 |
| .23 | 7246982406 streak | 20 | 0 | ff3c1a | 0:0 → 1:0 | 0.6-0.8 | 72-100 | VelParallel | 0.3 / 30 | 3.4 |
| -.3 | 13712007292 4x4/OneShot flipbook | 20 | 0 | ff3c15 | 0:4 → 1:8 | 1-1.5 | 48-100 | FacingCamera | 0.3 / 12 | 4 |
| .3 | 16797881832 4x4/OneShot flipbook | 20 | 0 | cf391f | 0:4 1:4 | 0.6-0.8 | 100-180 | VelParallel | 0.3 / 25.8 | 6 |

**Extras**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Air Wave | 89549145262314 4x4/OneShot flipbook | 110 | 0 | ffffff | 0:5 1:5 | 0.1-1 | 300 | VelPerpendicular | 1 / 15 | 15 |
| Air Wave | 90308712766170 4x4/OneShot flipbook | 110 | 0 | ffffff | 0:5 1:5 | 0.1-1 | 300 | VelPerpendicular | 1 / 15 | 15 |

**Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shockwave | 102506323802085 ring | 15 | 0 | 999999 | 0:4±5 → 1:100±5 | 0.1-1 | 0.01 | VelPerpendicular | 1 / 3 | 0 |
| Shockwave | 102063172782166 ring | 5 | 0 | 999999 | 0:4±5 → 1:100±5 | 0.1-1 | 0.02 | VelPerpendicular | 1 / 3 | 0 |
| Line | 112193382181313 4x4/OneShot flipbook | 20 | 0 | ff5e0e | 0:50.44 0.48:0 1:0 | 0.15 | 300 | VelPerpendicular | 0 / 15 | 5 |
| Shockwave | 98956404387215 4x4/OneShot flipbook | 3 | 0 | ff3e0e | 0:4±5 → 1:100±5 | 0.1-1 | 0.02 | VelPerpendicular | 1 / 15 | 0 |

**GroundFx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dust Wave | 86965530099016 ring | 15 | 0 | aa9374 | 0:7.99±2.75 → 1:23.05±5 | 0.1-0.95 | 0.02-2.31 | VelPerpendicular | 0 / 1 | 0 |
| Dust Wave | 103720348370302 crescent | 15 | 0 | 83755c | 0:7.99±2.75 → 1:23.05±5 | 0.1-1 | 0.02-2.31 | VelPerpendicular | 0 / 5 | 0 |
| Smoke Dust | 97915851442680 smoke | 65 | 0 | 6c654e | 0:2.64 1:2.64 | 0.1-1 | 200-300 | FacingCamera | 0.25 / 2 | 15 |
| Smoke Dust | 93664055593757 smoke | 65 | 0 | 6c654e | 0:2.64 1:2.64 | 0.1-1 | 200-300 | FacingCamera | 0.25 / 2 | 15 |

Raw dump: `structure/Red_Air_Ring_Blast.txt` (every property).

Back to [[Explosions]]
