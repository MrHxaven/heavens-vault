---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - Tall crimson flames around a rig.
> - 17 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-30 Crimson Power Flames

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | Tall crimson flames around a rig. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Crimson Power Flames` (was `Model #3`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Model. 14 emitters, 3 beams, 9 meshes. |
| **Layers** | 17 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff1418` `ff1a31` `2050ff` `ff1317` `ff1a1e` `ff181c` `ff1519` `ff2024` `ff191d` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 130 studs: from ~0.35 s tall crimson flame sheets wrap a small dark core, staying to ~1.4 s.

**Video:** `videos/batch53.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0174 angles.jpg`

**How it's built**
- 14 emitters, 3 beams (`ff1418`, `ff1a31`, `2050ff`).

**Worth reusing**
- Same rig as Magenta Power Pillars.

ChatGPT check: the gallery called it a "portal / gate". It is an aura.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 17 | 0 | ParticleEmitter ×14, Beam ×3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**down**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13712004045 glow | ? | 0 | ff1418 | 0:0 0.51:11.88 1:0 | 0.1-0.12 | 400-800 | VelParallel | 0.45 / 22 | 0 |
| ParticleEmitter | 13712004045 glow | ? | 0 | ff1418 | 0:0 0.51:11.88 1:0 | 0.1-0.12 | 400-800 | VelParallel | -1 / 0 | 0 |

**up > 0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 16892395552 shape | ? | 0 | ff1418 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 15824130839 beam | ? | 0 | ff1a31 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 14879509049 texture | ? | 0 | 2050ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**aplord123 > HumanoidRootPart > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13712004045 glow | ? | 0 | ff1317 | 0:6 → 1:12 | 0.6-0.8 | 0 | FacingCamera | 0.65 / 8.8 | 0 |
| ParticleEmitter | 17062452122 sparkle | ? | 0 | ff1317 | 0:8 → 1:10 | 0.4-0.5 | 0 | FacingCamera | 1 / 120 | 0 |
| ParticleEmitter | 17062452122 sparkle | ? | 0 | ff1317 | 0:12 → 1:14 | 0.4-0.5 | 0 | FacingCamera | -1 / 0 | 0 |
| ParticleEmitter | 14762708319 4x4/OneShot ring | ? | 0 | ff1a1e | 0:1±3 → 1:8±3 | 0.3-0.4 | 0 | FacingCamera | 0.55 / 45 | 0 |
| ParticleEmitter | 12817881196 4x4/OneShot flipbook | ? | 0 | ff181c | 0:8±1 → 1:12±1 | 0.4-0.5 | 0 | FacingCamera | 0.45 / 45 | 0 |
| ParticleEmitter | 8172249266 burst | ? | 0 | ff1519 | 0:0.1±4 → 1:12±4 | 0.2-0.25 | 0 | FacingCamera | -1 / 0 | 0 |
| ParticleEmitter | 124436442423871 4x4/OneShot flipbook | ? | 0 | ff2024 | 0:3±1 → 1:8±1 | 0.25-0.3 | 80-160 | FacingCamera | -1 / 12 | 20 |
| ParticleEmitter | 17062452122 sparkle | ? | 0 | ff181c | 0:0 → 1:0 | 0.25-0.3 | 60-120 | FacingCamera | 0.65 / 45 | 25 |
| ParticleEmitter | 12942158384 glow | ? | 0 | ff1519 | 0:0 0.31:0.44±0.38 1:0 | 0.45-0.6 | 22-65 | FacingCamera | 0.45 / 80 | 10 |
| ParticleEmitter | 12942158384 glow | ? | 0 | ff1519 | 0:0 0.31:0.44±0.38 1:0 | 0.45-0.6 | 22-65 | FacingCamera | -1 / 0 | 10 |
| ParticleEmitter | 17538052796 streak | ? | 0 | ff191d | 0:0 0.33:1.13±0.44 1:0 | 0.22-0.28 | 45-160 | VelParallel | 0.45 / 80 | 22 |
| ParticleEmitter | 16879585719 4x4/OneShot debris | ? | 0 | ff1418 | 0:0.3 1:0.3 | 0.35-0.4 | 22-45 | FacingCamera | 0.45 / 60 | 4 |

Raw dump: `structure/Crimson_Power_Flames.txt` (every property).

Back to [[Auras]]
