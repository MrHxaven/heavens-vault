---
tags: [vfx, effect, shield, studied]
---
> [!tldr] TL;DR
> - A blue frozen dome with beams and bubbles.
> - 36 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-48 Frozen Dome

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Shield |
| **Use** | A blue frozen dome with beams and bubbles. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.FX.FxStorage.Frozen Dome` (was `Frozen Zone`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Folder Frozen Zone. 4 emitters, 32 beams. |
| **Layers** | 36 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `1d3bff` `5e89ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s a blue dome with streaks and bubbles stays to ~1.4 s.

**Video:** `videos/batch39.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0238 angles.jpg`

**How it's built**
- 4 emitters, 32 beams.

**Worth reusing**
- A dome from 32 beams.

ChatGPT check: the gallery called it a "shield". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 36 | 0 | Beamy ×32, Rings, Specs ×3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Zone > Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 8089495857 texture | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beamy | 76234974546283 streak | ? | 0 | 1d3bff |  | None | None | FacingCamera | 1 / 1 | 0 |

**Zone**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Rings | 123523465177556 ring | ? | 0 | 5e89ff | 0:5.65±3.4 1:0 | 0.15-0.35 | 1-2 | VelPerpendicular | 1 / 5 | 5 |
| Specs | 131778358901536 dot | ? | 0 | 5e89ff | 0:1±0.28 1:0 | 0.95-1.25 | 1-1.35 | FacingCamera | 1 / 35 | 1 |
| Specs | 117027104966852 dot | ? | 0 | 5e89ff | 0:1±0.28 1:0 | 0.95-1.25 | 1-1.35 | FacingCamera | 1 / 5 | 1 |
| Specs | 109944322854790 4x4/OneShot flipbook | ? | 0 | 5e89ff | 0:0.65 1:0.65 | 0.95-1.25 | 1-1.35 | FacingCamera | 1 / 35 | 1 |

Raw dump: `structure/Frozen_Dome.txt` (every property).

Back to [[Shields]]
