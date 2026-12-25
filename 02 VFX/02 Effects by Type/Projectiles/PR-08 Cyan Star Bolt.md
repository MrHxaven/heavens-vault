---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Cyan star bolt: an energy shot with a lens-flare head.
> - 16 emitters, 1 particles
> - Watched + read 2026-12-09

# PR-08 Cyan Star Bolt

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Cyan star bolt: an energy shot with a lens-flare head. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Cyan Star Bolt** (old name `Star`) |
| **Built from** | Part 1x1x1 with a PointLight. 1 beam, 1 trail, 14 emitters. |
| **Layers** | 16 emitters, 1 particles per play (EmitCount sum) |
| **Colours** | `55aaff` `00aaff` `2268ff` `aae6ff` `ffffff` `5555ff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A cyan starburst head with a lens-flare ring, a lightning beam behind, and cyan shard "wings" near the tail. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Cyan Star Bolt refilm.jpg`):** Bright white-cyan star flare with a rainbow lens halo and a row of pale-blue trail puffs; held.

**Video:** `batch2 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-08 Cyan Star Bolt.jpg`

**How it's built**
- **All 14 emitters are locked and have EmitCount**: the head is fully built from particles that ride with the part.
- One beam (the lightning behind) and one trail.
- A PointLight lights the ground under it.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 16 | 1 | MiddleAtomz, Smoke, Star, Star2, StarFlick, StarFlickRainbow2, StarFlickRainbow3, Specs2, Specs, Whispers ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| MiddleAtomz | 11187840108 4x4/OneShot dot | 0 | 0 | 55aaff | 0:0 0.1:0.5±0.5 1:0 | 0.35-0.45 | 50 | FacingCamera | 0.85 / 4 | 4 |
| Smoke | 11197617950 smoke | 0 | 0 | 55aaff | 0:0 → 1:10.03 | 0.5 | 0 | FacingCamera | 1 / 10 | 4 |
| Star | 12205223832 flare | 0 | 0 | 00aaff | 0:3.5 0.9:3.5 1:4.25±0.25 | 0.25-0.35 | 0 | FacingCamera | 1 / 5 | 4 |
| Star2 | 12205224161 flare | 0 | 0 | 2268ff | 0:4 0.89:7.63 1:9±0.25 | 0.25-0.35 | 0 | FacingCamera | 1 / 5 | 4 |
| StarFlick | 11751889718 flare | 0 | 0 | 55aaff | 0:1.37 1:5.25±1.19 | 0.25-0.35 | 0 | FacingCamera | 1 / 10 | 4 |
| StarFlickRainbow2 | 11751891032 flare | 0 | 0 | aae6ff | 0:5.94 1:8.81±1 | 0.25-0.35 | 0 | FacingCamera | 1 / 1 | 4 |
| StarFlickRainbow3 | 11828156780 flare | 0 | 0 | 55aaff | 0:8 1:8 | 0.25-0.3 | 0 | FacingCamera | 1 / 10 | 4 |
| Specs2 | 11197917329 4x4/OneShot dot | 0 | 0 | ffffff | 0:0 0.2:1.5±1 1:0 | 0.4-0.5 | 30-40 | FacingCamera | 1 / 10 | 7 |
| Specs | 11197917329 4x4/OneShot dot | 0 | 0 | 55aaff | 0:0 0.2:1.5±1 1:0 | 0.4-0.5 | 30-40 | FacingCamera | 1 / 10 | 7 |
| Whispers | 11344266894 4x4/PingPong@30 flipbook | 0 | 0 | 5555ff | 0:2.19 1:0 | 1.2-2 | 20 | FacingCamera | 1 / 10 | 1 |
| Aura1 | 10678184810 streak | 0 | 0 | 55aaff | 0:2±0.31 1:0 | 0.48 | 33 | VelParallel | 1 / 10 | 0 |

**0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 10526987890 smoke | ? | 0 | 55aaff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Trail | 10526987890 smoke | ? | 0 | 55aaff |  | 0.35 | None | FacingCamera | 1 / 1 | 0 |
| Swirl | 12205550469 ring | 1 | 0 | 55aaff | 0:0 1:7±2.63 | 1.35-1.9 | 9 | VelPerpendicular | 1 / 10 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning1 | 10678191735 shape | 0 | 0 | 55aaff | 0:0 0.42:0.77 1:0 | 0.3-0.4 | 60 | VelParallel | 1 / 5 | 1 |
| Lightning2 | 10678191735 shape | 0 | 0 | 5555ff | 0:0 0.42:0.77 1:0 | 0.3-0.4 | 60 | VelParallel | 1 / 5 | 1 |

Raw dump: `structure/Cyan_Star_Bolt.txt` (every property).

Back to [[Projectiles]]
