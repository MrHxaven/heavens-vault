---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Magenta-white energy ball: Small Quality orbit ball.
> - 18 emitters, 0 particles
> - Watched + read 2026-12-09

# PR-14 Magenta Spark Ball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Magenta-white energy ball: Small Quality orbit ball. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Small Quality > **Magenta Spark Ball** (old name `Trail Pack (part)`) |
| **Built from** | Part 3.54x1x2 with an orbit Script, 5 trails, 13 emitters. |
| **Layers** | 18 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `cb77ff` `3d047f` `f8ddff` `a74ef3` `310882` `d631ff` `761b8d` `c123ff` `fb83ff` `d52eff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A white-hot ball with magenta flames and purple smoke streaming behind.

**Video:** `batch4 trails and meteors.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-14 Magenta Spark Ball.jpg`

**How it's built**
- **Colour ramps white → violet → deep purple** (`ffffff` → `cb77ff` → `3d047f`) inside each fire layer, so the flames cool as they age.
- Glow and flare layers (13712004045, 13711999895, 14128174572, 13887205600) live on a child attachment `0`, locked, life 0.1–0.3: a flickering core.

**Worth reusing**
- Ramp each fire layer's colour white → violet → deep purple so the flames cool as they trail.
- A locked, short-lived (0.1–0.3 s) glow + flare stack on the core flickers like a live energy source.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 18 | 0 | Fire2 ×2, Specs ×2, Trail ×5, Fire1 ×2, Smoke ×2, Glow1, Flare1, Glow, Flare2 ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire2 | 15719960552 4x4/OneShot flipbook | ? | 0 | 0:ffffff 0.22:cb77ff 1:3d047f | 0:0±0.5 → 1:3±0.5 | 0.25-0.75 | 3-8 | FacingCamera | 0 / 8 | 4.5 |
| Specs | 15887200134 2x2/Loop@0 dots | ? | 0 | 0:f8ddff 0.19:a74ef3 1:310882 | 0:1±0.2 → 1:0±0.2 | 0.5-1 | 15-50 | FacingCamera | 0 / 15 | 15 |
| Trail | 18227878318 gradient | ? | 0 | d631ff |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18568378162 shape | ? | 0 | 761b8d |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Fire1 | 15719960552 4x4/OneShot flipbook | ? | 0 | 0:ffffff 0.22:cb77ff 1:3d047f | 0:0±0.5 → 1:3±0.5 | 0.25-0.75 | 3-8 | FacingCamera | 0 / 8 | 4.5 |
| Smoke | 13712007292 4x4/Loop@5-15 flipbook | ? | 0 | c123ff | 0:0±1.18 → 1:4.72±1.18 | 0.8-1.2 | 2.95-8.86 | FacingCamera | 1 / 1 | 5 |
| Trail | 18568378162 shape | ? | 0 | 761b8d |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Fire1 | 15719960552 4x4/OneShot flipbook | ? | 0 | 0:ffffff 0.22:cb77ff 1:3d047f | 0:0±0.5 → 1:3±0.5 | 0.25-0.75 | 3-8 | FacingCamera | 0 / 8 | 4.5 |
| Smoke | 13712007292 4x4/Loop@5-15 flipbook | ? | 0 | c123ff | 0:0±1.18 → 1:4.72±1.18 | 0.8-1.2 | 2.95-8.86 | FacingCamera | 1 / 1 | 5 |
| Trail | 18568378162 shape | ? | 0 | 761b8d |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Fire2 | 15719960552 4x4/OneShot flipbook | ? | 0 | 0:ffffff 0.22:cb77ff 1:3d047f | 0:0±0.5 → 1:3±0.5 | 0.25-0.75 | 3-8 | FacingCamera | 0 / 8 | 4.5 |
| Specs | 15887200134 2x2/Loop@0 dots | ? | 0 | 0:f8ddff 0.19:a74ef3 1:310882 | 0:1±0.2 → 1:0±0.2 | 0.5-1 | 15-50 | FacingCamera | 0 / 15 | 15 |
| Trail | 18227822694 streak | ? | 0 | d631ff |  | 1 | None | FacingCamera | 0 / 1 | 0 |

**Attachment > 0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow1 | 13712004045 glow | ? | 0 | fb83ff | 0:4.83 → 1:0 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| Flare1 | 13711999895 star | ? | 0 | d52eff | 0:7.78±1.3 → 1:7.78±1.3 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| Glow | 13712004045 glow | ? | 0 | d52eff | 0:4.39±0.73 → 1:4.39±0.73 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| Flare2 | 14128174572 streak | ? | 0 | d52eff | 0:6.05±1.01 → 1:6.05±1.01 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| Flare2 | 13887205600 glow | ? | 0 | d52eff | 0:6.05±1.01 → 1:6.05±1.01 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Magenta_Spark_Ball.txt` (every property).

Back to [[Projectiles]]
