---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A blue spirit/ghost aura: wavy blue flames rising off the body, glowing eyes. Power-up state.
> - 10 emitters, 300 particles
> - Watched + read 2026-12-10

# PS-24 Blue Spirit Aura

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A blue spirit/ghost aura: wavy blue flames rising off the body, glowing eyes. Power-up state. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Blue Spirit Aura` (was `auras`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Model with an R6 rig (`commisionBlue` > TemplateR6). 8 emitters + 2 Beams. |
| **Layers** | 10 emitters, 300 particles per play (EmitCount sum) |
| **Colours** | `212cff` `ffffff` `107cff` `5d75ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Wavy blue-white flame wisps curl up and around the dummy, looping (the dummy sat at the edge of frame). **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Spirit Aura refilm.jpg`):** Pale-blue wispy energy flickering off the shoulders and arms of the red test rig; held as a loop.

**Video:** `videos/batch12.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0358 angles.jpg`

**How it's built**
- `explosion` (12757089364, 4x4) on every limb: **Brightness 100**, ×50, life 0.5–1, delay 0.08, blue `212cff`.
- Two `Leam` Beams (14654650241, wavy smoke strand) on the torso make the tall curling wisps.
- `EyeShine`: `EyeLight` and a 4x4 Loop flipbook at 25.8 fps, Brightness 100: glowing eyes.

**Worth reusing**
- Tall flame wisps on a body from curved Beams with a wavy smoke texture.
- Glowing eyes from a small looping flipbook on a face attachment.

ChatGPT check: labelled "aura". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 4 | 0 | EyeLight, ParticleEmitter, Leam ×2 |
| 0.08 | 6 | 300 | explosion ×6 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**commisionBlue > TemplateR6 > Head > FaceFrontAttachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| explosion | 12757089364 4x4/OneShot flipbook | 50 | 0.08 | 212cff | 0:0.56 1:0.31 | 0.5-1 | 2-8 | FacingCamera | 0.5 / 100 | 15 |

**commisionBlue > TemplateR6 > Head > EyeShine**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| EyeLight | 7216848960 flare | ? | 0 | ffffff | 0:0.5 1:0.5 | 4 | 0.01 | FacingCamera | 1 / 10 | 0 |
| ParticleEmitter | 14508109029 4x4/Loop@25.8 flipbook | ? | 0 | 107cff | 0:0 0.25:0 0.28:0.25 1:0 | 0.7-1.2 | 1 | FacingCamera | 1 / 100 | 2.25 |

**commisionBlue > TemplateR6 > Torso**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| explosion | 12757089364 4x4/OneShot flipbook | 50 | 0.08 | 212cff | 0:0.56 1:0.31 | 0.5-1 | 2-3 | FacingCamera | 0.5 / 100 | 20 |
| Leam | 14654650241 beam | ? | 0 | 5d75ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Leam | 14654650241 beam | ? | 0 | 5d75ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**commisionBlue > TemplateR6 > Left Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| explosion | 12757089364 4x4/OneShot flipbook | 50 | 0.08 | 212cff | 0:0.56 1:0.31 | 0.5-1 | 2-3 | FacingCamera | 0.5 / 100 | 20 |

**commisionBlue > TemplateR6 > Right Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| explosion | 12757089364 4x4/OneShot flipbook | 50 | 0.08 | 212cff | 0:0.56 1:0.31 | 0.5-1 | 2-3 | FacingCamera | 0.5 / 100 | 20 |

**commisionBlue > TemplateR6 > Left Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| explosion | 12757089364 4x4/OneShot flipbook | 50 | 0.08 | 212cff | 0:0.56 1:0.31 | 0.5-1 | 2-3 | FacingCamera | 0.5 / 100 | 20 |

**commisionBlue > TemplateR6 > Right Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| explosion | 12757089364 4x4/OneShot flipbook | 50 | 0.08 | 212cff | 0:0.56 1:0.31 | 0.5-1 | 2-3 | FacingCamera | 0.5 / 100 | 20 |

Raw dump: `structure/Blue_Spirit_Aura.txt` (every property).

Back to [[Auras]]
