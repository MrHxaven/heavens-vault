---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A red line of cut sparks with smoke.
> - 22 emitters, 463 particles
> - Watched + read 2026-12-10

# GD-60 Red Line Cut Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A red line of cut sparks with smoke. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Red Line Cut Hit` (was `sukuna`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part sukuna (2 x 2 x 2). 22 emitters. |
| **Layers** | 22 emitters, 463 particles per play (EmitCount sum) |
| **Colours** | `fe4747` `fefefe` `fe3434` `fe5757` `ffffff` `fe3d3d` `350001` `160001` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 20 studs: at ~0.35 s a long line of red-white star sparks with grey smoke; gone by ~0.7 s.

**Video:** `videos/batch51.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0406 angles.jpg`

**How it's built**
- 22 emitters, a Highlight; `skibidil7` at -1.5, `RedOutward` -5.

**Worth reusing**
- A line of cuts.

ChatGPT check: the gallery called it an "impact". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 22 | 463 | skibidil7, Shards, Shard.1 ×3, b6, RedOutward ×2, 9f0, dw, Stars, b7, glints ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| skibidil7 | 17268306825 sparkle | 3 | 0 | fe4747 | 0:0 0.5:8.23±4.2 1:0 | 0.05-0.1 | 0 | FacingCamera | -1.5 / 10 | 5 |
| Shards | 17614951268 4x4/OneShot flipbook | 1 | 0 | 0:fefefe 1:fe3434 | 0:0 0.06:9.82 1:10 | 0.2-0.4 | 0.01 | VelParallel | 0 / 10 | 5 |
| Shard.1 | 15308453552 4x4/OneShot flipbook | 40 | 0 | 0:fefefe 0.5:fe5757 1:fe3434 | 0:0 0.28:0.78±0.82 1:0 | 0.05-1.15 | -90-90 | FacingCamera | -5 / 10 | 5 |
| b6 | 16753579629 sparkle | 10 | 0 | fe4747 | 0:0 0.5:12.94±20.67 1:0 | 0.03-0.04 | 0.05 | FacingCamera | 0 / 6 | 0 |
| RedOutward | 17570908601 burst | 1 | 0 | fe4747 | 0:0 0.22:6.55±0.3 1:0 | 0.05 | 0 | FacingCamera | -5 / 12 | 0 |
| 9f0 | 17473158932 4x4/OneShot flipbook | 35 | 0 | ffffff | 0:0 0.38:2.93 1:3.86 | 0.05-0.95 | 5-40 | FacingCamera | 1 / 10 | 5 |
| dw | 17473158932 4x4/OneShot flipbook | 55 | 0 | ffffff | 0:0 0.38:2.93 1:3.86 | 0.05-0.95 | -95-95 | FacingCamera | 1 / 10 | 5 |
| Stars | 13829407968 sparkle | 12 | 0 | 0:fefefe 0.5:fe3d3d 1:fe3434 | 0:0 0.26:0.49±0.29 1:0 | 0.25-0.6 | -84-84 | FacingCamera | -10 / 12 | 5 |
| Shard.1 | 17614951268 4x4/OneShot flipbook | 20 | 0 | 0:fefefe 0.5:fe5757 1:fe3434 | 0:0 0.29:0.42±0.82 1:0 | 0.05-0.65 | -90-90 | VelParallel | 0 / 10 | 5 |
| Shard.1 | 13829407968 sparkle | 20 | 0 | 0:fefefe 0.5:fe5757 1:fe3434 | 0:0 0.29:0.42±0.82 1:0 | 0.05-0.85 | -90-90 | VelParallel | -5 / 10 | 5 |
| b7 | 17847568292 4x4/OneShot flipbook | 4 | 0 | 0:fefefe 1:fe3434 | 0:0±6 → 1:14±6 | 0.08 | 0.1-0.2 | VelPerpendicular | 0 / 12 | 4.85 |
| glints | 17268306825 sparkle | 55 | 0 | 0:fefefe 1:fe3434 | 0:5.02±0.5 → 1:0 | 0.1-1.2 | -80-80 | VelParallel | -1 / 12 | 5 |
| wdwd | 17268306825 sparkle | 35 | 0 | 0:fefefe 1:fe3434 | 0:0 → 1:0 | 0.25-0.45 | -95-95 | VelParallel | 0 / 12 | 5 |
| RedOutward | 17570908601 burst | 2 | 0 | fefefe | 0:0.43±0.86 → 1:11.01±1.5 | 0.05-0.5 | 0.01 | VelPerpendicular | 0 / 12 | 0 |
| 1fp | 8296960342 shape | 25 | 0 | 0:350001 1:160001 | 0:0 0.19:0.27±0.53 1:0 | 0.15-0.95 | -76-76 | VelParallel | 0 / 2 | 5 |
| 11.n | 17428903284 4x4/OneShot flipbook | 25 | 0 | 0:350001 1:160001 | 0:0.16±0.31 → 1:1.51±0.22 | 0.15-1.25 | -85-85 | VelParallel | -0.5 / 2 | 5 |
| 11.n | 17847780390 4x4/OneShot flipbook | 25 | 0 | 0:350001 1:160001 | 0:0.16±0.31 → 1:1.51±0.22 | 0.15-1.25 | -85-85 | VelParallel | -0.5 / 2 | 5 |
| 11.n | 11846119288 4x4/OneShot flame | 10 | 0 | 0:350001 1:160001 | 0:0.16±0.31 → 1:1.51±0.22 | 0.15-1.25 | -85-85 | VelParallel | -0.5 / 2 | 5 |
| 3fp | 8030734851 streak | 25 | 0 | 0:350001 1:160001 | 0:0 0.26:1.49±0.66 1:0 | 0.35-1.15 | -85-85 | VelParallel | 0 / 2 | 5 |
| 11.n | 17428903284 4x4/OneShot flipbook | 25 | 0 | 0:350001 1:160001 | 0:0.16±0.31 → 1:1.87±0.22 | 0.05-0.4 | 5-20 | VelParallel | -0.5 / 2 | 5 |
| 11.n | 17847780390 4x4/OneShot flipbook | 25 | 0 | 0:350001 1:160001 | 0:0.16±0.31 → 1:1.87±0.22 | 0.05-0.4 | 5-20 | VelParallel | -0.5 / 2 | 5 |
| 11.n | 11846119288 4x4/OneShot flame | 10 | 0 | 0:350001 1:160001 | 0:0.16±0.31 → 1:1.87±0.22 | 0.05-0.4 | 5-20 | VelParallel | -0.5 / 2 | 5 |

Raw dump: `structure/Red_Line_Cut_Hit.txt` (every property).

Back to [[Hits]]
