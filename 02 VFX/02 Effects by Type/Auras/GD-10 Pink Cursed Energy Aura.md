---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - Pink cursed-energy flames on a rig's arms and body.
> - 64 emitters, 10 particles
> - Watched + read 2026-12-10

# GD-10 Pink Cursed Energy Aura

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | Pink cursed-energy flames on a rig's arms and body. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.1:WORKSHOP.curse energy.Pink Cursed Energy Aura` (was `R6`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model R6. 18 emitters, 46 beams, 1 meshes. |
| **Layers** | 64 emitters, 10 particles per play (EmitCount sum) |
| **Colours** | `f164c0` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.4 s pink-magenta flames lick up both arms and the torso and keep going to ~1.6 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Pink Cursed Energy Aura refilm.jpg`):** Small magenta flames on one side of the rig's torso; loops.

**Video:** `videos/batch20.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0078 angles.jpg`

**How it's built**
- 18 emitters and **46 beams** (`Beam01` in six sets) in `f164c0`; `CursedEnergy` 4x4.

**Worth reusing**
- Many short beams on limbs for a clinging flame.

ChatGPT check: the gallery called it an "aura". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 64 | 10 | Beam01 ×46, CursedEnergy1 ×4, CursedEnergy2 ×4, CursedEnergy3 ×2, ParticleEmitter ×2, S2 ×2, Smoke ×2, Specs ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Left Arm > AT0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam01 | 10472974536 streak | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 11911000027 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 10652181274 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 14919848175 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam01 | 13105633098 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 13712010449 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0.35 / 1 | 0 |
| Beam01 | 10472974536 streak | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 11911000027 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0.35 / 1 | 0 |
| Beam01 | 10652181274 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 14919848175 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam01 | 13105633098 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 13712010449 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 10472974536 streak | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 11911000027 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 10652181274 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 14919848175 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam01 | 13105633098 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 13712010449 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0.35 / 1 | 0 |
| Beam01 | 10472974536 streak | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 11911000027 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 10652181274 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 14919848175 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam01 | 13105633098 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |

**Left Arm > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| CursedEnergy1 | 16263103935 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:0.6±0.2 → 1:0.8±0.2 | 1-2 | 0.01 | VelParallel | 0 / 4 | 4 |
| CursedEnergy1 | 14842257638 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:0.6±0.2 → 1:0.8±0.2 | 1-2 | 0.01 | VelParallel | 0 / 4 | 4 |
| CursedEnergy2 | 14842257638 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 1 |

**Left Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| CursedEnergy3 | 16263103935 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:0.4±0.1 → 1:0.6±0.1 | 0.4-1 | 2 | VelParallel | 0 / 8 | 4 |
| CursedEnergy2 | 14842257638 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 1 |
| ParticleEmitter | 13686383219 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:0 → 1:0.75 | 0.9 | 0 | FacingCameraWorldUp | -0.5 / 0 | 10 |
| S2 | 13455668887 4x4/OneShot flipbook | 5 | 0 | f164c0 | 0:0 → 1:1 | 1 | 0 | FacingCamera | 0.5 / 1 | 5 |
| Smoke | 11799607237 8x8/OneShot dust | ? | 0 | f164c0 | 0:1.69±0.56 → 1:2.81±0.56 | 0.8-1.2 | 0.01 | FacingCamera | 1 / 1 | 5 |
| Specs | 14795103410 4x4/OneShot missing | 0 | 0 | f164c0 | 0:0 → 1:0.88 | 0.3-0.8 | 3 | FacingCamera | 0.8 / 1 | 5 |

**Right Arm > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| CursedEnergy1 | 16263103935 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:0.6±0.2 → 1:0.8±0.2 | 1-2 | 0.01 | VelParallel | 0 / 4 | 4 |
| CursedEnergy1 | 14842257638 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:0.6±0.2 → 1:0.8±0.2 | 1-2 | 0.01 | VelParallel | 0 / 4 | 4 |
| CursedEnergy2 | 14842257638 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 1 |

**Right Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| CursedEnergy2 | 14842257638 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:1 1:1 | 1 | 0 | FacingCamera | 1 / 1 | 1 |
| ParticleEmitter | 13686383219 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:0 → 1:0.75 | 0.9 | 0 | FacingCameraWorldUp | -0.5 / 0 | 10 |
| S2 | 13455668887 4x4/OneShot flipbook | 5 | 0 | f164c0 | 0:0 → 1:1 | 1 | 0 | FacingCamera | 0.5 / 1 | 5 |
| Specs | 14795103410 4x4/OneShot missing | 0 | 0 | f164c0 | 0:0 → 1:0.88 | 0.3-0.8 | 3 | FacingCamera | 0.8 / 1 | 5 |
| Smoke | 11799607237 8x8/OneShot dust | ? | 0 | f164c0 | 0:1.69±0.56 → 1:2.81±0.56 | 0.8-1.2 | 0.01 | FacingCamera | 1 / 1 | 5 |
| CursedEnergy3 | 16263103935 4x4/OneShot flipbook | ? | 0 | f164c0 | 0:0.4±0.1 → 1:0.6±0.1 | 0.4-1 | 2 | VelParallel | 0 / 8 | 4 |

**Right Arm > AT0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam01 | 10472974536 streak | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 11911000027 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 10652181274 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 14919848175 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam01 | 13105633098 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 10472974536 streak | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 11911000027 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 10652181274 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 14919848175 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam01 | 13105633098 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 13712010449 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0.35 / 1 | 0 |
| Beam01 | 10472974536 streak | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 11911000027 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 10652181274 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 14919848175 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam01 | 13105633098 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 13712010449 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0.35 / 1 | 0 |
| Beam01 | 10472974536 streak | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 11911000027 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0.35 / 1 | 0 |
| Beam01 | 10652181274 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 14919848175 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam01 | 13105633098 beam | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam01 | 13712010449 texture | ? | 0 | f164c0 |  | None | None | FacingCamera | 0 / 1 | 0 |

Raw dump: `structure/Pink_Cursed_Energy_Aura.txt` (every property).

Back to [[Auras]]
