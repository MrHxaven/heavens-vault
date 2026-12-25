---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Twin firework bursts (orange and blue): celebration or reward pop.
> - 48 emitters, 768 particles
> - Watched + read 2026-12-09

# EX-10 Twin Firework Pop

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Twin firework bursts (orange and blue): celebration or reward pop. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Only Explosion > **Twin Firework Pop** (old name `Fireworks`) |
| **Built from** | Two models, orangeFW and blueFW, each with an Attachment, 48 emitters (24 each, mirrored), 1 mesh. |
| **Layers** | 48 emitters, 768 particles per play (EmitCount sum) |
| **Colours** | `ff4000` `000000` `ff5500` `000001` `2b2b2b` `6f82ff` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** Two star flashes (0.03 s) become glowing orbs with rings, spark spikes shoot out (0.2–0.4 s), black outline rings circle them, and they darken to red and blue clouds that fade by ~1.6 s.

**Video:** `10 Fireworks.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/10 Fireworks shot2.jpg`, `sheets/10 Fireworks shot3.jpg`, `sheets/10 Fireworks shot4.jpg`

**How it's built**
- **This one uses EmitDelay steps.**
  - 0 s: the flash, crescents, shards and stars.
  - 0.2 s: the main burst (`smallspecs` ×100, `orange` ×20, `black` ×50, `blacksmoke` ×65, glow).
  - 0.35 s: shockwaves.
- Palette per side: `ff4000` or `6f82ff`, both with black `000000` for the outline rings and smoke.

