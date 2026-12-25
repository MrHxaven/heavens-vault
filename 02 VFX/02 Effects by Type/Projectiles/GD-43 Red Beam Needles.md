---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Red beam needles. Owner: "more of a projectile."
> - 9 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-43 Red Beam Needles

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Red beam needles. Owner: "more of a projectile." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Textures.Textures i recommend!.Examples.Red Beam Needles` (was `Thingies`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Thingies (1 x 1 x 1). 3 emitters, 6 beams. |
| **Layers** | 9 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff0004` `c80000` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.4 s a small red needle grows to ~1.6 s.

**Video:** `videos/batch37.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0224 angles.jpg`

**How it's built**
- 3 emitters at -1, 6 beams.

**Worth reusing**
- Red beam needle.

ChatGPT check: the gallery called it a "debuff". Owner: a projectile.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 0 | ParticleEmitter ×3, Beam ×6 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 14590086212 sparkle | ? | 0 | ff0004 | 0:1.3 1:1.3 | 1.01 | 0 | FacingCamera | -1 / 3 | 0 |
| ParticleEmitter | 3052949762 flare | ? | 0 | ff0004 | 0:1.5 1:1.5 | 2.01 | 0 | FacingCamera | -1 / 2 | 0 |
| ParticleEmitter | 7648565918 smoke | ? | 0 | ff0004 | 0:0 0.47:2.94 1:5.13±1.38 | 0.8-1.2 | 15 | FacingCamera | 0 / 1 | 0 |

**Attachment > BEAMS**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 11829306338 streak | ? | 0 | c80000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 14050906710 texture | ? | 0 | ff0004 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 12191903502 smoke | ? | 0 | ff0004 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 12191903502 smoke | ? | 0 | ff0004 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 6091474388 texture | ? | 0 | ff0004 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 10528782340 texture | ? | 0 | ff0004 |  | None | None | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Red_Beam_Needles.txt` (every property).

Back to [[Projectiles]]
