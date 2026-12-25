---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A red pop of shards and rings. Owner: "better as a hit effect."
> - 38 emitters, 190 particles
> - Watched + read 2026-12-10

# GD-20 Red Shard Pop

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A red pop of shards and rings. Owner: "better as a hit effect." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Changli.Red Shard Pop` (was `explosion`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part explosion (0.8 x 0.8 x 0.8). 38 emitters. |
| **Layers** | 38 emitters, 190 particles per play (EmitCount sum) |
| **Colours** | `fe4343` `fe3838` `fe5252` `ee5f5f` `fe5959` `fe2f2f` `fe6060` `000000` `fe5353` `fe5c5c` `fe2e2e` `ff4b4b` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a red tangle of shards and rings; red bits at ~0.7 s; gone by ~1 s.

**Video:** `videos/batch25.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0139 angles.jpg`

**How it's built**
- 38 emitters: `Glow2` ×2, `Flash` ×2 0.08 s, `Shard` at **-1 and -5** LightEmission.

**Worth reusing**
- The Changli kit's hit; pairs with Red Crescent M1.

ChatGPT check: the gallery called it "dissipation smoke". Owner: a hit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 38 | 190 | Glow2, Flash ×2, Shockwave ×2, Glow ×2, Shard ×8, Shock, Ground Marks, FLAME SHARDS, FLAME SHARDS 2, Pulse ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow2 | 17061556158 glow | 1 | 0 | fe4343 | 0:21.6 1:21.6 | 0.5 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Flash | 10293208499 burst | 1 | 0 | fe4343 | 0:0 → 1:20 | 0.08 | 0 | FacingCamera | 0 / 8 | 0 |
| Flash | 14006783533 flare | 1 | 0 | fe4343 | 0:0 → 1:24 | 0.08 | 0 | FacingCamera | 0 / 8 | 0 |
| Shockwave | 17487703808 burst | 3 | 0 | fe3838 | 0:0 → 1:25.6 | 0.1 | 0 | FacingCamera | 0 / 15 | 0 |
| Glow | 17061556158 glow | 1 | 0 | fe4343 | 0:20 1:20 | 0.2 | 0 | FacingCamera | 0 / 15 | 0 |
| Shard | 15008355158 shape | 5 | 0 | fe5252 | 0:0 → 1:0 | 0.1-0.19 | 48-96 | VelParallel | -1 / 5 | 2 |
| Shard | 14271209798 4x4/OneShot flipbook | 7 | 0 | ee5f5f | 0:0 → 1:0 | 0.07-0.21 | 69.59-208.77 | VelParallel | -5 / 15 | 47.6 |
| Shock | 15603804067 burst | 2 | 0 | fe5959 | 0:0 → 1:23.35 | 0.2 | 0.12 | VelPerpendicular | 0 / 15 | 0 |
| Ground Marks | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:fe2f2f 0.35:fe6060 1:000000 | 0:8.8 1:8.8 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 8 | 0 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 10 | 0 | fe5353 | 0:0±0.8 → 1:7.2±0.8 | 0.3-0.8 | 4-48 | VelParallel | 0 / 8 | 8 |
| FLAME SHARDS 2 | 15413764911 4x4/OneShot flame | 10 | 0 | fe5353 | 0:0±0.8 → 1:7.2±0.8 | 0.3-0.8 | 4-48 | VelParallel | 0 / 14 | 8 |
| Pulse | 17455015143 ring | 1 | 0 | fe5c5c | 0:0 → 1:16 | 0.15 | 0.01 | VelPerpendicular | -5 / 10 | 0 |
| flash | 16917609331 4x4/OneShot flipbook | 2 | 0 | fe2e2e | 0:16.8±0.8 → 1:16.8±0.8 | 0.3 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Ground Marks 2 | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:fe2f2f 0.35:fe6060 1:000000 | 0:6.4 1:6.4 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 8 | 0 |
| Ground Marks 3 | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:fe2f2f 0.35:fe6060 1:000000 | 0:4.8 1:4.8 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 8 | 0 |
| Shard | 15008391648 shape | 1 | 0 | ff4b4b | 0:0 0.2:7.53 1:0 | 0.17 | 22.98 | VelParallel | 0 / 10 | 0 |
| Shard | 15602866664 shape | 1 | 0 | ff4b4b | 0:0 0.2:5.22 1:0 | 0.2 | 28.9 | VelParallel | 0 / 10 | 0 |
| Shard | 15008391648 shape | 1 | 0 | ff4b4b | 0:0 0.2:5.22 1:0 | 0.14 | 11.38 | VelParallel | 0 / 10 | 0 |
| Shard | 16281732630 texture | 5 | 0 | ff4b4b | 0:0 0.2:6.55 1:0 | 0.14 | 150 | VelPerpendicular | 0 / 10 | 10 |
| Shockwave | 17506220428 ring | 3 | 0 | 0:ffffff 0.66:0c0c0c 1:000000 | 0:0±5 → 1:17.5±5 | 0.3-0.5 | 0 | VelParallel | 0 / 1 | 0 |
| embers | 15841621175 8x8/OneShot debris | 15 | 0 | 0:ff3e3e 1:000000 | 0:0 0.14:1.5±0.5 1:0 | 0.5-1.7 | 12.5-87.5 | FacingCamera | 0 / 25 | 5.5 |
| Shard | 16281732630 texture | 5 | 0 | ff3535 | 0:0 0.2:5.44 1:0 | 0.14 | 100 | VelPerpendicular | 1 / 10 | 10 |
| Shard | 15008391648 shape | 1 | 0 | ff3535 | 0:0 0.2:7 1:0 | 0.17 | 45.96 | VelParallel | 0 / 15 | 0 |

**Attachment1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| HitRing | 8620925663 ring | 3 | 0 | ff3e3e | 0:0 0.6:13.5 1:13.26 | 0.15-0.33 | 0 | FacingCamera | 1 / 2.25 | 4.5 |
| Spark | 1084970835 sparkle | 1 | 0 | ff3e3e | 0:27.5 → 1:0 | 0.5 | 0 | FacingCamera | 1 / 4 | 4.5 |
| Ring | 8502884605 ring | 3 | 0 | ff3e3e | 0:0 0.41:10.45 1:15 | 0.4-0.75 | 0 | FacingCamera | 1 / 3 | 6 |
| Dots | 8669699029 dot | 30 | 0 | ff3e3e | 0:2 1:0 | 0.45-0.7 | 50-150 | VelParallel | 1 / 4 | 12 |
| Lines | 8659391945 shape | 20 | 0 | ff3e3e | 0:0.56 1:0 | 0.4-0.6 | 50-75 | VelParallel | 1 / 4 | 8 |
| IN | 9083608042 ring | 3 | 0 | ff3e3e | 0:0 1:25 | 0.35-0.45 | 0 | FacingCamera | 1 / 2.5 | 0 |
| IN2 | 8897365354 burst | 3 | 0 | ff3e3e | 0:0 1:20 | 0.25-0.35 | 0 | FacingCamera | 1 / 2.5 | 0 |
| Spirals | 8938702913 crescent | 4 | 0 | ff3e3e | 0:0 1:12.5 | 0.3 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Ring2 | 8960826032 ring | 3 | 0 | ff3e3e | 0:0 0.41:10.45 1:15 | 0.4-0.5 | 0 | FacingCamera | 1 / 3 | 6 |
| Shards | 8708744804 shape | 15 | 0 | ff3e3e | 0:0 0.3:1.41±0.43 1:0 | 0.4-0.5 | 50-100 | VelParallel | 1 / 4 | 7.5 |
| Glow | 8708637750 glow | 2 | 0 | ff3e3e | 0:10 1:10 | 0.5 | 0 | FacingCamera | 1 / 5 | 0 |
| IN3 | 8881714719 lightning | 3 | 0 | ff3e3e | 0:0 1:20 | 0.35-0.45 | 0 | FacingCamera | 1 / 5 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 11812165090 4x4/OneShot flipbook | 7 | 0 | ff4b4b | 0:8.75 1:8.75 | 0.1-0.78 | 1.75 | VelParallel | 1 / 20 | 5 |
| ParticleEmitter | 16832929229 4x4/OneShot flipbook | 7 | 0 | ff4b4b | 0:17.5 1:17.5 | 0.1-0.78 | 1.75 | VelParallel | 0 / 10 | 5 |
| ParticleEmitter | 16832799297 4x4/OneShot flipbook | 7 | 0 | ff4b4b | 0:8.75 1:8.75 | 0.1-0.78 | 1.75 | VelParallel | 0 / 10 | 5 |

Raw dump: `structure/Red_Shard_Pop.txt` (every property).

Back to [[Hits]]
