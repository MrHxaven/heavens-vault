---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - Red crescent slashes for a basic attack combo.
> - 58 emitters, 189 particles
> - Watched + read 2026-12-10

# GD-18 Red Crescent M1

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | Red crescent slashes for a basic attack combo. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Changli.Red Crescent M1` (was `M1`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Folder M1. 58 emitters. |
| **Layers** | 58 emitters, 189 particles per play (EmitCount sum) |
| **Colours** | `fe4040` `ff5555` `b90e38` `ff4e4e` `ff3c3c` `ff5959` `ff2929` `ff3e3e` `ff0000` `ff3d3d` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s two red crescent slashes and red bits at different spots; gone by ~0.8 s.

**Video:** `videos/batch24.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0135 angles.jpg`

**How it's built**
- 58 emitters: `slash` ×11 at **LightEmission -5**, `slash2` -10, plus 11 bright copies. One dark copy per slash.

**Worth reusing**
- A dark (negative light) copy of each slash under the bright one.

ChatGPT check: the gallery called it a "slash / sword trail". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 43 | 174 | ParticleEmitter ×19, slash ×6, slash2, shard ×2, Dots1, Impact ×2, Specs 3, embers, Sparks ×2, Specs ... |
| 0.10 | 6 | 6 | slash ×2, ParticleEmitter ×4 |
| 0.20 | 6 | 6 | ParticleEmitter ×4, slash ×2 |
| 0.35 | 3 | 3 | slash, ParticleEmitter ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**m2 > Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | fe4040 | 0:11.52 1:11.52 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | ff5555 | 0:11.2 1:11.2 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | ff5555 | 0:11.44 1:11.44 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | ff5555 | 0:11.2 1:11.2 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | ff5555 | 0:11.44 1:11.44 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | fe4040 | 0:11.52 1:11.52 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |

**m1 > Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | fe4040 | 0:11.52 1:11.52 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | ff5555 | 0:11.2 1:11.2 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | ff5555 | 0:11.44 1:11.44 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | ff5555 | 0:11.2 1:11.2 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | ff5555 | 0:11.44 1:11.44 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | fe4040 | 0:11.52 1:11.52 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |

**m3big > Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| slash | 17325340717 4x4/OneShot slash | 1 | 0.1 | ff5555 | 0:23.06 1:23.06 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0.1 | ff5555 | 0:23.55 1:23.55 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.1 | fe4040 | 0:23.72 1:23.72 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.2 | fe4040 | 0:23.72 1:23.72 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0.2 | ff5555 | 0:23.06 1:23.06 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0.2 | ff5555 | 0:23.55 1:23.55 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |

**m3 > Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.2 | fe4040 | 0:16.6 1:16.6 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0.2 | ff5555 | 0:16.14 1:16.14 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0.2 | ff5555 | 0:16.49 1:16.49 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0.1 | ff5555 | 0:16.14 1:16.14 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0.1 | ff5555 | 0:16.49 1:16.49 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.1 | fe4040 | 0:16.6 1:16.6 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0.35 | ff5555 | 0:16.14 1:16.14 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0.35 | ff5555 | 0:16.49 1:16.49 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.35 | fe4040 | 0:16.6 1:16.6 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |

**SlashParticle > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | fe4040 | 0:11.52 1:11.52 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | ff5555 | 0:11.2 1:11.2 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | ff5555 | 0:11.44 1:11.44 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| slash2 | 17325409764 crescent | 1 | 0 | b90e38 | 0:10.56 1:10.56 | 0.25 | 0 | VelPerpendicular | -10 / 7 | 0 |

**m4 > Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | ff5555 | 0:23.06 1:23.06 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | ff5555 | 0:23.55 1:23.55 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | fe4040 | 0:23.72 1:23.72 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |

**m4 > Part > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| shard | 15413764911 4x4/OneShot flame | 1 | 0 | ff4e4e | 0:0 → 1:19.28 | 0.5 | 32.13 | VelParallel | 1 / 15 | 8 |
| shard | 15413764911 4x4/OneShot flame | 1 | 0 | ff3c3c | 0:0 → 1:21.42 | 0.5 | 35.7 | VelParallel | 0 / 15 | 8 |
| Dots1 | 14111878332 dot | 20 | 0 | ff5959 | 0:0 0.5:1.6±1.6 1:0 | 0.6-1.2 | -50-50 | FacingCamera | 0 / 10 | 3 |
| Impact | 14953951877 8x8/OneShot impact | 1 | 0 | ff5555 | 0:0 → 1:7.8 | 0.25 | 0 | VelParallel | 1 / 15 | 8 |
| Impact | 16927006068 4x4/OneShot impact | 1 | 0 | ff2929 | 0:0 → 1:13.16 | 0.25 | 0 | VelParallel | 1 / 10 | 8 |
| Specs 3 | 16725902774 dot | 20 | 0 | ff3e3e | 0:0 → 1:0 | 0.2-0.7 | -150-150 | FacingCamera | 1 / 10 | 6 |
| embers | 9997556038 dot | 20 | 0 | ff5959 | 0:0 0.14:1.31±0.46 1:0 | 0.3-2 | -100-100 | FacingCamera | 1 / 10 | 6 |

**m4 > Part > Hit > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 18601591823 2x2/OneShot spark | 12 | 0 | 0:ff0000 1:ff3d3d | 0:0±2.63 → 1:7.88±2.63 | 0.06-0.12 | 440.05-2043.01 | VelParallel | 0.5 / 25 | 83.82 |
| ParticleEmitter | 6755657357 dot | 7 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.27:1.16±0.51 1:0 | 0.2-0.37 | 114.06-380.2 | VelParallel | 0 / 9 | 11.44 |
| ParticleEmitter | 16879845558 spark | 4 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.3:7.31±0.9 1:0 | 0.2-0.37 | 114.06-380.2 | VelParallel | 0 / 25 | 11.44 |
| ParticleEmitter | 16879845558 spark | 7 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.3:7.31±0.9 1:0 | 0.2-0.37 | 114.06-380.2 | VelParallel | 0 / 9 | 11.44 |
| ParticleEmitter | 16860219678 4x4/OneShot ink | 8 | 0 | 0:ff0000 1:ff3d3d | 0:0±1.75 → 1:5.26±1.75 | 0.18-0.68 | 40.1-200.5 | FacingCamera | 0 / 25 | 9.16 |
| ParticleEmitter | 16860461660 4x4/OneShot smoke | 5 | 0 | 0:ff0000 1:ff3d3d | 0:0±2.13 → 1:10.63±2.13 | 0.18-0.68 | 32.48-162.4 | FacingCamera | 0 / 9 | 9.16 |
| ParticleEmitter | 16867567145 4x4/OneShot ink | 4 | 0 | 0:ff0000 1:ff3d3d | 0:0±2.34 → 1:11.68±2.34 | 0.16-0.58 | 21.84-371.71 | VelParallel | -1.5 / 15 | 10.73 |
| Sparks | 17450657969 star | 6 | 0 | 0:ff0000 1:ff3d3d | 0:0 → 1:0 | 0.13-0.23 | 113.97-683.82 | VelParallel | 0 / 25 | 15.63 |
| Sparks | 17062454177 star | 5 | 0 | 0:ff0000 1:ff3d3d | 0:0 → 1:0 | 0.41-0.61 | 6.41-728.17 | FacingCamera | 1 / 25 | 23.44 |
| Specs | 16878181512 dot | 12 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.23:3.2±0.88 1:0 | 0.23-0.84 | 0-296.42 | VelParallel | -5 / 25 | 7.81 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:12.68±2.69 1:4.75±0.79 | 0.04-0.05 | 1133.09 | VelParallel | 0 / 25 | 14.14 |
| SpeedLines | 18116056206 spark | 2 | 0 | 0:ff0000 1:ff3d3d | 0:19.92±4.23 1:7.47±1.24 | 0.04-0.06 | 0 | VelParallel | -5 / 25 | 21.46 |
| SpeedLines | 18465146997 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:9.23±1.96 1:3.46±0.58 | 0.04-0.05 | 825.09 | VelParallel | 1 / 25 | 22.63 |
| SpeedLines | 18465146997 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:9.23±1.96 1:3.46±0.58 | 0.09-0.13 | 825.09 | VelParallel | 0 / 25 | 9.27 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:9.23±1.96 1:3.46±0.58 | 0.09-0.13 | 825.09 | VelParallel | 0.5 / 25 | 5.79 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:9.23±1.96 1:3.46±0.58 | 0.04-0.05 | 825.09 | VelParallel | 1 / 25 | 14.14 |
| Slash | 18118860997 spark | 4 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.2:31.29 1:0 | 0.19-0.35 | 0.01 | VelParallel | 0 / 25 | 10.3 |

Raw dump: `structure/Red_Crescent_M1.txt` (every property).

Back to [[Slashes]]