**Worth reusing**
- Black outline rings and black smoke under a bright colour burst keep a firework readable against the sky.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 24 | 218 | square ×2, outercres ×4, innercres ×2, shards ×2, stars ×2, Wave ×2, rectangleshards ×2, slowcres ×2, blackcres ×2, flash ×2 ... |
| 0.20 | 18 | 518 | backgroundshock ×2, smallspecs ×2, orange ×2, black ×2, glow ×2, smokeglow ×2, blendsmoke ×2, specsbig ×2, blacksmoke ×2 |
| 0.35 | 6 | 32 | blendshock ×2, bigshock ×2, shockwave ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**orangeFW > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| backgroundshock | 12524497040 burst | 2 | 0.2 | ff4000 | 0:0 → 1:6.38±0.25 | 0.35-0.53 | 0 | FacingCamera | 1 / 1 | 2.35 |
| smallspecs | 10205180639 dot | 100 | 0.2 | ff4000 | 0:0 0.5:0.69±0.06 1:0 | 0.4-1.5 | 4-30 | VelParallel | 1 / 15 | 3.75 |
| square | 1195495135 square | 10 | 0 | ff4000 | 0:0 0.2:0.33±0.22 1:0 | 0.2-0.4 | 35-50 | FacingCamera | 1 / 5 | 15 |
| outercres | 12506188119 crescent | 10 | 0 | ff4000 | 0:0 → 1:5±2 | 0.45-0.75 | 0 | VelPerpendicular | 1 / 1.6 | 0 |
| orange | 11974778836 4x4/Loop@15 flipbook | 20 | 0.2 | ff4000 | 0:2.44 1:3.7 | 0.8-1.2 | 15 | FacingCamera | 1 / 15 | 15 |
| innercres | 12506171596 crescent | 5 | 0 | ff4000 | 0:0 → 1:3±1.5 | 0.45-0.75 | 0 | VelPerpendicular | 1 / 3 | 0 |
| black | 11974778836 4x4/Random@15 flipbook | 50 | 0.2 | 000000 | 0:2.44 1:3.7 | 1-1.5 | 10-20 | FacingCamera | 0 / 5 | 10 |
| glow | 6679618752 glow | 1 | 0.2 | ff4000 | 0:8 1:8 | 1 | 0 | FacingCamera | 1 / 5 | 2.35 |
| shards | 8114157061 streak | 25 | 0 | ff4000 | 0:1.03±0.5 → 1:0 | 0.5-0.8 | 10-20 | VelParallel | 1 / 4 | 5 |
| stars | 11932690139 flare | 10 | 0 | ff4000 | 0:0 → 1:0 | 0.85-1.5 | 7-20 | FacingCamera | 1 / 10 | 6 |
| smokeglow | 404342776 smoke | 6 | 0.2 | ff4000 | 0:0 → 1:3.88±0.25 | 0.35-0.53 | 0 | FacingCamera | 1 / 1 | 2.35 |
| blendsmoke | 4770542473 smoke | 5 | 0.2 | 000000 | 0:0 0.18:3.44 1:5.63 | 1 | 3 | VelParallel | 0 / 0 | 2.35 |
| Wave | 12256570937 4x4/OneShot flipbook | 1 | 0 | ff4000 | 0:0 → 1:7.26 | 0.3 | 0.01 | FacingCamera | 1 / 5 | 0 |
| rectangleshards | 13459251573 4x4/OneShot flipbook | 25 | 0 | ff4000 | 0:0 0.19:2.54±0.79 1:0 | 0.4-0.7 | 20-30 | VelParallel | 1 / 5 | 5 |
| slowcres | 12506188119 crescent | 10 | 0 | 000000 | 0:0 → 1:5±2 | 1-1.5 | 0 | VelPerpendicular | 0 / 1.6 | 0 |
| blackcres | 12506171596 crescent | 5 | 0 | 000000 | 0:0 → 1:3±1.5 | 0.45-0.75 | 0 | VelPerpendicular | 0 / 3 | 0 |
| outercres | 12506188119 crescent | 5 | 0 | 000000 | 0:0 → 1:5±2 | 0.45-0.75 | 0 | VelPerpendicular | 0 / 1.6 | 0 |
| specsbig | 11583750711 dot | 10 | 0.2 | ff5500 | 0:0 → 1:0 | 0.85-1 | 20-30 | FacingCamera | 0 / 5 | 7 |
| flash | 12287444075 burst | 2 | 0 | ff4000 | 0:7.5 1:3.88 | 0.1 | 0 | FacingCamera | 0.75 / 5 | 0 |
| impact | 11932690139 flare | 1 | 0 | ff4000 | 0:11.3 → 1:0 | 0.3 | 0 | FacingCamera | 1 / 4 | 0 |
| blacksmoke | 10180479311 smoke | 65 | 0.2 | 000001 | 0:1.37 → 1:2.28±0.2 | 0.7-1.4 | 3.97-29.8 | FacingCamera | 0 / 1 | 5 |
| blendshock | 11583743575 burst | 10 | 0.35 | ff4000 | 0:0 1:4.1 | 0.2 | 0.01-0.1 | FacingCamera | 1 / 5 | 0 |
| bigshock | 11631861942 burst | 3 | 0.35 | ff4000 | 0:0 1:10 | 0.3 | 0.01-0.1 | FacingCamera | 1 / 5 | 0 |
| shockwave | 11703577707 ring | 3 | 0.35 | 2b2b2b | 0:0 → 1:15.54±2.29 | 0.2-0.5 | -0.1-0.1 | VelPerpendicular | 1 / 2 | 0 |

