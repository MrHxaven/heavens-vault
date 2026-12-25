---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Blue spark ball: Small Quality orbit ball.
> - 4 emitters, 40 particles
> - Watched + read 2026-12-09

# PR-15 Blue Spark Ball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Blue spark ball: Small Quality orbit ball. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Small Quality > **Blue Spark Ball** (old name `Trail Pack (part)`) |
| **Built from** | Part 7.17x1x2 with an orbit Script, 2 trails, 2 emitters. |
| **Layers** | 4 emitters, 40 particles per play (EmitCount sum) |
| **Colours** | `ff0000` `0011ff` `d792ff` `182fff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A bright blue-white ball with a thin blue-violet spark tail. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Spark Ball refilm.jpg`):** Steady glowing pale-blue ball with a soft edge; loops on.

**Video:** `batch4 trails and meteors.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-15 Blue Spark Ball.jpg`

**How it's built**
- **The same build as Gold Rainbow Ball** (same textures 18919770734 / 18919902168 / 18919601682), recoloured blue. Proof that one ball recipe covers several colours.
- One trail is red `ff0000` and one blue `182fff`; only the blue one showed clearly.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 4 | 40 | Trail ×2, Spec1 ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 18919601682 pattern | ? | 0 | ff0000 |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18919601682 pattern | ? | 0 | 182fff |  | 1 | None | FacingCamera | 0 / 1 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Spec1 | 18919770734 4x4/Loop@16 flipbook | 20 | 0 | 0011ff | 0:1.81±0.43 → 1:0 | 0.9 | 2-5 | FacingCamera | 1 / 8 | 6 |
| Spec1 | 18919902168 flare | 20 | 0 | d792ff | 0:0.43±0.43 → 1:0 | 0.4-1.5 | 2-5 | FacingCamera | 1 / 10 | 6 |

Raw dump: `structure/Blue_Spark_Ball.txt` (every property).

Back to [[Projectiles]]
