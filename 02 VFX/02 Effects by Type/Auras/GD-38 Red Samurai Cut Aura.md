---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A red rig aura with a floor circle and cuts.
> - 25 emitters, 519 particles
> - Watched + read 2026-12-10

# GD-38 Red Samurai Cut Aura

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A red rig aura with a floor circle and cuts. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Red Samurai Cut Aura` (was `Samurai`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Samurai. 25 emitters, 2 meshes. |
| **Layers** | 25 emitters, 519 particles per play (EmitCount sum) |
| **Colours** | `ff0000` `ff7056` `7a05ff` `ff8263` `8c00ff` `ff5e16` `ffb53e` `ff4c05` `ffa860` `ff4e07` `9a78ff` `535353` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s a red mist and a floor mark; a red glow at the rig to ~1.8 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Red Samurai Cut Aura refilm.jpg`):** Small red ground glow, then a black smoke ring with a red core and an orange flame flash beside it.

**Video:** `videos/batch34.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0205 angles.jpg`

**How it's built**
- 25 emitters, a PointLight `ff4107` Brightness 15.

**Worth reusing**
- A red rig aura.

ChatGPT check: the gallery called it an "impact". It is an aura.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 25 | 519 | Flash ×2, Fire1 ×3, Specs1 ×2, Glow3, floor2, floor, flow4, HitParticle2 ×3, DarkSmoke1 ×3, Alpha ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Right Arm > Handle > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flash | 14006783533 flare | 5 | 0 | 0:ff0000 0.37:ff7056 0.67:7a05 | 0:10 0.22:1.62 1:0 | 0.05-0.1 | 0 | FacingCamera | 1 / 3 | 50 |
| Fire1 | 11499447365 4x4/OneShot flipbook | 25 | 0 | 0:8c00ff 0.46:ff5e16 1:ff0000 | 0:0 → 1:3 | 0.1-0.2 | 15-76 | FacingCamera | 1 / 1 | 5 |

**VFXFloor**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs1 | 12942158384 glow | 7 | 0 | ffb53e | 0:0 0.2:0.25±0.25 1:0 | 0.3-1.5 | 10-50 | FacingCamera | 0 / 0 | 5 |
| Glow3 | 6679618752 glow | 1 | 0 | ff4c05 | 0:25 1:25 | 0.2 | 1 | FacingCamera | 1 / 1 | 0 |
| Particle_2 | 12893271073 4x4/OneShot ink | 15 | 0 | 0:cc66ff 0.18:d858c1 0.38:fc2d | 0:0 → 1:25 | 0.1 | 50 | VelParallel | 1 / 5 | 0 |
| floorUP | 15333819074 4x4/OneShot flipbook | 1 | 0 | ffb53e | 0:0 → 1:5 | 1 | 0 | FacingCameraWorldUp | 0 / 0 | 5 |
| floorUP | 15333819074 4x4/OneShot flipbook | 155 | 0 | 0:ffa667 0.16:ff6739 0.36:ff26 | 0:0 → 1:15 | 1-2.3 | 0 | FacingCameraWorldUp | 0 / 1 | 5 |
| floorUP | 15333819074 4x4/OneShot flipbook | 155 | 0 | ff4621 | 0:0 → 1:13 | 0.8-2.1 | 0 | FacingCameraWorldUp | 0.8 / 0 | 5 |
| 15 | 11762072190 texture | 15 | 0 | ff0000 | 0:0 → 1:0 | 0.08-0.1 | 0.5-500 | VelParallel | 0 / 0 | 15 |
| 15 | 11762072190 texture | 15 | 0 | ff5100 | 0:0 → 1:0 | 0.08-0.1 | 0.5-500 | VelParallel | 1 / 1 | 15 |
| DarkSmoke1 | 15072761142 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:0 → 1:15 | 0.3-0.75 | 50-150 | FacingCameraWorldUp | -1 / 0 | 10 |
| Flash | 14006783533 flare | 5 | 0 | ff1414 | 0:55 → 1:1 | 0.1-0.2 | 150 | FacingCamera | 1 / 10 | 15 |
| squiggl | 13803331652 8x8/OneShot flipbook | 15 | 0 | ffffff | 0:1 1:1 | 0.4-0.8 | 15-156 | FacingCamera | 0 / 0 | 5 |
| Fire1 | 11499447365 4x4/OneShot flipbook | 25 | 0 | 0:8c00ff 0.46:ff5e16 1:ff0000 | 0:0 → 1:3 | 0.2-0.5 | 15-25 | FacingCamera | 1 / 1 | 5 |
| Fire1 | 14162711722 4x4/OneShot flipbook | 25 | 0 | 0:8c00ff 0.46:ff5e16 1:ff0000 | 0:0 → 1:3 | 0.2-0.5 | 15-55 | FacingCamera | 1 / 1 | 5 |
| Specs1 | 12942158384 glow | 7 | 0 | 0:c2ffcb 0.28:ff551c 0.4:ff401 | 0:0 0.18:0.37±0.37 1:0 | 0.3-1.5 | 10-50 | FacingCamera | 0 / 10 | 5 |

**VFXFloor > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| floor2 | 15333825012 4x4/OneShot flipbook | 1 | 0 | ff4c05 | 0:0 → 1:13 | 0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| floor | 15333819074 4x4/OneShot flipbook | 1 | 0 | 0:ffa860 0.39:ff4e07 1:ff0000 | 0:0 → 1:7 | 1 | 0 | VelPerpendicular | 1 / 10 | 0 |
| flow4 | 15783804541 4x4/OneShot flipbook | 5 | 0 | 9a78ff | 0:0 → 1:10 | 0.3-0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| HitParticle2 | 12385813444 burst | 1 | 0 | 535353 | 0:0 → 1:15 | 0.2 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| DarkSmoke1 | 15072761142 4x4/OneShot flipbook | 15 | 0 | 0:7f7f7f 1:363636 | 0:0 → 1:13 | 0.3-0.75 | 40-50 | VelPerpendicular | 0 / 0 | 6 |
| DarkSmoke1 | 15072761142 4x4/OneShot flipbook | 15 | 0 | 0:7f7f7f 1:363636 | 0:0 → 1:9 | 0.3-0.75 | 80-100 | VelPerpendicular | 0 / 0 | 6 |
| HitParticle2 | 12385813444 burst | 1 | 0 | ff1702 | 0:0 → 1:15 | 0.2 | 0.01 | VelPerpendicular | 1 / 1 | 0 |
| HitParticle2 | 12385813444 burst | 1 | 0 | 535353 | 0:0 → 1:35 | 0.2 | 0.01 | VelPerpendicular | 0.5 / 0 | 0 |
| Alpha | 13780268621 4x4/OneShot slash | 3 | 0 | 0:ffab4a 0.14:ff9e3f 0.53:ff55 | 0:0 → 1:12 | 0.1-0.3 | 1-10 | VelPerpendicular | 1 / 0.1 | 6 |

Raw dump: `structure/Red_Samurai_Cut_Aura.txt` (every property).

Back to [[Auras]]
