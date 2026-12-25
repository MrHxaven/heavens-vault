---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A looping blue orb of stars, flares and rainbows with a light under it.
> - 10 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-62 Blue Star Orb

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A looping blue orb of stars, flares and rainbows with a light under it. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Blue Star Orb` (was `blue thing`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part blue thing (4 x 1 x 2). 10 emitters. |
| **Layers** | 10 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `5482ff` `78a3ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A blue orb with white star flares glows from 0 s with a blue light pool under it; it twinkles and stays to ~1.4 s from all sides.

**Video:** `videos/batch15.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0397 angles.jpg`

**How it's built**
- 10 looping emitters, `5482ff`: `Circle71` 8x8, `Star12` ×2, `Flares12/14`, `Rainbow2/3/4` at 2.6–10 studs.
- PointLight `5784ff` Brightness 2.

**Worth reusing**
- Rainbow/flare textures in one colour for a soft magic orb.

ChatGPT check: the gallery called it an "explosion". It is a looping orb.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 10 | 0 | Circle71, Star12 ×2, Flares12, Flares14, Rainbow2, Rainbow3, Rainbow4, Water23, Spec19 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Circle71 | 16989931959 8x8/OneShot flipbook | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:3.1 1:3.1 | 1.1-1.4 | 0 | FacingCamera | 0 / 6 | 0 |
| Star12 | 17062452122 sparkle | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:4 1:4 | 1-1.3 | 0 | FacingCamera | 0 / 3 | 0 |
| Star12 | 17062452122 sparkle | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:2 1:2 | 1-1.3 | 0 | FacingCamera | 0 / 5 | 0 |
| Flares12 | 86170160520422 burst | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:4 1:5.56 | 1-1.3 | 0 | FacingCamera | 0 / 2 | 0 |
| Flares14 | 100867860580185 crescent | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:4.5 1:5.19±0.37 | 1 | 0 | FacingCamera | 0 / 5 | 0 |
| Rainbow2 | 138111953688137 ring | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:2.63 1:6.75±0.37 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Rainbow3 | 85664013418740 ring | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:7 1:7 | 1 | 0 | FacingCamera | 1 / 2 | 0 |
| Rainbow4 | 86314095034017 flare | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:10 1:10 | 1-1.3 | 0 | FacingCamera | 1 / 1 | 0 |
| Water23 | 70822501255068 4x4/Loop@25 flipbook | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:2.81±0.56 1:0 | 1-1.3 | 0 | FacingCamera | 0 / 6 | 0 |
| Spec19 | 16879789169 glow | ? | 0 | 0:5482ff 0.45:78a3ff 1:5482ff | 0:25 1:25 | 1.1-1.4 | 0 | FacingCamera | 0 / 2 | 0 |

Raw dump: `structure/Blue_Star_Orb.txt` (every property).

Back to [[Auras]]
