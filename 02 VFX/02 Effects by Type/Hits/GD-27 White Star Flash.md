---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A white starburst flash with streaks.
> - 12 emitters, 207 particles
> - Watched + read 2026-12-10

# GD-27 White Star Flash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A white starburst flash with streaks. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.White Star Flash` (was `ImpactFlash`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part ImpactFlash (4 x 1 x 2). 12 emitters. |
| **Layers** | 12 emitters, 207 particles per play (EmitCount sum) |
| **Colours** | `ffffff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Refilmed 12-10 in VFX Obsidian (daylight): a big white spiky splash-star with dark streaks bursts for about 0.1-0.2 s and is gone. Dense strip earlier: a small flash first, then the big star.

**Video:** `videos/batch57.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0165 angles.jpg`

**How it's built**
- 12 emitters: `1` 75 studs life 0.08, `2` ×10 speed ±720 life 0.11, `7` at -1.

**Worth reusing**
- A 0.1 s white impact frame.

ChatGPT check: the gallery called it a "wind-up flash". It is a hit flash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 12 | 207 | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Flash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 10598374841 flare | 2 | 0 | ffffff | 0:75 0.7:75 1:0 | 0.08 | 0.07 | FacingCamera | 1 / 10 | 0 |
| 2 | 15431912045 spark | 20 | 0 | ffffff | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| 3 | 15431912045 spark | 20 | 0 | ffffff | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | -2 / 8 | 20 |
| 4 | 15431912045 spark | 20 | 0 | ffffff | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| 5 | 15431912045 spark | 20 | 0 | ffffff | 0:40 → 1:8.74±8.74 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| 6 | 15431912045 spark | 20 | 0 | ffffff | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | -2 / 8 | 20 |
| 7 | 14960943986 flare | 5 | 0 | ffffff | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | -1 / 10 | 20 |
| 8 | 15431912045 spark | 20 | 0 | ffffff | 0:13.3 1:10.59 | 0.11 | -425.47-425.47 | VelParallel | 0 / 0 | 20 |
| 9 | 15431912045 spark | 20 | 0 | ffffff | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | -2 / 8 | 20 |
| 10 | 15431912045 spark | 20 | 0 | ffffff | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| 11 | 15431912045 spark | 20 | 0 | ffffff | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| 12 | 15431912045 spark | 20 | 0 | ffffff | 0:13.3 1:10.59 | 0.11 | -425.47-425.47 | VelParallel | 0 / 8 | 20 |

Raw dump: `structure/White_Star_Flash.txt` (every property).

Back to [[Hits]]
