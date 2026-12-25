---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - The emit version of the water hit with a main slash.
> - 6 emitters, 53 particles
> - Watched + read 2026-12-10

# PS-56 Water Slash Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | The emit version of the water hit with a main slash. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.WaterVFXPack.Water Slash Hit` (was `WaterSlash ( EMIT )`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part WaterSlash ( EMIT ) (1 x 1 x 1). 6 emitters. |
| **Layers** | 6 emitters, 53 particles per play (EmitCount sum) |
| **Colours** | `0e19ef` `091098` `1d6cff` `0a16ff` `2c76ff` `ffffff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s white and blue water bits burst with a few white streaks; gone by ~0.7 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Water Slash Hit refilm.jpg`):** White-blue star slash streaks with white water splashes.

**Video:** `videos/batch13.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0345 angles.jpg`

**How it's built**
- 6 emitters: `MainSlash` `0a16ff`, `WaterShockwave` ×2, `InitialWater` ×2, `InitialSparks`.

**Worth reusing**
- Pair with Water Barrage Hit: same kit, one emitted, one looped.

ChatGPT check: the gallery called it an "impact / hit spark". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 6 | 53 | InitialSparks, WaterShockwave, MainSlash, WaterShockwaveFluid, InitialWaterSuds, SquashedWaterSuds |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| InitialSparks | 8030734851 streak | 35 | 0 | 0:0e19ef 1:091098 | 0:0.5 0.51:0.37 1:0 | 0.2-0.35 | 15-35 | VelParallel | 1 / 1000 | 5 |
| WaterShockwave | 15047725775 4x4/OneShot flipbook | 1 | 0 | 1d6cff | 0:0 0.37:4.02 1:6.02 | 0.5 | 0 | FacingCamera | 1 / 4 | 0 |
| MainSlash | 8030734851 streak | 1 | 0 | 0a16ff | 0:1.79 0.39:2.55 1:2.79 | 0.2-0.35 | 0 | FacingCamera | 1 / 300 | 5 |
| WaterShockwaveFluid | 15057892718 4x4/OneShot flipbook | 1 | 0 | 2c76ff | 0:4±1.38 1:4 | 0.6 | 0 | FacingCamera | 1 / 1 | 0 |
| InitialWaterSuds | 11362424823 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:1 1:1 | 0.25-0.65 | 5-20 | FacingCamera | 0 / 5 | 4 |
| SquashedWaterSuds | 11362424823 4x4/OneShot flipbook | 10 | 0 | ffffff | 0:1 1:1 | 0.25-0.45 | 5-35 | VelParallel | 0 / 5 | 4 |

Raw dump: `structure/Water_Slash_Hit.txt` (every property).

Back to [[Hits]]
