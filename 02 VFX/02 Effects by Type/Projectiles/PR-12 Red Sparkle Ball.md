---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Red ball of sparkles and fire: Small Quality orbit ball 1.
> - 20 emitters, 84 particles
> - Watched + read 2026-12-09

# PR-12 Red Sparkle Ball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Red ball of sparkles and fire: Small Quality orbit ball 1. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Small Quality > **Red Sparkle Ball** (old name `Trail Pack (part)`) |
| **Built from** | Part 3.92x1.11x2.21 with an orbit Script, 5 trails, 15 emitters. |
| **Layers** | 20 emitters, 84 particles per play (EmitCount sum) |
| **Colours** | `ff2f2f` `ff2525` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A loose red cloud of glowing sparkles and puffs, white in the middle. The busiest of the balls. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Red Sparkle Ball refilm.jpg`):** Red sparkly cluster with little red sparks drifting off; loops.

**Video:** `batch3 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-12 Red Sparkle Ball.jpg`

**How it's built**
- The **Trail Pack** was a set of balls, each a Part with an orbit script (radius 15, speed 3). The owner unpacked it into separate Parts.
- 15 emitters including flipbook fire, `stars` (speed up to 490 with Drag 57: shoot out and stop) and two `Orbs` layers.
- Every layer is the same red `ff2525`: one colour, lots of textures.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 20 | 84 | Trail ×5, specs1, centrefire, fire2, flare, fire1, smoke, specs2, sparks1, stars ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 18227878318 gradient | ? | 0 | ff2f2f |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18568378162 shape | ? | 0 | ff2f2f |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18568378162 shape | ? | 0 | ff2f2f |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18568378162 shape | ? | 0 | ff2f2f |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18227822694 streak | ? | 0 | ff2f2f |  | 1 | None | FacingCamera | 0 / 1 | 0 |

**BALL**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| specs1 | 16511071584 8x8/OneShot flipbook | 1 | 0 | ff2525 | 0:0 → 1:1.05±1.05 | 1.25 | 10.45 | FacingCamera | 0 / 30 | 10 |
| centrefire | 97922883255649 8x8/OneShot flipbook | 1 | 0 | ff2525 | 0:0 → 1:1.05±1.05 | 1.25 | 0-10.45 | FacingCamera | 1 / 4 | 5 |
| fire2 | 16504098653 4x4/OneShot flipbook | 1 | 0 | ff2525 | 0:0 → 1:1.05±1.05 | 1.25 | 0-10.45 | FacingCamera | 0.5 / 5 | 5 |
| flare | 13189667061 4x4/OneShot flipbook | 1 | 0 | ff2525 | 0:0 → 1:14.63±4.18 | 1.25 | 0 | FacingCamera | 0 / 5 | 0 |
| fire1 | 16843373901 4x4/OneShot flipbook | 1 | 0 | ff2525 | 0:0 → 1:1.05±1.05 | 1.25 | 0-10.45 | FacingCamera | 0.5 / 5 | 5 |
| smoke | 18326864825 4x4/OneShot flipbook | 1 | 0 | ff2525 | 0:0 → 1:2.09±1.05 | 1.25 | 10.45 | FacingCamera | 0 / 1 | 5 |
| specs2 | 16511071584 8x8/OneShot flipbook | 1 | 0 | ff2525 | 0:0 → 1:3.14±3.14 | 1.25 | 10.45 | FacingCamera | 0 / 0 | 10 |
| sparks1 | 110017652984281 4x4/OneShot flipbook | 1 | 0 | ff2525 | 0:0 → 1:1.67±1.67 | 1.25 | 0 | VelPerpendicular | 0.5 / 5 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| stars | 17062454564 flare | 0.7 | 0 | ff2525 | 0:0 → 1:0 | 1.25 | 0-489.84 | FacingCamera | 2 / 35 | 56.76 |
| -_fire_00000 | 118323587821210 8x8/OneShot flipbook | 7 | 0 | ff2525 | 0:0 0.36:5.84±5.84 1:0 | 1.25 | 0.42 | VelParallel | 0 / 25 | 2 |
| Orbs | 13968782648 dot | 25 | 0 | ff2525 | 0:0.21±0.21 1:0±0 | 1.25 | -89.54-89.54 | FacingCamera | 1 / 25 | 3 |
| 13521398126_2 | 118323587821210 8x8/OneShot flipbook | 5 | 0 | ff2525 | 0:0 0.36:2.47±2.47 1:0 | 1.25 | 52.26 | VelParallel | 0 / 25 | 8 |
| Orbs | 13968782648 dot | 25 | 0 | ff2525 | 0:0.21±0.21 1:0±0 | 1.25 | -89.54-89.54 | FacingCamera | 1 / 25 | 3 |
| Smoke | 8120749500 smoke | 4 | 0 | ff2525 | 0:4.7 → 1:19.47±1.44 | 1.25 | 16.72 | FacingCameraWorldUp | 0 / 5 | 3 |
| 1 (1) | 118323587821210 8x8/OneShot flipbook | 10 | 0 | ff2525 | 0:0 0.36:2.47±2.47 1:0 | 1.25 | 10.45 | VelParallel | 0 / 10 | 0 |

Raw dump: `structure/Red_Sparkle_Ball.txt` (every property).

Back to [[Projectiles]]
