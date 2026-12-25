---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - ★ Owner favourite. A heavy violet melee hit: big M1 finisher or a strong single-target impact.
> - 101 emitters, 361 particles
> - Watched + read 2026-12-09

# HT-01 Violet Shard Hit

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | ★ Owner favourite. A heavy violet melee hit: big M1 finisher or a strong single-target impact. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Favorite > **Violet Shard Hit** (old name `Hit`) |
| **Built from** | One Part 2.1x2.1x2.1 (Transparency 1, rotated 90,180,0) with 3 attachments: Attachment (40 emitters), Main (31), Wind (18), plus 12 on the Part. 101 emitters, made in Forge. |
| **Layers** | 101 emitters, 361 particles per play (EmitCount sum) |
| **Colours** | `8043ff` `8431ff` `4d39ff` `4a06ff` `6474ff` `6885ff` `6989ff` `e461ff` `aa62ff` `6537ff` `11081d` `ff5d43` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A violet-white flash with a small slash at 0 s. Violet shards and streaks burst out and mostly up in one direction (0.03–0.1 s). A dark violet shock cloud holds the centre while grey dust puffs out. Long violet shards keep flying up. Fades by ~0.45 s, with a few sparks left.

**Video:** `batch3 other and favs.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-01 Violet Shard Hit.jpg`

**How it's built** (textures previewed: `texture-sheets/fav-violet-hit-tex.jpg`)
- **One gradient on almost every layer.** It runs `e461ff` → `aa62ff` → `6537ff` → `11081d` (near-black) → `11081d`. With LightEmission 0 on most layers, each particle starts bright violet and ends almost black. That is why it reads as dark violet, not glowing white. A second blue-violet gradient (`8043ff` → `6989ff`) is used on the Orbs and wind layers. A third, grey (`a1a1a1`), is used on the dust.
- **Three jobs, three attachments:**
  - **Attachment = the core flash.** It holds flipbook shock rings ("waves of schock" 92617121119824, 84351401475482), 2x2 radial bursts (`Tx_Burst_radial_01` 18457400581 and 82753688755156, life 0.09–0.13, Brightness 12), wind rings, `FireDrawOff` flipbooks and `Shards` / `SpecsDark` sparks ×20. Everything here lives 0.1–0.5 s.
  - **Main = the directed spray.** It holds `KevoShardsStringy`, `blood`, `Fire Centred` and `15 (2)`, all `dir=Front` with a small spread (5–30°), at speeds up to 166–211. This is the one-way spray that shows the hit's direction. With the Part rotated, Front points up, so the shards fly up.
  - **Wind = the dust.** Grey smoke flipbooks (73504988630200, 113990972016632) with `spread=180,0 dir=Left` puff out in a flat disc, with Drag 7–21. Two `KevoSharpCircle` and `FinalWindTest` rings sit at the centre.
- **Root speed lines.** `slam12` has speed 104–524, Drag 108 and life 0.03–0.12: thin lines that shoot out and stop at once. `276_...` sparks (Brightness 30, TimeScale 0.5) spin at ±1285°/s.
- **The Forge size curve.** Many layers carry `Size_Curve` (binary) and `Size_End=40`. The size column (0 → 9.8 over 18 keys) is Forge's eased grow, not hand keys.
- **Fractional EmitCount** (0.34, 0.5, 1.64, 2.4, 8.32) plus `BaseEmitCount` / `BaseRate` attributes. These come from Forge's scaling, so they are not round numbers on purpose.
- **Two orange-red Lines layers** (`ff5d43` → `ff69a4`) are the only warm colour. They are a thin hot rim inside the violet.

