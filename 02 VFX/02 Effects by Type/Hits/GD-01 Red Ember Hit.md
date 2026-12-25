---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A small red-orange fire hit with rays, rocks and smoke.
> - 9 emitters, 267 particles
> - Watched + read 2026-12-10

# GD-01 Red Ember Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A small red-orange fire hit with rays, rocks and smoke. |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.Effects.Red Ember Hit` (was `Hit1`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Hit1 (1.6 x 1.4 x 16). 9 emitters. |
| **Layers** | 9 emitters, 267 particles per play (EmitCount sum) |
| **Colours** | `fc6e08` `fb0007` `ffffff` `000000` `ff4f14` `43030a` `550000` `c60508` `ff480b` `ff140c` `353535` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a red cloud of fire bits bursts; gone by ~0.7 s.

**Video:** `videos/batch16.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0011 angles.jpg`

**How it's built**
- 9 emitters: `Rays2` ×2, `Rocks` 18, `Embed` black, `Line`, `Fire Burst` 4x4 50, `Main Fire`, `Explosion Smoke` 80 grey.

**Worth reusing**
- A compact fire hit template (9 layers).

ChatGPT check: the gallery called it an "impact / hit spark". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 267 | Rays2 ×2, Rocks, Embed, Line, Fire Burst, Main Fire, Explosion Smoke, Ground Shards |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Rays2 | 8708881616 streak | 25 | 0 | 0:fc6e08 1:fb0007 | 0:4±1 → 1:8±1 | 0.15-0.25 | 24 | VelParallel | 0.2 / 4 | 1 |
| Rocks | 8402270315 debris | 18 | 0 | 0:ffffff 1:000000 | 0:0.81±0.4 1:0 | 0.75-1 | 64.11-96.16 | FacingCamera | 0 / 1 | 3 |
| Main Fire | 9448614737 burst | 12 | 0 | 0:ff480b 1:ff140c | 0:4.17±1.26 1:10 | 0.15-0.3 | 25 | FacingCamera | 0.5 / 10 | 5 |
| Explosion Smoke | 8731728937 4x4/OneShot flipbook | 80 | 0 | 353535 | 0:0.7±0.7 → 1:5.27±0.7 | 0.7-1 | 5-35 | FacingCamera | 0 / 1 | 4 |

**mid**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Embed | 8030760338 dot | 25 | 0 | 000000 | 0:0.91 0.36:2.83±1.38 1:0 | 0.5-1 | 30-75 | VelParallel | 0.4 / 2 | 4 |
| Line | 9685043954 shape | 10 | 0 | 0:ff4f14 0.46:43030a 1:000000 | 0:1.7±0.41 → 1:0 | 0.2-0.7 | 13.49-67.44 | VelParallel | 0.45 / 10 | 0 |
| Fire Burst | 9165496243 4x4/OneShot flipbook | 50 | 0 | 0:550000 0.39:c60508 1:000000 | 0:1.04 → 1:8.64±1.78 | 0.4-0.55 | 33.72-67.44 | FacingCamera | 0 / 10 | 3 |
| Rays2 | 8708881616 streak | 12 | 0 | 0:fc6e08 1:fb0007 | 0:5.63±0.22 → 1:10.13±0.22 | 0.2-0.3 | 50 | VelParallel | 0.2 / 4 | 1 |
| Ground Shards | 9685043954 shape | 35 | 0 | 000000 | 0:1 → 1:2 | 0.2-0.35 | 45-80 | VelParallel | 0 / 1 | 3 |

Raw dump: `structure/Red_Ember_Hit.txt` (every property).

Back to [[Hits]]
