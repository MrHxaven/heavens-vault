---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Fiery cartoon explosion with lightning and black smoke; the classic orange boom.
> - 65 emitters, 583 particles
> - Watched + read 2026-12-09

# EX-04 Golden Fireball Blast

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Fiery cartoon explosion with lightning and black smoke; the classic orange boom. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Full Explosion > **Golden Fireball Blast** (old name `Os5`) |
| **Built from** | Part `Explosion` with an Attachment and an `Emit > Attachment`, 65 emitters. |
| **Layers** | 65 emitters, 583 particles per play (EmitCount sum) |
| **Colours** | `ff5500` `ffffff` `262626` `2d2d2d` `000000` `ff5d27` `3e3e3e` `ff1d08` `ff4e22` `ff6702` `ff380d` `ff2a0e` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** An orange-yellow cross flare with a white core (0.00 s), then a yellow fireball (0.07–0.13 s). Red crescent rings arc around it, gold lightning crackles, and black smoke clumps rise. A yellow swoosh arrow sweeps the ground (0.3–0.5 s), dark smoke towers drift, and a red ring and embers fade by ~1 s.

**Video:** `04 Os5.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/04 Os5 shot2.jpg`, `sheets/04 Os5 shot3.jpg`, `sheets/04 Os5 shot5.jpg`, `sheets/04 Os5 shot7.jpg`

