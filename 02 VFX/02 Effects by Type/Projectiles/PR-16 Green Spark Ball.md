---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Green spark ball: Small Quality orbit ball.
> - 9 emitters, 0 particles
> - Watched + read 2026-12-09

# PR-16 Green Spark Ball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Green spark ball: Small Quality orbit ball. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Small Quality > **Green Spark Ball** (old name `Trail Pack (part)`) |
| **Built from** | Part 7.17x1x2 with an orbit Script, 2 trails, 7 emitters. |
| **Layers** | 9 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `25ff25` `10ff18` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A green glowing ball with a short green spark tail.

**Video:** `batch3 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-16 Green Spark Ball.jpg`

**How it's built**
- One green `10ff18` on all 7 emitters. `C1` flipbook 16006613845 at size 4.05, twice (one LightEmission 0, one 1), for a solid core with a glow over it.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 0 | Trail ×2, C1 ×2, colorme, Fire ×3, 7 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 18919601682 pattern | ? | 0 | 25ff25 |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 12251459424 smoke | ? | 0 | 25ff25 |  | 1 | None | FacingCamera | 0 / 1 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| C1 | 16006613845 4x4/OneShot flipbook | ? | 0 | 10ff18 | 0:4.05 1:4.05 | 1.25 | 0.07 | VelParallel | 0 / 0 | 0 |
| colorme | 11755027734 glow | ? | 0 | 10ff18 | 0:0 0.5:0.28±0.04 0.9:0 1:0 | 1.25 | 3.57-10.72 | VelParallel | 1 / 25 | 5 |
| Fire | 15634556419 4x4/OneShot flipbook | ? | 0 | 10ff18 | 0:1.65 → 1:0.54±0.54 | 1.25 | 0 | FacingCamera | 1 / 10 | 0 |
| 7 | 12738486019 ring | ? | 0 | 10ff18 | 0:0.25±0.14 → 1:2.59±0.73 | 1.25 | 0 | FacingCamera | 1 / 10 | 0 |
| Fire | 15634556419 4x4/OneShot flipbook | ? | 0 | 10ff18 | 0:1.65 → 1:0.54±0.54 | 1.25 | 0 | FacingCamera | 1 / 10 | 0 |
| C1 | 16006613845 4x4/OneShot flipbook | ? | 0 | 10ff18 | 0:4.05 1:4.05 | 1.25 | 0.07 | VelParallel | 1 / 10 | 0 |
| Fire | 15634556419 4x4/OneShot flipbook | ? | 0 | 10ff18 | 0:1.6 → 1:0.52±0.52 | 1.25 | 0 | FacingCamera | 0 / 0 | 0 |

Raw dump: `structure/Green_Spark_Ball.txt` (every property).

Back to [[Projectiles]]
