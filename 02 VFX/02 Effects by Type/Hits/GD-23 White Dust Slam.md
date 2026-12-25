---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A slam: grey-white dust with orange embers.
> - 73 emitters, 450 particles
> - Watched + read 2026-12-10

# GD-23 White Dust Slam

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A slam: grey-white dust with orange embers. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Yinlin.White Dust Slam` (was `Slam`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Slam (40 x 0 x 38.56). 73 emitters. |
| **Layers** | 73 emitters, 450 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `a470fe` `ff7640` `ff0000` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.6 s a grey-white dust burst with orange embers; top view: a dust ring. Fades by ~1.2 s.

**Video:** `videos/batch27.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0147 angles.jpg`

**How it's built**
- 73 emitters: `BackFlash`, `Left` ×7 (one 2x2 PingPong), `extra` ×6.

**Worth reusing**
- A 2x2 PingPong smoke flipbook.

ChatGPT check: the gallery called it an "explosion". It is a slam.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 73 | 450 | BackFlash ×2, Left ×5, extra ×9, Top ×3, Wind ×12, Shock ×3, ShockwaveWind, Glow ×3, Rock ×4, Upper ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BackFlash | 15619928378 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0 0.21:5.92 1:0 | 0.05-0.15 | 10-240 | VelParallel | 0.4 / 2 | 0 |
| Left | 15038820436 smoke | 14 | 0 | ffffff | 0:0 → 1:5.99±2.23 | 0.4-2 | 4.61-82.12 | VelParallel | 0.2 / 0.3 | 8 |
| Rock | 13843573724 2x2/PingPong@0 debris | 10 | 0 | ffffff | 0:0 → 1:0 | 0.25-1.4 | 22.08-160 | FacingCamera | 0 / 0.5 | 3.2 |
| Shard | 14271209798 4x4/OneShot flipbook | 25 | 0 | a470fe | 0:0 → 1:0 | 0.07-0.21 | 11.4-273.54 | VelParallel | 0.7 / 5 | 47.6 |

**Dust**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Left | 14475659881 smoke | 10 | 0 | ffffff | 0:0 → 1:4.15 | 0.09-0.83 | 10-120 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 14945509165 4x4/OneShot smoke | 10 | 0 | ffffff | 0:0 → 1:4.15 | 0.12-1.09 | 10-120 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 15603834836 smoke | 10 | 0 | ffffff | 0:0 → 1:4.15 | 0.98-1.95 | 10-120 | FacingCamera | 0 / 0.7 | 15 |
| Left | 15619582736 2x2/PingPong@0 smoke | 10 | 0 | ffffff | 0:0 → 1:4.15 | 0.3-1.01 | 10-120 | FacingCamera | 0.2 / 0.5 | 15 |
| extra | 15556500438 ring | 1 | 0 | ffffff | 0:0 → 1:15.21 | 0.23 | 0.01 | VelPerpendicular | 0 / 3 | 0 |
| extra | 15564363140 ring | 3 | 0 | ffffff | 0:0 → 1:15.21 | 0.15-0.38 | 0.01 | VelPerpendicular | 0 / 1 | 0 |
| extra | 15602640682 smoke | 1 | 0 | ffffff | 0:0 → 1:18.58 | 0.3 | 0.01 | VelPerpendicular | 0 / 7 | 0 |
| extra | 15564363140 ring | 4 | 0 | ffffff | 0:0 → 1:19.76 | 0.15-0.7 | 0.02 | VelPerpendicular | 0 / 2 | 0 |
| Top | 15619582736 2x2/PingPong@0 smoke | 10 | 0 | ffffff | 0:0 → 1:4.15 | 0.3-1.01 | 10-120 | FacingCamera | 0.2 / 0.5 | 5 |
| Top | 14945509165 4x4/OneShot smoke | 10 | 0 | ffffff | 0:0 → 1:4.15 | 0.12-1.09 | 10-120 | FacingCamera | 0.2 / 0.5 | 5 |
| Top | 14475659881 smoke | 10 | 0 | ffffff | 0:0 → 1:4.15 | 0.09-0.83 | 10-120 | FacingCamera | 0.2 / 0.5 | 5 |

**Impact**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 15602640682 smoke | 3 | 0 | ffffff | 0:0 → 1:9.88 | 0.55-3 | 0.28 | VelPerpendicular | 1 / 0.6 | 2 |
| Wind | 15602659755 shock | 4 | 0 | ffffff | 0:0 → 1:14.57 | 0.2-2 | 0.5 | VelPerpendicular | 0 / 4 | 2.11 |
| extra | 15602640682 smoke | 1 | 0 | ffffff | 0:0 → 1:21.18 | 0.3 | 0.01 | VelPerpendicular | 0 / 7 | 0 |
| extra | 15556500438 ring | 1 | 0 | ffffff | 0:0 → 1:17.33 | 0.3 | 0.01 | VelPerpendicular | 1 / 3 | 0 |
| extra | 15564363140 ring | 3 | 0 | ffffff | 0:0 → 1:17.33 | 0.2-0.5 | 0.01 | VelPerpendicular | 0 / 2 | 0 |
| Shock | 15492692421 4x4/OneShot flipbook | 1 | 0 | a470fe | 0:0 → 1:15.62 | 0.35 | 0.12 | VelPerpendicular | 0 / 5 | 0 |
| Shock | 15556040181 4x4/OneShot flipbook | 2 | 0 | a470fe | 0:0 → 1:15.62 | 0.2 | 0.12 | VelPerpendicular | 0 / 5 | 0 |
| ShockwaveWind | 15619789118 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:18.07 | 0.2-0.3 | 2.26 | VelPerpendicular | 1 / 24 | 0 |
| Wind | 15154476954 ring | 4 | 0 | ffffff | 0:0 → 1:14.57 | 0.2-2 | 0.5 | VelPerpendicular | 0 / 4 | 2.11 |
| Wind | 15450560949 crescent | 4 | 0 | ffffff | 0:0 → 1:14.57 | 0.2-2 | 0.5 | VelPerpendicular | 0 / 4 | 2.11 |
| Wind | 15564363140 ring | 3 | 0 | ffffff | 0:0 → 1:14.57 | 0.2-2 | 0.5 | VelPerpendicular | 1 / 0.4 | 2.11 |
| Wind | 15636474724 ring | 3 | 0 | ffffff | 0:0 → 1:19.5 | 0.2-2.4 | 0.66 | VelPerpendicular | 1 / 0.4 | 2.11 |
| Wind | 15021706755 wind | 3 | 0 | ffffff | 0:0 → 1:19.5 | 0.2-1.4 | 0.66 | VelPerpendicular | 1 / 0.4 | 2.11 |
| Wind | 14850804522 ring | 4 | 0 | ffffff | 0:0 → 1:19.5 | 0.2-2.7 | 0.66 | VelPerpendicular | 1 / 1 | 2.11 |
| Glow | 15556583761 glow | 1 | 0 | a470fe | 0:0 → 1:43.52 | 0.2 | 0.13 | FacingCamera | 1 / 30 | 0 |
| extra | 15645171687 flare | 1 | 0 | a470fe | 0:0 → 1:17.33 | 0.3 | 0.01 | VelPerpendicular | 1 / 45 | 0 |
| Rock | 13843573724 2x2/PingPong@0 debris | 7 | 0 | ffffff | 0:0 → 1:0 | 0.13-0.6 | 50-120 | FacingCamera | 0 / 0.5 | 0 |
| Rock | 13843573724 2x2/PingPong@0 debris | 7 | 0 | ffffff | 0:0 → 1:0 | 0.13-0.38 | 50-120 | FacingCamera | 0 / 0.5 | 0 |
| Rock | 13843573724 2x2/PingPong@0 debris | 12 | 0 | ffffff | 0:0 → 1:0 | 0.13-1 | 24.34-140 | FacingCamera | 0 / 0.5 | 0 |
| Upper | 15347950050 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:0 → 1:11.05 | 0.2 | 160 | VelParallel | 1 / 25 | 40 |
| Flash | 15619824866 ring | 4 | 0 | ffffff | 0:0 → 1:18.91 | 0.78-2.2 | 0.03 | VelPerpendicular | 1 / 0.14 | 0 |
| Wind | 15221422553 crescent | 3 | 0 | ffffff | 0:0 → 1:15.75 | 0.1-0.2 | 1.2 | VelPerpendicular | 1 / 1 | 0 |
| Wind | 15450560949 crescent | 3 | 0 | ffffff | 0:0 → 1:11.99 | 0.22-1.08 | 0.48 | VelPerpendicular | 1 / 4 | 0 |
| extra | 14355738489 4x4/OneShot flipbook | 2 | 0 | a470fe | 0:0 → 1:51.74 | 0.3 | 0.01 | VelPerpendicular | 0.8 / 7 | 0 |
| Wind | 15644794428 burst | 3 | 0 | ffffff | 0:0 → 1:33.08 | 0.1-0.3 | 1.1 | VelPerpendicular | 0 / 0.7 | 0 |
| Wind | 15056130357 burst | 3 | 0 | ffffff | 0:0 → 1:30.9 | 0.08-0.23 | 2.05 | VelPerpendicular | 1 / 0.5 | 0 |
| Glow2 | 17061556158 glow | 1 | 0 | 0:ff7640 1:ff0000 | 0:43.2 1:43.2 | 0.5 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Ground Marks | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:ff7640 1:ff0000 | 0:17.6 1:17.6 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Ground Marks 2 | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:ff7640 1:ff0000 | 0:12.8 1:12.8 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Ground Marks 3 | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:ff7640 1:ff0000 | 0:9.6 1:9.6 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Pulse | 17455015143 ring | 1 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:32 | 0.15 | 0.02 | VelPerpendicular | 0 / 15 | 0 |
| Shard | 15008355158 shape | 5 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:0 | 0.1-0.19 | 96-192 | VelParallel | 0 / 15 | 2 |
| Shard | 14271209798 4x4/OneShot flipbook | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:0 | 0.07-0.21 | 139.18-417.54 | VelParallel | 0 / 15 | 47.6 |
| Shock | 15603804067 burst | 2 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:46.71 | 0.2 | 0.23 | VelPerpendicular | 0 / 15 | 0 |
| Shockwave | 17487703808 burst | 3 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:51.2 | 0.1 | 0 | FacingCamera | 0 / 15 | 0 |
| embers | 9997556038 dot | 10 | 0 | 0:ff7640 1:ff0000 | 0:0 0.14:2.08±0.48 1:0 | 0.4-1.4 | 64-112 | FacingCamera | 0 / 15 | 4 |
| flash | 16917609331 4x4/OneShot flipbook | 2 | 0 | 0:ff7640 1:ff0000 | 0:33.6±1.6 → 1:33.6±1.6 | 0.3 | 0 | VelPerpendicular | 0 / 15 | 0 |
| shards 2 orange | 16171607099 streak | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.1:2.4±0.32 1:0 | 0.3-0.9 | 64-136 | VelParallel | 0 / 15 | 4.5 |
| shards 2 purple | 16171607099 streak | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.1:2.4±0.32 1:0 | 0.3-0.9 | 64-136 | VelParallel | 0 / 15 | 4.5 |
| shards ` | 16171607099 streak | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.1:2.4±0.32 1:0 | 0.2-0.3 | 96-184 | VelParallel | 0 / 15 | 7 |
| Glow | 17061556158 glow | 1 | 0 | 0:ff7640 1:ff0000 | 0:40 1:40 | 0.2 | 0 | FacingCamera | 0 / 15 | 0 |

