---
tags: [vfx, effect, debuff, studied]
---
> [!tldr] TL;DR
> - A red fire ring that burns on the floor and shrinks away: burning status or a small fire zone.
> - 5 emitters, 52 particles
> - Watched + read 2026-12-10

# PS-51 Red Burn Ring

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Debuff |
| **Use** | A red fire ring that burns on the floor and shrinks away: burning status or a small fire zone. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Red Burn Ring` (was `AHH IT BURN!!`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part AHH IT BURN!! (4.77 x 6.25 x 4.97). 5 emitters. |
| **Layers** | 5 emitters, 52 particles per play (EmitCount sum) |
| **Colours** | `ff5500` `ff0000` `ff2407` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a red fire puff with a ring; at ~0.7 s a clean red ring on the floor; at ~1.05 s the ring breaks up. Gone by ~1.4 s.

**Video:** `videos/batch11.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0250 angles.jpg`

**How it's built**
- 5 emitters: `Fire`/`Fire 2` 4x4 orange, `Grow` 9.7 → 16, `Circle` 4x4, `Shards` 2x2 Loop.

**Worth reusing**
- Small, cheap fire ring (5 emitters).

ChatGPT check: the gallery called it a "magic circle". It is a fire ring.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 5 | 52 | Fire, Grow, Circle, Shards, Fire 2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire | 11846336638 4x4/OneShot flipbook | 10 | 0 | 0:ff5500 1:ff0000 | 0:2.15±0.67 → 1:6.24±1.99 | 0.5-0.75 | -5-25 | FacingCamera | 0.25 / 5 | 5 |
| Shards | 14093540059 2x2/Loop@0 debris | 25 | 0 | 0:ff5500 1:ff0000 | 0:2.15±0.67 1:0 | 0.75-1.5 | 25-35 | FacingCamera | 0.1 / 15 | 5 |
| Fire 2 | 11844017484 4x4/OneShot flame | 10 | 0 | 0:ff5500 1:ff0000 | 0:2.15±0.67 → 1:6.24±1.99 | 0.5-0.75 | -5-25 | FacingCamera | 0.25 / 5 | 5 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Grow | 1075864321 glow | 2 | 0 | ff2407 | 0:9.74±0.67 1:16.05±0.72 | 0.75 | 0 | FacingCamera | 0.25 / 15 | 0 |
| Circle | 13804726357 4x4/OneShot flipbook | 5 | 0 | ff2407 | 0:2.21±1.81 → 1:11.99±2.1 | 0.75-1.5 | 0 | VelPerpendicular | 0.5 / 5 | 0 |

Raw dump: `structure/Red_Burn_Ring.txt` (every property).

Back to [[Debuffs]]
