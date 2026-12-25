---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A red hit with spikes shooting up.
> - 10 emitters, 125 particles
> - Watched + read 2026-12-10

# GD-12 Red Spike Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A red hit with spikes shooting up. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Assets.Meshes.Effects.Red Spike Hit` (was `Hit2`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Hit2 (23.69 x 0.4 x 2.8). 10 emitters. |
| **Layers** | 10 emitters, 125 particles per play (EmitCount sum) |
| **Colours** | `fc4d33` `000000` `ff4f14` `fc5b08` `43030a` `240205` `ff480b` `ff140c` `ffffff` `1a000e` `fb6032` `a3000f` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s red spikes burst upward and out; gone by ~0.7 s.

**Video:** `videos/batch21.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0086 angles.jpg`

**How it's built**
- `Embed` stretched `fc4d33` 9 high, `BlackRay`, `Ground Shards` black, `Rocks`.

**Worth reusing**
- Stretched upward `Embed` streaks for a spiky hit.

ChatGPT check: the gallery called it an "impact / hit spark". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 10 | 125 | Embed, Ground Shards, Fire Burst, Line, Main Fire, Rocks, BlackRay, Rays2 ×3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Embed | 8030760338 dot | 25 | 0 | fc4d33 | 0:0 0.12:9.19±0.81 1:0 | 0.2-1 | 10-50 | VelParallel | 0.25 / 3 | 1 |
| Ground Shards | 8030760338 dot | 5 | 0 | 000000 | 0:0 → 1:0 | 0.25-0.4 | 40-70 | VelParallel | 0 / 3 | 0 |
| Fire Burst | 9165496243 4x4/OneShot flipbook | 50 | 0 | 000000 | 0:1.04 → 1:7.3±0.35 | 0.4-0.7 | 20-30 | FacingCamera | 0 / 0 | 3 |
| Line | 9685043954 shape | 10 | 0 | 0:ff4f14 0.11:fc5b08 0.3:43030 | 0:0.46±0.41 → 1:0 | 0.3-0.6 | 30-60 | VelParallel | 0.45 / 10 | 2 |
| Main Fire | 9448614737 burst | 1 | 0 | 0:ff480b 1:ff140c | 0:1±1 → 1:5±2 | 0.25-0.5 | 20-40 | FacingCamera | 0.5 / 10 | 0.25 |
| Rocks | 8402270315 debris | 10 | 0 | 0:ffffff 1:000000 | 0:0.88±0.56 1:0 | 0.75-1 | 100-150 | FacingCamera | 0 / 1 | 5 |
| BlackRay | 8708881616 streak | 12 | 0 | 1a000e | 0:6 → 1:15 | 0.2 | -15-15 | VelParallel | 0 / 1 | 1 |
| Rays2 | 8708881616 streak | 4 | 0 | fb6032 | 0:3.24 → 1:9.72 | 0.1 | 0.81 | VelParallel | 0.3 / 2 | 0 |
| Rays2 | 8708881616 streak | 4 | 0 | fb6032 | 0:3.24 → 1:9.72 | 0.1 | 0.81 | VelPerpendicular | 1 / 2 | 0 |
| Rays2 | 8708881616 streak | 4 | 0 | a3000f | 0:6.48 → 1:9.72 | 0.15 | 0.81 | VelParallel | 0 / 1 | 3 |

Raw dump: `structure/Red_Spike_Hit.txt` (every property).

Back to [[Hits]]
