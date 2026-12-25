---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Ground eruption seen from above: red burst that cools to black cracks.
> - 15 emitters, 100 particles
> - Watched + read 2026-12-09

# EX-06 Magma Crack Burst

Deep study · Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Ground eruption seen from above: red burst that cools to black cracks. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Only Floor > **Magma Crack Burst** (old name `groundcrack`) |
| **Built from** | Root, attachments 0 and 1, 15 emitters. The same kit sits inside AoE33 (10 of its 11 textures). |
| **Layers** | 15 emitters, 100 particles per play (EmitCount sum) |
| **Colours** | `ffd8c5` `ff6430` `ff320e` `4c0e04` `000000` `ff3714` `ff4221` `ff8157` `ff5930` `ff421c` `ffa962` `ff300b` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A round red-orange burst with a white-hot centre and white crack veins (0.00–0.1 s). It turns deep red, then black with glowing orange-red cracks (0.4–0.8 s), then a black smudge that fades by ~1.8 s.

**Video:** `06 groundcrack.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/06 groundcrack shot3.jpg`, `sheets/06 groundcrack shot5.jpg`, `sheets/06 groundcrack shot6.jpg`, `sheets/06 groundcrack shot7.jpg`

**How it's built**
- `Shad1–4` (black shading), `Shockwave1`, `Wave2/3`, `ShWave1`, `Spec1–3` (×15/25/5, Brightness 8), `Smoke1/2`, `Flare` and `Glow`.
- Palette: black `000000`, `fd2f0b`, `ff4010`, peach `ffbe9d`, dark reds `7d1806` / `110301`.
- All EmitDelay 0.

**Worth reusing**
- Cooling: hot white, then red, then black with orange cracks, then smudge. This is a lava or heat cue that needs no extra parts.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 15 | 100 | Shad2, Shad1, Shad3, Shad4, Shockwave1, Wave2, Wave3, ShWave1, Spec1, Spec2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shad2 | 13782885260 4x4/OneShot flipbook | 3 | 0 | 0:ffd8c5 0.22:ff6430 0.37:ff32 | 0:25±5 → 1:25±5 | 1-2 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Shad1 | 13781849388 4x4/Loop@0 flipbook | 1 | 0 | 000000 | 0:25±5 → 1:25±5 | 0.5-1 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Shad3 | 15107926359 4x4/OneShot flipbook | 2 | 0 | 000000 | 0:25±5 → 1:25±5 | 2-3 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Shad4 | 13452217224 4x4/OneShot flipbook | 2 | 0 | 000000 | 0:25±5 → 1:25±5 | 2-3 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Shockwave1 | 13712007548 burst | 5 | 0 | 0:ff3714 1:ff4221 | 0:0±7.59 → 1:30.38±7.59 | 0.25-0.75 | 0.05 | VelPerpendicular | 0 / 5 | 0 |
| Wave2 | 9464170229 ring | 1 | 0 | ff8157 | 0:0±9.19 → 1:36.76±9.19 | 0.25-0.5 | 0.06 | VelPerpendicular | 0 / 5 | 0 |
| Wave3 | 16074687112 ring | 1 | 0 | ff5930 | 0:0±11.12 → 1:44.48±11.12 | 0.25-0.5 | 0.07 | VelPerpendicular | 0 / 5 | 0 |
| ShWave1 | 16074687112 ring | 4 | 0 | ff421c | 0:0±15 → 1:44±15 | 0.25-0.5 | 0.07 | VelPerpendicular | 0 / 5 | 0 |
| Spec1 | 15887200134 2x2/Loop@0 dots | 15 | 0 | 0:ffa962 0.1:ff300b 1:320501 | 0:2±0.2 → 1:0±0.2 | 1-2.5 | 50-150 | FacingCamera | 0 / 8 | 8 |
| Spec2 | 15887200134 2x2/Loop@0 dots | 25 | 0 | 000000 | 0:2±0.2 → 1:0±0.2 | 1-2.5 | 50-150 | FacingCamera | 0 / 8 | 8 |
| Spec3 | 15887200134 2x2/Loop@0 dots | 5 | 0 | ff995e | 0:2±0.2 → 1:0±0.2 | 1-2.5 | 50-150 | FacingCamera | 0 / 8 | 8 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Smoke1 | 13712007292 4x4/Loop@5-10 flipbook | 15 | 0 | 0:ffbe9d 0.05:fd2f0b 0.13:7d18 | 0:0±4.59 → 1:22.97±4.59 | 1-2 | 0 | FacingCamera | 0 / 3 | 0 |
| Smoke2 | 13712007292 4x4/Loop@5-10 flipbook | 15 | 0 | 0:ffbe9d 0.05:fd2f0b 0.13:7d18 | 0:0±4.59 → 1:22.97±4.59 | 1-2 | 0-25 | FacingCamera | 0 / 3 | 0 |

**1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flare | 13909361910 smoke | 5 | 0 | ff4010 | 0:44.29±1.77 → 1:44.29±1.77 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| Glow | 13712004045 glow | 1 | 0 | ff4010 | 0:48.07±1.92 → 1:48.07±1.92 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Magma_Crack_Burst.txt` (every property).

Back to [[Explosions]]
