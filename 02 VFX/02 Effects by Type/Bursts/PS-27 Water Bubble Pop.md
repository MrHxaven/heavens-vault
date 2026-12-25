---
tags: [vfx, effect, burst, studied]
---
> [!tldr] TL;DR
> - A blue water bubble forms around a body and pops into sparkles. Shield break or water hit.
> - 10 emitters, 84 particles
> - Watched + read 2026-12-10

# PS-27 Water Bubble Pop

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Burst |
| **Use** | A blue water bubble forms around a body and pops into sparkles. Shield break or water hit. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.water prison.Water Bubble Pop` (was `Model`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Model with a `floor water` Part, a big Part (6.9x6.3x6.6) around the body and a small Part with a PointLight (`0055ff`). 10 emitters. |
| **Layers** | 10 emitters, 84 particles per play (EmitCount sum) |
| **Colours** | `376cff` `2f60ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A blue bubble around the dummy at ~0.7 s, which pops into blue sparkles by ~1.5 s. Gone by ~2 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Water Bubble Pop refilm.jpg`):** Blue bubble forms around a rig and pops into blue splash.

**Video:** `videos/batch14.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0378 angles.jpg`

**How it's built**
- **The bubble is an 8x8 flipbook** (`water ball` 14261754295, Brightness 20, life 1) plus `water wave` (4x4 ring) and `WaterRippleMain` (water splash, delay 0.2).
- `WaterStars` (14960943986) ×76, life 0.4–3: the sparkles left after the pop.
- The same layers sit on `floor water` (flat) and on the body Part (facing camera).
- Blue `2f60ff`–`376cff`, LightEmission 0.

**Worth reusing**
- One kit twice: flat on the floor and facing the camera on the body.

ChatGPT check: labelled "projectile". Wrong: a bubble pop.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 8 | 80 | water ball ×2, water wave ×2, WaterStars, ParticleEmitter, smoke, out-puddles |
| 0.20 | 2 | 4 | WaterRippleMain ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**floor water > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| water ball | 14261754295 8x8/OneShot flipbook | 1 | 0 | 376cff | 0:4.23 1:4.23 | 1 | 0 | VelPerpendicular | 0 / 20 | 0 |
| WaterRippleMain | 15024914905 water | 2 | 0.2 | 376cff | 0:0.21±0.2 → 1:6.37±0.15 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 6 | 0 |
| water wave | 13992197350 4x4/OneShot flipbook | 1 | 0 | 376cff | 0:2.13 1:7.24 | 0.6 | 0 | VelPerpendicular | 0 / 20 | 0 |

**Model > Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| WaterStars | 14960943986 flare | 76 | 0 | 2f60ff | 0:0.57±0.38 → 1:0 | 0.4-3 | 0 | FacingCamera | 1 / 20 | 10 |

**Model > Model > Part > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 16430855742 4x4/OneShot flipbook | 0 | 0 | 376cff | 0:4.27 1:4.77 | 1.25-1.5 | 0 | FacingCamera | 0 / 10 | 0 |
| WaterRippleMain | 15024914905 water | 2 | 0.2 | 376cff | 0:0.17±0.16 → 1:5.08±0.12 | 0.7-1.2 | 0 | FacingCamera | 0 / 6 | 0 |
| water wave | 13992197350 4x4/OneShot flipbook | 1 | 0 | 376cff | 0:1.62 1:5.52 | 0.6 | 0 | FacingCamera | 0 / 20 | 0 |
| water ball | 14261754295 8x8/OneShot flipbook | 1 | 0 | 376cff | 0:3.61 1:3.61 | 1 | 0 | FacingCamera | 0 / 20 | 0 |
| smoke | 12441202218 8x8/OneShot smoke | 0 | 0 | 376cff | 0:0±6 → 1:12±6 | 1-2 | 0 | FacingCamera | 1 / 2 | 12 |
| out-puddles | 14152113700 4x4/Loop@0 flipbook | 0 | 0 | 376cff | 0:4.47±0.53 → 1:5.25±0.53 | 1 | 0 | FacingCamera | 0 / 1 | 0 |

Raw dump: `structure/Water_Bubble_Pop.txt` (every property).

Back to [[Bursts]]
