---
tags: [vfx, effect, ultimate, studied]
---
> [!tldr] TL;DR
> - Unit A's ultimate: a fast lavender burst with purple lightning, white spikes and lilac rings at seven points.
> - 85 emitters, 1984 particles
> - Watched + read 2026-12-10

# UL-08 Lilac Lightning Rush

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Ultimate |
| **Use** | Unit A's ultimate: a fast lavender burst with purple lightning, white spikes and lilac rings at seven points. |
| **In Studio** | the match place > `ReplicatedStorage.Assets.VFX.Effects.a-unit` (proposed name only: still `a-unit` there, not renamed, scripts look it up by name) |
| **Built from** | 85 emitters, all `b390ff`. `Core > Attachment` (15) plus seven identical 10-layer points `P1`–`P7`. |
| **Layers** | 85 emitters, 1984 particles per play (EmitCount sum) |
| **Colours** | `b390ff` |
| **Evidence** | Watched (Showcase play test, real cast) + every property read in Studio, 2026-12-10 |

**What you see:** A quick white-lavender burst, purple lightning lines flick out, white spike shards and lavender crescent rings pop at several spots round the area, all within ~1 s.

**Video:** `videos/a-unit.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/Unit A ult 3fps.jpg`

**How it's built**
- `P1`–`P7`: the same 10 layers each (`1` / `Flashes` lines, `Dots`, `Lines1-3` lens-spindle shards 7016382152, `Shards` sparks), placed at seven spots so one press hits many points.
- `Core`: `Shards` shapes (30 each), `Cresent1/2` rings, `Cresents3/4` slashes, `Light` flipbook (50), `15` slash.
- Only one flipbook in 85 layers: the motion is all speed and spread.

**Worth reusing**
- Copy one 10-layer "hit point" to several attachments for a multi-hit flurry without timing.
- One colour (`b390ff`) on all 85 layers.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 85 | 1984 | 1 ×7, Dots ×7, Flashes ×7, Lines ×7, Lines2 ×7, Lines3 ×7, Shards ×24, Specs ×7, Cresent1, Cresent2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**P3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 7385784437 lines | 15 | 0 | b390ff | 0:2.82??0.77 0.34:0 1:0 | 0.3 | 0.12 | FacingCamera | 0 / 1 | 0 |
| Dots | 9681218781 dot | 20 | 0 | b390ff | 0:0.51??0.29 1:0 | 0.75-1.5 | 2.12-6.37 | FacingCamera | 0.5 / 5 | 0 |
| Flashes | 7385784437 lines | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 28.39-56.78 | VelParallel | 0 / 4.28 | 10 |
| Lines | 7016382152 shard | 30 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 11.74-67.6 | VelParallel | 0.5 / 5 | 15 |
| Lines2 | 7016382152 shard | 25 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 1 / 5 | 5 |
| Lines3 | 7016382152 shard | 50 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 0.5 / 5 | 5 |
| Shards | 8030734851 streak | 35 | 0 | b390ff | 0:0 0.11:0.19??0.19 1:0 | 0.65-0.85 | 0.07-41.35 | VelParallel | 1 / 5 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 2.84-56.78 | VelParallel | 1 / 4.28 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 27.37-63.86 | VelParallel | 0.5 / 4.28 | 10 |
| Specs | 8030760338 dot | 35 | 0 | b390ff | 0:0 0.3:0.56??0.19 1:0 | 0.75-1.25 | 15.02-21.03 | FacingCamera | 1 / 4 | 6.5 |

