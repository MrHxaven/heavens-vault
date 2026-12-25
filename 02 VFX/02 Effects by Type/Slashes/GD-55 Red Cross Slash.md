---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A red cross slash with smoke.
> - 27 emitters, 194 particles
> - Watched + read 2026-12-10

# GD-55 Red Cross Slash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A red cross slash with smoke. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Red Cross Slash` (was `slash`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part slash (4 x 4 x 4). 27 emitters. |
| **Layers** | 27 emitters, 194 particles per play (EmitCount sum) |
| **Colours** | `34100f` `6b211f` `9f332f` `2d0d0d` `641e1e` `ff6f65` `511818` `792523` `ffffff` `000000` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a red cross; at ~0.7 s smoke; gone by ~1.4 s.

**Video:** `videos/batch43.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0368 angles.jpg`

**How it's built**
- 27 emitters at EmitDelay 0.15.

**Worth reusing**
- Delayed slash.

ChatGPT check: the gallery called it a "wind-up flash". A slash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 1 | 1 | WHite |
| 0.05 | 1 | 1 | WHite |
| 0.15 | 25 | 192 | Fog, SlashSmoke ×2, Slash ×2, Circular Slash ×2, Shards ×4, Shockwave, Circle ×3, Shards2, Ring1, Ring2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fog | 12350056117 4x4/OneShot flipbook | 12 | 0.15 | 0:34100f 0.63:6b211f 1:9f332f | 0:5.2 1:8.08±1.02 | 1.2-1.4 | 15-40 | FacingCamera | 0 / 1 | 3 |
| Smoke | 12350056117 4x4/OneShot flipbook | 12 | 0.15 | 0:2d0d0d 1:641e1e | 0:2.71±0.23 1:6.67±0.62 | 0.5-0.7 | 15-20 | VelParallel | 0 / 1.4 | 4 |
| Smoke | 12350056117 4x4/OneShot flipbook | 12 | 0.15 | 0:2d0d0d 1:641e1e | 0:2.71±0.23 1:6.67±0.62 | 0.5-0.7 | 15-20 | VelParallel | 0 / 1.4 | 4 |
| Circle | 10558425570 crescent | 4 | 0.15 | ffffff | 0:4 1:10 | 0.4-0.6 | 0.02 | VelPerpendicular | 0 / 4 | 0 |
| Spec1 | 12350336425 dot | 4 | 0.15 | ff6f65 | 0:0 0.4:1.07±0.17 1:0 | 0.7-0.8 | 35-50 | FacingCamera | 0 / 4 | 5 |
| Spec | 12350336425 dot | 4 | 0.15 | 000000 | 0:0 0.4:1.07±0.17 1:0 | 0.7-0.8 | 35-50 | FacingCamera | 0 / 4 | 5 |
| Circle | 10558425570 crescent | 6 | 0.15 | 000000 | 0:4 1:10 | 0.4-0.6 | 0.02 | VelPerpendicular | 0 / 4 | 0 |
| Spec | 12350336425 dot | 5 | 0.15 | 000000 | 0:0 0.4:1.07±0.17 1:0 | 0.7-0.8 | 35-50 | FacingCamera | 0 / 4 | 5 |
| part | 7216849703 sparkle | 6 | 0.15 | ff6f65 | 0:0 → 1:0 | 0.8-1.1 | 5-25 | FacingCamera | 0.5 / 6 | 3 |
| Stars | 7216849703 sparkle | 6 | 0.15 | 000000 | 0:0 → 1:0 | 0.8-1.1 | 5-25 | FacingCamera | 0 / 6 | 3 |

**Slash1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SlashSmoke | 12350056117 4x4/OneShot flipbook | 8 | 0.15 | 0:2d0d0d 1:641e1e | 0:3.22±0.23 1:4.97 | 0.8-1 | 5-50 | VelParallel | 0 / 1.4 | 5 |
| Slash | 1315202524 streak | 12 | 0.15 | ff6f65 | 0:2.32 0.1:2.49±0.28 1:0 | 0.2-0.4 | 1-100 | VelParallel | 0 / 6 | 8 |
| Circular Slash | 867619398 glow | 12 | 0.15 | ff6f65 | 0:1.64±0.79 1:0 | 0.3 | 1-100 | VelParallel | 0 / 6 | 8 |
| Shards | 12356442287 4x4/OneShot flipbook | 6 | 0.15 | ff6f65 | 0:1.81 0.1:1.86±0.28 1:0 | 0.4-0.6 | 1-100 | VelParallel | 0.5 / 6 | 8 |

**Slash2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shards | 12356442287 4x4/OneShot flipbook | 6 | 0.15 | ff6f65 | 0:1.81 0.1:1.86±0.28 1:0 | 0.4-0.6 | 1-100 | VelParallel | 0.5 / 6 | 8 |
| Slash | 1315202524 streak | 12 | 0.15 | ff6f65 | 0:2.32 0.1:2.49±0.28 1:0 | 0.2-0.4 | 1-100 | VelParallel | 0 / 6 | 8 |
| SlashSmoke | 12350056117 4x4/OneShot flipbook | 8 | 0.15 | 0:2d0d0d 1:641e1e | 0:3.22±0.23 1:4.97 | 0.8-1 | 5-50 | VelParallel | 0 / 1.4 | 5 |
| Circular Slash | 867619398 glow | 12 | 0.15 | ff6f65 | 0:1.64±0.79 1:0 | 0.3 | 1-100 | VelParallel | 0 / 6 | 8 |

**M**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shards | 867619398 glow | 20 | 0.15 | 0:511818 1:792523 | 0:0 0.4:0.17±0.17 1:0 | 0.6-0.75 | 30 | VelParallel | 0 / 1 | 4 |
| Shockwave | 1075864321 glow | 1 | 0.15 | ff6f65 | 0:3 0.22:5.42 1:10 | 0.45 | 0.01 | FacingCamera | 0 / 4 | 0 |
| Circle | 12356382511 crescent | 4 | 0.15 | ffffff | 0:4.01±4.01 1:20.06 | 0.4-0.6 | 0.03 | VelPerpendicular | 0 / 3 | 0 |
| Shards | 12356780938 streak | 5 | 0.15 | ff6f65 | 0:0 0.4:2.15±0.17 1:0 | 0.3-0.45 | 30-50 | VelParallel | 0 / 5 | 4 |
| Shards2 | 12356780938 streak | 5 | 0.15 | 000000 | 0:0 0.4:2.15±0.17 1:0 | 0.3-0.45 | 30-50 | VelParallel | 0 / 4 | 4 |
| Ring1 | 12357151520 crescent | 5 | 0.15 | ffffff | 0:9.4 1:23.1 | 0.8-1.2 | 0.07 | VelPerpendicular | 0 / 3 | 0 |
| Ring2 | 7216847656 crescent | 5 | 0.15 | ffffff | 0:9.4 1:23.1 | 0.8-1.2 | 0.07 | VelPerpendicular | 0 / 3 | 0 |
| WHite | 7216849703 sparkle | 1 | 0 | ffffff | 0:35.47 1:0 | 0.08 | 0.05 | VelPerpendicular | 1 / 10 | 0 |
| WHite | 7216849325 star | 1 | 0.05 | 000000 | 0:17.73 1:8.52 | 0.08 | 0.04 | VelPerpendicular | -0.3 / 0 | 0 |

Raw dump: `structure/Red_Cross_Slash.txt` (every property).

Back to [[Slashes]]
