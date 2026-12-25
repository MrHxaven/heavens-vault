---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Falling glowing ice ball: a cold meteor.
> - 8 emitters, 30 particles
> - Watched + read 2026-12-09

# PR-20 Ice Glow Meteor

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Falling glowing ice ball: a cold meteor. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Meteor > **Ice Glow Meteor** (old name `Metor`) |
| **Built from** | Model with a Sphere part (SpecialMesh 14878629867 + Decal). 8 emitters, all off. |
| **Layers** | 8 emitters, 30 particles per play (EmitCount sum) |
| **Colours** | `3358ff` `75a1ff` `69b2ff` `ffffff` `75b8ff` `619eff` `5aa1ff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A glowing white-blue rock ball falls with blue swirl rings and cyan shards around it, blue smoke wisps above. Turning the emitters on gives the swirl; emitting once gives only a quick ring.

**Video:** `batch5 Metor.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-20 Ice Glow Meteor (Rate on).jpg`

**How it's built**
- **Every emitter is off** (Enabled false) and has EmitCount: it waits for a script to play it.
- **The model's pivot is far from the rock.** Moving the model left the rock off camera; I had to move the Sphere itself.
- The rock is a SpecialMesh with a glowing decal, so it reads as glowing ice even without particles.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 8 | 30 | Spec24, Simple Slash, Stylized Smoke45 Fading, circleFlipbook2, ParticleEmitter, Fire17, Flickering impact, Fire32 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Sphere**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Spec24 | 16879802703 dot | 10 | 0 | 3358ff | 0:0 0.25:4.88±4.88 1:0 | 0.35-0.8 | 7.72-84.94 | FacingCamera | 0 / 25 | 1 |
| Fire17 | 16846920844 4x4/OneShot flipbook | 3 | 0 | 75b8ff | 0:2.41 1:12.82 | 0.25-0.7 | 22.23-68.39 | FacingCamera | 0 / 15 | 8 |
| Fire32 | 16860219678 4x4/OneShot ink | 4 | 0 | 5aa1ff | 0:3.75 1:19.97 | 0.38-1 | 12.5-27.5 | FacingCamera | 1 / 1 | 3 |

**Sphere > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Simple Slash | 13830994797 4x4/OneShot flipbook | 3 | 0 | 75a1ff | 0:0 → 1:21.12 | 0.15-0.4 | 5-155 | VelPerpendicular | -1 / 5 | 0 |
| Stylized Smoke45 Fading | 16867371255 4x4/OneShot flipbook | 4 | 0 | 69b2ff | 0:0 → 1:20.76 | 1-2 | 14.14-87.78 | FacingCamera | 1 / 0.15 | 8.5 |
| circleFlipbook2 | 126034245450101 4x4/OneShot flipbook | 3 | 0 | 75a1ff | 0:0 → 1:21.12 | 0.15-0.4 | 5-155 | VelPerpendicular | -1 / 5 | 0 |
| ParticleEmitter | 15269685466 ring | 3 | 0 | ffffff | 0:0 → 1:29.07 | 0.2-0.7 | 6.88-75.73 | VelPerpendicular | 1 / 5 | 0 |
| Flickering impact | 15343221274 4x4/OneShot flipbook | 0 | 0 | 619eff | 0:0 → 1:28.25±12.77 | 0.09-0.14 | 321.64-643.28 | VelParallel | -4 / 25 | 2 |

Raw dump: `structure/Ice_Glow_Meteor.txt` (every property).

Back to [[Projectiles]]