**P4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 7385784437 lines | 15 | 0 | b390ff | 0:2.82??0.77 0.34:0 1:0 | 0.3 | 0.12 | FacingCamera | 0 / 1 | 0 |
| Dots | 9681218781 dot | 20 | 0 | b390ff | 0:0.51??0.29 1:0 | 0.75-1.5 | 2.12-6.37 | FacingCamera | 0.5 / 5 | 0 |
| Flashes | 7385784437 lines | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 28.39-56.78 | VelParallel | 0 / 4.28 | 10 |
| Lines | 7016382152 shard | 30 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 11.74-67.6 | VelParallel | 0.5 / 5 | 15 |
| Lines2 | 7016382152 shard | 25 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 1 / 5 | 5 |
| Lines3 | 7016382152 shard | 50 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 0.5 / 5 | 5 |
| Shards | 8030734851 streak | 35 | 0 | b390ff | 0:0 0.11:0.19??0.19 1:0 | 0.65-0.85 | 0.07-41.35 | VelParallel | 1 / 5 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 2.84-56.78 | VelParallel | 1 / 4.28 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 27.37-63.86 | VelParallel | 0.5 / 4.28 | 10 |
| Specs | 8030760338 dot | 35 | 0 | b390ff | 0:0 0.3:0.56??0.19 1:0 | 0.75-1.25 | 15.02-21.03 | FacingCamera | 1 / 4 | 6.5 |

**P2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 7385784437 lines | 15 | 0 | b390ff | 0:2.82??0.77 0.34:0 1:0 | 0.3 | 0.12 | FacingCamera | 0 / 1 | 0 |
| Dots | 9681218781 dot | 20 | 0 | b390ff | 0:0.51??0.29 1:0 | 0.75-1.5 | 2.12-6.37 | FacingCamera | 0.5 / 5 | 0 |
| Flashes | 7385784437 lines | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 28.39-56.78 | VelParallel | 0 / 4.28 | 10 |
| Lines | 7016382152 shard | 30 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 11.74-67.6 | VelParallel | 0.5 / 5 | 15 |
| Lines2 | 7016382152 shard | 25 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 1 / 5 | 5 |
| Lines3 | 7016382152 shard | 50 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 0.5 / 5 | 5 |
| Shards | 8030734851 streak | 35 | 0 | b390ff | 0:0 0.11:0.19??0.19 1:0 | 0.65-0.85 | 0.07-41.35 | VelParallel | 1 / 5 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 2.84-56.78 | VelParallel | 1 / 4.28 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 27.37-63.86 | VelParallel | 0.5 / 4.28 | 10 |
| Specs | 8030760338 dot | 35 | 0 | b390ff | 0:0 0.3:0.56??0.19 1:0 | 0.75-1.25 | 15.02-21.03 | FacingCamera | 1 / 4 | 6.5 |

**P5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 7385784437 lines | 15 | 0 | b390ff | 0:2.82??0.77 0.34:0 1:0 | 0.3 | 0.12 | FacingCamera | 0 / 1 | 0 |
| Dots | 9681218781 dot | 20 | 0 | b390ff | 0:0.51??0.29 1:0 | 0.75-1.5 | 2.12-6.37 | FacingCamera | 0.5 / 5 | 0 |
| Flashes | 7385784437 lines | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 28.39-56.78 | VelParallel | 0 / 4.28 | 10 |
| Lines | 7016382152 shard | 30 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 11.74-67.6 | VelParallel | 0.5 / 5 | 15 |
| Lines2 | 7016382152 shard | 25 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 1 / 5 | 5 |
| Lines3 | 7016382152 shard | 50 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 0.5 / 5 | 5 |
| Shards | 8030734851 streak | 35 | 0 | b390ff | 0:0 0.11:0.19??0.19 1:0 | 0.65-0.85 | 0.07-41.35 | VelParallel | 1 / 5 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 2.84-56.78 | VelParallel | 1 / 4.28 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 27.37-63.86 | VelParallel | 0.5 / 4.28 | 10 |
| Specs | 8030760338 dot | 35 | 0 | b390ff | 0:0 0.3:0.56??0.19 1:0 | 0.75-1.25 | 15.02-21.03 | FacingCamera | 1 / 4 | 6.5 |