**Worth reusing**
- Make a hit read dark and heavy: fade every layer from bright to near-black (`11081d`) at LightEmission 0, instead of making it glow white.
- Split a hit into a core flash (no speed, life ≤0.13), a directed spray (one direction, small spread) and a flat dust disc (`spread 180,0`). The spray is what tells the player which way the hit went.
- For instant speed lines, use speed 100–500 with Drag ~100 and life ≤0.12: they shoot out and stop dead.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 101 | 361 | 1 (2), Orbs ×2, Lines ×5, DarkerPurpleLines ×2, waves of schock ×6, Tx_Burst_radial_01 ×7, Shards, Texture ×4, Wind ×4, FireDrawOff ×3 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 (2) | 17062454806 flare | 8.32 | 0 | 0:8043ff 0.28:8431ff 0.36:4d39 | 0:0 → 1:0 | 0.19-0.48 | 27.26-47.7 | FacingCamera | 0.5 / 3 | 8.28 |
| Orbs | 13387960381 dot | 10.4 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:0 | 0.26-0.65 | 25.08-43.89 | FacingCamera | 0 / 6 | 6.1 |
| Lines | 18226771810 4x4/OneShot flame | 5 | 0 | 0:ff5d43 0.43:ff5e31 0.56:ff39 | 0:0.76 → 1:1.15 | 0.12-0.24 | 0.48-28.64 | VelParallel | 0 / 4.88 | 10.51 |
| DarkerPurpleLines | 133817239713321 4x4/OneShot flipbook | 5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:1.47 → 1:2.22 | 0.15-0.3 | 1.56-93.45 | VelParallel | 0 / 4.88 | 8.41 |
| Lines | 18226771810 4x4/OneShot flame | 5 | 0 | 0:ff5d43 0.43:ff5e31 0.56:ff39 | 0:0.76 → 1:1.15 | 0.15-0.3 | 0.48-28.64 | VelParallel | 0 / 4.88 | 8.41 |
| 276_20250414135829 | 94547935404271 dot | 12.8 | 0 | 0:8043ff 0.28:8431ff 0.36:4d39 | 0:1.36+-1.34 → 1:0 | 0.1-0.8 | 1.32-119.13 | FacingCamera | 0 / 30 | 12.54 |
| slam12 [7] | 10439119562 streak | 10 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.18 0.26:0.59+-0.39 1:0 | 0.03-0.12 | 104.86-524.28 | VelParallel | 0.3 / 4.88 | 108.14 |
| DarkerPurpleLines | 133817239713321 4x4/OneShot flipbook | 5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.98 → 1:1.47 | 0.12-0.24 | 1.04-62.15 | VelParallel | 0 / 4.88 | 10.51 |
| DarkOrangeLines | 16997139142 4x4/OneShot flipbook | 5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.61 → 1:0.92 | 0.07-0.14 | 0.48-28.64 | VelParallel | 0 / 4.88 | 35.48 |
| Orbs | 13387960381 dot | 10.4 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:0 | 0.26-0.65 | 25.08-43.89 | FacingCamera | 0 / 6 | 6.1 |
| Lines | 16997139142 4x4/OneShot flipbook | 5 | 0 | 0:ff5d43 0.43:ff5e31 0.56:ff39 | 0:0.61 → 1:0.92 | 0.07-0.14 | 0.48-28.64 | VelParallel | 0 / 4.88 | 35.48 |
| Circle offset 2 | 8698793845 dot | 8.32 | 0 | 0:8043ff 0.28:8431ff 0.36:4d39 | 0:0 → 1:0 | 0.23-0.62 | 49.94-99.87 | VelParallel | 0 / 4 | 12.82 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| waves of schock | 92617121119824 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.39 1:7.04 | 0.43 | 0 | FacingCamera | 0 / 0.04 | 0 |
| Tx_Burst_radial_01 | 18457400581 2x2/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.79 1:7.86 | 0.09 | 0 | FacingCamera | 0 / 4 | 0 |
| Shards | 8030734851 streak | 20 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 0.33:0.75+-1.25 1:0 | 0.09-0.18 | 96.49-135.08 | VelParallel | 0 / 4 | 11.05 |
| Tx_Burst_radial_01 | 18457400581 2x2/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.79 1:7.86 | 0.09 | 0 | FacingCamera | 0 / 4 | 0 |
| Tx_Burst_radial_01 | 82753688755156 2x2/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:1.67 1:3.48 | 0.13 | 0 | FacingCamera | 0 / 12 | 0 |
| Texture | 75585319902946 4x4/OneShot flipbook | 3 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.16-0.33 | 0.36 | VelPerpendicular | 0 / 5 | 52.09 |
| Wind | 15380148382 crescent | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.1-0.17 | 9.64 | VelPerpendicular | 0 / 1 | 0 |
| waves of schock | 11342829960 4x4/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.91 1:6.04 | 0.17 | 0 | FacingCamera | 0 / 6 | 0 |
| Texture | 80971956543149 4x4/OneShot flipbook | 6 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.4-0.8 | 0.1 | VelPerpendicular | 0 / 0 | 21.18 |
| waves of schock | 84351401475482 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.39 1:7.04 | 0.33 | 0 | FacingCamera | 0 / 0.2 | 0 |
| Wind | 15380148205 crescent | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.1-0.17 | 9.64 | VelPerpendicular | 0 / 1 | 26.58 |
| Wind | 15380149414 ring | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.1-0.17 | 9.64 | VelPerpendicular | 0 / 1 | 26.58 |
| FireDrawOff | 14117827133 4x4/OneShot flipbook | 3 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.19 | 0 | VelPerpendicular | 0 / 5 | 0 |
| FireDrawOff | 17611637700 4x4/OneShot flipbook | 3 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.19 | 0 | VelPerpendicular | 0 / 5 | 0 |
| FireDrawOff4 | 17419905038 4x4/OneShot flipbook | 3 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.29 | 0 | VelPerpendicular | 0 / 5 | 0 |
| spritesheet-36dd (1) | 89956780005603 4x4/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.79 1:7.86 | 0.15 | 0 | FacingCamera | 0 / 2 | 0 |
| Lines | 71915974744360 4x4/Loop@56.78 flipbook | 5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:3.36 | 0.17-0.27 | 43.56-65.34 | VelParallel | 0 / 5 | 0 |
| waves of schock | 84351401475482 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.91 1:6.04 | 0.33 | 0 | FacingCamera | 0 / 6 | 0 |
| Lines2 | 71915974744360 4x4/OneShot flipbook | 5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:2.1 | 0.19-0.31 | 65.34-87.12 | VelParallel | 0 / 8 | 5.18 |
| Texture | 75585319902946 4x4/OneShot flipbook | 6 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.38-0.76 | 0.08 | VelPerpendicular | -3 / 6 | 22.26 |
| Tx_Burst_radial_01 | 82753688755156 2x2/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:1.67 1:3.48 | 0.13 | 0 | FacingCamera | 0 / 12 | 0 |
| waves of schock | 92617121119824 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.91 1:6.04 | 0.43 | 0 | FacingCamera | 0 / 1.26 | 0 |
| circle (1) | 13521633748 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:1.85 1:3.84 | 0.3 | 0 | FacingCamera | 0 / 6 | 0 |
| Wind | 15380149211 crescent | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.1-0.17 | 9.64 | VelPerpendicular | 0 / 1 | 26.58 |
| hit3 [1] | 92617121119824 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.65+-0.44 1:5.85+-0.44 | 0.21 | 0.06 | FacingCamera | 0 / 5 | 0 |
| Shockwave | 17419905038 4x4/OneShot flipbook | 4 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.62-1.24 | 0.06 | VelPerpendicular | -1 / 10 | 13.76 |
| Lines | 75349694976975 4x4/OneShot flipbook | 5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:3.36 | 0.17-0.27 | 18.61-32.56 | VelParallel | 0 / 5 | 0 |
| ShockwaveGround | 17227156339 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:16.77 | 0.2-0.29 | 0 | FacingCamera | 0 / 5 | 7.73 |
| texture | 13075893968 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3 1:6.22 | 0.52 | 0 | FacingCamera | 0 / 0.04 | 0 |
| SpecsDark | 10632727506 dot | 20 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 0.25:0.53+-0.89 1:0 | 0.2-0.36 | 48.11-120.26 | FacingCamera | 0 / 7.5 | 17.67 |
| FireDrawOff3 | 15789512398 4x4/OneShot flipbook | 3 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.23 | 0 | VelPerpendicular | 0 / 5 | 0 |
| FireDrawOff | 12697203738 4x4/OneShot flipbook | 3 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.19 | 0 | VelPerpendicular | 0 / 4 | 0 |
| 1 | 105480580622301 flare | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:43.13 → 1:0 | 0.29 | 0 | FacingCamera | 0 / 6 | 7.69 |
| waves of schock | 92617121119824 4x4/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.91 1:6.04 | 0.22 | 0 | FacingCamera | 0 / 1.26 | 0 |
| FireDrawOff2 | 17248900410 4x4/OneShot flipbook | 3 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.23 | 0 | VelPerpendicular | 0 / 5 | 0 |
| hit3 [1] | 92617121119824 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.67+-0.32 1:4.28+-0.32 | 0.26 | 0.03 | FacingCamera | 0 / 5 | 0 |
| Texture | 75585319902946 4x4/OneShot flipbook | 6 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:9.81 | 0.92-1.84 | 0.04 | VelPerpendicular | 1 / 10 | 9.22 |
| Lines2 | 71915974744360 4x4/OneShot flipbook | 5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:2.1 | 0.17-0.27 | 65.34-87.12 | VelParallel | 0 / 8 | 5.18 |
| Tx_Burst_radial_01 | 18457400581 2x2/Loop@0 flipbook | 5 | 0 | 0:e461ff 0.11:aa62ff 0.19:6537 | 0:3.99 1:3.99 | 0.72 | 0 | VelPerpendicular | 0 / 4 | 0 |
| Glow# | 8663278927 glow | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:8.12 1:8.12 | 0.27 | 0 | FacingCamera | 0 / 4.64 | 0 |