**How it's built**
- Palette: white, orange `ff5500` / `ff6702`, black and dark greys. It shares 6 textures with Boom (smoke and dust flipbooks).
- `HandFire` ×30 ×2, `Specs` ×30 (Brightness 25), `Lightning` ×2–3 (Brightness 10–15) and `Impact` (Brightness 50).
- Smoke is `SmokeFB1` (the same 8x8 dark smoke as Boom's floor) plus `Smoke` / `Smudge1`.
- All EmitDelay 0.

**Worth reusing**
- Gold lightning (Brightness 10–15) inside an orange fireball adds energy without another colour.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 65 | 583 | Flash, Glow3, Shockwave ×2, SmokeFB1 ×3, Wind12, Spec1 ×2, extra ×3, Lightning ×2, Rings, Shockwaves ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Explosion**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flash | 14006783533 flare | 3 | 0 | ff5500 | 0:155 → 1:1 | 0.5 | 1 | FacingCameraWorldUp | 0 / 10 | 0 |
| Glow3 | 6679618752 glow | 3 | 0 | ff5500 | 0:55 1:55 | 0.2 | 1 | FacingCamera | 1 / 5 | 0 |
| Shockwave | 9649381711 burst | 5 | 0 | ffffff | 0:0 → 1:55 | 0.4-0.7 | 0 | VelPerpendicular | 0 / 0.6 | 0 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 25 | 0 | 262626 | 0:0±3 → 1:15±3 | 0.4-1.5 | 65-122 | VelPerpendicular | 1 / 1 | 8 |
| Wind12 | 17052342455 shock | 5 | 0 | 0:2d2d2d 1:000000 | 0:0±3 → 1:35±3 | 0.5-3 | 1-15 | VelPerpendicular | 1 / 5 | 3 |
| Spec1 | 10953167939 dot | 20 | 0 | ff5500 | 0:0.86±0.86 → 1:0 | 0.4-1.5 | 38-145 | FacingCamera | 1 / 5 | 6 |
| Spec1 | 10953167939 dot | 20 | 0 | 000000 | 0:0.86±0.86 → 1:0 | 0.4-1.5 | 38-145 | FacingCamera | 0 / 0 | 6 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 15 | 0 | 262626 | 0:0 → 1:15 | 0.8-1.8 | 55-115 | VelPerpendicular | 1 / 1 | 5 |
| Shockwave | 17052235477 smoke | 5 | 0 | ffffff | 0:0 → 1:35 | 0.7-2.3 | 0 | VelPerpendicular | 1 / 1 | 0 |
| extra | 15556496824 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:0 → 1:45 | 0.3-0.8 | 0.01 | VelPerpendicular | 0 / 0.5 | 0 |
| Lightning | 17052634665 4x4/OneShot flipbook | 3 | 0 | ff5500 | 0:20 1:20 | 0.3-0.65 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Lightning | 17052595352 4x4/OneShot flipbook | 2 | 0 | ff5500 | 0:21 1:21 | 0.3-0.6 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Smudge1 | 10358202617 burst | 2 | 0 | 4d4d4d | 0:0 → 1:35 | 1.35 | 0 | VelPerpendicular | 0 / 0 | 0 |
| ParticleEmitter | 14960943986 flare | 8 | 0 | ff5500 | 0:0 → 1:0 | 0.22-0.9 | 15-356 | FacingCamera | 0 / 10 | 15 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 8 | 0 | 262626 | 0:0 → 1:12 | 1.2-4.5 | 35-55 | FacingCameraWorldUp | 1 / 1 | 5 |
| Left | 14945509165 4x4/OneShot smoke | 8 | 0 | ffffff | 0:0 → 1:12 | 0.09-0.83 | 130-170 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 14475659881 smoke | 8 | 0 | ffffff | 0:0 → 1:12 | 0.09-0.83 | 130-170 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 15603834836 smoke | 8 | 0 | ffffff | 0:0 → 1:12 | 0.78-1.56 | 130-170 | FacingCamera | 0 / 0.7 | 15 |
| Wind | 15602659755 shock | 5 | 0 | ffffff | 0:0 → 1:35 | 0.16-0.77 | 3.32 | VelPerpendicular | 1 / 4 | 4.2 |
| extra | 14355738489 4x4/OneShot flipbook | 5 | 0 | ff5500 | 0:0 → 1:35 | 0.5 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Wind | 15602640682 smoke | 5 | 0 | ffffff | 0:0 → 1:45 | 0.4-3.88 | 0.5 | VelPerpendicular | 0 / 0.5 | 0 |
| extra | 15564363140 ring | 2 | 0 | ffffff | 0:0 → 1:40 | 0.2-0.4 | 0.01 | VelPerpendicular | 0 / 1 | 0 |
| Realistic_Contrast | 13781849388 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:17 1:17 | 2.5 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Fire53 | 16860479669 8x8/OneShot flipbook | 3 | 0 | ff5500 | 0:0 → 1:16 | 0.7-2 | 0.01 | VelParallel | 0 / 25 | 0 |
| Ray | 14945509165 4x4/OneShot smoke | 12 | 0 | ffffff | 0:0 → 1:35 | 1.5-4.4 | 130-170 | FacingCamera | 0 / 0.5 | 15 |
| 0.11,0.14 | 16651565286 ring | 3 | 0 | 3d3d3d | 0:0 → 1:37.79 | 0.14-0.78 | 0 | VelPerpendicular | 1 / 8 | 0 |
| 0.11,0.14 | 16431771159 4x4/OneShot flipbook | 3 | 0 | 3d3d3d | 0:0 → 1:55 | 0.11-0.43 | 18.89 | VelPerpendicular | 1 / 8 | 0 |
| 0.11,0.14 | 16431771159 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:0 → 1:75 | 0.11-0.14 | 18.89 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 15269685466 ring | 11 | 0 | ffffff | 0:0 → 1:78 | 0.1-0.3 | 0 | VelPerpendicular | 1 / 8 | 0 |

**Explosion > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Rings | 12323815100 ring | 3 | 0 | ff5d27 | 0:0 → 1:28.67±4.97 | 0.65-1.45 | 0-1.25 | VelPerpendicular | 0.55 / 1 | 0 |
| Shockwaves | 7417145436 ring | 3 | 0 | 3e3e3e | 0:0 → 1:22.38±3.88 | 0.5-1.15 | 0.01 | VelPerpendicular | 1 / 3 | 0 |
| MainWind | 7416889709 crescent | 7 | 0 | ff1d08 | 0:10.2 1:47.6±13.6 | 0.25-0.5 | 0.17 | VelPerpendicular | 1 / 6.11 | 10 |
| ParticleEmitter | 15020647902 ring | 4 | 0 | ff4e22 | 0:-10.76 → 1:21.52 | 0.22-0.99 | 0 | FacingCamera | 1 / 40 | 0 |
| m_ring | 16398294066 smoke | 20 | 0 | 0:ff6702 0.52:ff380d 1:ff2a0e | 0:0 → 1:5.54 | 0.5 | 122.44 | VelParallel | 1 / 5 | 12 |
| FloorWave | 15246579669 ring | 2 | 0 | 040407 | 0:0 → 1:20.41 | 0.35-0.5 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Stars | 9860383687 flare | 14 | 0 | 0:ff511c 1:ff270a | 0:0 → 1:0 | 0.5-1 | 78.56-157.12 | VelParallel | 1 / 10 | 9 |
| Smoke | 7216854921 smoke | 6 | 0 | 070707 | 0:0.91 → 1:18.66±4.74 | 1-2 | 0.08 | VelPerpendicular | 0.5 / 1 | 2.5 |
| Specs | 9315643956 dot | 30 | 0 | ff4314 | 0:0 0.1:0.66±0.35 1:0 | 1-2.65 | 11.7-77.33 | FacingCamera | 1 / 25 | 8 |
| Explosion | 9742491830 ring | 3 | 0 | 3e3e3e | 0:0 → 1:32.5±5.64 | 0.3-0.5 | 0.01 | VelPerpendicular | 1 / 3 | 0 |
| HandFire | 16399332442 2x2/OneShot flipbook | 30 | 0 | 0:ff5d1d 0.44:ab270d 0.72:1c06 | 0:0 0.22:5.4 1:5.09 | 0.6-1 | 10.25-40.99 | FacingCamera | 0.4 / 10 | 1.5 |
| Pebbles | 12108930755 mesh | 8 | 0 | 908e7b | 0:0.34±0.17 1:0 | 0.65-2 | 12.76-52.39 | FacingCamera | 0 / 1 | 2.5 |
| Impact | 8048608283 shock | 5 | 0 | 000000 | 0:1.73 → 1:33.47±10.77 | 0.25-0.6 | 0 | VelPerpendicular | -2 / 0 | 2 |
| Impact | 8048608283 shock | 5 | 0 | ff521d | 0:1.32 → 1:25.44±8.19 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 1 | 2 |
| DetailShards | 10843512523 streak | 25 | 0 | ff3e0e | 0:2.79±1.56 1:0 | 0.38-0.49 | 61.86-154.66 | VelParallel | 1 / 5 | 9 |
| Crescents | 15173773146 crescent | 12 | 0 | ff300b | 0:0 → 1:22.56 | 0.7 | 0.01 | VelPerpendicular | 1 / 10 | 0 |
| Smoke | 7216854921 smoke | 6 | 0 | 070707 | 0:0.91 → 1:18.66±4.74 | 1-2 | 0-22.77 | FacingCamera | 0.5 / 1 | 2.5 |
| Wind2 | 10801521805 crescent | 8 | 0 | 565656 | 0:1.8±0.98 → 1:18.78±5.26 | 0.15-0.35 | 0.39-13.92 | VelPerpendicular | 1 / 1 | 0 |
| Stars | 9860383687 flare | 14 | 0 | 0:ff511c 1:ff270a | 0:0 → 1:0 | 0.2-0.4 | 0.16 | VelParallel | 1 / 10 | 9 |
| HandFire | 16399332442 2x2/OneShot flipbook | 30 | 0 | 0:ff5d1d 0.44:ab270d 0.72:1c06 | 0:0 0.22:5.4 1:5.09 | 0.3-1.25 | 10.25-61.49 | FacingCamera | 0.4 / 10 | 3 |
| Wind | 10801521805 crescent | 12 | 0 | 565656 | 0:1.8±0.98 → 1:18.78±5.26 | 0.15-0.35 | 0.39-13.92 | VelPerpendicular | 1 / 1 | 0 |
| m_ring | 16398294066 smoke | 20 | 0 | 0:ff6702 0.52:ff380d 1:ff2a0e | 0:0 → 1:5.54 | 0.5 | 122.44 | VelParallel | 0.45 / 0 | 12 |
| Shards | 10334133791 streak | 10 | 0 | ff460e | 0:12.1±3.77 → 1:0 | 0.25 | 68.73-213.07 | VelParallel | 1 / 5 | 35 |
| Rocks | 12108930755 mesh | 12 | 0 | 908e7b | 0:0.5±0.48 1:0 | 0.5-2 | 40-80 | FacingCamera | 0 / 1 | 4.35 |
| WindLinger | 15410853312 crescent | 12 | 0 | 70260d | 0:0.22±0.44 → 1:33.86±9.49 | 1-1.6 | 0.73-1.55 | VelPerpendicular | 1 / 3 | 0 |
| Shards2 | 10334133791 streak | 10 | 0 | ff300b | 0:11.98±3.73 → 1:0 | 0.25 | 68.05-204.14 | VelParallel | 1 / 5 | 35 |
| Impact | 8048608283 shock | 5 | 0 | ff2f0a | 0:1.73 → 1:33.47±10.77 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 50 | 2 |
| GlowingSmoke | 11349426661 4x4/OneShot flipbook | 12 | 0 | 0:ff7d49 0.57:000000 1:000000 | 0:30 1:30 | 1-1.2 | 24-100 | FacingCamera | 0 / 5 | 2 |
| Detail | 11858203067 4x4/OneShot flipbook | 5 | 0 | ff320e | 0:9.25 0.42:15.38 1:19.25 | 0.45-0.65 | 48-120 | FacingCamera | 1 / 5 | 4 |
| Dots1 | 12553966047 dot | 19 | 0 | ff4830 | 0:0 → 1:0 | 0.8-1.2 | 40-120 | FacingCamera | 0.5 / 5 | 5 |
| Dots2 | 11587532719 dot | 12 | 0 | ff4830 | 0:0 0.15:2.62±1.25 1:0 | 1 | 40-120 | FacingCamera | 0.5 / 5 | 5 |
| Ring | 9581487154 ring | 2 | 0 | fffcfc | 0:5.91 → 1:49.97±4.35 | 0.25 | 0.02 | VelPerpendicular | 1 / 5 | 2 |
| Ring | 12553997499 4x4/OneShot ring | 4 | 0 | fffcfc | 0:5.91 → 1:50.55±15.31 | 0.4-0.65 | 0.02 | VelParallel | 1 / 5 | 2 |
| Scorch | 11858203067 4x4/OneShot flipbook | 5 | 0 | ff320e | 0:2.12 0.44:8.25 1:10.5 | 0.7-0.9 | 12-48 | FacingCamera | 0 / 0 | 4 |

**Explosion > Emit > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| embers4 | 17865388433 4x4/OneShot dots | 1 | 0 | aa5500 | 0:7.99±3.99 → 1:63.89±3.99 | 0.5 | 80 | FacingCamera | -1 / 55 | 6.4 |
| Fire2 | 12285525899 4x4/OneShot flipbook | 3 | 0 | ff5500 | 0:0 → 1:23.41±11.7 | 0.3-0.4 | 80 | VelParallel | 0.3 / 55 | 11.25 |

Raw dump: `structure/Golden_Fireball_Blast.txt` (every property).

Back to [[Explosions]]
