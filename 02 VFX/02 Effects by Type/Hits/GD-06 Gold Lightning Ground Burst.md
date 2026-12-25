---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - Gold lightning, rings and specks bursting on the ground.
> - 21 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-06 Gold Lightning Ground Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | Gold lightning, rings and specks bursting on the ground. |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).Gold Lightning Ground Burst` (was `Ground`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Ground (20 x 1 x 20). 34 emitters. |
| **Layers** | 21 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ffdf60` `ffd779` `ffb867` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s a bright gold-white tangle of lightning and rings crackles on the floor and sparks fly out until ~1.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Gold Lightning Ground Burst refilm.jpg`):** White-gold flash with black debris and gold lightning sparks over a floor plate; from above white core with a grey ring arc.

**Video:** `videos/batch18.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0060 angles.jpg`

**How it's built**
- 34 looping emitters in `ffdf6x`: `Lighting` 4x4 ×7, `Glow FX` 62 studs, `Slashes` ×4, `Specs`.

**Worth reusing**
- Same palette as Gold Spark Breath; use as an electric ground hit.

ChatGPT check: the gallery called it a "ground slam / shockwave". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 21 | 0 | Slashes ×4, Glow FX, Aura ×2, Specs ×6, Lighting ×7, Specs2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**FX**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Slashes | 14970165676 crescent | 0 | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0±2.49 → 1:24.95±2.49 | 0.15-0.45 | 0.01 | VelPerpendicular | 1 / 150 | 0 |
| Glow FX | 14834550802 glow | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:62.36 1:62.36 | 0.15-0.45 | 0.01 | VelPerpendicular | 1 / 150 | 0 |
| Aura | 14875600193 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:5.95±1.1 1:6.5±1.32 | 0.15-0.45 | 18.71-49.89 | FacingCamera | 1 / 150 | 1.25 |
| Slashes | 14970165676 crescent | 0 | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 → 1:31.18 | 0.15-0.45 | 0.01 | VelPerpendicular | 1 / 150 | 0 |
| Aura | 14875600193 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:5.95±1.1 1:6.5±1.32 | 0.15-0.45 | 18.71-49.89 | FacingCamera | 0 / 0 | 1.25 |
| Slashes | 14970165676 crescent | 0 | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 → 1:31.18 | 0.15-0.45 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Slashes | 14970165676 crescent | 0 | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0±2.49 → 1:24.95±2.49 | 0.15-0.45 | 0.01 | VelPerpendicular | 0 / 0 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs | 14834666396 dot | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 0.22:0.53±0.4 1:0 | 0.15-0.45 | 6.24-18.71 | FacingCamera | 0 / 0 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:9.79±2.49 1:12.78±2.49 | 0.15-0.75 | 0.01 | VelParallel | 0 / 0 | 0.45 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0±2.49 → 1:1.25±2.49 | 0.15-0.75 | 31.18 | VelParallel | 0 / 2.15 | 0.45 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:9.79±2.49 1:12.78±2.49 | 0.15-0.75 | 0.01 | VelParallel | 1 / 15 | 0.45 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0±2.49 → 1:1.25±2.49 | 0.15-0.75 | 31.18 | VelParallel | 1 / 15 | 0.45 |
| Specs | 14834666396 dot | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 0.34:6.94 1:0 | 0.15-0.75 | 18.71-99.78 | FacingCamera | 0 / 0 | 2.15 |
| Specs | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1.25 1:1.25 | 0.15-0.75 | 18.71-99.78 | VelParallel | 1 / 15 | 2.15 |
| Specs2 | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:2.49 1:2.49 | 0.15-0.75 | 18.71-99.78 | VelParallel | 1 / 15 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:9.79±2.49 1:12.78±2.49 | 0.15-0.75 | 0.01 | VelParallel | 0 / 0 | 0.45 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0±2.49 → 1:1.25±2.49 | 0.15-0.75 | 31.18 | VelParallel | 0 / 0 | 0.45 |
| Specs | 14834666396 dot | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 0.34:6.94 1:0 | 0.15-0.75 | 18.71-99.78 | FacingCamera | 0 / 0 | 2.15 |
| Specs | 14834666396 dot | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 0.22:0.53±0.4 1:0 | 0.15-0.45 | 6.24-18.71 | FacingCamera | 0 / 0 | 2.15 |
| Specs | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1.25 1:1.25 | 0.15-0.75 | 18.71-99.78 | VelParallel | 0 / 0 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0±2.49 → 1:1.25±2.49 | 0.15-0.75 | 31.18 | VelParallel | 0 / 0 | 0.45 |

Raw dump: `structure/Gold_Lightning_Ground_Burst.txt` (every property).

Back to [[Hits]]