**Main**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| KevoShardsStringy | 13778319879 4x4/OneShot flipbook | 1.64 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.32 → 1:4.12 | 0.48-0.94 | 9.94-74.58 | VelParallel | 0.4 / 5 | 6.33 |
| Tx_Burst_radial_01 | 82753688755156 2x2/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.31 1:4.79 | 0.13 | 0 | FacingCamera | 0 / 12 | 0 |
| blood | 16018044176 4x4/OneShot flipbook | 1.03 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.11 → 1:1.42 | 0.3 | 50.53-151.58 | VelParallel | 0 / 8 | 15.11 |
| KevoShardsStringy | 13778319879 4x4/OneShot flipbook | 2.4 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.36 → 1:4.74 | 0.1-0.27 | 22.32-66.96 | FacingCamera | 0.4 / 5 | 10.35 |
| Fire Centred | 14394427356 4x4/OneShot flipbook | 0.34 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.11 → 1:1.47 | 0.95-1.85 | 9.48-28.44 | FacingCamera | 0.4 / 1 | 5.27 |
| Fire Centred | 14394427356 4x4/OneShot flipbook | 0.5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.12 → 1:1.55 | 0.19-0.53 | 11.37-34.12 | FacingCamera | 0.4 / 1 | 5.27 |
| 15 | 12402851670 dot | 3.28 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 0.08:0.13+-0.01 1:0 | 0.11-0.33 | 0.97-97.38 | FacingCamera | 0 / 8 | 16.11 |
| Glow# | 8663278927 glow | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:4.95 1:4.95 | 0.53 | 0 | FacingCamera | 0 / 4.64 | 0 |
| blood | 16018044176 4x4/OneShot flipbook | 0.34 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.1 → 1:1.35 | 0.3 | 9.08-68.07 | VelParallel | 0 / 8 | 15.11 |
| Fire Centred | 14394427356 4x4/OneShot flipbook | 0.34 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.1 → 1:1.35 | 0.95-1.85 | 5.07-38 | VelParallel | 0.4 / 1 | 8.44 |
| hit3 [1] | 92617121119824 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:4.41+-0.53 1:7.06+-0.53 | 0.22 | 0.06 | FacingCamera | 0 / 12 | 0 |
| hit3 [1] | 92617121119824 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.23+-0.39 1:5.17+-0.39 | 0.27 | 0.04 | FacingCamera | 0 / 5 | 0 |
| KevoShardsStringy | 13778319879 4x4/OneShot flipbook | 1.64 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.35 → 1:4.5 | 0.48-0.94 | 18.6-55.8 | FacingCamera | 0.4 / 5 | 10.35 |
| KevoFlame | 15413764911 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.23+-0.39 1:5.17+-0.39 | 0.27 | 0.04 | FacingCamera | 0 / 5 | 0 |
| Fire Centred | 14394427356 4x4/OneShot flipbook | 0.5 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.11 → 1:1.42 | 0.19-0.53 | 28.21-84.63 | VelParallel | 0.4 / 1 | 8.44 |
| VelocityPerp | 92617121119824 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:4.41+-0.53 1:7.06+-0.53 | 0.32 | 0.04 | VelPerpendicular | 0.4 / 12 | 0 |
| FlashStep1 | 5100964563 smoke | 30 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 0.33:0.51+-0.85 1:0 | 0.13-0.26 | 46.27-64.78 | VelParallel | 0 / 8 | 7.75 |
| Tx_Burst_radial_01 | 82753688755156 2x2/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.31 1:4.79 | 0.13 | 0 | FacingCamera | 0 / 12 | 0 |
| 15 (2) | 18224762254 streak | 2.18 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:0 | 0.07-0.17 | 4.22-211.22 | VelParallel | 0 / 6 | 23.55 |
| KevoFlame | 15413764911 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:4.41+-0.53 1:7.06+-0.53 | 0.22 | 0.06 | FacingCamera | 0 / 12 | 0 |
| Smoke Map V3.0 | 10196107097 4x4/OneShot ring | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.23+-0.39 1:5.17+-0.39 | 0.23 | 0.04 | VelPerpendicular | 0 / 7 | 0 |
| blood | 16018044176 4x4/OneShot flipbook | 0.34 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.11 → 1:1.47 | 0.3 | 16.98-50.93 | FacingCamera | 0 / 8 | 9.45 |
| VelocityPerp | 92617121119824 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:3.23+-0.39 1:5.17+-0.39 | 0.41 | 0.03 | VelPerpendicular | 0.4 / 7 | 0 |
| Twirl Shockwave | 14457094589 ring | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.75 1:27.53 | 0.15-0.25 | 0.21 | FacingCamera | 1 / 2 | 0 |
| blood | 16018044176 4x4/OneShot flipbook | 1.03 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.12 → 1:1.55 | 0.3 | 20.37-61.12 | FacingCamera | 0 / 8 | 9.45 |
| KevoShardsStringy | 13778319879 4x4/OneShot flipbook | 2.4 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0.33 → 1:4.34 | 0.1-0.27 | 55.36-166.07 | VelParallel | 0.4 / 5 | 16.56 |
| 15 (2) | 18224762254 streak | 2.18 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:0 | 0.07-0.17 | 4.22-211.22 | VelParallel | 0 / 6 | 23.55 |
| Diamond 1 | 7245988767 diamond | 30 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 0.33:0.51+-0.85 1:0 | 0.08-0.17 | 70.43-98.6 | VelParallel | 0 / 8 | 11.8 |
| hit3 [1] | 16888340643 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.06+-0.25 1:3.29+-0.25 | 0.22 | 0.03 | FacingCamera | 0 / 5 | 0 |
| 15 | 12402851670 dot | 3.28 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:0 | 0.22-0.45 | 0.97-97.38 | FacingCamera | 0 / 8 | 16.11 |
| KevoFlame | 15413764911 4x4/OneShot flipbook | 1 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:2.06+-0.25 1:3.29+-0.25 | 0.22 | 0.03 | FacingCamera | 0 / 5 | 0 |

