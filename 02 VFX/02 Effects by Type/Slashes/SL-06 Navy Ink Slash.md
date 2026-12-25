---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - Dark ink slash (could be a crit or heavy swing). Slash plus a small burst.
> - 14 emitters, 149 particles
> - Watched + read 2026-12-09

# SL-06 Navy Ink Slash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | Dark ink slash (could be a crit or heavy swing). Slash plus a small burst. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Full Slashes > **Navy Ink Slash** (old name `Slash1`) |
| **Built from** | Part 2x10x10 tilted -45°. Attachment `ATM` at the centre (the arc), `StarA1` 7.5 studs out (the burst). Every layer is LockedToPart. Most layers have **no EmitDelay attribute** (Forge treats it as 0). |
| **Layers** | 14 emitters, 149 particles per play (EmitCount sum) |
| **Colours** | `0d1130` `1f2974` `0e2263` `435cff` `ffffff` `0e1334` `1037a5` `0c173d` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A navy/blue slash: a crescent ring with a dark ink-smoke shockwave, then a diagonal blue cut line wrapped in black ink smoke; small blue crescent bits scatter and fade. ~0.5 s.

**Video:** `6 Slash1 (Full).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/6 Slash1 (Full) shot2.jpg`, `sheets/6 Slash1 (Full) shot3.jpg`

**How it's built**
- **Two arcs**, both size 8, Rotation 280, RotSpeed -100:
  - `SlashMain`: 13805841956 in blue `435cff`, Brightness 10;
  - `SlashBG`: the blue-baked twin 13805828128 in `1037a5`, behind it.
- **Ink ring:**
  - `Crescents` (16822259518, RotSpeed 800) and `Crescents2` (10176632695), navy;
  - `Wave` ring (1057939773);
  - `BG2` starburst (8133065785, navy).
- **Black from a white texture:** `BG` uses the white halo ring 12403112662 with **Brightness 0**, which renders it pure black. No black texture is needed.
- **The burst at StarA1:**
  - `Main`/`Main2` needle streaks (16924383752) at speed 0–80 with **Drag 19–20**, so they shoot out and stop;
  - ink chunks (16822377172, 13973332586) and navy smoke (12441202218);
  - `BackGround` ink burst (14550142746), squash 2.

**Worth reusing**
- Brightness 0 turns any white texture into a black ink layer.
- One arc texture plus its colour-baked twin, layered, gives a two-tone arc.

**Recolour:** the blue `435cff` plus the navy darks (`0d1130`, `1f2974`, `0e2263`, `0c173d`, `0e1334`).

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 14 | 149 | Crescents2, Crescents, Wave, SlashMain, BG, BG2, SlashBG, Main, Main2, Specs ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Crescents2 | 10176632695 ring | 5 | 0 | 0d1130 | 0:0±2 → 1:7±2 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| Crescents | 16822259518 crescent | 15 | 0 | 1f2974 | 0:0±2 → 1:9±2 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| Wave | 1057939773 ring | 1 | 0 | 0e2263 | 0:0 → 1:9 | 0.5 | 0 | VelPerpendicular | 0 / 1 | 0 |
| SlashMain | 13805841956 4x4/OneShot slash | 1 | 0 | 435cff | 0:8 1:8 | 0.2 | 0.1 | VelPerpendicular | 0 / 10 | 0 |
| BG | 12403112662 ring | 5 | 0 | ffffff | 0:0±2 → 1:8±2 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 0 | 0 |
| BG2 | 8133065785 ring | 5 | 0 | 0e1334 | 0:0±3 → 1:9±3 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 1 | 0 |
| SlashBG | 13805828128 4x4/OneShot slash | 1 | 0 | 1037a5 | 0:8 1:8 | 0.2 | 0.1 | VelPerpendicular | 0 / 3.04 | 0 |

**StarA1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Main | 16924383752 spark | 20 | 0 | 435cff | 0:0 0.19:1.69±0.36 1:0 | 0.4 | 0-80 | VelParallel | 0 / 10 | 19 |
| Main2 | 16924383752 spark | 25 | 0 | 435cff | 0:0 0.19:2.7±0.43 1:0 | 0.35 | 0-80 | VelParallel | 0 / 1 | 20 |
| Specs | 16857590333 dot | 15 | 0 | 435cff | 0:0.49±0.49 → 1:0 | 0.2-0.8 | 0-50 | FacingCamera | 0 / 5 | 5 |
| Smoke3 | 16822377172 4x4/OneShot ink | 15 | 0 | 435cff | 0:0±1 → 1:1±1 | 0.4-0.6 | 0-90 | FacingCamera | 0 / 5 | 15 |
| Smoke | 12441202218 8x8/OneShot smoke | 25 | 0 | 0c173d | 0:0±2 → 1:4±2 | 0.4-0.6 | 0-100 | FacingCamera | 0 / 1 | 14 |
| Smoke2 | 13973332586 4x4/OneShot ink | 15 | 0 | 435cff | 0:0±1 → 1:1±1 | 0.4-0.6 | 0-90 | VelParallel | 0 / 5 | 15 |
| BackGround | 14550142746 4x4/OneShot ink | 1 | 0 | 435cff | 0:0 → 1:4.5 | 0.3 | 0 | VelParallel | 0 / 5 | 0 |

Raw dump: `structure/Navy_Ink_Slash.txt` (every property).

## Video







Back to [[Slashes]]
