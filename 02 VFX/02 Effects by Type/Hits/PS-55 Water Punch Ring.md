---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A water punch: a blue ring splash with bubbles and wind.
> - 12 emitters, 277 particles
> - Watched + read 2026-12-10

# PS-55 Water Punch Ring

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A water punch: a blue ring splash with bubbles and wind. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.WaterVFXPack.Water Punch Ring` (was `WaterPunch`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model WaterPunch. 12 emitters. |
| **Layers** | 12 emitters, 277 particles per play (EmitCount sum) |
| **Colours** | `1768ff` `4485ff` `ffffff` `0f2794` `2054ff` `1158ff` `1861d5` `9dbced` `2773ff` `1938ff` `0123ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Side view at ~0.5 s: a blue ring arcs open and fades by ~1.5 s. Front and top are dim at 70 studs. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Water Punch Ring refilm.jpg`):** Pale-blue splash with a long white-blue streak and sparkle spray behind.

**Video:** `videos/batch12.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0343 angles.jpg`

**How it's built**
- 12 emitters: `ShardSplash1` 55 bits, `BubbleSplash` 2x2 45 bubbles, `WaterPunchLines` 85 streaks speed 37–111, `WindWaterPunch` 4x4 Loop.

**Worth reusing**
- Bubbles (2x2) plus streaks give water a different read from fire sparks.

ChatGPT check: the gallery called it an "impact / hit spark". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 12 | 277 | ShardSplash1, BubbleSplash1, WindWaterPunch2, WindWaterPunch1, WaterPunchLines1, SmokeTrailWaterPunch1, BlueWind, WaterCracklesTrail1, WindCenteredPunch, Startup ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**WaterPunch > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ShardSplash1 | 8030734851 streak | 55 | 0 | 0:1768ff 0.68:4485ff 1:ffffff | 0:0.31 0.39:0.94 1:0.51 | 0.1-0.65 | 3.7-99.92 | VelParallel | 1 / 5 | 4 |
| BubbleSplash1 | 15056626828 2x2/OneShot flipbook | 45 | 0 | 0f2794 | 0:0.61 1:0 | 0.3-1.25 | 0.74-122.13 | FacingCamera | 1 / 40 | 7 |
| WindWaterPunch2 | 13780268621 4x4/Loop@1 slash | 5 | 0 | ffffff | 0:0 → 1:10.71±2.3 | 1-2.5 | 0.74-33.31 | VelPerpendicular | 1 / 1 | 2 |
| WindWaterPunch1 | 14994764228 crescent | 10 | 0 | ffffff | 0:0 → 1:10.71±2.3 | 0.5-1.75 | 0.74-33.31 | VelPerpendicular | 0 / 1 | 2 |
| WaterPunchLines1 | 13712011229 streak | 85 | 0 | 2054ff | 0:0.06 → 1:1.91±0.43 | 0.05-0.45 | 37.01-111.03 | VelParallel | 0 / 35 | 10 |
| SmokeTrailWaterPunch1 | 15072761142 4x4/OneShot flipbook | 15 | 0 | ffffff | 0:2.93 0.49:4.72 1:5.76 | 0.75-0.95 | 0.74-148.04 | FacingCamera | 1 / 1 | 10 |
| BlueWind | 13780268621 4x4/OneShot slash | 4 | 0 | 1158ff | 0:0 0.33:6.99 1:12.58 | 0.5-1.75 | 0.74-8.88 | VelPerpendicular | 1 / 10 | 2 |
| WaterCracklesTrail1 | 13795304468 4x4/OneShot flipbook | 22 | 0 | 0:1861d5 0.29:9dbced 1:ffffff | 0:1.61±0.97 1:2.57±0.73 | 0.25-0.75 | 0.74-851.2 | FacingCamera | 0.3 / 3 | 100 |
| WindCenteredPunch | 13780268621 4x4/Loop@1 slash | 5 | 0 | ffffff | 0:0 → 1:17.09±2.3 | 1-2.5 | 0.74 | VelPerpendicular | 1 / 1 | 2 |
| Startup | 8214520142 burst | 3 | 0 | 2773ff | 0:17.22 → 1:0±0 | 0.1-0.2 | 0.03 | VelPerpendicular | 1 / 5 | 2 |
| StarsBurst1 | 14960943986 flare | 20 | 0 | 1938ff | 0:1.58±1.05 → 1:0 | 0.1-1.25 | 20-135 | FacingCamera | 1 / 20 | 10 |

**WaterPunch**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| LineTrailBurst1 | 7337572681 streak | 8 | 0 | 0123ff | 0:0 → 1:0±0 | 0.3-1 | 1-75 | VelParallel | 1 / 5 | 2 |

Raw dump: `structure/Water_Punch_Ring.txt` (every property).

Back to [[Hits]]
