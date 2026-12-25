---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - Tall magenta and violet light pillars around a rig.
> - 20 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-29 Magenta Power Pillars

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | Tall magenta and violet light pillars around a rig. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Magenta Power Pillars` (was `Model #2`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Model. 17 emitters, 3 beams, 9 meshes. |
| **Layers** | 20 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff1014` `5922ff` `ff2529` `641cff` `5b1aff` `853eff` `ff1519` `7119ff` `d0181c` `791aff` `ff1424` `511cff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 130 studs: from ~0.6 s tall pink and violet light pillars stand around a small dark core and stay to ~2.4 s. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Magenta Power Pillars switched on.jpg`):** The switched-on layer fills the view with tall magenta and white light pillars; from above a pink orb with magenta rays shooting out.

**Video:** `videos/batch53.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0173 angles.jpg`

**How it's built**
- 17 emitters, **3 beams**, a rig with 9 meshes. Speeds 300–800.

**Worth reusing**
- A big power-up pillar.

ChatGPT check: the gallery called it an "aura". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 20 | 0 | ParticleEmitter ×17, Beam ×3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**down**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 12942158384 glow | ? | 0 | 0:ff1014 0.4:5922ff 0.68:ff252 | 0:0 0.27:4.06 1:0 | 0.3-0.4 | 300-450 | FacingCamera | 0.45 / 80 | 4 |
| ParticleEmitter | 17050858819 streak | ? | 0 | 5b1aff | 0:12 1:12 | 0.15-0.2 | 400-800 | VelParallel | 0.65 / 22 | 0 |

**up > 0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 15824238175 beam | ? | 0 | 853eff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 15824130839 beam | ? | 0 | ff1519 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 14919963322 streak | ? | 0 | ff1014 |  | None | None | FacingCamera | 1 / 1 | 0 |

**aplord123 > HumanoidRootPart > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 11518019293 4x4/OneShot flipbook | ? | 0 | 7119ff | 0:6±2 → 1:8±2 | 0.3-0.35 | 0 | FacingCamera | 0.65 / 26 | 0 |
| ParticleEmitter | 11518019293 4x4/OneShot flipbook | ? | 0 | d0181c | 0:8±2 → 1:12±2 | 0.3-0.35 | 0 | FacingCamera | 0.45 / 22 | 0 |
| ParticleEmitter | 17062452122 sparkle | ? | 0 | 791aff | 0:0 → 1:0 | 0.25-0.3 | 80-100 | VelParallel | 0.65 / 45 | 60 |
| ParticleEmitter | 17062452122 sparkle | ? | 0 | ff1519 | 0:0 → 1:0 | 0.25-0.3 | 80-100 | VelParallel | 0.65 / 45 | 80 |
| ParticleEmitter | 10803191201 smoke | ? | 0 | ff1424 | 0:1±2 → 1:3±2 | 0.6-0.8 | 12-45 | FacingCamera | 0.55 / 6.6 | 8 |
| ParticleEmitter | 10803191201 smoke | ? | 0 | 511cff | 0:1±2 → 1:3±2 | 0.6-0.8 | 12-45 | FacingCamera | 0.55 / 6.6 | 8 |
| ParticleEmitter | 14762708319 4x4/OneShot ring | ? | 0 | 0:5f15ff 0.48:ff0c10 1:5f15ff | 0:0 0.28:4.56±1 1:6.31±0.94 | 0.25-0.33 | 0 | FacingCamera | 0.65 / 22 | 0 |
| ParticleEmitter | 16892258895 burst | ? | 0 | 0:ff1014 1:4f1aff | 0:1±1 → 1:12±1 | 0.2-0.22 | 0 | VelPerpendicular | 0.45 / 12 | 0 |
| ParticleEmitter | 12817881196 4x4/OneShot flipbook | ? | 0 | ff1519 | 0:3±2 → 1:8±2 | 0.25-0.8 | 0 | FacingCamera | 0.65 / 45 | 0 |
| ParticleEmitter | 12817881196 4x4/OneShot flipbook | ? | 0 | 4719ff | 0:6±2 → 1:8±2 | 0.25-0.8 | 0 | FacingCamera | 0.65 / 45 | 0 |

**aplord123 > HumanoidRootPart > down2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 16879573368 4x4/OneShot debris | ? | 0 | 5218ff | 0:0.5±0.5 → 1:1±0.5 | 0.4-0.45 | 22-65 | FacingCamera | 0.25 / 22 | 6 |
| ParticleEmitter | 16879573368 4x4/OneShot debris | ? | 0 | ff1c20 | 0:0.5±0.5 → 1:1±0.5 | 0.4-0.45 | 22-65 | FacingCamera | 0.25 / 22 | 6 |

**aplord123 > HumanoidRootPart > up2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 17062454366 shape | ? | 0 | ffffff | 0:1 1:1 | 5-10 | 5 | FacingCamera | 0 / 1 | 0 |
| ParticleEmitter | 17062491564 4x4/OneShot missing | ? | 0 | 5f15ff | 0:0.5±0.5 → 1:1.5±0.5 | 0.45-0.6 | 0 | FacingCamera | 0.88 / 22 | 0 |
| ParticleEmitter | 17062491564 4x4/OneShot missing | ? | 0 | ff1115 | 0:0.5±0.5 → 1:1.5±0.5 | 0.45-0.6 | 0 | FacingCamera | 0.88 / 28 | 0 |

Raw dump: `structure/Magenta_Power_Pillars.txt` (every property).

Back to [[Auras]]
