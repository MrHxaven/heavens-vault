---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A soft golden star glint that stays.
> - 25 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-40 Golden Star Glint

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A soft golden star glint that stays. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Golden Star Glint` (was `Star`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Star (15 x 15 x 15). 25 emitters. |
| **Layers** | 25 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `cea278` `ffc481` `ceb299` `ffb481` `ffb981` `5e4d42` `d2a39e` `bf9670` `d89e8d` `d2bb9e` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.6 s a warm white-gold star glow grows and stays to ~2.4 s.

**Video:** `videos/batch35.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0212 angles.jpg`

**How it's built**
- 25 emitters, life 4–8 s.

**Worth reusing**
- Long glow for a pickup.

ChatGPT check: the gallery called it a "wind-up flash". It is a glint.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 25 | 0 | Burst, Burst_Cont, Contrast, Debris, Debris_2, Detail, Detail_2, Detail_3 ×2, Flare ×3, Flare_2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**VFX**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Burst | 12906276200 4x4/Loop@0 flipbook | ? | 0 | 0:cea278 1:ffc481 | 0:0 1:15.3 | 4 | 0 | FacingCamera | 1 / 0.4 | 0 |
| Burst_Cont | 15333819074 4x4/Loop@0 flipbook | ? | 0 | 0:cea278 1:ffc481 | 0:0 1:15.3 | 4 | 0 | FacingCamera | 0.4 / 0 | 0 |
| Contrast | 1075864321 glow | ? | 0 | 0:cea278 1:ffc481 | 0:0 1:15.3 | 4 | 0 | FacingCamera | 0.55 / 0 | 0 |
| Debris | 13712004045 glow | ? | 0 | 0:cea278 1:ffc481 | 0:0.25 1:0 | 8 | 1.28-2.55 | FacingCamera | 1 / 0.5 | 0 |
| Debris_2 | 15501811581 glow | ? | 0 | 0:cea278 1:ffc481 | 0:0.03±0.03 1:0 | 8 | 1.28-2.55 | FacingCamera | 1 / 15 | 0 |
| Detail | 836060185 flare | ? | 0 | 0:cea278 1:ffc481 | 0:0 1:12.75 | 4 | 0 | VelParallel | 1 / 2.25 | 0 |
| Detail_2 | 18887369317 burst | ? | 0 | 0:ceb299 1:ffb481 | 0:10.2 1:10.2 | 4 | 0 | FacingCamera | 1 / 0.15 | 0 |
| Detail_3 | 11037539631 burst | ? | 0 | 0:ceb299 1:ffb481 | 0:8 1:8 | 4 | 0 | FacingCamera | 1 / 0.1 | 0 |
| Detail_3 | 11037539631 burst | ? | 0 | 0:ceb299 1:ffb481 | 0:12 1:12 | 4 | 0 | FacingCamera | 1 / 0.01 | 0 |
| Flare | 122259936757749 flare | ? | 0 | 0:cea278 1:ffc481 | 0:42 1:42 | 4 | 0 | FacingCamera | 1 / 0.05 | 0 |
| Flare | 95755389807942 flare | ? | 0 | 0:cea278 1:ffc481 | 0:38.73 1:38.73 | 4 | 0 | FacingCamera | 1 / 0.15 | 0 |
| Flare | 18684571895 flare | ? | 0 | 0:cea278 1:ffc481 | 0:15.3 1:15.3 | 4 | 0 | FacingCamera | 1 / 0.15 | 0 |
| Flare_2 | 18684571895 flare | ? | 0 | 0:cea278 1:ffc481 | 0:7.65 1:15.3 | 4 | 0 | FacingCamera | 1 / 0.6 | 0 |
| Fog | 16924329976 8x8/Loop@0 flipbook | ? | 0 | 0:ceb299 1:ffb981 | 0:0 1:15.3 | 4 | 0 | FacingCamera | 1 / 0.15 | 0 |
| Glow | 1075864321 glow | ? | 0 | 5e4d42 | 0:0 1:16.83 | 4 | 0 | FacingCamera | 1 / 0.1 | 0 |
| Glow | 13712004045 glow | ? | 0 | 0:cea278 1:ffc481 | 0:15.3 1:15.3 | 4 | 0 | FacingCamera | 1 / 0.1 | 0 |
| Glow_2 | 13712004045 glow | ? | 0 | d2a39e | 0:22.95 1:22.95 | 4 | 0 | FacingCamera | 1 / 0.1 | 0 |
| Lens | 14128174572 streak | ? | 0 | bf9670 | 0:14.03 1:15.3 | 4 | 0 | FacingCamera | 1 / 0.02 | 0 |
| Light | 15501782488 flare | ? | 0 | 0:cea278 1:ffc481 | 0:15.3 1:15.3 | 4 | 0 | FacingCamera | 1 / 0.1 | 0 |
| Light_2 | 15501782488 flare | ? | 0 | 0:cea278 1:ffc481 | 0:22.95 1:22.95 | 4 | 0 | FacingCamera | 1 / 0.75 | 0 |
| Noise | 18556873558 8x8/Loop@0 flipbook | ? | 0 | 0:cea278 1:ffc481 | 0:0 1:15.3 | 4 | 0 | FacingCamera | 1 / 0.1 | 0 |
| Star | 101814758956321 2x2/OneShot sparkle | ? | 0 | 0:cea278 1:ffc481 | 0:0 1:8.92±1.28 | 1-1.2 | 0 | FacingCamera | 1 / 0.8 | 0 |
| Star | 87009648602330 flare | ? | 0 | 0:cea278 1:ffc481 | 0:0 → 1:14.53 | 1-1.2 | 0 | FacingCamera | 1 / 0.02 | 0 |
| Star_2 | 3052949762 flare | ? | 0 | d89e8d | 0:0 1:30.6±1.28 | 1-1.2 | 0 | FacingCamera | 1 / 0.3 | 0 |
| Star_3 | 13368682130 sparkle | ? | 0 | 0:d2bb9e 1:ffc481 | 0:0 1:30.6±1.28 | 1-1.2 | 0 | FacingCamera | 1 / 0.1 | 0 |

Raw dump: `structure/Golden_Star_Glint.txt` (every property).

Back to [[Auras]]
