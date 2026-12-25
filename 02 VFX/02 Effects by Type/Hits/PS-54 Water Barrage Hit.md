---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A blue water splash hit for a barrage (owner's name: NOT EMIT, made to run as a loop).
> - 7 emitters, 47 particles
> - Watched + read 2026-12-10

# PS-54 Water Barrage Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A blue water splash hit for a barrage (owner's name: NOT EMIT, made to run as a loop). |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.WaterVFXPack.Water Barrage Hit` (was `WaterBarrageSlash ( NOT EMIT )`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part WaterBarrageSlash ( NOT EMIT ) (2.06 x 2.06 x 2.06). 7 emitters. |
| **Layers** | 7 emitters, 47 particles per play (EmitCount sum) |
| **Colours** | `1d6cff` `ffffff` `0e19ef` `091098` `156fff` `2c76ff` `0a16ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A blue and white splash with water drops at ~0.35 s, gone by ~0.7 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Water Barrage Hit refilm.jpg`):** Pale-blue water splash with long white-blue star streaks and droplets.

**Video:** `videos/batch12.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0342 angles.jpg`

**How it's built**
- 7 emitters: `WaterShockwave` 4x4 ×2, `InitialWater` ×2 white, `InitialSparks` 35, `AlphaWaterSlash`, `Blue Sparks`.

**Worth reusing**
- Water hit kit, see Water Punch Ring and Water Slash Hit.

ChatGPT check: the gallery called it an "impact / hit spark". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 7 | 47 | WaterShockwave, InitialWaterSuds, SquashedWaterSuds, InitialSparks, AlphaWaterSlice(1), WaterShockwaveFluid, Blue Sparks long up |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| WaterShockwave | 15047725775 4x4/OneShot flipbook | 1 | 0 | 1d6cff | 0:0 0.37:4.02 1:6.02 | 0.5 | 0 | FacingCamera | 1 / 4 | 0 |
| InitialWaterSuds | 11362424823 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:1 1:1 | 0.25-0.65 | 5-20 | FacingCamera | 0 / 5 | 4 |
| SquashedWaterSuds | 11362424823 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:1 1:1 | 0.1-0.35 | 5-45 | VelParallel | 0 / 5 | 4 |
| InitialSparks | 8030734851 streak | 35 | 0 | 0:0e19ef 1:091098 | 0:0.5 0.51:0.37 1:0 | 0.2-0.35 | 15-35 | VelParallel | 1 / 1000 | 5 |
| AlphaWaterSlice(1) | 13780268621 4x4/OneShot slash | 1 | 0 | 156fff | 0:4 1:4 | 0.1 | 1 | VelPerpendicular | 1 / 4 | 2 |
| WaterShockwaveFluid | 15057892718 4x4/OneShot flipbook | 1 | 0 | 2c76ff | 0:4±1.38 1:5.63±0.52 | 0.3-0.6 | 0 | FacingCamera | 1 / 1 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Blue Sparks long up | 8030734851 streak | 1 | 0 | 0a16ff | 0:2.61 0.5:2.02 1:0 | 0.1 | 0 | FacingCamera | 1 / 300 | 5 |

Raw dump: `structure/Water_Barrage_Hit.txt` (every property).

Back to [[Hits]]
