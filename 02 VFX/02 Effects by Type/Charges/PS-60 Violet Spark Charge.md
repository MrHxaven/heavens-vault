---
tags: [vfx, effect, charge, studied]
---
> [!tldr] TL;DR
> - Purple lightning arcs and a vortex: an electric charge-up.
> - 15 emitters, 40 particles
> - Watched + read 2026-12-10

# PS-60 Violet Spark Charge

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Charge |
| **Use** | Purple lightning arcs and a vortex: an electric charge-up. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.wa.Violet Spark Charge` (was `charge`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part charge (1 x 1 x 1). 15 emitters. |
| **Layers** | 15 emitters, 40 particles per play (EmitCount sum) |
| **Colours** | `987eff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a small purple swirl with lightning; then single purple lightning arcs flicker at different spots to ~1.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Spark Charge refilm.jpg`):** Small violet sparks with a spinning violet ring forming; from above a violet swirl.

**Video:** `videos/batch14.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0373 angles.jpg`

**How it's built**
- `vortex 1` 8x8 Loop at 32 fps; `lightning arc` 8x8; `lightnight wave` speed 105; all `987eff`.

**Worth reusing**
- A Loop 8x8 vortex flipbook under random arcs.

ChatGPT check: the gallery called it a "charge-up". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 15 | 40 | sparks 1, lightning sparks, lightnight weee, lightning around, vortex 1, smoke 1, smoke 2, vortex 2, circle 2, vortex 3 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**f**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| sparks 1 | 14452364031 4x4/OneShot flipbook | ? | 0 | 987eff | 0:0 0.25:1.31±0.48 1:0 | 0.3-0.6 | 18.9-33.6 | VelParallel | 0 / 5 | 6 |
| lightning sparks | 11862032588 4x4/OneShot flipbook | 0 | 0 | 987eff | 0:4.2 1:4.2 | 0.6 | 0.07 | FacingCamera | 1 / 12 | 0 |
| lightnight weee | 14619765617 4x4/OneShot flipbook | 1 | 0 | 987eff | 0:2.1 1:2.1 | 0.1 | 105 | VelParallel | 0 / 5 | 20 |
| lightning around | 14779142352 8x8/OneShot flipbook | 1 | 0 | 987eff | 0:3.5 1:3.5 | 0.6 | 0-0.07 | VelParallel | 0.5 / 10 | 0 |
| vortex 1 | 14779136061 8x8/Loop@32 flipbook | 1 | 0 | 987eff | 0:6.86 1:13.72 | 1 | 0.07 | VelPerpendicular | 1 / 1 | 0 |
| smoke 1 | 14390491754 4x4/OneShot unknown | 1 | 0 | 987eff | 0:0 1:4.28±0.57 | 0.5-0.8 | 0-8.06 | FacingCamera | 1 / 1 | 5 |
| smoke 2 | 11871320339 4x4/OneShot smoke | 1 | 0 | 987eff | 0:0 → 1:5.37±1.07 | 0.5 | 0-31.75 | FacingCamera | 1 / 1 | 10 |
| vortex 2 | 14858483189 swirl | 1 | 0 | 987eff | 0:10 → 1:0 | 1 | 0.09 | VelPerpendicular | 1 / 1 | 0 |
| circle 2 | 14633430545 4x4/OneShot flipbook | 2 | 0 | 987eff | 0:6.3 → 1:8.4 | 0.8 | 0.07 | VelPerpendicular | 1 / 5 | 0 |
| vortex 3 | 14858483189 swirl | 1 | 0 | 987eff | 0:5.67 → 1:0 | 0.5 | 0.07 | VelPerpendicular | 0 / 3 | 0 |
| shine 1 | 14787002610 burst | 1 | 0 | 987eff | 0:5.32 1:10.65 | 0.5 | 0.33 | VelPerpendicular | 1 / 5 | 0 |
| lightnight long 3 | 11366105234 2x2/Loop@0 flipbook | 16 | 0 | 987eff | 0:1.36±1.36 → 1:0 | 0.3-1 | 0-68.04 | VelParallel | 0 / 5 | 20 |
| Wind1 ring big 2 | 13832097149 crescent | 6 | 0 | 987eff | 0:0±0.64 → 1:6.37±0.64 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Wind1 ring small | 13832097149 crescent | 6 | 0 | 987eff | 0:0±0.45 → 1:4.48±0.45 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Wind1 ring big | 13832097149 crescent | 2 | 0 | 987eff | 0:10 → 1:0 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |

Raw dump: `structure/Violet_Spark_Charge.txt` (every property).

Back to [[Charges]]