**P1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 7385784437 lines | 15 | 0 | b390ff | 0:2.82??0.77 0.34:0 1:0 | 0.3 | 0.12 | FacingCamera | 0 / 1 | 0 |
| Dots | 9681218781 dot | 20 | 0 | b390ff | 0:0.51??0.29 1:0 | 0.75-1.5 | 2.12-6.37 | FacingCamera | 0.5 / 5 | 0 |
| Flashes | 7385784437 lines | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 28.39-56.78 | VelParallel | 0 / 4.28 | 10 |
| Lines | 7016382152 shard | 30 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 11.74-67.6 | VelParallel | 0.5 / 5 | 15 |
| Lines2 | 7016382152 shard | 25 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 1 / 5 | 5 |
| Lines3 | 7016382152 shard | 50 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 0.5 / 5 | 5 |
| Shards | 8030734851 streak | 35 | 0 | b390ff | 0:0 0.11:0.19??0.19 1:0 | 0.65-0.85 | 0.07-41.35 | VelParallel | 1 / 5 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 2.84-56.78 | VelParallel | 1 / 4.28 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 27.37-63.86 | VelParallel | 0.5 / 4.28 | 10 |
| Specs | 8030760338 dot | 35 | 0 | b390ff | 0:0 0.3:0.56??0.19 1:0 | 0.75-1.25 | 15.02-21.03 | FacingCamera | 1 / 4 | 6.5 |

**Core > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shards | 8708744804 shape | 30 | 0 | b390ff | 0:0 0.18:4.86??0.54 1:0 | 0.5-0.8 | 26.89-40.33 | VelParallel | 1 / 2 | 2.25 |
| Shards | 8708744804 shape | 30 | 0 | b390ff | 0:0 0.19:3.75??0.73 1:0 | 0.5-0.8 | 28.39-42.59 | VelParallel | 1 / 2 | 2.25 |
| Shards | 8708744804 shape | 10 | 0 | b390ff | 0:0 0.19:3.75??0.73 1:0 | 0.5-0.8 | 28.39-85.18 | VelParallel | 1 / 2 | 2.25 |
| Cresent1 | 14691312694 ring | 9 | 0 | b390ff | 0:4.26??0.87 1:9.94??0.66 | 0.3-0.8 | 1.42-70.98 | VelPerpendicular | 0 / 5 | 6 |
| Cresent2 | 14691312694 ring | 9 | 0 | b390ff | 0:4.26??0.87 1:9.94??0.66 | 0.3-0.8 | 1.42-70.98 | VelPerpendicular | 0 / 5 | 6 |
| Cresents3 | 14691322416 slash | 9 | 0 | b390ff | 0:4.26??0.87 1:9.94??0.66 | 0.3-0.8 | 1.42-70.98 | VelPerpendicular | 0 / 5 | 6 |
| Cresents4 | 14691322416 slash | 9 | 0 | b390ff | 0:4.26??0.87 1:9.94??0.66 | 0.3-0.8 | 1.42-70.98 | VelPerpendicular | 0 / 5 | 6 |
| Light | 14278104413 4x4/OneShot flipbook | 50 | 0 | b390ff | 0:1.41??1.41 → 1:0 | 0.13-0.44 | 0-170.35 | VelParallel | 0 / 10 | 20 |
| 15 | 8811061868 slash | 15 | 0 | b390ff | 0:0 → 1:9.94??8.65 | 0.2-0.3 | 0-20.99 | VelPerpendicular | 0 / 10 | 0 |
| 2 | 8888098483 ring | 2 | 0 | b390ff | 0:0 → 1:8.87??1.41 | 0.65-1.45 | 0.01 | VelPerpendicular | 0 / 1 | 0 |
| 3 | 8904012224 shock | 5 | 0 | b390ff | 0:0 → 1:10.29??1.64 | 1-1.5 | 0.02 | VelPerpendicular | 0 / 3 | 0 |
| 4 | 6862984716 ring | 4 | 0 | b390ff | 0:0 → 1:16.77??2.91 | 0.5-1.5 | 0 | VelPerpendicular | 0 / 6 | 0 |
| 5 | 8048608283 shock | 5 | 0 | b390ff | 0:0.32 → 1:13.97??2 | 0.2-0.5 | 0.02 | VelPerpendicular | 0 / 1 | 2 |
| 7 | 8048608283 shock | 7 | 0 | b390ff | 0:0 → 1:11.27??1.61 | 0.2-0.35 | 0.02 | VelPerpendicular | 0 / 10 | 2 |
| ParticleEmitter | 14834478801 star | 5 | 0 | b390ff | 0:0 → 1:0 | 0.1-0.4 | 0-0.28 | FacingCamera | 0 / 10 | 20 |

