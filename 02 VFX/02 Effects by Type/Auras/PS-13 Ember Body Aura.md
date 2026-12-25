---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A looping orange fire aura that burns on every body part of an R6 rig.
> - 57 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-13 Ember Body Aura

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A looping orange fire aura that burns on every body part of an R6 rig. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Ember Body Aura` (was `Model #3`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Model with an R6 rig; every limb and the head carries the same kit (dots, stars, aura flames, pulse rings, `watrer`). 57 emitters, all looping. |
| **Layers** | 57 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff4901` `ff6a00` `ff7300` `ff1e00` `ff5703` `ff4000` `ff3401` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A looping fire aura burning on a dummy.

**Video:** `videos/batch07.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0289 angles.jpg`

**How it's built**
- **One kit per limb:** `Dots`, `Dots 2` (8x8), `Stars` ×2, a 4x4 flame, `watrer` (4x4), and on an attachment `Aura1`, `Aura2`, `Pulse`, `Pulse 2` (4x4 flipbooks).
- All orange `ff1e00`–`ff7300`, LightEmission 1, Brightness 10.
- Speed 0–2, so the flames stay on the body.

**Worth reusing**
- A body aura: copy one small kit onto each limb rather than one big emitter on the torso.

ChatGPT check: labelled "magic circle / summoning". Wrong: a body aura.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 57 | 0 | Dots ×6, Dots 2 ×6, ParticleEmitter ×6, Stars ×12, Aura2 ×6, Aura1 ×6, Pulse ×3, Pulse 2 ×3, watrer ×6, Beam ×3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**R6 > Head**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 10747986900 dot | ? | 0 | ff4901 | 0:0 0.02:0.37±0.37 1:0 | 1 | 1-2 | FacingCamera | 1 / 10 | 0 |
| Dots 2 | 15424625690 8x8/OneShot flipbook | ? | 0 | ff4901 | 0:0 0.04:0.75±0.75 1:0 | 2 | 1-2 | VelParallel | 1 / 10 | 0 |
| ParticleEmitter | 15539771816 4x4/OneShot flipbook | ? | 0 | ff6a00 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Stars | 15424657493 star | ? | 0 | ff7300 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| Stars | 15522515417 8x8/OneShot flipbook | ? | 0 | ff1e00 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| watrer | 11402425636 4x4/OneShot flipbook | ? | 0 | ff3401 | 0:0 0.06:0.44±0.44 1:0 | 1-2 | 1-2 | VelParallel | 1 / 10 | 0 |

**R6 > Head > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura2 | 9380861547 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1 1:4.12 | 1 | 0 | FacingCamera | 1 / 10 | 0 |
| Aura1 | 13414392494 4x4/OneShot flipbook | ? | 0 | ff4000 | 0:0 1:5.19 | 1-2 | 0 | FacingCamera | 1 / 10 | 1 |
| Pulse | 13992197350 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1.09 1:1.97 | 1-1.5 | 0 | VelParallel | 1 / 10 | 0 |
| Pulse 2 | 13992190852 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1.09 1:1.69 | 1-1.5 | 0 | VelParallel | 1 / 10 | 0 |

**R6 > Left Arm > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura2 | 9380861547 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1 1:4.12 | 1 | 0 | FacingCamera | 1 / 10 | 0 |
| Aura1 | 13414392494 4x4/OneShot flipbook | ? | 0 | ff4000 | 0:0 1:5.19 | 1-2 | 0 | FacingCamera | 1 / 10 | 1 |
| Pulse 2 | 13992190852 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1.09 1:1.69 | 1-1.5 | 0 | VelParallel | 1 / 10 | 0 |
| Pulse | 13992197350 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1.09 1:1.97 | 1-1.5 | 0 | VelParallel | 1 / 10 | 0 |

**R6 > Left Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 10747986900 dot | ? | 0 | ff4901 | 0:0 0.02:0.37±0.37 1:0 | 1 | 1-2 | FacingCamera | 1 / 10 | 0 |
| Dots 2 | 15424625690 8x8/OneShot flipbook | ? | 0 | ff4901 | 0:0 0.04:0.75±0.75 1:0 | 2 | 1-2 | VelParallel | 1 / 10 | 0 |
| ParticleEmitter | 15539771816 4x4/OneShot flipbook | ? | 0 | ff6a00 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Stars | 15424657493 star | ? | 0 | ff7300 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| Stars | 15522515417 8x8/OneShot flipbook | ? | 0 | ff1e00 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| watrer | 11402425636 4x4/OneShot flipbook | ? | 0 | ff3401 | 0:0 0.06:0.44±0.44 1:0 | 1-2 | 1-2 | VelParallel | 1 / 10 | 0 |

**R6 > Right Arm > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura2 | 9380861547 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1 1:4.12 | 1 | 0 | FacingCamera | 1 / 10 | 0 |
| Aura1 | 13414392494 4x4/OneShot flipbook | ? | 0 | ff4000 | 0:0 1:5.19 | 1-2 | 0 | FacingCamera | 1 / 10 | 1 |

**R6 > Right Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 10747986900 dot | ? | 0 | ff4901 | 0:0 0.02:0.37±0.37 1:0 | 1 | 1-2 | FacingCamera | 1 / 10 | 0 |
| Dots 2 | 15424625690 8x8/OneShot flipbook | ? | 0 | ff4901 | 0:0 0.04:0.75±0.75 1:0 | 2 | 1-2 | VelParallel | 1 / 10 | 0 |
| ParticleEmitter | 15539771816 4x4/OneShot flipbook | ? | 0 | ff6a00 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Stars | 15424657493 star | ? | 0 | ff7300 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| Stars | 15522515417 8x8/OneShot flipbook | ? | 0 | ff1e00 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| Pulse 2 | 13992190852 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1.09 1:1.69 | 1-1.5 | 0 | VelParallel | 1 / 10 | 0 |
| Pulse | 13992197350 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1.09 1:1.97 | 1-1.5 | 0 | VelParallel | 1 / 10 | 0 |
| watrer | 11402425636 4x4/OneShot flipbook | ? | 0 | ff3401 | 0:0 0.06:0.44±0.44 1:0 | 1-2 | 1-2 | VelParallel | 1 / 10 | 0 |

**R6 > Left Leg > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura2 | 9380861547 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1 1:4.12 | 1 | 0 | FacingCamera | 1 / 10 | 0 |
| Aura1 | 13414392494 4x4/OneShot flipbook | ? | 0 | ff4000 | 0:0 1:5.19 | 1-2 | 0 | FacingCamera | 1 / 10 | 1 |

**R6 > Left Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 10747986900 dot | ? | 0 | ff4901 | 0:0 0.02:0.37±0.37 1:0 | 1 | 1-2 | FacingCamera | 1 / 10 | 0 |
| Dots 2 | 15424625690 8x8/OneShot flipbook | ? | 0 | ff4901 | 0:0 0.04:0.75±0.75 1:0 | 2 | 1-2 | VelParallel | 1 / 10 | 0 |
| ParticleEmitter | 15539771816 4x4/OneShot flipbook | ? | 0 | ff6a00 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Stars | 15424657493 star | ? | 0 | ff7300 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| Stars | 15522515417 8x8/OneShot flipbook | ? | 0 | ff1e00 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| watrer | 11402425636 4x4/OneShot flipbook | ? | 0 | ff3401 | 0:0 0.06:0.44±0.44 1:0 | 1-2 | 1-2 | VelParallel | 1 / 10 | 0 |

**R6 > Right Leg > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura2 | 9380861547 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1 1:4.12 | 1 | 0 | FacingCamera | 1 / 10 | 0 |
| Aura1 | 13414392494 4x4/OneShot flipbook | ? | 0 | ff4000 | 0:0 1:5.19 | 1-2 | 0 | FacingCamera | 1 / 10 | 1 |

**R6 > Right Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 10747986900 dot | ? | 0 | ff4901 | 0:0 0.02:0.37±0.37 1:0 | 1 | 1-2 | FacingCamera | 1 / 10 | 0 |
| Dots 2 | 15424625690 8x8/OneShot flipbook | ? | 0 | ff4901 | 0:0 0.04:0.75±0.75 1:0 | 2 | 1-2 | VelParallel | 1 / 10 | 0 |
| ParticleEmitter | 15539771816 4x4/OneShot flipbook | ? | 0 | ff6a00 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Stars | 15424657493 star | ? | 0 | ff7300 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| Stars | 15522515417 8x8/OneShot flipbook | ? | 0 | ff1e00 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| watrer | 11402425636 4x4/OneShot flipbook | ? | 0 | ff3401 | 0:0 0.06:0.44±0.44 1:0 | 1-2 | 1-2 | VelParallel | 1 / 10 | 0 |

**R6 > HumanoidRootPart > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura2 | 9380861547 4x4/OneShot flipbook | ? | 0 | ff5703 | 0:1 1:4.12 | 1 | 0 | FacingCamera | 1 / 10 | 0 |
| Aura1 | 13414392494 4x4/OneShot flipbook | ? | 0 | ff4000 | 0:0 1:5.19 | 1-2 | 0 | FacingCamera | 1 / 10 | 1 |

**R6 > HumanoidRootPart**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 10747986900 dot | ? | 0 | ff4901 | 0:0 0.02:0.37±0.37 1:0 | 1 | 1-2 | FacingCamera | 1 / 10 | 0 |
| Dots 2 | 15424625690 8x8/OneShot flipbook | ? | 0 | ff4901 | 0:0 0.04:0.75±0.75 1:0 | 2 | 1-2 | VelParallel | 1 / 10 | 0 |
| ParticleEmitter | 15539771816 4x4/OneShot flipbook | ? | 0 | ff6a00 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Stars | 15424657493 star | ? | 0 | ff7300 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| Stars | 15522515417 8x8/OneShot flipbook | ? | 0 | ff1e00 | 0:0 0.01:0.25±0.25 1:0 | 1-2 | 1-2 | FacingCamera | 1 / 1 | 0 |
| watrer | 11402425636 4x4/OneShot flipbook | ? | 0 | ff3401 | 0:0 0.06:0.44±0.44 1:0 | 1-2 | 1-2 | VelParallel | 1 / 10 | 0 |

**R6 > HumanoidRootPart > beam1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 14378134234 beam | ? | 0 | ff5703 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 14378134234 beam | ? | 0 | ff5703 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 14378134234 beam | ? | 0 | ff5703 |  | None | None | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Ember_Body_Aura.txt` (every property).

Back to [[Auras]]
