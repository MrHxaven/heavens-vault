---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - The full fire blast that EX-04 Golden Fireball Blast was cut from: 267 emitters of orange fire, slashes, flashes and dark smoke, with a point light.
> - 267 emitters, 2399 particles
> - Watched + read 2026-12-10

# PS-41 Orange Fireball Mega Blast

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | The full fire blast that EX-04 Golden Fireball Blast was cut from: 267 emitters of orange fire, slashes, flashes and dark smoke, with a point light. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Orange Fireball Mega Blast` (was `Os5`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Os5 (2 x 2 x 1.11). 267 emitters. |
| **Layers** | 267 emitters, 2399 particles per play (EmitCount sum) |
| **Colours** | `ff5500` `ff5100` `ff2600` `ffffff` `262626` `2d2d2d` `000000` `ff5d27` `3e3e3e` `ff1d08` `ff4e22` `ff6702` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.6 s an orange-white fire ring with curling flame slashes bursts with dark smoke. At ~1.2 s a wide grey smoke cloud remains, fading to ~2.4 s. Top view: a long dark smoke trail.

**Video:** `videos/batch07.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0193 angles.jpg`

**How it's built**
- **Contains all 65 layers of EX-04 Golden Fireball Blast** plus about 200 more. Many layers repeat 4–12 times (`SmokeFB1` ×12, an 8x8 flipbook).
- `ChargeLight` PointLight `ff5500` Brightness 11.
- `Flash` ×4 at 155 studs shrinking to 25 in 0.2 s; `Shockwave` ×4 to 39.

**Worth reusing**
- Study EX-04 first; this is the same kit with duplicates. Too heavy to use whole (267 emitters).

ChatGPT check: the gallery called it a "wind-up flash". Wrong: a fire explosion.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 267 | 2399 | Glow3 ×5, Fire50, Spec1 ×9, Wind ×13, extra ×13, ChargBEz, MegaBurn5, Flash ×4, Shockwave ×8, SmokeFB1 ×12 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Charge**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow3 | 6679618752 glow | 3 | 0 | ff5500 | 0:28 1:28 | 0.2 | 4 | FacingCamera | 1 / 10 | 0 |
| Fire50 | 16860461660 4x4/OneShot smoke | 2 | 0 | ff5500 | 0:6 1:6 | 0.1-0.2 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Spec1 | 10953167939 dot | 12 | 0 | ff5500 | 0:0 0.24:0.56 1:0 | 0.4-1.5 | 4-25 | FacingCamera | 1 / 5 | 3 |
| Wind | 15602659755 shock | 5 | 0 | ff5500 | 0:15 → 1:1 | 0.05-0.16 | 3.32 | VelPerpendicular | 1 / 4 | 4.2 |
| extra | 14355738489 4x4/OneShot flipbook | 5 | 0 | ff5500 | 0:15 → 1:1 | 0.1-0.3 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| ChargBEz | 14707966237 4x4/OneShot flipbook | 5 | 0 | ff5500 | 0:12 1:12 | 0.1-0.2 | 0 | VelPerpendicular | 1 / 10 | 0 |
| MegaBurn5 | 14244873614 4x4/OneShot flipbook | 35 | 0 | 0:ff5100 1:ff2600 | 0:3.4 1:3.4 | 0.1-0.5 | 0.01 | VelParallel | 0.45 / 8 | 5 |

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

**af1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flash | 14006783533 flare | 3 | 0 | ff5500 | 0:54.25 → 1:0.35 | 0.5 | 0.35 | FacingCameraWorldUp | 0 / 10 | 0 |
| Glow3 | 6679618752 glow | 3 | 0 | ff5500 | 0:19.25 1:19.25 | 0.2 | 0.35 | FacingCamera | 1 / 5 | 0 |
| Shockwave | 9649381711 burst | 5 | 0 | ffffff | 0:0 → 1:19.25 | 0.4-0.7 | 0 | VelPerpendicular | 0 / 0.6 | 0 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 25 | 0 | 262626 | 0:0±1.05 → 1:5.25±1.05 | 0.4-1.5 | 22.75-42.7 | VelPerpendicular | 1 / 1 | 8 |
| Wind12 | 17052342455 shock | 5 | 0 | 0:2d2d2d 1:000000 | 0:0±1.05 → 1:12.25±1.05 | 0.5-3 | 0.35-5.25 | VelPerpendicular | 1 / 5 | 3 |
| Spec1 | 10953167939 dot | 20 | 0 | ff5500 | 0:0.3±0.3 → 1:0 | 0.4-1.5 | 13.3-50.75 | FacingCamera | 1 / 5 | 6 |
| Spec1 | 10953167939 dot | 20 | 0 | 000000 | 0:0.3±0.3 → 1:0 | 0.4-1.5 | 13.3-50.75 | FacingCamera | 0 / 0 | 6 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 15 | 0 | 262626 | 0:0 → 1:5.25 | 0.8-1.8 | 19.25-40.25 | VelPerpendicular | 1 / 1 | 5 |
| Shockwave | 17052235477 smoke | 5 | 0 | ffffff | 0:0 → 1:12.25 | 0.7-2.3 | 0 | VelPerpendicular | 1 / 1 | 0 |
| extra | 15556496824 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:0 → 1:15.75 | 0.3-0.8 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| Lightning | 17052634665 4x4/OneShot flipbook | 3 | 0 | ff5500 | 0:7 1:7 | 0.3-0.65 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Lightning | 17052595352 4x4/OneShot flipbook | 2 | 0 | ff5500 | 0:7.35 1:7.35 | 0.3-0.6 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Smudge1 | 10358202617 burst | 2 | 0 | 4d4d4d | 0:0 → 1:12.25 | 1.35 | 0 | VelPerpendicular | 0 / 0 | 0 |
| ParticleEmitter | 14960943986 flare | 8 | 0 | ff5500 | 0:0 → 1:0 | 0.22-0.9 | 5.25-124.6 | FacingCamera | 0 / 10 | 15 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 8 | 0 | 262626 | 0:0 → 1:4.2 | 1.2-4.5 | 12.25-19.25 | FacingCameraWorldUp | 1 / 1 | 5 |
| Left | 14945509165 4x4/OneShot smoke | 8 | 0 | ffffff | 0:0 → 1:4.2 | 0.09-0.83 | 45.5-59.5 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 14475659881 smoke | 8 | 0 | ffffff | 0:0 → 1:4.2 | 0.09-0.83 | 45.5-59.5 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 15603834836 smoke | 8 | 0 | ffffff | 0:0 → 1:4.2 | 0.78-1.56 | 45.5-59.5 | FacingCamera | 0 / 0.7 | 15 |
| Wind | 15602659755 shock | 5 | 0 | ffffff | 0:0 → 1:12.25 | 0.16-0.77 | 1.16 | VelPerpendicular | 1 / 4 | 4.2 |
| extra | 14355738489 4x4/OneShot flipbook | 5 | 0 | ff5500 | 0:0 → 1:12.25 | 0.5 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Wind | 15602640682 smoke | 5 | 0 | ffffff | 0:0 → 1:15.75 | 0.4-3.88 | 0.17 | VelPerpendicular | 0 / 0.5 | 0 |
| extra | 15564363140 ring | 2 | 0 | ffffff | 0:0 → 1:14 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Realistic_Contrast | 13781849388 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:5.95 1:5.95 | 2.5 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Fire53 | 16860479669 8x8/OneShot flipbook | 3 | 0 | ff5500 | 0:0 → 1:5.6 | 0.7-2 | 0 | VelParallel | 0 / 25 | 0 |
| Ray | 14945509165 4x4/OneShot smoke | 12 | 0 | ffffff | 0:0 → 1:12.25 | 1.5-4.4 | 45.5-59.5 | FacingCamera | 0 / 0.5 | 15 |
| 0.11,0.14 | 16651565286 ring | 3 | 0 | 3d3d3d | 0:0 → 1:13.22 | 0.14-0.78 | 0 | VelPerpendicular | 1 / 8 | 0 |
| 0.11,0.14 | 16431771159 4x4/OneShot flipbook | 3 | 0 | 3d3d3d | 0:0 → 1:19.25 | 0.11-0.43 | 6.61 | VelPerpendicular | 1 / 8 | 0 |
| 0.11,0.14 | 16431771159 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:0 → 1:26.25 | 0.11-0.14 | 6.61 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 15269685466 ring | 11 | 0 | ffffff | 0:0 → 1:27.3 | 0.1-0.3 | 0 | VelPerpendicular | 1 / 8 | 0 |

**af1 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Rings | 12323815100 ring | 3 | 0 | ff5d27 | 0:0 → 1:10.04±1.74 | 0.65-1.45 | 0-0.44 | VelPerpendicular | 0.55 / 1 | 0 |
| Shockwaves | 7417145436 ring | 3 | 0 | 3e3e3e | 0:0 → 1:7.83±1.36 | 0.5-1.15 | 0 | VelPerpendicular | 1 / 3 | 0 |
| MainWind | 7416889709 crescent | 7 | 0 | ff1d08 | 0:3.57 1:16.66±4.76 | 0.25-0.5 | 0.06 | VelPerpendicular | 1 / 6.11 | 10 |
| ParticleEmitter | 15020647902 ring | 4 | 0 | ff4e22 | 0:-3.77 → 1:7.53 | 0.22-0.99 | 0 | FacingCamera | 1 / 40 | 0 |
| m_ring | 16398294066 smoke | 20 | 0 | 0:ff6702 0.52:ff380d 1:ff2a0e | 0:0 → 1:1.94 | 0.5 | 42.86 | VelParallel | 1 / 5 | 12 |
| FloorWave | 15246579669 ring | 2 | 0 | 040407 | 0:0 → 1:7.14 | 0.35-0.5 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Stars | 9860383687 flare | 14 | 0 | 0:ff511c 1:ff270a | 0:0 → 1:0 | 0.5-1 | 27.5-54.99 | VelParallel | 1 / 10 | 9 |
| Smoke | 7216854921 smoke | 6 | 0 | 070707 | 0:0.32 → 1:6.53±1.66 | 1-2 | 0.03 | VelPerpendicular | 0.5 / 1 | 2.5 |
| Specs | 9315643956 dot | 30 | 0 | ff4314 | 0:0 0.1:0.23±0.12 1:0 | 1-2.65 | 4.09-27.07 | FacingCamera | 1 / 25 | 8 |
| Explosion | 9742491830 ring | 3 | 0 | 3e3e3e | 0:0 → 1:11.38±1.97 | 0.3-0.5 | 0 | VelPerpendicular | 1 / 3 | 0 |
| HandFire | 16399332442 2x2/OneShot flipbook | 30 | 0 | 0:ff5d1d 0.44:ab270d 0.72:1c06 | 0:0 0.22:1.89 1:1.78 | 0.6-1 | 3.59-14.35 | FacingCamera | 0.4 / 10 | 1.5 |
| Pebbles | 12108930755 mesh | 8 | 0 | 908e7b | 0:0.12±0.06 1:0 | 0.65-2 | 4.47-18.34 | FacingCamera | 0 / 1 | 2.5 |
| Impact | 8048608283 shock | 5 | 0 | 000000 | 0:0.61 → 1:11.71±3.77 | 0.25-0.6 | 0 | VelPerpendicular | -2 / 0 | 2 |
| Impact | 8048608283 shock | 5 | 0 | ff521d | 0:0.46 → 1:8.9±2.87 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 1 | 2 |
| DetailShards | 10843512523 streak | 25 | 0 | ff3e0e | 0:0.98±0.55 1:0 | 0.38-0.49 | 21.65-54.13 | VelParallel | 1 / 5 | 9 |
| Crescents | 15173773146 crescent | 12 | 0 | ff300b | 0:0 → 1:7.9 | 0.7 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Smoke | 7216854921 smoke | 6 | 0 | 070707 | 0:0.32 → 1:6.53±1.66 | 1-2 | 0-7.97 | FacingCamera | 0.5 / 1 | 2.5 |
| Wind2 | 10801521805 crescent | 8 | 0 | 565656 | 0:0.63±0.34 → 1:6.57±1.84 | 0.15-0.35 | 0.14-4.87 | VelPerpendicular | 1 / 1 | 0 |
| Stars | 9860383687 flare | 14 | 0 | 0:ff511c 1:ff270a | 0:0 → 1:0 | 0.2-0.4 | 0.06 | VelParallel | 1 / 10 | 9 |
| HandFire | 16399332442 2x2/OneShot flipbook | 30 | 0 | 0:ff5d1d 0.44:ab270d 0.72:1c06 | 0:0 0.22:1.89 1:1.78 | 0.3-1.25 | 3.59-21.52 | FacingCamera | 0.4 / 10 | 3 |
| Wind | 10801521805 crescent | 12 | 0 | 565656 | 0:0.63±0.34 → 1:6.57±1.84 | 0.15-0.35 | 0.14-4.87 | VelPerpendicular | 1 / 1 | 0 |
| m_ring | 16398294066 smoke | 20 | 0 | 0:ff6702 0.52:ff380d 1:ff2a0e | 0:0 → 1:1.94 | 0.5 | 42.86 | VelParallel | 0.45 / 0 | 12 |
| Shards | 10334133791 streak | 10 | 0 | ff460e | 0:4.23±1.32 → 1:0 | 0.25 | 24.06-74.57 | VelParallel | 1 / 5 | 35 |
| Rocks | 12108930755 mesh | 12 | 0 | 908e7b | 0:0.17±0.17 1:0 | 0.5-2 | 14-28 | FacingCamera | 0 / 1 | 4.35 |
| WindLinger | 15410853312 crescent | 12 | 0 | 70260d | 0:0.08±0.15 → 1:11.85±3.32 | 1-1.6 | 0.26-0.54 | VelPerpendicular | 1 / 3 | 0 |
| Shards2 | 10334133791 streak | 10 | 0 | ff300b | 0:4.19±1.31 → 1:0 | 0.25 | 23.82-71.45 | VelParallel | 1 / 5 | 35 |
| Impact | 8048608283 shock | 5 | 0 | ff2f0a | 0:0.61 → 1:11.71±3.77 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 50 | 2 |
| GlowingSmoke | 11349426661 4x4/OneShot flipbook | 12 | 0 | 0:ff7d49 0.57:000000 1:000000 | 0:10.5 1:10.5 | 1-1.2 | 8.4-35 | FacingCamera | 0 / 5 | 2 |
| Detail | 11858203067 4x4/OneShot flipbook | 5 | 0 | ff320e | 0:3.24 0.42:5.38 1:6.74 | 0.45-0.65 | 16.8-42 | FacingCamera | 1 / 5 | 4 |
| Dots1 | 12553966047 dot | 19 | 0 | ff4830 | 0:0 → 1:0 | 0.8-1.2 | 14-42 | FacingCamera | 0.5 / 5 | 5 |
| Dots2 | 11587532719 dot | 12 | 0 | ff4830 | 0:0 0.15:0.92±0.44 1:0 | 1 | 14-42 | FacingCamera | 0.5 / 5 | 5 |
| Ring | 9581487154 ring | 2 | 0 | fffcfc | 0:2.07 → 1:17.49±1.52 | 0.25 | 0.01 | VelPerpendicular | 1 / 5 | 2 |
| Ring | 12553997499 4x4/OneShot ring | 4 | 0 | fffcfc | 0:2.07 → 1:17.69±5.36 | 0.4-0.65 | 0.01 | VelParallel | 1 / 5 | 2 |
| Scorch | 11858203067 4x4/OneShot flipbook | 5 | 0 | ff320e | 0:0.74 0.44:2.89 1:3.67 | 0.7-0.9 | 4.2-16.8 | FacingCamera | 0 / 0 | 4 |

**af1 > Emit > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| embers4 | 17865388433 4x4/OneShot dots | 1 | 0 | aa5500 | 0:2.79±1.4 → 1:22.36±1.4 | 0.5 | 28 | FacingCamera | -1 / 55 | 6.4 |
| Fire2 | 12285525899 4x4/OneShot flipbook | 3 | 0 | ff5500 | 0:0 → 1:8.19±4.1 | 0.3-0.4 | 28 | VelParallel | 0.3 / 55 | 11.25 |

**af2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flash | 14006783533 flare | 3 | 0 | ff5500 | 0:78.12 → 1:0.5 | 0.5 | 0.5 | FacingCameraWorldUp | 0 / 10 | 0 |
| Glow3 | 6679618752 glow | 3 | 0 | ff5500 | 0:27.72 1:27.72 | 0.2 | 0.5 | FacingCamera | 1 / 5 | 0 |
| Shockwave | 9649381711 burst | 5 | 0 | ffffff | 0:0 → 1:27.72 | 0.4-0.7 | 0 | VelPerpendicular | 0 / 0.6 | 0 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 25 | 0 | 262626 | 0:0±1.51 → 1:7.56±1.51 | 0.4-1.5 | 32.76-61.49 | VelPerpendicular | 1 / 1 | 8 |
| Wind12 | 17052342455 shock | 5 | 0 | 0:2d2d2d 1:000000 | 0:0±1.51 → 1:17.64±1.51 | 0.5-3 | 0.5-7.56 | VelPerpendicular | 1 / 5 | 3 |
| Spec1 | 10953167939 dot | 20 | 0 | ff5500 | 0:0.43±0.43 → 1:0 | 0.4-1.5 | 19.15-73.08 | FacingCamera | 1 / 5 | 6 |
| Spec1 | 10953167939 dot | 20 | 0 | 000000 | 0:0.43±0.43 → 1:0 | 0.4-1.5 | 19.15-73.08 | FacingCamera | 0 / 0 | 6 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 15 | 0 | 262626 | 0:0 → 1:7.56 | 0.8-1.8 | 27.72-57.96 | VelPerpendicular | 1 / 1 | 5 |
| Shockwave | 17052235477 smoke | 5 | 0 | ffffff | 0:0 → 1:17.64 | 0.7-2.3 | 0 | VelPerpendicular | 1 / 1 | 0 |
| extra | 15556496824 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:0 → 1:22.68 | 0.3-0.8 | 0.01 | VelPerpendicular | 0 / 0.5 | 0 |
| Lightning | 17052634665 4x4/OneShot flipbook | 3 | 0 | ff5500 | 0:10.08 1:10.08 | 0.3-0.65 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Lightning | 17052595352 4x4/OneShot flipbook | 2 | 0 | ff5500 | 0:10.58 1:10.58 | 0.3-0.6 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Smudge1 | 10358202617 burst | 2 | 0 | 4d4d4d | 0:0 → 1:17.64 | 1.35 | 0 | VelPerpendicular | 0 / 0 | 0 |
| ParticleEmitter | 14960943986 flare | 8 | 0 | ff5500 | 0:0 → 1:0 | 0.22-0.9 | 7.56-179.42 | FacingCamera | 0 / 10 | 15 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 8 | 0 | 262626 | 0:0 → 1:6.05 | 1.2-4.5 | 17.64-27.72 | FacingCameraWorldUp | 1 / 1 | 5 |
| Left | 14945509165 4x4/OneShot smoke | 8 | 0 | ffffff | 0:0 → 1:6.05 | 0.09-0.83 | 65.52-85.68 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 14475659881 smoke | 8 | 0 | ffffff | 0:0 → 1:6.05 | 0.09-0.83 | 65.52-85.68 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 15603834836 smoke | 8 | 0 | ffffff | 0:0 → 1:6.05 | 0.78-1.56 | 65.52-85.68 | FacingCamera | 0 / 0.7 | 15 |
| Wind | 15602659755 shock | 5 | 0 | ffffff | 0:0 → 1:17.64 | 0.16-0.77 | 1.67 | VelPerpendicular | 1 / 4 | 4.2 |
| extra | 14355738489 4x4/OneShot flipbook | 5 | 0 | ff5500 | 0:0 → 1:17.64 | 0.5 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Wind | 15602640682 smoke | 5 | 0 | ffffff | 0:0 → 1:22.68 | 0.4-3.88 | 0.25 | VelPerpendicular | 0 / 0.5 | 0 |
| extra | 15564363140 ring | 2 | 0 | ffffff | 0:0 → 1:20.16 | 0.2-0.4 | 0.01 | VelPerpendicular | 0 / 1 | 0 |
| Realistic_Contrast | 13781849388 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:8.57 1:8.57 | 2.5 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Fire53 | 16860479669 8x8/OneShot flipbook | 3 | 0 | ff5500 | 0:0 → 1:8.06 | 0.7-2 | 0.01 | VelParallel | 0 / 25 | 0 |
| Ray | 14945509165 4x4/OneShot smoke | 12 | 0 | ffffff | 0:0 → 1:17.64 | 1.5-4.4 | 65.52-85.68 | FacingCamera | 0 / 0.5 | 15 |
| 0.11,0.14 | 16651565286 ring | 3 | 0 | 3d3d3d | 0:0 → 1:19.04 | 0.14-0.78 | 0 | VelPerpendicular | 1 / 8 | 0 |
| 0.11,0.14 | 16431771159 4x4/OneShot flipbook | 3 | 0 | 3d3d3d | 0:0 → 1:27.72 | 0.11-0.43 | 9.52 | VelPerpendicular | 1 / 8 | 0 |
| 0.11,0.14 | 16431771159 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:0 → 1:37.8 | 0.11-0.14 | 9.52 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 15269685466 ring | 11 | 0 | ffffff | 0:0 → 1:39.31 | 0.1-0.3 | 0 | VelPerpendicular | 1 / 8 | 0 |

**af2 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Rings | 12323815100 ring | 3 | 0 | ff5d27 | 0:0 → 1:14.45±2.51 | 0.65-1.45 | 0-0.63 | VelPerpendicular | 0.55 / 1 | 0 |
| Shockwaves | 7417145436 ring | 3 | 0 | 3e3e3e | 0:0 → 1:11.28±1.96 | 0.5-1.15 | 0 | VelPerpendicular | 1 / 3 | 0 |
| MainWind | 7416889709 crescent | 7 | 0 | ff1d08 | 0:5.14 1:23.99±6.85 | 0.25-0.5 | 0.09 | VelPerpendicular | 1 / 6.11 | 10 |
| ParticleEmitter | 15020647902 ring | 4 | 0 | ff4e22 | 0:-5.42 → 1:10.85 | 0.22-0.99 | 0 | FacingCamera | 1 / 40 | 0 |
| m_ring | 16398294066 smoke | 20 | 0 | 0:ff6702 0.52:ff380d 1:ff2a0e | 0:0 → 1:2.79 | 0.5 | 61.71 | VelParallel | 1 / 5 | 12 |
| FloorWave | 15246579669 ring | 2 | 0 | 040407 | 0:0 → 1:10.29 | 0.35-0.5 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Stars | 9860383687 flare | 14 | 0 | 0:ff511c 1:ff270a | 0:0 → 1:0 | 0.5-1 | 39.59-79.19 | VelParallel | 1 / 10 | 9 |
| Smoke | 7216854921 smoke | 6 | 0 | 070707 | 0:0.46 → 1:9.4±2.39 | 1-2 | 0.04 | VelPerpendicular | 0.5 / 1 | 2.5 |
| Specs | 9315643956 dot | 30 | 0 | ff4314 | 0:0 0.1:0.33±0.18 1:0 | 1-2.65 | 5.9-38.97 | FacingCamera | 1 / 25 | 8 |
| Explosion | 9742491830 ring | 3 | 0 | 3e3e3e | 0:0 → 1:16.38±2.84 | 0.3-0.5 | 0.01 | VelPerpendicular | 1 / 3 | 0 |
| HandFire | 16399332442 2x2/OneShot flipbook | 30 | 0 | 0:ff5d1d 0.44:ab270d 0.72:1c06 | 0:0 0.22:2.72 1:2.57 | 0.6-1 | 5.16-20.66 | FacingCamera | 0.4 / 10 | 1.5 |
| Pebbles | 12108930755 mesh | 8 | 0 | 908e7b | 0:0.17±0.08 1:0 | 0.65-2 | 6.43-26.4 | FacingCamera | 0 / 1 | 2.5 |
| Impact | 8048608283 shock | 5 | 0 | 000000 | 0:0.87 → 1:16.87±5.43 | 0.25-0.6 | 0 | VelPerpendicular | -2 / 0 | 2 |
| Impact | 8048608283 shock | 5 | 0 | ff521d | 0:0.66 → 1:12.82±4.13 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 1 | 2 |
| DetailShards | 10843512523 streak | 25 | 0 | ff3e0e | 0:1.41±0.79 1:0 | 0.38-0.49 | 31.18-77.95 | VelParallel | 1 / 5 | 9 |
| Crescents | 15173773146 crescent | 12 | 0 | ff300b | 0:0 → 1:11.37 | 0.7 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Smoke | 7216854921 smoke | 6 | 0 | 070707 | 0:0.46 → 1:9.4±2.39 | 1-2 | 0-11.48 | FacingCamera | 0.5 / 1 | 2.5 |
| Wind2 | 10801521805 crescent | 8 | 0 | 565656 | 0:0.91±0.5 → 1:9.46±2.65 | 0.15-0.35 | 0.19-7.02 | VelPerpendicular | 1 / 1 | 0 |
| Stars | 9860383687 flare | 14 | 0 | 0:ff511c 1:ff270a | 0:0 → 1:0 | 0.2-0.4 | 0.08 | VelParallel | 1 / 10 | 9 |
| HandFire | 16399332442 2x2/OneShot flipbook | 30 | 0 | 0:ff5d1d 0.44:ab270d 0.72:1c06 | 0:0 0.22:2.72 1:2.57 | 0.3-1.25 | 5.16-30.99 | FacingCamera | 0.4 / 10 | 3 |
| Wind | 10801521805 crescent | 12 | 0 | 565656 | 0:0.91±0.5 → 1:9.46±2.65 | 0.15-0.35 | 0.19-7.02 | VelPerpendicular | 1 / 1 | 0 |
| m_ring | 16398294066 smoke | 20 | 0 | 0:ff6702 0.52:ff380d 1:ff2a0e | 0:0 → 1:2.79 | 0.5 | 61.71 | VelParallel | 0.45 / 0 | 12 |
| Shards | 10334133791 streak | 10 | 0 | ff460e | 0:6.1±1.9 → 1:0 | 0.25 | 34.64-107.39 | VelParallel | 1 / 5 | 35 |
| Rocks | 12108930755 mesh | 12 | 0 | 908e7b | 0:0.25±0.24 1:0 | 0.5-2 | 20.16-40.32 | FacingCamera | 0 / 1 | 4.35 |
| WindLinger | 15410853312 crescent | 12 | 0 | 70260d | 0:0.11±0.22 → 1:17.07±4.78 | 1-1.6 | 0.37-0.78 | VelPerpendicular | 1 / 3 | 0 |
| Shards2 | 10334133791 streak | 10 | 0 | ff300b | 0:6.04±1.88 → 1:0 | 0.25 | 34.29-102.88 | VelParallel | 1 / 5 | 35 |
| Impact | 8048608283 shock | 5 | 0 | ff2f0a | 0:0.87 → 1:16.87±5.43 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 50 | 2 |
| GlowingSmoke | 11349426661 4x4/OneShot flipbook | 12 | 0 | 0:ff7d49 0.57:000000 1:000000 | 0:15.12 1:15.12 | 1-1.2 | 12.1-50.4 | FacingCamera | 0 / 5 | 2 |
| Detail | 11858203067 4x4/OneShot flipbook | 5 | 0 | ff320e | 0:4.66 0.42:7.75 1:9.7 | 0.45-0.65 | 24.19-60.48 | FacingCamera | 1 / 5 | 4 |
| Dots1 | 12553966047 dot | 19 | 0 | ff4830 | 0:0 → 1:0 | 0.8-1.2 | 20.16-60.48 | FacingCamera | 0.5 / 5 | 5 |
| Dots2 | 11587532719 dot | 12 | 0 | ff4830 | 0:0 0.15:1.32±0.63 1:0 | 1 | 20.16-60.48 | FacingCamera | 0.5 / 5 | 5 |
| Ring | 9581487154 ring | 2 | 0 | fffcfc | 0:2.98 → 1:25.18±2.19 | 0.25 | 0.01 | VelPerpendicular | 1 / 5 | 2 |
| Ring | 12553997499 4x4/OneShot ring | 4 | 0 | fffcfc | 0:2.98 → 1:25.48±7.72 | 0.4-0.65 | 0.01 | VelParallel | 1 / 5 | 2 |
| Scorch | 11858203067 4x4/OneShot flipbook | 5 | 0 | ff320e | 0:1.07 0.44:4.16 1:5.29 | 0.7-0.9 | 6.05-24.19 | FacingCamera | 0 / 0 | 4 |

**af2 > Emit > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| embers4 | 17865388433 4x4/OneShot dots | 1 | 0 | aa5500 | 0:4.02±2.01 → 1:32.2±2.01 | 0.5 | 40.32 | FacingCamera | -1 / 55 | 6.4 |
| Fire2 | 12285525899 4x4/OneShot flipbook | 3 | 0 | ff5500 | 0:0 → 1:11.8±5.9 | 0.3-0.4 | 40.32 | VelParallel | 0.3 / 55 | 11.25 |

**af3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flash | 14006783533 flare | 3 | 0 | ff5500 | 0:93.74 → 1:0.6 | 0.5 | 0.6 | FacingCameraWorldUp | 0 / 10 | 0 |
| Glow3 | 6679618752 glow | 3 | 0 | ff5500 | 0:33.26 1:33.26 | 0.2 | 0.6 | FacingCamera | 1 / 5 | 0 |
| Shockwave | 9649381711 burst | 5 | 0 | ffffff | 0:0 → 1:33.26 | 0.4-0.7 | 0 | VelPerpendicular | 0 / 0.6 | 0 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 25 | 0 | 262626 | 0:0±1.81 → 1:9.07±1.81 | 0.4-1.5 | 39.31-73.79 | VelPerpendicular | 1 / 1 | 8 |
| Wind12 | 17052342455 shock | 5 | 0 | 0:2d2d2d 1:000000 | 0:0±1.81 → 1:21.17±1.81 | 0.5-3 | 0.6-9.07 | VelPerpendicular | 1 / 5 | 3 |
| Spec1 | 10953167939 dot | 20 | 0 | ff5500 | 0:0.52±0.52 → 1:0 | 0.4-1.5 | 22.98-87.7 | FacingCamera | 1 / 5 | 6 |
| Spec1 | 10953167939 dot | 20 | 0 | 000000 | 0:0.52±0.52 → 1:0 | 0.4-1.5 | 22.98-87.7 | FacingCamera | 0 / 0 | 6 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 15 | 0 | 262626 | 0:0 → 1:9.07 | 0.8-1.8 | 33.26-69.55 | VelPerpendicular | 1 / 1 | 5 |
| Shockwave | 17052235477 smoke | 5 | 0 | ffffff | 0:0 → 1:21.17 | 0.7-2.3 | 0 | VelPerpendicular | 1 / 1 | 0 |
| extra | 15556496824 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:0 → 1:27.22 | 0.3-0.8 | 0.01 | VelPerpendicular | 0 / 0.5 | 0 |
| Lightning | 17052634665 4x4/OneShot flipbook | 3 | 0 | ff5500 | 0:12.1 1:12.1 | 0.3-0.65 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Lightning | 17052595352 4x4/OneShot flipbook | 2 | 0 | ff5500 | 0:12.7 1:12.7 | 0.3-0.6 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Smudge1 | 10358202617 burst | 2 | 0 | 4d4d4d | 0:0 → 1:21.17 | 1.35 | 0 | VelPerpendicular | 0 / 0 | 0 |
| ParticleEmitter | 14960943986 flare | 8 | 0 | ff5500 | 0:0 → 1:0 | 0.22-0.9 | 9.07-215.31 | FacingCamera | 0 / 10 | 15 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 8 | 0 | 262626 | 0:0 → 1:7.26 | 1.2-4.5 | 21.17-33.26 | FacingCameraWorldUp | 1 / 1 | 5 |
| Left | 14945509165 4x4/OneShot smoke | 8 | 0 | ffffff | 0:0 → 1:7.26 | 0.09-0.83 | 78.62-102.82 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 14475659881 smoke | 8 | 0 | ffffff | 0:0 → 1:7.26 | 0.09-0.83 | 78.62-102.82 | FacingCamera | 0.2 / 0.5 | 15 |
| Left | 15603834836 smoke | 8 | 0 | ffffff | 0:0 → 1:7.26 | 0.78-1.56 | 78.62-102.82 | FacingCamera | 0 / 0.7 | 15 |
| Wind | 15602659755 shock | 5 | 0 | ffffff | 0:0 → 1:21.17 | 0.16-0.77 | 2.01 | VelPerpendicular | 1 / 4 | 4.2 |
| extra | 14355738489 4x4/OneShot flipbook | 5 | 0 | ff5500 | 0:0 → 1:21.17 | 0.5 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Wind | 15602640682 smoke | 5 | 0 | ffffff | 0:0 → 1:27.22 | 0.4-3.88 | 0.3 | VelPerpendicular | 0 / 0.5 | 0 |
| extra | 15564363140 ring | 2 | 0 | ffffff | 0:0 → 1:24.19 | 0.2-0.4 | 0.01 | VelPerpendicular | 0 / 1 | 0 |
| Realistic_Contrast | 13781849388 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:10.28 1:10.28 | 2.5 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Fire53 | 16860479669 8x8/OneShot flipbook | 3 | 0 | ff5500 | 0:0 → 1:9.68 | 0.7-2 | 0.01 | VelParallel | 0 / 25 | 0 |
| Ray | 14945509165 4x4/OneShot smoke | 12 | 0 | ffffff | 0:0 → 1:21.17 | 1.5-4.4 | 78.62-102.82 | FacingCamera | 0 / 0.5 | 15 |
| 0.11,0.14 | 16651565286 ring | 3 | 0 | 3d3d3d | 0:0 → 1:22.85 | 0.14-0.78 | 0 | VelPerpendicular | 1 / 8 | 0 |
| 0.11,0.14 | 16431771159 4x4/OneShot flipbook | 3 | 0 | 3d3d3d | 0:0 → 1:33.26 | 0.11-0.43 | 11.43 | VelPerpendicular | 1 / 8 | 0 |
| 0.11,0.14 | 16431771159 4x4/OneShot flipbook | 3 | 0 | ffffff | 0:0 → 1:45.36 | 0.11-0.14 | 11.43 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 15269685466 ring | 11 | 0 | ffffff | 0:0 → 1:47.17 | 0.1-0.3 | 0 | VelPerpendicular | 1 / 8 | 0 |

**af3 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Rings | 12323815100 ring | 3 | 0 | ff5d27 | 0:0 → 1:17.34±3.01 | 0.65-1.45 | 0-0.76 | VelPerpendicular | 0.55 / 1 | 0 |
| Shockwaves | 7417145436 ring | 3 | 0 | 3e3e3e | 0:0 → 1:13.54±2.35 | 0.5-1.15 | 0 | VelPerpendicular | 1 / 3 | 0 |
| MainWind | 7416889709 crescent | 7 | 0 | ff1d08 | 0:6.17 1:28.79±8.22 | 0.25-0.5 | 0.1 | VelPerpendicular | 1 / 6.11 | 10 |
| ParticleEmitter | 15020647902 ring | 4 | 0 | ff4e22 | 0:-6.51 → 1:13.02 | 0.22-0.99 | 0 | FacingCamera | 1 / 40 | 0 |
| m_ring | 16398294066 smoke | 20 | 0 | 0:ff6702 0.52:ff380d 1:ff2a0e | 0:0 → 1:3.35 | 0.5 | 74.05 | VelParallel | 1 / 5 | 12 |
| FloorWave | 15246579669 ring | 2 | 0 | 040407 | 0:0 → 1:12.34 | 0.35-0.5 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Stars | 9860383687 flare | 14 | 0 | 0:ff511c 1:ff270a | 0:0 → 1:0 | 0.5-1 | 47.51-95.02 | VelParallel | 1 / 10 | 9 |
| Smoke | 7216854921 smoke | 6 | 0 | 070707 | 0:0.55 → 1:11.28±2.87 | 1-2 | 0.05 | VelPerpendicular | 0.5 / 1 | 2.5 |
| Specs | 9315643956 dot | 30 | 0 | ff4314 | 0:0 0.1:0.4±0.21 1:0 | 1-2.65 | 7.08-46.77 | FacingCamera | 1 / 25 | 8 |
| Explosion | 9742491830 ring | 3 | 0 | 3e3e3e | 0:0 → 1:19.66±3.41 | 0.3-0.5 | 0.01 | VelPerpendicular | 1 / 3 | 0 |
| HandFire | 16399332442 2x2/OneShot flipbook | 30 | 0 | 0:ff5d1d 0.44:ab270d 0.72:1c06 | 0:0 0.22:3.27 1:3.08 | 0.6-1 | 6.2-24.79 | FacingCamera | 0.4 / 10 | 1.5 |
| Pebbles | 12108930755 mesh | 8 | 0 | 908e7b | 0:0.2±0.1 1:0 | 0.65-2 | 7.72-31.69 | FacingCamera | 0 / 1 | 2.5 |
| Impact | 8048608283 shock | 5 | 0 | 000000 | 0:1.05 → 1:20.24±6.51 | 0.25-0.6 | 0 | VelPerpendicular | -2 / 0 | 2 |
| Impact | 8048608283 shock | 5 | 0 | ff521d | 0:0.8 → 1:15.39±4.95 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 1 | 2 |
| DetailShards | 10843512523 streak | 25 | 0 | ff3e0e | 0:1.69±0.95 1:0 | 0.38-0.49 | 37.41-93.54 | VelParallel | 1 / 5 | 9 |
| Crescents | 15173773146 crescent | 12 | 0 | ff300b | 0:0 → 1:13.64 | 0.7 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Smoke | 7216854921 smoke | 6 | 0 | 070707 | 0:0.55 → 1:11.28±2.87 | 1-2 | 0-13.77 | FacingCamera | 0.5 / 1 | 2.5 |
| Wind2 | 10801521805 crescent | 8 | 0 | 565656 | 0:1.09±0.59 → 1:11.36±3.18 | 0.15-0.35 | 0.23-8.42 | VelPerpendicular | 1 / 1 | 0 |
| Stars | 9860383687 flare | 14 | 0 | 0:ff511c 1:ff270a | 0:0 → 1:0 | 0.2-0.4 | 0.1 | VelParallel | 1 / 10 | 9 |
| HandFire | 16399332442 2x2/OneShot flipbook | 30 | 0 | 0:ff5d1d 0.44:ab270d 0.72:1c06 | 0:0 0.22:3.27 1:3.08 | 0.3-1.25 | 6.2-37.19 | FacingCamera | 0.4 / 10 | 3 |
| Wind | 10801521805 crescent | 12 | 0 | 565656 | 0:1.09±0.59 → 1:11.36±3.18 | 0.15-0.35 | 0.23-8.42 | VelPerpendicular | 1 / 1 | 0 |
| m_ring | 16398294066 smoke | 20 | 0 | 0:ff6702 0.52:ff380d 1:ff2a0e | 0:0 → 1:3.35 | 0.5 | 74.05 | VelParallel | 0.45 / 0 | 12 |
| Shards | 10334133791 streak | 10 | 0 | ff460e | 0:7.32±2.28 → 1:0 | 0.25 | 41.57-128.87 | VelParallel | 1 / 5 | 35 |
| Rocks | 12108930755 mesh | 12 | 0 | 908e7b | 0:0.3±0.29 1:0 | 0.5-2 | 24.19-48.38 | FacingCamera | 0 / 1 | 4.35 |
| WindLinger | 15410853312 crescent | 12 | 0 | 70260d | 0:0.13±0.26 → 1:20.48±5.74 | 1-1.6 | 0.44-0.94 | VelPerpendicular | 1 / 3 | 0 |
| Shards2 | 10334133791 streak | 10 | 0 | ff300b | 0:7.24±2.26 → 1:0 | 0.25 | 41.15-123.46 | VelParallel | 1 / 5 | 35 |
| Impact | 8048608283 shock | 5 | 0 | ff2f0a | 0:1.05 → 1:20.24±6.51 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 50 | 2 |
| GlowingSmoke | 11349426661 4x4/OneShot flipbook | 12 | 0 | 0:ff7d49 0.57:000000 1:000000 | 0:18.14 1:18.14 | 1-1.2 | 14.52-60.48 | FacingCamera | 0 / 5 | 2 |
| Detail | 11858203067 4x4/OneShot flipbook | 5 | 0 | ff320e | 0:5.59 0.42:9.3 1:11.64 | 0.45-0.65 | 29.03-72.58 | FacingCamera | 1 / 5 | 4 |
| Dots1 | 12553966047 dot | 19 | 0 | ff4830 | 0:0 → 1:0 | 0.8-1.2 | 24.19-72.58 | FacingCamera | 0.5 / 5 | 5 |
| Dots2 | 11587532719 dot | 12 | 0 | ff4830 | 0:0 0.15:1.59±0.76 1:0 | 1 | 24.19-72.58 | FacingCamera | 0.5 / 5 | 5 |
| Ring | 9581487154 ring | 2 | 0 | fffcfc | 0:3.57 → 1:30.22±2.63 | 0.25 | 0.01 | VelPerpendicular | 1 / 5 | 2 |
| Ring | 12553997499 4x4/OneShot ring | 4 | 0 | fffcfc | 0:3.57 → 1:30.57±9.26 | 0.4-0.65 | 0.01 | VelParallel | 1 / 5 | 2 |
| Scorch | 11858203067 4x4/OneShot flipbook | 5 | 0 | ff320e | 0:1.29 0.44:4.99 1:6.35 | 0.7-0.9 | 7.26-29.03 | FacingCamera | 0 / 0 | 4 |

**af3 > Emit > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| embers4 | 17865388433 4x4/OneShot dots | 1 | 0 | aa5500 | 0:4.83±2.41 → 1:38.64±2.41 | 0.5 | 48.38 | FacingCamera | -1 / 55 | 6.4 |
| Fire2 | 12285525899 4x4/OneShot flipbook | 3 | 0 | ff5500 | 0:0 → 1:14.16±7.08 | 0.3-0.4 | 48.38 | VelParallel | 0.3 / 55 | 11.25 |

Raw dump: `structure/Orange_Fireball_Mega_Blast.txt` (every property).

Back to [[Explosions]]