**P6**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 7385784437 lines | 15 | 0 | b390ff | 0:2.82??0.77 0.34:0 1:0 | 0.3 | 0.12 | FacingCamera | 0 / 1 | 0 |
| Dots | 9681218781 dot | 20 | 0 | b390ff | 0:0.51??0.29 1:0 | 0.75-1.5 | 2.12-6.37 | FacingCamera | 0.5 / 5 | 0 |
| Flashes | 7385784437 lines | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 28.39-56.78 | VelParallel | 0 / 4.28 | 10 |
| Lines | 7016382152 shard | 30 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 11.74-67.6 | VelParallel | 0.5 / 5 | 15 |
| Lines2 | 7016382152 shard | 25 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 1 / 5 | 5 |
| Lines3 | 7016382152 shard | 50 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 0.5 / 5 | 5 |
| Shards | 8030734851 streak | 35 | 0 | b390ff | 0:0 0.11:0.19??0.19 1:0 | 0.65-0.85 | 0.07-41.35 | VelParallel | 1 / 5 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 2.84-56.78 | VelParallel | 1 / 4.28 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 27.37-63.86 | VelParallel | 0.5 / 4.28 | 10 |
| Specs | 8030760338 dot | 35 | 0 | b390ff | 0:0 0.3:0.56??0.19 1:0 | 0.75-1.25 | 15.02-21.03 | FacingCamera | 1 / 4 | 6.5 |

**P7**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 7385784437 lines | 15 | 0 | b390ff | 0:2.82??0.77 0.34:0 1:0 | 0.3 | 0.12 | FacingCamera | 0 / 1 | 0 |
| Dots | 9681218781 dot | 20 | 0 | b390ff | 0:0.51??0.29 1:0 | 0.75-1.5 | 2.12-6.37 | FacingCamera | 0.5 / 5 | 0 |
| Flashes | 7385784437 lines | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 28.39-56.78 | VelParallel | 0 / 4.28 | 10 |
| Lines | 7016382152 shard | 30 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 11.74-67.6 | VelParallel | 0.5 / 5 | 15 |
| Lines2 | 7016382152 shard | 25 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 1 / 5 | 5 |
| Lines3 | 7016382152 shard | 50 | 0 | b390ff | 0:0 0.11:1.21??0.31 1:0 | 0.2-0.5 | 2.84-56.78 | VelParallel | 0.5 / 5 | 5 |
| Shards | 8030734851 streak | 35 | 0 | b390ff | 0:0 0.11:0.19??0.19 1:0 | 0.65-0.85 | 0.07-41.35 | VelParallel | 1 / 5 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 2.84-56.78 | VelParallel | 1 / 4.28 | 10 |
| Shards | 10439119562 streak | 15 | 0 | b390ff | 0:0 0.25:2.79??0.97 1:0 | 0.3-0.45 | 27.37-63.86 | VelParallel | 0.5 / 4.28 | 10 |
| Specs | 8030760338 dot | 35 | 0 | b390ff | 0:0 0.3:0.56??0.19 1:0 | 0.75-1.25 | 15.02-21.03 | FacingCamera | 1 / 4 | 6.5 |

Raw dump: `structure/Lilac_Lightning_Rush.txt` (every property).

Back to [[Ultimates]]
