---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A small purple lightning zap.
> - 16 emitters, 81 particles
> - Watched + read 2026-12-10

# GD-25 Violet Zap Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A small purple lightning zap. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Yinlin.Violet Zap Hit` (was `impact`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part impact (2.5 x 2.5 x 2.5). 16 emitters. |
| **Layers** | 16 emitters, 81 particles per play (EmitCount sum) |
| **Colours** | `513aff` `e24cee` `a470fe` `ffffff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a small purple-pink spark; small zaps at ~1 s and ~1.4 s.

**Video:** `videos/batch28.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0152 angles.jpg`

**How it's built**
- 16 emitters: `18` streaks ×4 (same as Violet Shock Eye), `Flash 2/3`, `Static`.

**Worth reusing**
- Same kit as Violet Shock Eye.

ChatGPT check: the gallery called it a "chain / lightning arc". A zap hit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 16 | 81 | 18 ×4, Flash 2, Flash 3, ParticleEmitter, Static, Flash, Shard ×7 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 18 | 243098098 lightning | 10 | 0 | 513aff | 0:11.46±4.36 → 1:0 | 0.1-0.3 | 25-100 | VelParallel | -1 / 15 | 30 |
| 18 | 243098098 lightning | 10 | 0 | e24cee | 0:11.46±4.36 → 1:0 | 0.1-0.3 | 25-100 | VelParallel | -1 / 15 | 30 |
| 18 | 243098098 lightning | 10 | 0 | e24cee | 0:10.29±2.99 → 1:0 | 0.1-0.3 | 35-70 | VelParallel | 0.55 / 9 | 30 |
| 18 | 243098098 lightning | 10 | 0 | a470fe | 0:10.29±2.99 → 1:0 | 0.1-0.3 | 35-70 | VelParallel | 0.55 / 9 | 30 |
| Flash 2 | 5076152048 4x4/OneShot glow | 5 | 0 | a470fe | 0:0 1:10.27 | 0.05-0.08 | 0.01 | FacingCamera | 1 / 10 | 0 |
| Flash 3 | 16725955721 burst | 5 | 0 | a470fe | 0:12.11 → 1:0 | 0.05 | 0.01 | FacingCamera | 1 / 10 | 0 |
| ParticleEmitter | 11812165090 4x4/OneShot flipbook | 2 | 0 | e24cee | 0:3.5 1:3.5 | 0.1-0.78 | 0.7 | VelParallel | 1 / 20 | 5 |
| Static | 15659950433 4x4/OneShot flipbook | 2 | 0 | e24cee | 0:4.9 1:4.9 | 0.25 | 0.01 | FacingCamera | 1 / 10 | 0 |
| Flash | 16688927088 streak | 5 | 0 | a470fe | 0:15.43 → 1:0 | 0.04 | 0.01 | FacingCamera | 1 / 1 | 0 |
| Shard | 14618924609 texture | 8 | 0 | ffffff | 0:0 0.32:3.27±0.29 1:0 | 0.1-0.19 | 20-85.71 | VelParallel | -10 / 0 | 6 |

**Center**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shard | 15602866664 shape | 1 | 0 | a470fe | 0:0 0.2:4.17 1:0 | 0.2 | 23.12 | VelParallel | -5 / 10 | 0 |
| Shard | 15008391648 shape | 1 | 0 | a470fe | 0:0 0.2:4.17 1:0 | 0.14 | 9.11 | VelParallel | -5 / 10 | 0 |
| Shard | 16281732630 texture | 5 | 0 | a470fe | 0:0 0.2:5.24 1:0 | 0.14 | 86.02 | VelPerpendicular | -5 / 10 | 10 |
| Shard | 15008391648 shape | 1 | 0 | a470fe | 0:0 0.2:6.02 1:0 | 0.17 | 18.38 | VelParallel | -5 / 10 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shard | 16281732630 texture | 5 | 0 | a470fe | 0:0 0.2:4.35 1:0 | 0.14 | 28.57 | VelPerpendicular | 1 / 10 | 10 |
| Shard | 15008391648 shape | 1 | 0 | a470fe | 0:0 0.2:12.05 1:0 | 0.17 | 36.77 | VelParallel | 1 / 10 | 0 |

Raw dump: `structure/Violet_Zap_Hit.txt` (every property).

Back to [[Hits]]
