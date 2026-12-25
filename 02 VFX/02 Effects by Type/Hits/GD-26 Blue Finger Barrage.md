---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - Rapid blue finger-jab hits with white puffs.
> - 27 emitters, 17 particles
> - Watched + read 2026-12-10

# GD-26 Blue Finger Barrage

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | Rapid blue finger-jab hits with white puffs. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Blue Finger Barrage` (was `barrage`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | ModuleScript barrage. 26 emitters. |
| **Layers** | 27 emitters, 17 particles per play (EmitCount sum) |
| **Colours** | `6ea6ff` `626aff` `122246` `407cff` `5574ff` `c2cdff` `6272ff` `ffffff` `c1c1c1` `9ecaff` `000000` `6a8dff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 20 studs: a blue streak and a white puff repeat at the same spot from ~0.35 s to ~1.4 s. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Blue Finger Barrage switched on.jpg`):** While moving: a pale-blue energy blade with a white smoke trail behind it.

**Video:** `videos/batch48.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0161 angles.jpg`

**How it's built**
- 26 looping emitters, a trail; `FingerHit`, `NeonFingerHit` at -0.5.

**Worth reusing**
- Looping jab hits for a barrage.

ChatGPT check: the gallery called it a "tornado / vortex". It is a barrage.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 27 | 17 | FingerHit ×6, NeonFingerHit ×3, Trail, ParticleEmitter ×8, WhiteSmoke, SharpBlack ×2, SharpBlue ×2, Impacts ×2, line, Dust |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**erm > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| FingerHit | 14080708584 shape | ? | 0 | 6ea6ff | 0:0 → 1:0 | 0.06-0.12 | 30 | VelParallel | 0.45 / 1.5 | 15 |
| NeonFingerHit | 14080708584 shape | ? | 0 | 626aff | 0:0 → 1:0 | 0.06-0.12 | 3 | VelParallel | -0.5 / 2.66 | 15 |

**erm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | `None` | ? | 0 | 0:122246 1:407cff |  | 0.1 | None | FacingCamera | None / 1 | 0 |
| FingerHit | 14624393514 streak | ? | 0 | 5574ff | 0:0 → 1:0 | 0.1-0.2 | 6-90 | VelParallel | 0.2 / 2.84 | 15 |
| ParticleEmitter | 14342590765 4x4/OneShot flipbook | ? | 0 | c2cdff | 0:0.54±0.41 → 1:5.58±0.94 | 0.15-0.3 | 6-180 | FacingCamera | 0 / 2.84 | 12 |
| FingerHit | 14624393514 streak | ? | 0 | 6272ff | 0:0 → 1:0 | 0.06-0.12 | 6-90 | VelParallel | 0.4 / 5.34 | 15 |

**ProjFloorWind > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 14067903061 2x2/OneShot smoke | 1 | 0 | ffffff | 0:0.54±0.41 → 1:5.58±0.94 | 0.2-0.6 | 60-180 | FacingCamera | 0 / 2.84 | 12 |
| WhiteSmoke | 12061176619 4x4/OneShot flipbook | 1 | 0 | c1c1c1 | 0:3.26±0.41 → 1:5.67±0.6 | 0.2-0.6 | 30-138 | FacingCamera | 0 / 5.93 | 10 |
| ParticleEmitter | 14342590765 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:0.54±0.41 → 1:5.58±0.94 | 0.2-0.6 | 60-180 | FacingCamera | 0 / 2.84 | 12 |

**finger > BROOOOOO**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| FingerHit | 14624393514 streak | 1 | 0 | 9ecaff | 0:0 → 1:0 | 0.06-0.12 | 18-180 | VelParallel | 0.2 / 1.5 | 15 |
| NeonFingerHit | 14080708584 shape | 1 | 0 | 626aff | 0:0 → 1:0 | 0.06-0.12 | 18-180 | VelParallel | -0.5 / 5 | 15 |
| FingerHit | 14624393514 streak | 1 | 0 | 6ea6ff | 0:0 → 1:0 | 0.06-0.12 | 18-180 | VelParallel | 0.2 / 1.5 | 15 |
| SharpBlack | 15497164665 shape | 1 | 0 | 000000 | 0:0 0.2:4.5±0.71 1:0 | 0.06-0.12 | 18-120 | VelParallel | 0 / 1 | 12 |
| SharpBlue | 15497164665 shape | 1 | 0 | 6a8dff | 0:0 0.2:4.5±0.71 1:0 | 0.06-0.12 | 18-120 | VelParallel | 0.45 / 1.5 | 12 |
| ParticleEmitter | 14342590765 4x4/OneShot flipbook | 1 | 0 | c2cdff | 0:0.54±0.41 → 1:5.58±0.94 | 0.15-0.3 | 6-120 | FacingCamera | 0 / 2.84 | 12 |
| FingerHit | 14080708584 shape | 1 | 0 | 6ea6ff | 0:0 → 1:0 | 0.06-0.12 | 18-120 | VelParallel | 0.45 / 3.29 | 15 |
| Impacts | 14080556170 ring | 1 | 0 | ffffff | 0:1.69±0.83 → 1:4.54±0.98 | 0.03-0.07 | 6-30 | VelPerpendicular | 0 / 1 | 8 |

**wand > FloorWind**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 14342590765 4x4/OneShot flipbook | ? | 0 | ffffff | 0:0.27±0.21 → 1:2.79±0.47 | 0.15-0.3 | 30-90 | FacingCamera | 0 / 1.5 | 12 |
| ParticleEmitter | 14067903061 2x2/OneShot smoke | ? | 0 | ffffff | 0:0.27±0.21 → 1:2.79±0.47 | 0.15-0.3 | 30-90 | FacingCamera | 0 / 1.5 | 12 |
| ParticleEmitter | 14342590765 4x4/OneShot flipbook | ? | 0 | ffffff | 0:0.27±0.21 → 1:2.79±0.47 | 0.15-0.3 | 30-90 | FacingCamera | 0 / 1.5 | 12 |
| ParticleEmitter | 14067903061 2x2/OneShot smoke | ? | 0 | ffffff | 0:0.27±0.21 → 1:2.79±0.47 | 0.15-0.3 | 30-90 | FacingCamera | 0 / 1.5 | 12 |

**WindBarrageLaunch > Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| NeonFingerHit | 14080708584 shape | 1 | 0 | ffffff | 0:0 → 1:0 | 0.06-0.12 | 18-180 | VelParallel | 0 / 1 | 15 |
| line | 14624393514 streak | 1 | 0 | ffffff | 0:0 → 1:0 | 0.06-0.12 | 18-180 | VelParallel | 0 / 1.5 | 15 |
| SharpBlack | 15497164665 shape | 1 | 0 | 000000 | 0:0 0.2:4.5±0.71 1:0 | 0.06-0.12 | 18-120 | VelParallel | 0 / 1 | 12 |
| SharpBlue | 15497164665 shape | 1 | 0 | ffffff | 0:0 0.2:4.5±0.71 1:0 | 0.06-0.12 | 18-120 | VelParallel | 0 / 1.5 | 12 |
| Dust | 14342590765 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:0.54±0.41 → 1:5.58±0.94 | 0.15-0.3 | 6-120 | FacingCamera | 0 / 2.84 | 12 |
| Impacts | 14080556170 ring | 1 | 0 | ffffff | 0:1.69±0.83 → 1:4.54±0.98 | 0.03-0.07 | 6-30 | VelPerpendicular | 0 / 5 | 8 |

Raw dump: `structure/Blue_Finger_Barrage.txt` (every property).

Back to [[Hits]]
