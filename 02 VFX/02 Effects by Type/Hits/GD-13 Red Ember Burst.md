---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A red-orange spark burst with dark shockwaves.
> - 12 emitters, 161 particles
> - Watched + read 2026-12-10

# GD-13 Red Ember Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A red-orange spark burst with dark shockwaves. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Assets.Meshes.Effects.Red Ember Burst` (was `Hit3`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Hit3 (1 x 1 x 1). 12 emitters. |
| **Layers** | 12 emitters, 161 particles per play (EmitCount sum) |
| **Colours** | `fc6e08` `fb0007` `fb4908` `270b01` `000000` `550000` `c60508` `ff4f14` `43030a` `ff480b` `ff140c` `610033` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a round red burst of sparks; gone by ~0.7 s.

**Video:** `videos/batch22.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0087 angles.jpg`

**How it's built**
- `Shockwave` orange and black, `Shockwave360` black, `Main Fire`, `Line` 25.

**Worth reusing**
- Black shockwave behind an orange one.

ChatGPT check: the gallery called it an "explosion". A hit burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 12 | 161 | Rays2 ×2, Shockwave ×2, Shockwave360, Fire Burst, Line, Main Fire, Ring, Smoke, Ground Shards, Rocks |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Rays2 | 8708881616 streak | 15 | 0 | 0:fc6e08 1:fb0007 | 0:3±1 → 1:12±1 | 0.15-0.25 | 10 | VelParallel | 0.15 / 4 | 1 |
| Shockwave | 9281308716 ring | 4 | 0 | 0:fb4908 0.38:270b01 1:000000 | 0:8±1 → 1:25±1 | 0.2-0.35 | 0.41 | VelParallel | 0 / 4 | 3 |
| Shockwave | 9802270863 burst | 4 | 0 | 000000 | 0:4±1 → 1:30±1 | 0.15 | 0.45 | VelParallel | 0.45 / 2 | 0 |
| Shockwave360 | 9802269879 crescent | 5 | 0 | 000000 | 0:8±1 → 1:19±1 | 0.15-0.25 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Fire Burst | 9688790351 smoke | 0 | 0 | 0:550000 0.39:c60508 1:000000 | 0:8±1 → 1:15±1 | 0.4-0.55 | 50-90 | FacingCamera | 0.25 / 10 | 3 |
| Line | 9685043954 shape | 25 | 0 | 0:ff4f14 0.46:43030a 1:000000 | 0:2.04±0.5 → 1:0 | 0.5-0.7 | 30-60 | VelParallel | 0.45 / 10 | 0 |
| Main Fire | 9448614737 burst | 15 | 0 | 0:ff480b 1:ff140c | 0:4.5±1.36 1:10.8 | 0.25-0.35 | 30-70 | FacingCamera | 0.5 / 10 | 5 |
| Ring | 9448614737 burst | 12 | 0 | 0:610033 0.68:850042 1:b90004 | 0:4±1 → 1:12±1 | 0.4-0.6 | 50-70 | FacingCamera | 0 / 0.75 | 5 |
| Smoke | 9688769295 smoke | 15 | 0 | 0:848484 0.37:0b0b0b 1:000000 | 0:2.78±2.78 1:9.55 | 0.8-1.25 | 23.16-81.07 | FacingCamera | 0.1 / 5 | 5 |
| Ground Shards | 9685043954 shape | 5 | 0 | 000000 | 0:1.2 → 1:2.4 | 0.2-0.35 | 54-96 | VelParallel | 0 / 1 | 3 |
| Rays2 | 8708881616 streak | 36 | 0 | 0:fc6e08 1:fb0007 | 0:6.75±0.27 → 1:12.15±0.27 | 0.2-0.3 | 80 | VelParallel | 0.2 / 4 | 1 |
| Rocks | 8402270315 debris | 25 | 0 | 0:ffffff 1:000000 | 0:1.06±0.67 1:0 | 0.75-1 | 76.93-115.39 | FacingCamera | 0 / 1 | 3 |

Raw dump: `structure/Red_Ember_Burst.txt` (every property).

Back to [[Hits]]
