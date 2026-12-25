---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A blue water pop.
> - 6 emitters, 6 particles
> - Watched + read 2026-12-10

# GD-56 Blue Water Pop

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A blue water pop. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.water prison.Blue Water Pop` (was `end expo`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part end expo (1.09 x 1 x 0.15). 6 emitters. |
| **Layers** | 6 emitters, 6 particles per play (EmitCount sum) |
| **Colours** | `376cff` `0f2794` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a blue water ring; gone by ~0.7 s.

**Video:** `videos/batch43.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0379 angles.jpg`

**How it's built**
- 6 emitters, a PointLight.

**Worth reusing**
- A water pop.

ChatGPT check: the gallery called it a "projectile". A pop.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 6 | 6 | ParticleEmitter ×2, water, water wave, impact, B |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 11891936366 dust | 1 | 0 | 376cff | 0:0 1:5.19±2.73 | 0.3-0.6 | 0 | FacingCamera | 1 / 25 | 9 |
| water | 14261754295 8x8/OneShot flipbook | 1 | 0 | 376cff | 0:3.44 1:10 | 0.3-0.6 | 0 | FacingCamera | 0 / 20 | 0 |
| water wave | 13992197350 4x4/OneShot flipbook | 1 | 0 | 376cff | 0:2.94 1:10 | 0.3-0.6 | 0 | FacingCamera | 0 / 20 | 0 |
| impact | 13417032203 streak | 1 | 0 | 376cff | 0:9.76 → 1:0 | 0.3-0.6 | 0 | VelPerpendicular | 1 / 4 | 0 |
| ParticleEmitter | 15814918201 4x4/OneShot flipbook | 1 | 0 | 376cff | 0:0 1:10 | 0.3-0.6 | 0 | FacingCamera | 0 / 10 | 10 |
| B | 15056626828 2x2/OneShot flipbook | 1 | 0 | 0f2794 | 0:0.52 1:0 | 0.3-0.6 | 55.04-78.62 | FacingCamera | 1 / 40 | 20 |

Raw dump: `structure/Blue_Water_Pop.txt` (every property).

Back to [[Hits]]
