---
tags: [vfx, effect, floor, studied]
---
> [!tldr] TL;DR
> - White wind rings spreading on the floor with black ash. Owner: "ignore the diamond, the floor is a good floor effect."
> - 9 emitters, 90 particles
> - Watched + read 2026-12-10

# GD-02 White Wind Floor Rings

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Floor |
| **Use** | White wind rings spreading on the floor with black ash. Owner: "ignore the diamond, the floor is a good floor effect." |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).White Wind Floor Rings` (was `--`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part -- (5 x 0.5 x 5). 9 emitters. |
| **Layers** | 9 emitters, 90 particles per play (EmitCount sum) |
| **Colours** | `000000` `ffffff` `98b3ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.5 s white wind rings swirl flat on the floor; top view: a bright white ring. Fades by ~0.9 s.

**Video:** `videos/batch16.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0049 angles.jpg`

**How it's built**
- `Shockwaves` ×5 (one 4x4) white, EmitCount 2–35; `Ashes` ×2 black 23 and 35 studs, life 2.35.

**Worth reusing**
- A floor layer: many white wind rings over a black ash disc.

ChatGPT check: the gallery called it a "tornado / vortex". Owner: a floor effect.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 90 | Ashes ×2, Shockwaves ×6, ParticleEmitter |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ashes | 110227449286108 burst | 1 | 0 | 000000 | 0:23.13 1:23.13 | 2.35 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Ashes | 71921265866731 burst | 1 | 0 | 000000 | 0:34.7 1:34.7 | 2.35 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Shockwaves | 129005513991337 ring | 5 | 0 | ffffff | 0:4.28±6.13 → 1:27.77±6.14 | 0.45-1.25 | 0.01 | VelPerpendicular | 1 / 5 | 0 |
| Shockwaves | 107607576456888 crescent | 10 | 0 | ffffff | 0:4.28±6.13 → 1:27.77±6.14 | 0.45-1.25 | 0.01 | VelPerpendicular | 1 / 5 | 0 |
| Shockwaves | 117661782928984 crescent | 2 | 0 | ffffff | 0:4.28±6.13 → 1:27.77±6.14 | 0.45-1.25 | 0.01 | VelPerpendicular | 1 / 5 | 0 |
| Shockwaves | 128080309166936 ring | 25 | 0 | ffffff | 0:4.28±6.13 → 1:27.77±6.14 | 0.45-1.25 | 0.01 | VelPerpendicular | 1 / 5 | 0 |
| Shockwaves | 74065736503260 4x4/OneShot flipbook | 35 | 0 | ffffff | 0:4.28±6.13 → 1:27.77±6.14 | 0.45-1.25 | 0.01 | VelPerpendicular | 1 / 5 | 0 |
| Shockwaves | 104916513204576 ring | 10 | 0 | ffffff | 0:4.28±6.13 → 1:27.77±6.14 | 0.45-1.25 | 0.01 | VelPerpendicular | 1 / 5 | 0 |
| ParticleEmitter | 14834550802 glow | 1 | 0 | 98b3ff | 0:80 0.16:36.16 1:0 | 0.08 | 0.01 | FacingCamera | 1 / 5 | 0 |

Raw dump: `structure/White_Wind_Floor_Rings.txt` (every property).

Back to [[Floors]]
