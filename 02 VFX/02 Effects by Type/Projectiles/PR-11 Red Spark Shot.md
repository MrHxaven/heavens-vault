---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Tiny cheap red shot: small units, rapid fire.
> - 11 emitters, 137 particles
> - Watched + read 2026-12-09

# PR-11 Red Spark Shot

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Tiny cheap red shot: small units, rapid fire. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Small Quality > **Red Spark Shot** (old name `Projectile`) |
| **Built from** | Part 0.41x0.41x0.41 (Transparency 0, **unanchored**). 1 trail, 10 emitters. |
| **Layers** | 11 emitters, 137 particles per play (EmitCount sum) |
| **Colours** | `ff4242` `ff2a2a` `ff1919` `ff4343` `ff4141` `000000` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A short glowing red bolt with a spiky red-white tip, leaving a red ember trail that lingers about a second. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Red Spark Shot refilm.jpg`):** Small red dot, then a bright white-pink spark with short streaks; loops.

**Video:** `batch3 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-11 Red Spark Shot.jpg`

**How it's built**
- **Unanchored Part:** it falls out of the world in Play. I flew an anchored copy.
- Rate 50–200 on most layers with Drag 5: embers stop fast and hang as the trail.
- Brightness 10–25, with one black (`000000`) streak layer under the red for depth.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 11 | 137 | Trail, 40, 5, 25, 1 ×2, S, 15 ×4 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | `None` | ? | 0 | ff4242 |  | 0.5 | None | FacingCamera | 0 / 1 | 0 |
| 40 | 1084996976 dot | 40 | 0 | ff2a2a | 0:0 0.14:0.09±0.04 1:0 | 1-2 | 0.78-3.9 | FacingCamera | 1 / 10 | 5 |
| 5 | 12878919631 4x4/OneShot flipbook | 5 | 0 | ff1919 | 0:0.38±0.04 → 1:0.58±0.05 | 0.5-1.4 | 0.78-3.9 | FacingCamera | 1 / 10 | 5 |
| 25 | 12878919631 4x4/OneShot flipbook | 25 | 0 | ff2a2a | 0:0 → 1:0.33±0.05 | 0.3-0.7 | 0.78-6.24 | VelParallel | 1 / 10 | 5 |
| 1 | 10238688790 ring | 1 | 0 | ff4343 | 0:0 → 1:1.64±0.08 | 0.4 | 0 | FacingCamera | 1 / 10 | 0 |
| S | 10558425570 crescent | 5 | 0 | ff4141 | 0:0 → 1:1.25±0.28 | 0.3-0.5 | 1 | VelPerpendicular | 1 / 25 | 0 |
| 15 | 10111094276 streak | 15 | 0 | 000000 | 0:0 0.15:0.9±0.62 1:0 | 0.1-0.2 | 7.8-15.6 | VelParallel | 0 / 10 | 5 |
| 15 | 534953301 smoke | 15 | 0 | ff4343 | 0:0.39 1:0.64±0.14 | 1-2 | 0.78-3.12 | FacingCamera | 0 / 10 | 5 |
| 1 | 8663278927 glow | 1 | 0 | ff4343 | 0:0 → 1:1.64±0.08 | 0.4 | 0 | FacingCamera | 1 / 10 | 0 |
| 15 | 10111094276 streak | 15 | 0 | ff2a2a | 0:0 0.15:0.9±0.62 1:0 | 0.1-0.2 | 15.6-23.4 | VelParallel | 0.8 / 10 | 5 |
| 15 | 10111094276 streak | 15 | 0 | ff4343 | 0:0 0.15:0.9±0.62 1:0 | 0.1-0.2 | 15.6-39 | VelParallel | 0.8 / 10 | 5 |

Raw dump: `structure/Red_Spark_Shot.txt` (every property).

Back to [[Projectiles]]
