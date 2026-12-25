---
tags: [vfx, effect, portal, studied]
---
> [!tldr] TL;DR
> - A small purple galaxy swirl on the floor with specks flying out.
> - 8 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-52 Violet Galaxy Swirl

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Portal |
| **Use** | A small purple galaxy swirl on the floor with specks flying out. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Violet Galaxy Swirl` (was `Galaxy`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Galaxy (3 x 3 x 3). 8 emitters. |
| **Layers** | 8 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `aa55ff` `ffffff` `5555ff` `926eff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A small violet spiral glows on the floor from ~0.4 s and keeps spinning to ~1.6 s; side view: a flat disc with a few specks.

**Video:** `videos/batch11.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0268 angles.jpg`

**How it's built**
- 8 looping emitters, `aa55ff`/`926eff`, `ParticleEmitter` 0 → 10 over 1–2 s.

**Worth reusing**
- A small loop swirl for a pickup or minor portal.

ChatGPT check: the gallery called it a "portal / gate". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 8 | 0 | ParticleEmitter ×8 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 17284585214 swirl | ? | 0 | 0:aa55ff 1:ffffff | 0:0 1:10 | 1-2 | 0 | VelPerpendicular | 0 / 0 | 0 |
| ParticleEmitter | 17284585214 swirl | ? | 0 | 0:aa55ff 1:5555ff | 0:0 1:10 | 1-2 | 0 | VelPerpendicular | 0 / 4 | 0 |
| ParticleEmitter | 16878181512 dot | ? | 0 | 926eff | 0:0 → 1:0 | 1 | 45-65 | FacingCamera | 0 / 5 | 10 |
| ParticleEmitter | 16879804431 dot | ? | 0 | 926eff | 0:0 → 1:0 | 1 | 45-65 | FacingCamera | 0 / 5 | 10 |
| ParticleEmitter | 17284585214 swirl | ? | 0 | ffffff | 0:10±1 → 1:15±1 | 1 | 0 | VelPerpendicular | 0 / 1 | 0 |
| ParticleEmitter | 16879804431 dot | ? | 0 | 926eff | 0:0 → 1:0 | 1 | 45-65 | FacingCamera | 0 / 0.5 | 10 |
| ParticleEmitter | 16878181512 dot | ? | 0 | 926eff | 0:0 → 1:0 | 1 | 45-65 | FacingCamera | 0 / 0.5 | 10 |
| ParticleEmitter | 16867447521 4x4/OneShot smoke | ? | 0 | 0:aa55ff 1:ffffff | 0:10±1 → 1:15±1 | 0.3 | 0 | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Violet_Galaxy_Swirl.txt` (every property).

Back to [[Portals]]
