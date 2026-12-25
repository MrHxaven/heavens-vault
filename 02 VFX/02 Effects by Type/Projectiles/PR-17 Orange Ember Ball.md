---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Orange-red fire ball: Small Quality orbit ball.
> - 7 emitters, 0 particles
> - Watched + read 2026-12-09

# PR-17 Orange Ember Ball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Orange-red fire ball: Small Quality orbit ball. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Small Quality > **Orange Ember Ball** (old name `Trail Pack (part)`) |
| **Built from** | Part 7.17x1x2 with an orbit Script, 2 trails, 5 emitters. |
| **Layers** | 7 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff1100` `ff5e00` `ff4800` `ff0000` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A red-orange fiery cloud with yellow embers and a thin orange streak through it.

**Video:** `batch3 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-17 Orange Ember Ball.jpg`

**How it's built**
- Fire `Fire1` 18923564321 with Acceleration (0,15,0): the flame rises as it trails.
- Two `Specs` layers at speed 15–50 with Drag 15: sparks burst and stop near the ball.
- Same smoke 13712007292 as Magenta Spark Ball.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 7 | 0 | Trail ×2, Specs ×2, Fire1, Smoke ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 18921149454 noise | ? | 0 | ff1100 |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18921149454 noise | ? | 0 | ff4800 |  | 1 | None | FacingCamera | 0 / 1 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs | 15887200134 2x2/Loop@0 dots | ? | 0 | 0:ff5e00 0.44:ff4800 1:ff0000 | 0:1±0.2 → 1:0±0.2 | 0.5-1 | 15-50 | FacingCamera | 0 / 15 | 15 |
| Fire1 | 18923564321 4x4/OneShot flipbook | ? | 0 | 0:ff5e00 0.44:ff4800 1:ff0000 | 0:3 1:3 | 1.6 | 3-8 | FacingCamera | 0 / 10 | 4.5 |
| Specs | 15887200134 2x2/Loop@0 dots | ? | 0 | 0:ff5e00 0.44:ff4800 1:ff0000 | 0:1±0.2 → 1:0±0.2 | 0.5-1 | 15-50 | FacingCamera | 0 / 15 | 15 |
| Smoke | 13712007292 4x4/Loop@5-15 flipbook | ? | 0 | 0:ff5e00 0.44:ff4800 1:ff0000 | 0:0±1.18 → 1:4.72±1.18 | 0.8-1.2 | 2.95-8.86 | FacingCamera | 1 / 1 | 5 |
| Smoke | 13712007292 4x4/Loop@5-15 flipbook | ? | 0 | 0:ff5e00 0.44:ff4800 1:ff0000 | 0:0±1.18 → 1:4.72±1.18 | 0.8-1.2 | 2.95-8.86 | FacingCamera | 1 / 1 | 5 |

Raw dump: `structure/Orange_Ember_Ball.txt` (every property).

Back to [[Projectiles]]
