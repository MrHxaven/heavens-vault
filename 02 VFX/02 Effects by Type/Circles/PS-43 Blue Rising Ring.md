---
tags: [vfx, effect, circle, studied]
---
> [!tldr] TL;DR
> - A floor ring that bursts up in blue flame tongues and then settles into a glowing ring. Owner: "A little too much, but I like it."
> - 30 emitters, 101 particles
> - Watched + read 2026-12-10

# PS-43 Blue Rising Ring

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Circle |
| **Use** | A floor ring that bursts up in blue flame tongues and then settles into a glowing ring. Owner: "A little too much, but I like it." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.RingEffect.Blue Rising Ring` (was `RingModel`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model RingModel. 10 emitters, 20 beams. |
| **Layers** | 30 emitters, 101 particles per play (EmitCount sum) |
| **Colours** | `4580ff` `8725ff` `0e4eff` `3336ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a crown of blue flame tongues and lightning rises from a ring; by ~0.7 s it drops to a dotted ring; at ~1.4 s a solid glowing blue ring returns. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Rising Ring refilm.jpg`):** Looping violet-and-white magic circle on the floor with sparks rising and a white rim glow; from above a full violet ring with a bright centre. (Purple, not blue, on film.)

**Video:** `videos/batch08.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0203 angles.jpg`

**How it's built**
- 10 emitters plus **20 `BeamUnder` beams** (85373776048987) around the ring: the beams make the standing wall.
- `EffectCrecent` flipbooks grow 5 → 33 in 0.1 s; `EffectOutSide` at 55 studs; one 8x8 at 75.

**Worth reusing**
- A ring of 20 short beams for a flame wall; tone it down (owner: "a little too much").

ChatGPT check: the gallery called it a "magic circle". Close: a flame ring.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 29 | 100 | EffectCrecent2, EffectCrecent, EffectCrecent3, EffectStatic, EffectOutSide, EffectOutSide2, EffectCrecent4, BeamUnder ×20, EffectLines, EffectSpercs |
| 0.20 | 1 | 1 | EffectEletric |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**RingPart > EffectMain**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| EffectCrecent2 | 17006131070 4x4/OneShot flipbook | 0 | 0 | 0:4580ff 0.35:8725ff 1:0e4eff | 0:5 → 1:60 | 1 | 0 | VelPerpendicular | 1 / 10 | 0 |
| EffectCrecent | 15333819074 4x4/OneShot flipbook | 0 | 0 | 0:4580ff 0.35:8725ff 1:0e4eff | 0:5 → 1:35 | 1 | 0 | VelPerpendicular | 1 / 10 | 0 |
| EffectCrecent3 | 15333819074 4x4/OneShot flipbook | 0 | 0 | 0:4580ff 0.35:8725ff 1:0e4eff | 0:30 → 1:55 | 1 | 0 | VelPerpendicular | 1 / 1 | 0 |
| EffectStatic | 116939510152719 debris | 0 | 0 | 0:4580ff 0.35:8725ff 1:0e4eff | 0:35 1:35 | 1 | 0 | VelPerpendicular | 1 / 1 | 0 |
| EffectOutSide | 138397972991187 4x4/OneShot flipbook | 0 | 0 | 0:4580ff 0.35:8725ff 1:0e4eff | 0:55 1:55 | 1 | 0 | VelPerpendicular | 1 / 0.4 | 0 |
| EffectOutSide2 | 86340319934258 4x4/OneShot flipbook | 0 | 0 | 0:4580ff 0.35:8725ff 1:0e4eff | 0:35 → 1:65 | 1 | 0 | VelPerpendicular | 1 / 0.1 | 0 |
| EffectCrecent4 | 125627415267513 8x8/OneShot flipbook | 0 | 0 | 0:4580ff 1:0e4eff | 0:75 1:75 | 1 | 0 | VelPerpendicular | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder12**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder11**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder13**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder15**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder14**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder16**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder17**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder18**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder19**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder20**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder6**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder7**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder8**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder9**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder10**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart > UpPartBeamsEffects > Beams > BeamsFolder1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamUnder | 85373776048987 ring | ? | 0 | 3336ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**RingPart**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| EffectLines | 10439119562 streak | 50 | 0 | 3336ff | 0:5.19 1:0 | 0.15 | 150-250 | VelParallel | 1 / 10 | 15 |
| EffectSpercs | 73834261281003 dot | 50 | 0 | 3336ff | 0:5 1:0 | 0.25 | 150-200 | VelParallel | 1 / 10 | 15 |
| EffectEletric | 120197897252606 4x4/OneShot flipbook | 1 | 0.2 | 3336ff | 0:25 1:25 | 0.25-0.5 | 0 | VelPerpendicular | 0 / 20 | 0 |

Raw dump: `structure/Blue_Rising_Ring.txt` (every property).

Back to [[Circles]]
