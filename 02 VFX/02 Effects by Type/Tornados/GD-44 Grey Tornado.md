---
tags: [vfx, effect, tornado, studied]
---
> [!tldr] TL;DR
> - A grey tornado made of wind and beams.
> - 73 emitters, 139 particles
> - Watched + read 2026-12-10

# GD-44 Grey Tornado

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Tornado |
| **Use** | A grey tornado made of wind and beams. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Grey Tornado` (was `Tornado #2`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Tornado. 25 emitters, 48 beams. |
| **Layers** | 73 emitters, 139 particles per play (EmitCount sum) |
| **Colours** | `6f6f6f` `4c4c4c` `b5b5b5` `ffffff` `6c6c6c` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s a grey funnel spins and stays to ~1.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Grey Tornado refilm.jpg`):** Faint grey-white tornado funnel with swirl rings at the base; from above a white spiral.

**Video:** `videos/batch37.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0226 angles.jpg`

**How it's built**
- 25 emitters, 48 beams.

**Worth reusing**
- A tornado from 48 beams.

ChatGPT check: the gallery called it a "tornado". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 73 | 139 | Windsfr ×10, Main swirl body ×3, Main swirl effect ×2, smoke1 ×2, smoke2 ×2, smoke3 ×2, smoke4 ×2, Beam2 ×16, Beam3 ×16, Beam5 ×16 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Linglang**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Windsfr | 139882555533361 ring | 8 | 0 | 6f6f6f | 0:0 0.18:22.35 1:29.56 | 0.3-1.6 | 0.1 | VelPerpendicular | 1 / 1 | 0 |
| Windsfr | 15602640682 smoke | 5 | 0 | 6f6f6f | 0:0 0.18:22.35 1:29.56 | 0.3-1.6 | 0.1 | VelPerpendicular | 1 / 1 | 0 |
| Windsfr | 108126894652583 ring | 8 | 0 | 6f6f6f | 0:0 0.18:22.35 1:29.56 | 0.3-1.6 | 0.1 | VelPerpendicular | 1 / 1 | 0 |
| Windsfr | 16877832428 4x4/OneShot flipbook | 5 | 0 | 6f6f6f | 0:0 0.18:22.35 1:29.56 | 0.5-1.6 | 0-10 | VelPerpendicular | 1 / 2 | 7 |
| Windsfr | 17006200673 4x4/OneShot flipbook | 5 | 0 | 6f6f6f | 0:0 0.18:22.35 1:29.56 | 0.5-1.6 | 0-10 | VelPerpendicular | 1 / 2 | 7 |
| Windsfr | 124524993547748 4x4/OneShot flipbook | 5 | 0 | 6f6f6f | 0:0 0.18:22.35 1:29.56 | 0.5-1.6 | 0-10 | VelPerpendicular | 1 / 2 | 7 |
| Windsfr | 17006200673 4x4/OneShot flipbook | 5 | 0 | 6f6f6f | 0:0 0.18:22.35 1:29.56 | 0.5-1.6 | 0-10 | VelPerpendicular | 1 / 2 | 7 |
| Main swirl body | 18584658493 swirl | 0 | 0 | 4c4c4c | 0:30 1:30 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Main swirl body | 18584658493 swirl | 0 | 0 | 4c4c4c | 0:30 1:30 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Main swirl body | 18584658493 swirl | 0 | 0 | 4c4c4c | 0:30 1:30 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Main swirl effect | 8746501634 crescent | 0 | 0 | 4c4c4c | 0:0 1:35 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Main swirl effect | 8746501634 crescent | 0 | 0 | 4c4c4c | 0:0 1:35 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| smoke1 | 98792625311685 sphere | 20 | 0 | b5b5b5 | 0:3.33 → 1:8.33 | 0.3-1.8 | 55 | FacingCamera | 0.5 / 1 | 8 |
| smoke2 | 13401485455 swirl | 20 | 0 | b5b5b5 | 0:0.24 → 1:15 | 0.3-1.8 | 55 | FacingCamera | 1 / 1 | 8 |
| smoke3 | 93245648535243 sphere | ? | 0 | b5b5b5 | 0:0 → 1:4.76 | 0.3-1.8 | 55 | FacingCamera | 1 / 1 | 8 |
| smoke4 | 11355872735 8x8/Loop@5-10 flipbook | ? | 0 | b5b5b5 | 0:7.5±3.19 1:7.5±3.16 | 0.3-1.8 | 55 | FacingCamera | 1 / 0.1 | 8 |

**TornadoPart > Floor1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor8**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor7**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor6**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor9**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor10**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor11**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor12**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor16**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor15**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor14**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Floor13**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 138319609723740 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 92862385030924 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 130414031179645 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |

**TornadoPart > Attachmentsmuke**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Windparawindow | 133776739912245 4x4/OneShot flipbook | 0 | 0 | ffffff | 0:8 1:8 | 0.1-1.8 | 1-355 | FacingCamera | 1 / 0.5 | 55 |
| Windparawindow | 71104856688611 4x4/OneShot flipbook | 0 | 0 | ffffff | 0:8 1:8 | 0.1-1.8 | 1-355 | FacingCamera | 1 / 0.5 | 55 |
| Windsfr | 139882555533361 ring | 8 | 0 | ffffff | 0:0 0.2:33.38 1:53.93 | 0.3-1.6 | 0.1 | VelPerpendicular | 1 / 1 | 0 |
| Windsfr | 17006200673 4x4/OneShot flipbook | 5 | 0 | 6c6c6c | 0:0 0.2:33.38 1:53.93 | 0.5-1.6 | 0-10 | VelPerpendicular | 1 / 2 | 7 |
| Windsfr | 17006200673 4x4/OneShot flipbook | 5 | 0 | 6c6c6c | 0:0 0.2:33.38 1:53.93 | 0.5-1.6 | 0-10 | VelPerpendicular | 1 / 2 | 7 |

**TornadoPart**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| smoke2 | 13401485455 swirl | 20 | 0 | b5b5b5 | 0:0.24 → 1:15 | 0.3-1.8 | 55 | FacingCamera | 1 / 1 | 8 |
| smoke1 | 98792625311685 sphere | 20 | 0 | b5b5b5 | 0:3.33 → 1:8.33 | 0.3-1.8 | 55 | FacingCamera | 0.5 / 1 | 8 |
| smoke3 | 93245648535243 sphere | ? | 0 | b5b5b5 | 0:0 → 1:4.76 | 0.3-1.8 | 55 | FacingCamera | 1 / 1 | 8 |
| smoke4 | 11355872735 8x8/Loop@5-10 flipbook | ? | 0 | b5b5b5 | 0:7.5±3.19 1:7.5±3.16 | 0.3-1.8 | 55 | FacingCamera | 1 / 0.1 | 8 |

Raw dump: `structure/Grey_Tornado.txt` (every property).

Back to [[Tornados]]
