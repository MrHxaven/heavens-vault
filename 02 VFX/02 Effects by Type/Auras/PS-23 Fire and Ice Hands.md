---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - Fire on one hand, ice-blue energy on the other. A dual-element aura for a character.
> - 7 emitters, 50 particles
> - Watched + read 2026-12-10

# PS-23 Fire and Ice Hands

Deep study · Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | Fire on one hand, ice-blue energy on the other. A dual-element aura for a character. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Fire and Ice Hands` (was `am todo`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | R15 character model ("am todo") with 7 emitters on the hands and 2 PointLights (orange `ffa60b`, blue `2fbdff`). |
| **Layers** | 7 emitters, 50 particles per play (EmitCount sum) |
| **Colours** | `ff2c02` `ff3108` `ff3c0b` `ff330a` `377dff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Red-orange fire sparks on the left hand and blue sparks on the right, looping. Sparks scatter mostly around the upper body. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Fire and Ice Hands refilm.jpg`):** Yellow rig with orange-red fire sparks on one side and pale-blue ice sparks on the other; loops.

**Video:** `videos/batch12.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0357 angles.jpg`

**How it's built**
- **Same kit, two colours:** each hand gets a 2x2 Random flame sheet (11764000644), sparks (8030760338, ×25, VelocityParallel) and one extra (`Flames` 4x4 on the left, `Fragments` 2x2 on the right).
- Left `ff2c02`–`ff3c0b`, right `377dff`.
- A PointLight of each colour.

**Worth reusing**
- A dual element: one small hand kit, recoloured per hand, with a matching PointLight.

ChatGPT check: labelled "aura". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 7 | 50 | ParticleEmitter ×5, Flames, Fragments |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**LeftHand**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 11764000644 2x2/Random@1 flipbook | 0 | 0 | ff2c02 | 0:0.57 0.5:1.21±0.33 1:0 | 0.35-0.5 | 5-7.5 | FacingCamera | 1 / 1 | 12 |

**LeftHand > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 8030760338 dot | 25 | 0 | ff3108 | 0:0 0.3:0.75±0.4 1:0 | 0.2-0.4 | 5-15 | VelParallel | 1 / 10 | 9 |
| ParticleEmitter | 13008173055 dot | 0 | 0 | ff3c0b | 0:0 0.7:0.2±0.1 1:0 | 0.3-0.6 | 0-15 | FacingCamera | 1 / 9 | 8 |
| Flames | 13032290778 4x4/OneShot flipbook | ? | 0 | ff330a | 0:0.4±0.1 1:0.4±0.1 | 0.4-0.7 | 1-15 | FacingCamera | 1 / 5 | 8 |

**RightHand**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 11764000644 2x2/Random@1 flipbook | 0 | 0 | 377dff | 0:0.57 0.5:1.21±0.33 1:0 | 0.35-0.5 | 5-7.5 | FacingCamera | 1 / 1 | 12 |

**RightHand > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 8030760338 dot | 25 | 0 | 377dff | 0:0 0.3:0.75±0.4 1:0 | 0.2-0.4 | 5-15 | VelParallel | 1 / 10 | 9 |
| Fragments | 13008210057 2x2/OneShot flipbook | ? | 0 | 377dff | 0:0 0.7:0.2±0.1 1:0 | 0.3-0.6 | 1-15 | FacingCamera | 1 / 3 | 8 |

Raw dump: `structure/Fire_and_Ice_Hands.txt` (every property).

Back to [[Auras]]
