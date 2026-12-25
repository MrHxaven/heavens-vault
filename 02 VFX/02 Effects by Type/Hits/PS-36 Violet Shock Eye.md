---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - Bigger version of Violet Corruption Spark: a purple lightning hit with flashes and an eye. Owner: "better as a hit effect".
> - 21 emitters, 83 particles
> - Watched + read 2026-12-10

# PS-36 Violet Shock Eye

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | Bigger version of Violet Corruption Spark: a purple lightning hit with flashes and an eye. Owner: "better as a hit effect". |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Yinlin.Violet Shock Eye` (was `shockbig`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part shockbig (5 x 5 x 5). 21 emitters. |
| **Layers** | 21 emitters, 83 particles per play (EmitCount sum) |
| **Colours** | `ff55ff` `513aff` `000000` `e24cee` `a470fe` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Small purple-magenta bursts flicker at ~0.35 s and again through ~1.4 s from front and side. Small at 62 studs. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Shock Eye refilm.jpg`):** White-violet flash with violet lightning strands, then a violet eye-like core with black streaks.

**Video:** `videos/batch04.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0154 angles.jpg`

**How it's built**
- Same lightning triple as FX-0150 at 2.5× size, plus `Eye Black` (6679618752) LightEmission -0.5.
- `18` streaks (243098098) in three colours, 50–200 speed, LightEmission -1 and 0.55.
- `Flash`, `Flash 2`, `Flash 3`: 0.04–0.08 s purple pops at 20–31 studs.

**Worth reusing**
- Very short (0.04 s) large flashes layered over lightning for a hit read.

ChatGPT check: the gallery called it an "explosion". Owner: a hit effect.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 21 | 83 | Lightning ×3, Eye, Eye Black, 18 ×4, Boom, Flash, Flash 2, Flash 3, ParticleEmitter, Static ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning | 10080798513 4x4/OneShot flipbook | 0 | 0 | ff55ff | 0:9.76±4.14 1:11.33±3.96 | 0.6 | 0.25 | VelParallel | 1 / 25 | 0 |
| Lightning | 10080798513 4x4/OneShot flipbook | 0 | 0 | 513aff | 0:9.76±4.14 1:11.33±3.96 | 0.6 | 0.25 | VelParallel | -1 / 25 | 0 |
| Lightning | 10080798513 4x4/OneShot flipbook | 0 | 0 | 000000 | 0:9.76±4.14 1:11.33±3.96 | 0.6 | 0.25 | VelParallel | 0 / 5 | 0 |
| Eye | 991687067 shock | 0 | 0 | 0:513aff 1:000000 | 0:17.55 0.4:8.07 1:12.22 | 1.5 | 0 | FacingCamera | 0 / 5 | 5 |
| Eye Black | 6679618752 glow | 0 | 0 | 513aff | 0:7.5 1:7.5 | 1 | 0.02 | FacingCamera | -0.5 / 15 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 18 | 243098098 lightning | 0 | 0 | 513aff | 0:22.91±8.71 → 1:0 | 0.1-0.3 | 50-200 | VelParallel | -1 / 15 | 30 |
| 18 | 243098098 lightning | 0 | 0 | e24cee | 0:22.91±8.71 → 1:0 | 0.1-0.3 | 50-200 | VelParallel | -1 / 15 | 30 |
| 18 | 243098098 lightning | 18 | 0 | e24cee | 0:20.58±5.98 → 1:0 | 0.1-0.3 | 70-140 | VelParallel | 0.55 / 9 | 30 |
| 18 | 243098098 lightning | 18 | 0 | a470fe | 0:20.58±5.98 → 1:0 | 0.1-0.3 | 70-140 | VelParallel | 0.55 / 9 | 30 |
| Boom | 14407956519 4x4/OneShot flipbook | 7 | 0 | a470fe | 0:10.29 1:10.29 | 0.15-0.25 | 0.01 | VelParallel | 1 / 15 | 0 |
| Flash | 16688927088 streak | 18 | 0 | a470fe | 0:30.87 → 1:0 | 0.04 | 0.01 | FacingCamera | 1 / 1 | 0 |
| Flash 2 | 5076152048 4x4/OneShot glow | 1 | 0 | a470fe | 0:0 1:20.53 | 0.05-0.08 | 0.01 | FacingCamera | 1 / 10 | 0 |
| Flash 3 | 16725955721 burst | 3 | 0 | a470fe | 0:24.22 → 1:0 | 0.05 | 0.01 | FacingCamera | 1 / 10 | 0 |
| ParticleEmitter | 11812165090 4x4/OneShot flipbook | 7 | 0 | e24cee | 0:7 1:7 | 0.1-0.78 | 1.4 | VelParallel | 1 / 20 | 5 |
| Static | 15659950433 4x4/OneShot flipbook | 0 | 0 | e24cee | 0:9.8 1:9.8 | 0.25 | 0.02 | FacingCamera | 1 / 10 | 0 |
| extra | 15539231474 flare | 1 | 0 | e24cee | 0:0 0.49:16.15 1:0 | 0.1 | 0 | VelParallel | 0 / 8 | 0 |
| extra | 14711791569 burst | 2 | 0 | 000000 | 0:0 0.49:16.15 1:0 | 0.1 | 0 | VelParallel | 0 / 8 | 0 |
| extra | 15017717512 burst | 1 | 0 | 000000 | 0:0 0.49:12.24 1:0 | 0.12 | 0 | VelParallel | 0 / 5 | 0 |
| extra | 14277915348 burst | 3 | 0 | e24cee | 0:0 → 1:7.16 | 0.2-0.35 | 0 | VelParallel | 0 / 5 | 0 |
| extra | 14229268831 burst | 3 | 0 | 000000 | 0:0 → 1:9.87 | 0.18 | 0 | VelParallel | 0 / 45 | 0 |
| extra | 15017690999 sparkle | 1 | 0 | 000000 | 0:0 0.49:16.15 1:0 | 0.1 | 0 | VelParallel | 0 / 3 | 0 |

Raw dump: `structure/Violet_Shock_Eye.txt` (every property).

Back to [[Hits]]
