---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Grey smoke ball: a dull or shadow shot.
> - 3 emitters, 10 particles
> - Watched + read 2026-12-09

# PR-18 Grey Smoke Ball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Grey smoke ball: a dull or shadow shot. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Small Quality > **Grey Smoke Ball** (old name `Trail Pack (part)`) |
| **Built from** | Part 9x1x2 with an orbit Script, 2 trails, 1 emitter. |
| **Layers** | 3 emitters, 10 particles per play (EmitCount sum) |
| **Colours** | `000000` `959595` `f4f4f4` `ffffff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** Puffy grey-white smoke with a black smoke head and a thin white streak behind. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Grey Smoke Ball refilm.jpg`):** Grey-and-black cartoon smoke ball, churning in place.

**Video:** `batch4 trails and meteors.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-18 Grey Smoke Ball.jpg`

**How it's built**
- **One emitter + 2 trails.** `Smoke1` 16669188960 (4x4 flipbook) ramps black → grey → white over its life.
- A black trail and a white trail side by side.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 2 | 0 | Trail ×2 |
| 0.10 | 1 | 10 | Smoke1 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 18734775448 noise | ? | 0 | 000000 |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18734793824 shape | ? | 0 | ffffff |  | 1 | None | FacingCamera | 0 / 1 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Smoke1 | 16669188960 4x4/OneShot flipbook | 10 | 0.1 | 0:000000 0.5:959595 1:f4f4f4 | 0:4 1:4 | 0.8 | 0 | FacingCamera | 0.1 / 4.43 | 0 |

Raw dump: `structure/Grey_Smoke_Ball.txt` (every property).

Back to [[Projectiles]]