**UpperFlash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BackFlash | 15347951850 4x4/OneShot flipbook | 1 | 0 | a470fe | 0:0 → 1:18.31 | 0.2 | 87.2 | VelParallel | 0.5 / 3 | 10 |
| Shard | 15008355158 shape | 5 | 0 | a470fe | 0:0 → 1:0 | 0.09-0.25 | 26.16-130.8 | VelParallel | 0.2 / 5 | 2 |
| Glow | 15655239359 glow | 1 | 0 | a470fe | 0:0 → 1:18.31 | 0.65 | 87.2 | VelParallel | 1 / 1 | 10 |

**xmark1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 12893271073 4x4/OneShot ink | 25 | 0 | 0:ff7640 1:ff0000 | 0:9.59 1:9.59 | 0.1 | 83.29 | VelParallel | -5 / 10 | 0 |
| ParticleEmitter | 12893271073 4x4/OneShot ink | 25 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:0 | 0.15 | 8.33 | VelParallel | 1 / 5 | 0 |
| shard | 15413764911 4x4/OneShot flame | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:9.18 | 0.5 | 30.6 | VelParallel | 1 / 5 | 8 |
| Specs | 9997556038 dot | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.25:1.68±0.48 1:0 | 0.3-1.3 | -48-48 | FacingCamera | 1 / 5 | 5 |
| Specs | 9997556038 dot | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.25:1.68±0.48 1:0 | 0.3-1.3 | -48-48 | FacingCamera | 1 / 5 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.25:0.96±0.24 1:0 | 0.3-1.3 | -48-48 | FacingCamera | 1 / 5 | 5 |
| shard | 15413764911 4x4/OneShot flame | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:9.18 | 0.5 | 30.6 | VelParallel | 1 / 5 | 8 |

**xmark2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 12893271073 4x4/OneShot ink | 25 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:0 | 0.15 | 8.33 | VelParallel | 1 / 5 | 0 |
| ParticleEmitter | 12893271073 4x4/OneShot ink | 25 | 0 | 0:ff7640 1:ff0000 | 0:9.59 1:9.59 | 0.1 | 83.29 | VelParallel | -5 / 10 | 0 |
| shard | 15413764911 4x4/OneShot flame | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:9.18 | 0.5 | 30.6 | VelParallel | 1 / 5 | 8 |
| Specs | 9997556038 dot | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.25:1.68±0.48 1:0 | 0.3-1.3 | -48-48 | FacingCamera | 1 / 5 | 5 |
| Specs | 9997556038 dot | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.25:1.68±0.48 1:0 | 0.3-1.3 | -48-48 | FacingCamera | 1 / 5 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 0.25:0.96±0.24 1:0 | 0.3-1.3 | -48-48 | FacingCamera | 1 / 5 | 5 |
| shard | 15413764911 4x4/OneShot flame | 7 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:9.18 | 0.5 | 30.6 | VelParallel | 1 / 5 | 8 |

Raw dump: `structure/White_Dust_Slam.txt` (every property).

Back to [[Hits]]
