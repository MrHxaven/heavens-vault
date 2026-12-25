---
tags: [vfx, effect, dash, studied]
---
> [!tldr] TL;DR
> - Blue and white streaks for a forward dash.
> - 65 emitters, 897 particles
> - Watched + read 2026-12-10

# GD-17 Blue Dash Streaks

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Dash |
| **Use** | Blue and white streaks for a forward dash. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Blue Dash Streaks` (was `Forwarddash`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | ModuleScript Forwarddash. 65 emitters. |
| **Layers** | 65 emitters, 897 particles per play (EmitCount sum) |
| **Colours** | `4f5bff` `3464e6` `2b63e6` `000000` `4b66ff` `6380ff` `6179ff` `2a58ff` `3448ff` `546bff` `4753ff` `040b1b` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s white and blue streaks fly forward from a point; side view shows diagonal streaks. Gone by ~0.8 s.

**Video:** `videos/batch24.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0133 angles.jpg`

**How it's built**
- 65 emitters, blues `2a58ff`–`6380ff`, speeds up to 300; `Particle_1` 2.9 → 21 flash.

**Worth reusing**
- High-speed thin streaks for a dash.

ChatGPT check: the gallery called it a "slash / sword trail". It is a dash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 20 | 288 | Particle_1 ×5, Particle_2 ×5, Particle_8, Particle_5 ×2, Particle_4 ×2, Particle_3 ×3, Particle_7, Particle_6 |
| 0.06 | 8 | 122 | Particle_1 ×2, Particle_2 ×2, Particle_3, Particle_4, Particle_5, Particle_6 |
| 0.12 | 6 | 82 | Particle_1, Particle_2, Particle_3, Particle_4, Particle_5, Particle_6 |
| 0.15 | 1 | 25 | Particle_1 |
| 0.18 | 12 | 154 | Particle_1 ×2, Particle_2 ×2, Particle_3 ×2, Particle_4 ×2, Particle_5 ×2, Particle_6 ×2 |
| 0.22 | 6 | 72 | Particle_1, Particle_3, Particle_4, Particle_5, Particle_2, Particle_6 |
| 0.24 | 6 | 82 | Particle_1, Particle_2, Particle_3, Particle_4, Particle_5, Particle_6 |
| 0.32 | 6 | 72 | Particle_1, Particle_3, Particle_4, Particle_5, Particle_2, Particle_6 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**fatstaert > Start > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particle_1 | 12893271073 4x4/OneShot ink | 10 | 0 | 4f5bff | 0:0 → 1:0 | 0.2-0.35 | 180-200 | VelParallel | 0 / 7 | 5 |
| Particle_2 | 12893271073 4x4/OneShot ink | 10 | 0 | 0:3464e6 0.17:2b63e6 1:000000 | 0:0 → 1:0 | 0.2-0.35 | 220 | VelParallel | 0 / 0.1 | 5 |

**fatstaert > Start > Attachment2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particle_1 | 11503727043 glow | 1 | 0 | 4b66ff | 0:2.86 1:21.38 | 0.15 | 0 | FacingCamera | 1 / 10 | 5 |

**fatstaert > Start**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particle_1 | 12893271073 4x4/OneShot ink | 10 | 0 | 6380ff | 0:0 → 1:0 | 0.1-0.2 | 50-300 | VelParallel | 1 / 5 | 5 |
| Particle_2 | 12907658987 spark | 10 | 0 | 6179ff | 0:0 → 1:0 | 0.2-0.4 | 50-300 | VelParallel | 0 / 4 | 10 |

**fatstaert > Start > Start2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particle_8 | 11026658044 streak | 25 | 0 | 2a58ff | 0:0 → 1:0 | 0.15-0.35 | 50-150 | VelParallel | 1 / 7 | 10 |
| Particle_5 | 11133563100 dot | 25 | 0 | 3448ff | 0:0 → 1:0 | 0.3-0.6 | 5-80 | FacingCamera | 0.5 / 10 | 5 |
| Particle_4 | 11026658044 streak | 15 | 0 | 546bff | 0:0 → 1:0 | 0.2-0.45 | 60-180 | VelParallel | 1 / 6 | 15 |
| Particle_3 | 11133601425 shape | 25 | 0 | 4753ff | 0:0 → 1:0 | 0.3-0.4 | 5-50 | FacingCamera | 0.3 / 6 | 10 |
| Particle_2 | 11759396824 2x2/OneShot flipbook | 15 | 0 | 040b1b | 0:3±1.63 → 1:7.94±1.06 | 0.35-0.5 | 5-25 | FacingCamera | 0 / 0.3 | 5 |
| Particle_7 | 11133563100 dot | 25 | 0 | 404aff | 0:0 → 1:0 | 0.3-0.9 | 5-40 | FacingCamera | 0.5 / 10 | 5 |
| Particle_1 | 11759396824 2x2/OneShot flipbook | 15 | 0 | 0:0b123f 1:030101 | 0:3±1.63 → 1:7.94±1.06 | 0.35-0.5 | 5-25 | FacingCamera | 0 / 0.5 | 5 |

**BROOOOOOOOOOOOOOOOOOO > Dash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particle_5 | 12907658987 spark | 10 | 0 | 4551ff | 0:0 0.15:1.62±0.5 1:0 | 0.4-0.7 | 50-150 | VelParallel | 0.5 / 6 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.5-0.8 | 50-100 | VelParallel | 0 / 0 | 5 |
| Particle_3 | 12907658987 spark | 5 | 0 | 1e29ff | 0:0 → 1:0 | 0.1-0.25 | 150 | VelParallel | 0.5 / 7 | 5 |
| Particle_1 | 12907658987 spark | 20 | 0 | 4551ff | 0:0 → 1:0 | 0.5-0.65 | 50-100 | VelParallel | 0.2 / 7 | 5 |
| Particle_4 | 12893271073 4x4/OneShot ink | 25 | 0 | 4551ff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 1 / 10 | 5 |
| Particle_6 | 12622311066 sparkle | 2 | 0 | 4040ff | 0:20.6 → 1:0 | 0.1-0.2 | 0.1 | VelParallel | 1 / 10 | 15 |
| Particle_1 | 12907658987 spark | 20 | 0.06 | 4551ff | 0:0 → 1:0 | 0.5-0.65 | 50-100 | VelParallel | 0.2 / 7 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0.06 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.5-0.8 | 50-100 | VelParallel | 0 / 0 | 5 |
| Particle_3 | 12907658987 spark | 5 | 0.06 | 1e29ff | 0:0 → 1:0 | 0.1-0.25 | 150 | VelParallel | 0.5 / 7 | 5 |
| Particle_4 | 12893271073 4x4/OneShot ink | 25 | 0.06 | 4551ff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 1 / 10 | 5 |
| Particle_5 | 12907658987 spark | 10 | 0.06 | 4551ff | 0:0 0.15:1.62±0.5 1:0 | 0.4-0.7 | 50-150 | VelParallel | 0.5 / 6 | 5 |
| Particle_6 | 12622311066 sparkle | 2 | 0.06 | 4040ff | 0:20.6 → 1:0 | 0.1-0.2 | 0.1 | VelParallel | 1 / 10 | 15 |
| Particle_1 | 12907658987 spark | 20 | 0.12 | 4551ff | 0:0 → 1:0 | 0.5-0.65 | 50-100 | VelParallel | 0.2 / 7 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0.12 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.5-0.8 | 50-100 | VelParallel | 0 / 0 | 5 |
| Particle_3 | 12907658987 spark | 5 | 0.12 | 1e29ff | 0:0 → 1:0 | 0.1-0.25 | 150 | VelParallel | 0.5 / 7 | 5 |
| Particle_4 | 12893271073 4x4/OneShot ink | 25 | 0.12 | 4551ff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 1 / 10 | 5 |
| Particle_5 | 12907658987 spark | 10 | 0.12 | 4551ff | 0:0 0.15:1.62±0.5 1:0 | 0.4-0.7 | 50-150 | VelParallel | 0.5 / 6 | 5 |
| Particle_6 | 12622311066 sparkle | 2 | 0.12 | 4040ff | 0:20.6 → 1:0 | 0.1-0.2 | 0.1 | VelParallel | 1 / 10 | 15 |
| Particle_1 | 12907658987 spark | 20 | 0.18 | 4551ff | 0:0 → 1:0 | 0.5-0.65 | 50-100 | VelParallel | 0.2 / 7 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0.18 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.5-0.8 | 50-100 | VelParallel | 0 / 0 | 5 |
| Particle_3 | 12907658987 spark | 5 | 0.18 | 1e29ff | 0:0 → 1:0 | 0.1-0.25 | 150 | VelParallel | 0.5 / 7 | 5 |
| Particle_4 | 12893271073 4x4/OneShot ink | 25 | 0.18 | 4551ff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 1 / 10 | 5 |
| Particle_5 | 12907658987 spark | 10 | 0.18 | 4551ff | 0:0 0.15:1.62±0.5 1:0 | 0.4-0.7 | 50-150 | VelParallel | 0.5 / 6 | 5 |
| Particle_6 | 12622311066 sparkle | 2 | 0.18 | 4040ff | 0:20.6 → 1:0 | 0.1-0.2 | 0.1 | VelParallel | 1 / 10 | 15 |
| Particle_1 | 12907658987 spark | 20 | 0.24 | 4551ff | 0:0 → 1:0 | 0.5-0.65 | 50-100 | VelParallel | 0.2 / 7 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0.24 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.5-0.8 | 50-100 | VelParallel | 0 / 0 | 5 |
| Particle_3 | 12907658987 spark | 5 | 0.24 | 1e29ff | 0:0 → 1:0 | 0.1-0.25 | 150 | VelParallel | 0.5 / 7 | 5 |
| Particle_4 | 12893271073 4x4/OneShot ink | 25 | 0.24 | 4551ff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 1 / 10 | 5 |
| Particle_5 | 12907658987 spark | 10 | 0.24 | 4551ff | 0:0 0.15:1.62±0.5 1:0 | 0.4-0.7 | 50-150 | VelParallel | 0.5 / 6 | 5 |
| Particle_6 | 12622311066 sparkle | 2 | 0.24 | 4040ff | 0:20.6 → 1:0 | 0.1-0.2 | 0.1 | VelParallel | 1 / 10 | 15 |

**BROOOOOOOOOOOOOOOOOOO > Dash > Attachment2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particle_1 | 12907658987 spark | 20 | 0.18 | 4551ff | 0:0 → 1:0 | 0.3-0.6 | 40-120 | VelParallel | 0.2 / 7 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0.18 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.3-0.6 | 80-120 | VelParallel | 0 / 0 | 5 |
| Particle_3 | 12907658987 spark | 5 | 0.18 | 1e29ff | 0:0 → 1:0 | 0.1-0.25 | 250 | VelParallel | 0.5 / 7 | 5 |
| Particle_4 | 12893271073 4x4/OneShot ink | 15 | 0.18 | 4551ff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 1 / 10 | 5 |
| Particle_5 | 12907658987 spark | 10 | 0.18 | 4551ff | 0:0 0.15:1.62±0.5 1:0 | 0.4-0.7 | 50-150 | VelParallel | 0.5 / 6 | 5 |
| Particle_6 | 12622311066 sparkle | 2 | 0.18 | 4040ff | 0:20.6 → 1:0 | 0.1-0.2 | 0.1 | VelParallel | 1 / 10 | 15 |
| Particle_1 | 12907658987 spark | 20 | 0.32 | 4551ff | 0:0 → 1:0 | 0.3-0.6 | 40-120 | VelParallel | 0.2 / 7 | 5 |
| Particle_3 | 12907658987 spark | 5 | 0.32 | 1e29ff | 0:0 → 1:0 | 0.1-0.25 | 250 | VelParallel | 0.5 / 7 | 5 |
| Particle_4 | 12893271073 4x4/OneShot ink | 15 | 0.32 | 4551ff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 1 / 10 | 5 |
| Particle_5 | 12907658987 spark | 10 | 0.32 | 4551ff | 0:0 0.15:1.62±0.5 1:0 | 0.4-0.7 | 50-150 | VelParallel | 0.5 / 6 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0.32 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.3-0.6 | 80-120 | VelParallel | 0 / 0 | 5 |
| Particle_6 | 12622311066 sparkle | 2 | 0.32 | 4040ff | 0:20.6 → 1:0 | 0.1-0.2 | 0.1 | VelParallel | 1 / 10 | 15 |
| Particle_1 | 12907658987 spark | 20 | 0.22 | 4551ff | 0:0 → 1:0 | 0.3-0.6 | 40-120 | VelParallel | 0.2 / 7 | 5 |
| Particle_3 | 12907658987 spark | 5 | 0.22 | 1e29ff | 0:0 → 1:0 | 0.1-0.25 | 250 | VelParallel | 0.5 / 7 | 5 |
| Particle_4 | 12893271073 4x4/OneShot ink | 15 | 0.22 | 4551ff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 1 / 10 | 5 |
| Particle_5 | 12907658987 spark | 10 | 0.22 | 4551ff | 0:0 0.15:1.62±0.5 1:0 | 0.4-0.7 | 50-150 | VelParallel | 0.5 / 6 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0.22 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.3-0.6 | 80-120 | VelParallel | 0 / 0 | 5 |
| Particle_6 | 12622311066 sparkle | 2 | 0.22 | 4040ff | 0:20.6 → 1:0 | 0.1-0.2 | 0.1 | VelParallel | 1 / 10 | 15 |

**BROOOOOOOOOOOOOOOOOOO > Dash > Dash2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particle_1 | 12907658987 spark | 20 | 0.06 | 5863ff | 0:0 → 1:0 | 0.1-0.35 | 50-200 | VelParallel | 0 / 7 | 5 |
| Particle_2 | 12907658987 spark | 20 | 0.06 | 0:479aff 0.75:435fff 1:458fff | 0:0 → 1:0 | 0.1-0.35 | 50-200 | VelParallel | 0 / 0 | 5 |

**BROOOOOOOOOOOOOOOOOOO > Dash > Dash3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particle_1 | 12893271073 4x4/OneShot ink | 25 | 0.15 | 454eff | 0:0 → 1:0 | 0.2-0.35 | 100-250 | VelParallel | 0.5 / 7 | 5 |
| Particle_2 | 12907658987 spark | 10 | 0 | ffffff | 0:0 0.15:2.25±0.59 1:0 | 0.2-0.5 | 200 | VelParallel | 0 / 2 | 10 |
| Particle_3 | 12907658987 spark | 10 | 0 | ffffff | 0:0 0.15:2.25±0.59 1:0 | 0.2-0.5 | 200 | VelParallel | 0 / 0 | 10 |

Raw dump: `structure/Blue_Dash_Streaks.txt` (every property).

Back to [[Dashes]]
