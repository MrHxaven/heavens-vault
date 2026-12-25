---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Bright yellow ball with a rainbow tail: Small Quality orbit ball 2.
> - 4 emitters, 40 particles
> - Watched + read 2026-12-09

# PR-13 Gold Rainbow Ball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Bright yellow ball with a rainbow tail: Small Quality orbit ball 2. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Small Quality > **Gold Rainbow Ball** (old name `Trail Pack (part)`) |
| **Built from** | Part 7.17x1x2 with an orbit Script, 2 trails, 2 emitters. |
| **Layers** | 4 emitters, 40 particles per play (EmitCount sum) |
| **Colours** | `d792ff` `ff0000` `ff6500` `ff5e00` `ffcc00` `26ff00` `154cff` `aa55ff` `ff5500` `ffb300` `00ff08` `1842ff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A glowing yellow-white ball with a thin rainbow spark tail (purple, blue, green, white at the end). **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Gold Rainbow Ball refilm.jpg`):** Big soft yellow-white glowing ball; a pink star outline flickers at the start (from above).

**Video:** `batch3 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-13 Gold Rainbow Ball.jpg`

**How it's built**
- **Only 2 emitters + 2 trails.** The rainbow comes from the trail and flipbook **ColorSequences** (red → orange → yellow → green → blue → violet), not from many layers.
- A 4x4 looping flipbook `Spec1` with the rainbow sequence, Brightness 10.

**Worth reusing**
- Get a rainbow from one layer's ColorSequence instead of one layer per colour.
- One small ball recipe (2 emitters + 2 trails) recolours into a whole set (Gold Rainbow Ball, Blue Spark Ball).

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 4 | 40 | Spec1 ×2, Trail ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Spec1 | 18919902168 flare | 20 | 0 | d792ff | 0:0.43±0.43 → 1:0 | 0.4-1.5 | 2-5 | FacingCamera | 1 / 15 | 6 |
| Spec1 | 18919770734 4x4/Loop@16 flipbook | 20 | 0 | 0:ff0000 0.24:ff6500 0.3:ff5e0 | 0:1.81±0.43 → 1:0 | 0.9 | 2-5 | FacingCamera | 1 / 10 | 6 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 18919601682 pattern | ? | 0 | 0:ff0000 0.2:ff5500 0.42:ffb30 |  | 1 | None | FacingCamera | 0 / 1 | 0 |
| Trail | 18919601682 pattern | ? | 0 | 0:ff0000 0.23:ff5e00 0.39:ffb3 |  | 1 | None | FacingCamera | 0 / 1 | 0 |

Raw dump: `structure/Gold_Rainbow_Ball.txt` (every property).

Back to [[Projectiles]]
