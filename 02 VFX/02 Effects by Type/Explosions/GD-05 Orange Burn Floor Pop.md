---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - A small orange fire pop that leaves burnt floor marks.
> - 10 emitters, 221 particles
> - Watched + read 2026-12-10

# GD-05 Orange Burn Floor Pop

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | A small orange fire pop that leaves burnt floor marks. |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).Orange Burn Floor Pop` (was `Explosion`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Explosion (2.15 x 0.29 x 1.9). 10 emitters. |
| **Layers** | 10 emitters, 221 particles per play (EmitCount sum) |
| **Colours** | `ff3e1c` `ff8359` `ff9059` `ff4d2e` `ff5e1e` `ffffff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A small orange fire ball at ~0.6 s with a dark ring; it fades by ~2.4 s.

**Video:** `videos/batch18.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0058 angles.jpg`

**How it's built**
- `Ground` red 10, `Burnt` ×3 15 studs life 3 s (scorch marks), `Stars`/`Specs` 95 each, `Flash` 0.09 s.

**Worth reusing**
- Long-life flat scorch layers after a pop.

ChatGPT check: the gallery called it an "explosion". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 10 | 221 | Ground, Burnt ×3, Stars, Specs, Flash ×2, Smoke ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ground | 130344359336812 emblem | 1 | 0 | ff3e1c | 0:10 1:10 | 2.45 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Burnt | 16728366909 ring | 1 | 0 | ff8359 | 0:15 1:15 | 3 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Burnt | 16673259523 burst | 1 | 0 | ff8359 | 0:15 1:15 | 3 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Burnt | 14926541120 burst | 1 | 0 | ff8359 | 0:15 1:15 | 3 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Stars | 107982202716468 4x4/OneShot flipbook | 95 | 0 | 0:ff9059 0.42:ff4d2e 1:ff9059 | 0:1.28±0.63 1:0.28±0.56 | 0.35-0.95 | 40-90 | FacingCamera | 0 / 15 | 10 |
| Specs | 15472703101 4x4/OneShot dot | 95 | 0 | 0:ff9059 0.42:ff4d2e 1:ff9059 | 0:1.28±0.63 → 1:0.04±0.06 | 0.35-1.95 | 40-90 | FacingCamera | 0 / 15 | 10 |
| Flash | 15294279094 sparkle | 1 | 0 | ff5e1e | 0:20.54 1:0 | 0.09 | 0.01 | FacingCameraWorldUp | 1 / 15 | 0 |
| Flash | 14834550802 glow | 1 | 0 | ff5e1e | 0:70 1:0 | 0.09 | 0.01 | FacingCameraWorldUp | 1 / 15 | 0 |
| Smoke | 15105860974 4x4/OneShot flipbook | 15 | 0 | ffffff | 0:15 1:15 | 0.45-1.15 | 40-90 | FacingCamera | 0 / 0 | 10 |
| Smoke | 14875600193 4x4/OneShot flipbook | 10 | 0 | ffffff | 0:15 1:15 | 0.95-2.15 | 40-90 | FacingCamera | 0 / 0 | 10 |

Raw dump: `structure/Orange_Burn_Floor_Pop.txt` (every property).

Back to [[Explosions]]
