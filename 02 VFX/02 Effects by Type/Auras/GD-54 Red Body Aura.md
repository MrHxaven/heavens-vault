---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A red rig aura.
> - 26 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-54 Red Body Aura

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A red rig aura. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Red Body Aura` (was `R6`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model R6. 23 emitters, 3 beams, 1 meshes. |
| **Layers** | 26 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff494c` `110000` `ff2529` `e02124` `0f0202` `000000` `ff4e51` `ff3c3f` `ff0004` `ff393c` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s red sparks and flames on a rig to ~1.4 s.

**Video:** `videos/batch42.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0319 angles.jpg`

**How it's built**
- 23 emitters, 3 beams.

**Worth reusing**
- A red aura.

ChatGPT check: the gallery called it an "aura". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 26 | 0 | 00 ×12, Specs ×6, ParticleEmitter ×2, 1, 2, Glow, Beam ×3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Head**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | ff494c | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 75 | 1 |
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | 110000 | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 15 | 1 |
| Specs | 15472703101 dot | ? | 0 | 0:ff2529 0.55:e02124 0.57:0f02 | 0:0 0.23:0.17±0.18 1:0 | 1-1.25 | 0-1 | FacingCamera | 0 / 15 | 0 |

**Head > Right**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15294279094 sparkle | ? | 0 | ff4e51 | 0:0.55 1:0 | 1 | 0.01 | VelPerpendicular | 1 / 5 | 0 |

**Head > Left**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15294279094 sparkle | ? | 0 | ff4e51 | 0:0.55 1:0 | 1 | 0.01 | VelPerpendicular | 1 / 5 | 0 |

**Head > Halo**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 15939321005 ring | ? | 0 | ff3c3f | 0:2 1:0.59 | 1 | 0.01 | VelPerpendicular | 0 / 5 | 0 |
| 2 | 15939244698 ring | ? | 0 | ff3c3f | 0:2 1:0.59 | 1 | 0.01 | VelPerpendicular | 0 / 5 | 0 |

**Torso**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | 110000 | 0:1 1:2.15 | 0.15-1.65 | 1 | FacingCamera | 0 / 15 | 1 |
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | ff494c | 0:1 1:1.61 | 0.15-1.65 | 1 | FacingCamera | 0 / 75 | 1 |
| Specs | 15472703101 dot | ? | 0 | 0:ff2529 0.55:e02124 0.57:0f02 | 0:0 0.23:0.17±0.18 1:0 | 1-1.25 | 0-1 | FacingCamera | 0 / 15 | 0 |

**Torso > FX**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 243664672 glow | ? | 0 | ff0004 | 0:0 1:10.88 | 1 | 0.01 | FacingCamera | 1 / 10 | 0 |

**Torso > Top**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 15939602461 smoke | ? | 0 | ff393c |  | None | None | FacingCamera | 1 / 1 | 0 |

**Left Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | ff494c | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 75 | 1 |
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | 110000 | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 15 | 1 |
| Specs | 15472703101 dot | ? | 0 | 0:ff2529 0.55:e02124 0.57:0f02 | 0:0 0.23:0.17±0.18 1:0 | 1-1.25 | 0-1 | FacingCamera | 0 / 15 | 0 |

**Left Arm > Top**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 15939602461 smoke | ? | 0 | ff393c |  | None | None | FacingCamera | 1 / 1 | 0 |

**Right Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | ff494c | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 75 | 1 |
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | 110000 | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 15 | 1 |
| Specs | 15472703101 dot | ? | 0 | 0:ff2529 0.55:e02124 0.57:0f02 | 0:0 0.23:0.17±0.18 1:0 | 1-1.25 | 0-1 | FacingCamera | 0 / 15 | 0 |

**Right Arm > Top**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 15939602461 smoke | ? | 0 | ff393c |  | None | None | FacingCamera | 1 / 1 | 0 |

**Left Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | ff494c | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 75 | 1 |
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | 110000 | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 15 | 1 |
| Specs | 15472703101 dot | ? | 0 | 0:ff2529 0.55:e02124 0.57:0f02 | 0:0 0.23:0.17±0.18 1:0 | 1-1.25 | 0-1 | FacingCamera | 0 / 15 | 0 |

**Right Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | ff494c | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 75 | 1 |
| 00 | 11517935503 4x4/OneShot flipbook | ? | 0 | 110000 | 0:0.31 1:0.56±0.1 | 0.15-1.65 | 1 | FacingCamera | 0 / 15 | 1 |
| Specs | 15472703101 dot | ? | 0 | 0:ff2529 0.55:e02124 0.57:0f02 | 0:0 0.23:0.17±0.18 1:0 | 1-1.25 | 0-1 | FacingCamera | 0 / 15 | 0 |

Raw dump: `structure/Red_Body_Aura.txt` (every property).

Back to [[Auras]]
