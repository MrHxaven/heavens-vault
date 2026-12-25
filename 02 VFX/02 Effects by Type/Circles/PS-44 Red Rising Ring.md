---
tags: [vfx, effect, circle, studied]
---
> [!tldr] TL;DR
> - The red-orange recolour of Blue Rising Ring.
> - 29 emitters, 100 particles
> - Watched + read 2026-12-10

# PS-44 Red Rising Ring

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Circle |
| **Use** | The red-orange recolour of Blue Rising Ring. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.RingEffect.Red Rising Ring` (was `RingModel #2`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model RingModel. 9 emitters, 20 beams. |
| **Layers** | 29 emitters, 100 particles per play (EmitCount sum) |
| **Colours** | `ff200c` `ff6d18` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Same timing as Blue Rising Ring in orange-red, with orange embers floating up at ~0.7 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Red Rising Ring refilm.jpg`):** Looping red-orange magic circle on the floor with orange sparks rising; from above a wavy orange ring.

**Video:** `videos/batch08.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0204 angles.jpg`

**How it's built**
- Same build with `ff200c`; 9 emitters (one less), 20 beams.

**Worth reusing**
- Same as FX-0203.

ChatGPT check: the gallery called it a "magic circle". Close: a flame ring.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 29 | 100 | EffectCrecent2, EffectCrecent, EffectCrecent3, EffectStatic, EffectOutSide, EffectOutSide2, EffectCrecent4, BeamUnder ×20, EffectLines, EffectSpercs |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**RingPart > EffectMain**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| EffectCrecent2 | 17006131070 4x4/OneShot flipbook | 0 | 0 | 0:ff200c 1:ff6d18 | 0:5 → 1:60 | 1 | 0 | VelPerpendicular | 1 / 10 | 0 |
| EffectCrecent | 15333819074 4x4/OneShot flipbook | 0 | 0 | 0:ff200c 1:ff6d18 | 0:5 → 1:35 | 1 | 0 | VelPerpendicular | 1 / 10 | 0 |
| EffectCrecent3 | 15333819074 4x4/OneShot flipbook | 0 | 0 | 0:ff200c 1:ff6d18 | 0:30 → 1:55 | 1 | 0 | VelPerpendicular | 1 / 1 | 0 |
| EffectStatic | 116939510152719 debris | 0 | 0 | 0:ff200c 1:ff6d18 | 0:35 1:35 | 1 | 0 | VelPerpendicular | 1 / 1 | 0 |
| EffectOutSide | 138397972991187 4x4/OneShot flipbook | 0 | 0 | 0:ff200c 1:ff6d18 | 0:55 1:55 | 1 | 0 | VelPerpendicular | 1 / 0.4 | 0 |
| EffectOutSide2 | 86340319934258 4x4/OneShot flipbook | 0 | 0 | 0:ff200c 1:ff6d18 | 0:35 → 1:65 | 1 | 0 | VelPerpendicular | 1 / 0.1 | 0 |
| EffectCrecent4 | 125627415267513 8x8/OneShot flipbook | 0 | 0 | 0:ff200c 1:ff6d18 | 0:75 1:75 | 1 | 0 | VelPerpendicular | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder12**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder11**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder13**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder15**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder14**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder16**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder17**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder18**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder19**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder20**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder6**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder7**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder8**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder9**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder10**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 0:ff200c 1:ff6d18 |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| EffectLines | 10439119562 streak | 50 | 0 | 0:ff200c 1:ff6d18 | 0:10 1:0 | 0.25 | 50-250 | VelParallel | 1 / 10 | 5 |
| EffectSpercs | 73834261281003 dot | 50 | 0 | 0:ff200c 1:ff6d18 | 0:5 1:0 | 0.25-1 | 50-250 | VelParallel | 1 / 10 | 10 |

Raw dump: `structure/Red_Rising_Ring.txt` (every property).

Back to [[Circles]]