**blueFW > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| backgroundshock | 12524497040 burst | 2 | 0.2 | 6f82ff | 0:0 → 1:6.38±0.25 | 0.35-0.53 | 0 | FacingCamera | 1 / 1 | 2.35 |
| smallspecs | 10205180639 dot | 100 | 0.2 | 6f82ff | 0:0 0.5:0.69±0.06 1:0 | 0.4-1.5 | 4-30 | VelParallel | 1 / 15 | 3.75 |
| square | 1195495135 square | 10 | 0 | 6f82ff | 0:0 0.2:0.33±0.22 1:0 | 0.2-0.4 | 35-50 | FacingCamera | 1 / 5 | 15 |
| outercres | 12506188119 crescent | 10 | 0 | 6f82ff | 0:0 → 1:5±2 | 0.45-0.75 | 0 | VelPerpendicular | 1 / 1.6 | 0 |
| orange | 11974778836 4x4/Loop@15 flipbook | 20 | 0.2 | 6f82ff | 0:2.44 1:3.7 | 0.8-1.2 | 15 | FacingCamera | 1 / 15 | 15 |
| innercres | 12506171596 crescent | 5 | 0 | 6f82ff | 0:0 → 1:3±1.5 | 0.45-0.75 | 0 | VelPerpendicular | 1 / 3 | 0 |
| black | 11974778836 4x4/Random@15 flipbook | 50 | 0.2 | 000000 | 0:2.44 1:3.7 | 1-1.5 | 10-20 | FacingCamera | 0 / 5 | 10 |
| glow | 6679618752 glow | 1 | 0.2 | 6f82ff | 0:8 1:8 | 1 | 0 | FacingCamera | 1 / 5 | 2.35 |
| shards | 8114157061 streak | 25 | 0 | 6f82ff | 0:1.03±0.5 → 1:0 | 0.5-0.8 | 10-20 | VelParallel | 1 / 4 | 5 |
| stars | 11932690139 flare | 10 | 0 | 6f82ff | 0:0 → 1:0 | 0.85-1.5 | 7-20 | FacingCamera | 1 / 10 | 6 |
| smokeglow | 404342776 smoke | 6 | 0.2 | 6f82ff | 0:0 → 1:3.88±0.25 | 0.35-0.53 | 0 | FacingCamera | 1 / 1 | 2.35 |
| blendsmoke | 4770542473 smoke | 5 | 0.2 | 000000 | 0:0 0.18:3.44 1:5.63 | 1 | 3 | VelParallel | 0 / 0 | 2.35 |
| Wave | 12256570937 4x4/OneShot flipbook | 1 | 0 | 6f82ff | 0:0 → 1:7.26 | 0.3 | 0.01 | FacingCamera | 1 / 5 | 0 |
| rectangleshards | 13459251573 4x4/OneShot flipbook | 25 | 0 | 6f82ff | 0:0 0.19:2.54±0.79 1:0 | 0.4-0.7 | 20-30 | VelParallel | 1 / 5 | 5 |
| slowcres | 12506188119 crescent | 10 | 0 | 000000 | 0:0 → 1:5±2 | 1-1.5 | 0 | VelPerpendicular | 0 / 1.6 | 0 |
| blackcres | 12506171596 crescent | 5 | 0 | 000000 | 0:0 → 1:3±1.5 | 0.45-0.75 | 0 | VelPerpendicular | 0 / 3 | 0 |
| outercres | 12506188119 crescent | 5 | 0 | 000000 | 0:0 → 1:5±2 | 0.45-0.75 | 0 | VelPerpendicular | 0 / 1.6 | 0 |
| specsbig | 11583750711 dot | 10 | 0.2 | 6f82ff | 0:0 → 1:0 | 0.85-1 | 20-30 | FacingCamera | 0 / 5 | 7 |
| flash | 12287444075 burst | 2 | 0 | 6f82ff | 0:7.5 1:3.88 | 0.1 | 0 | FacingCamera | 0.75 / 5 | 0 |
| impact | 11932690139 flare | 1 | 0 | 6f82ff | 0:11.3 → 1:0 | 0.3 | 0 | FacingCamera | 1 / 4 | 0 |
| blacksmoke | 10180479311 smoke | 65 | 0.2 | 000001 | 0:1.37 → 1:2.28±0.2 | 0.7-1.4 | 3.97-29.8 | FacingCamera | 0 / 1 | 5 |
| blendshock | 11583743575 burst | 10 | 0.35 | 6f82ff | 0:0 1:4.1 | 0.2 | 0.01-0.1 | FacingCamera | 1 / 5 | 0 |
| bigshock | 11631861942 burst | 3 | 0.35 | 6f82ff | 0:0 1:10 | 0.3 | 0.01-0.1 | FacingCamera | 1 / 5 | 0 |
| shockwave | 11703577707 ring | 3 | 0.35 | 2b2b2b | 0:0 → 1:15.54±2.29 | 0.2-0.5 | -0.1-0.1 | VelPerpendicular | 1 / 2 | 0 |

Raw dump: `structure/Twin_Firework_Pop.txt` (every property).

Back to [[Explosions]]
