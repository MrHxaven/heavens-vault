---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Thin fast laser bolt.
> - 5 emitters, 0 particles
> - Watched + read 2026-12-09

# PR-06 Pink Pierce Bolt

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Thin fast laser bolt. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Pink Pierce Bolt** (old name `Pierce`) |
| **Built from** | Part 2x2x2. 2 beams, 3 emitters. |
| **Layers** | 5 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff6c6e` `ff070b` `e7ff13` `ff3d40` `774aff` `e8c8db` `c20cc2` `04ea00` `d83dff` `4a1dff` `ff0004` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A white-pink laser bolt with pink/red ribbon swirls and confetti-like spark bits. It ends in scattered sparks.

**Video:** `batch2 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-06 Pink Pierce Bolt.jpg`

**How it's built**
- **The smallest detailed one: 2 beams + 3 emitters.** The beams make the bolt; the 3 emitters are VelocityParallel streaks and sparks.
- Shows how little a fast projectile needs: the eye only catches the shape and the colour while it moves.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 5 | 0 | Stars, Lines, Orbs, Teared_Reality, Steam |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**FX**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Stars | 7216848960 flare | ? | 0 | 0:ff6c6e 0.16:ff070b 0.21:e7ff | 0:1±0.26 1:0 | 0.15-0.95 | 1-50 | VelParallel | 1 / 15 | 0 |
| Lines | 1315202524 streak | ? | 0 | 0:ff6c6e 0.16:ff070b 0.21:e7ff | 0:1±0.26 1:0 | 0.15-0.95 | 1-50 | VelParallel | 1 / 15 | 0 |
| Orbs | 15472703101 dot | ? | 0 | 0:ff6c6e 0.16:ff070b 0.21:e7ff | 0:0 → 1:0 | 0.15-0.95 | 1-50 | VelParallel | 1 / 15 | 0 |

**End**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Teared_Reality | 15956229829 smoke | ? | 0 | 0:d83dff 0.33:4a1dff 0.69:ff00 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Steam | 15939602461 smoke | ? | 0 | 0:d83dff 0.33:4a1dff 0.69:ff00 |  | None | None | FacingCamera | 0 / 1 | 0 |

Raw dump: `structure/Pink_Pierce_Bolt.txt` (every property).

Back to [[Projectiles]]