**Wind**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 8514111785 ring | 2 | 0 | 0:8043ff 0.28:8431ff 0.41:4d39 | 0:2.81+-1.77 1:5.94+-1.92 | 0.09-0.16 | 0 | VelPerpendicular | 1 / 1 | 0 |
| UltraSmall | 73504988630200 4x4/OneShot flipbook | 0.72 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:0.38 → 1:1.28+-0.9 | 0.36-1.3 | 0-121.12 | FacingCamera | 1 / 0.2 | 21.67 |
| 2 | 12386363554 dots | 6.66 | 0 | 0:8043ff 0.28:8431ff 0.41:4d39 | 0:1.76+-1.89 → 1:4.16+-1.89 | 0.7-0.98 | 18.61-55.84 | FacingCamera | 1 / 0.2 | 7.14 |
| Png (94) | 9163249315 ring | 2 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:0 → 1:10.94+-2.91 | 0.3-0.66 | 0.06 | VelPerpendicular | 1 / 1 | 0 |
| image (3) (2) | 113990972016632 4x4/OneShot flipbook | 0.54 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:0+-0.63 → 1:1.32+-0.63 | 1.22 | 0-79.84 | FacingCamera | 1 / 0.1 | 11.43 |
| KevoSharpCircle | 14624767785 4x4/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:3.39+-0.9 | 0.3-0.39 | 1.09 | VelPerpendicular | 0 / 4 | 5.08 |
| image (3) (2) | 113990972016632 4x4/OneShot flipbook | 0.35 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:0+-0.69 → 1:1.45+-0.69 | 1.22 | 0-59.88 | FacingCamera | 1 / 0.1 | 11.43 |
| Large | 73504988630200 4x4/OneShot flipbook | 1.74 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:1.76+-1.89 → 1:4.16+-1.89 | 0.7-0.98 | 18.61-55.84 | FacingCamera | 1 / 0.2 | 7.14 |
| image (3) (2) | 113990972016632 4x4/OneShot flipbook | 1.12 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:1.13+-1.21 → 1:2.66+-1.21 | 0.7-0.98 | 18.61-55.84 | FacingCamera | 1 / 0.1 | 7.14 |
| SmallDust | 73504988630200 4x4/OneShot flipbook | 0.54 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:0+-1.08 → 1:2.27+-1.08 | 1.22 | 0-59.88 | FacingCamera | 1 / 0.2 | 11.43 |
| SmallFast | 73504988630200 4x4/OneShot flipbook | 0.54 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:0+-0.98 → 1:2.06+-0.98 | 1.22 | 0-79.84 | FacingCamera | 1 / 0.2 | 11.43 |
| KevoSharpCircle | 14624767785 4x4/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:5.33+-1.42 | 0.3-0.39 | 1.72 | VelPerpendicular | 0 / 4 | 5.08 |
| FinalWindTest | 14850595833 ring | 2 | 0 | 0:8043ff 0.28:8431ff 0.41:4d39 | 0:0 → 1:2.85+-0.76 | 0.47-0.63 | 0.02 | VelPerpendicular | 0 / 1 | 0 |
| KevoSharpCircle | 14624767785 4x4/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:5.33+-1.42 | 0.3-0.39 | 1.72 | VelPerpendicular | 0 / 4 | 5.08 |
| image (3) (2) | 113990972016632 4x4/OneShot flipbook | 0.72 | 0 | 0:a1a1a1 0.28:989898 0.41:9c9c | 0:0.24 → 1:0.82+-0.57 | 0.36-1.3 | 0-121.12 | FacingCamera | 1 / 0.1 | 21.67 |
| KevoSharpCircle | 14624767785 4x4/OneShot flipbook | 2 | 0 | 0:e461ff 0.11:aa62ff 0.65:6537 | 0:0 → 1:3.39+-0.9 | 0.3-0.39 | 1.09 | VelPerpendicular | 0 / 4 | 5.08 |
| FinalWindTest | 14850595833 ring | 2 | 0 | 0:8043ff 0.28:8431ff 0.41:4d39 | 0:0 → 1:5.12+-1.36 | 0.47-0.63 | 0.04 | VelPerpendicular | 0 / 1 | 0 |
| 2 | 8079219224 burst | 2 | 0 | 0:8043ff 0.28:8431ff 0.41:4d39 | 0:0 → 1:4.84+-0.76 | 0.11-0.14 | -0.64-0.64 | VelPerpendicular | 1 / 3 | 0 |

Raw dump: `structure/Violet_Shard_Hit.txt` (every property).

Back to [[Hits]]
