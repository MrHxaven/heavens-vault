---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Light, fast multi-dart shot (3 blue darts with mist).
> - 6 emitters, 0 particles
> - Watched + read 2026-12-09

# PR-09 Blue Triple Darts

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Light, fast multi-dart shot (3 blue darts with mist). |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Blue Triple Darts** (old name `erm`) |
| **Built from** | Part 2.46x1.3x8.43. 1 trail, 5 emitters. |
| **Layers** | 6 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `6ea6ff` `626aff` `122246` `407cff` `5574ff` `c2cdff` `6272ff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** Three thin blue-white darts in a line, the front one with an arrowhead, inside soft grey-blue mist that is left behind. The darts flicker and stretch. Blue, white, grey mist. Gone about 0.3 s after it stops.

**Video:** `batch3 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-09 Blue Triple Darts.jpg`

**How it's built**
- 4 of 5 emitters are VelocityParallel: the darts are stretched particles, not meshes.
- None is locked, so the mist stays where it was made and becomes the trail.
- No EmitCount anywhere: it has no impact of its own.

**Worth reusing**
- Unlocked mist particles become the trail by themselves; no Trail object is needed.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 6 | 0 | FingerHit ×3, NeonFingerHit, Trail, ParticleEmitter |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| FingerHit | 14080708584 shape | ? | 0 | 6ea6ff | 0:0 → 1:0 | 0.06-0.12 | 30 | VelParallel | 0.45 / 1.5 | 15 |
| NeonFingerHit | 14080708584 shape | ? | 0 | 626aff | 0:0 → 1:0 | 0.06-0.12 | 3 | VelParallel | -0.5 / 2.66 | 15 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | `None` | ? | 0 | 0:122246 1:407cff |  | 0.1 | None | FacingCamera | 0 / 1 | 0 |
| FingerHit | 14624393514 streak | ? | 0 | 5574ff | 0:0 → 1:0 | 0.1-0.2 | 6-90 | VelParallel | 0.2 / 2.84 | 15 |
| ParticleEmitter | 14342590765 4x4/OneShot flipbook | ? | 0 | c2cdff | 0:0.54±0.41 → 1:5.58±0.94 | 0.15-0.3 | 6-180 | FacingCamera | 0 / 2.84 | 12 |
| FingerHit | 14624393514 streak | ? | 0 | 6272ff | 0:0 → 1:0 | 0.06-0.12 | 6-90 | VelParallel | 0.4 / 5.34 | 15 |

Raw dump: `structure/Blue_Triple_Darts.txt` (every property).

Back to [[Projectiles]]
