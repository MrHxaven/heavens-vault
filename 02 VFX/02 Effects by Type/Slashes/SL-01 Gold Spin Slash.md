---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - Spin slash or light swing. Slash only, no hit.
> - 14 emitters, 47 particles
> - Watched + read 2026-12-09

# SL-01 Gold Spin Slash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | Spin slash or light swing. Slash only, no hit. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Slashes [SlashOnly] > **Gold Spin Slash** (old name `Slash`) |
| **Built from** | Part 4x4x4, one attachment `Main` and two `Sides` attachments 3 studs out. |
| **Layers** | 14 emitters, 47 particles per play (EmitCount sum) |
| **Colours** | `414141` `f5ff97` `4f4f4f` `ffef9c` `363636` `ffffff` `fff0b4` `c2c2c2` `3b3b3b` `969696` `000000` `f8ffae` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A flat crescent sweeps round with a white-hot edge, an olive/gold inner smear and a faint rainbow halo flash, then thins to a white line and leaves a few specks. ~0.25 s.

**Video:** `1 Slash (SlashOnly).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/1 Slash (SlashOnly) shot1.jpg`, `sheets/1 Slash (SlashOnly) shot2.jpg`

**How it's built**
- **The arc is three copies of the slash flipbook 13805841956, stacked flat.** All are VelocityPerpendicular with speed 0, so they lie flat on the attachment.
  - `slash1`: gold `ffef9c`, size 9, Brightness 15, LightEmission 0. This is the solid body.
  - `slash1DARK`: white, size 10, starts 70% transparent, ZOffset -0.5. A soft echo behind it.
  - `slash2`: a fainter arc 17244267128, size 12, starts 64% transparent. The outer smear.
- **The spin comes from RotSpeed, not the flipbook.** `slash1` uses Rotation 100 with RotSpeed -200; `slash1DARK` uses Rotation 80 with RotSpeed -50. The two layers turn at different speeds, so the arc looks like it is smearing.
- **The rainbow flash uses chromatic textures tinted dark grey.** Both 17834345230 (rainbow crescent) and 17834362349 (rainbow ring) are set to colour `414141`/`363636` with LightEmission 1, which keeps the rainbow faint. That is the "prism glint" you see.
- **`flare2`** is a soft glow (12160798454), flat, size 17, life 0.2 s: the white-hot bloom.
- **Smoke:**
  - `smoke` (8x8 14708058425, 3 puffs) grows 0 → 26 over 1.2 s at ~91% transparency.
  - `blacksmoke` (20 dark puffs) is thrown backwards at speed 30–40 with Drag 5.
  - The `Sides` attachments add curling `SMOKE` (17806446040) with negative squash, which stretches it.
- **Specks:**
  - `dots` (8242018934, Brightness 12) fly backwards at speed 60–70 with Drag 7, so they shoot out and stop.
  - The root part adds pale-yellow chips (14007518610) from its box *surface*, with LightEmission -1 so they stay solid.

**Worth reusing**
- Three stacked copies of one arc flipbook, each with a different size, transparency, rotation and spin speed.
- Rainbow/chromatic textures tinted dark grey make a subtle prism glint without a coloured stroke.

**Recolour:** gold sits only in `slash1` (`ffef9c`), the `dots` and the chips. Change those three and the slash changes colour; the white and grey layers stay neutral.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 14 | 47 | flare1 ×2, dots ×3, slash1SMOKE, slash1, slash2, flare2, smoke, blacksmoke, slash1DARK, SMOKE ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Main**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| flare1 | 17834345230 flare | 1 | 0 | 414141 | 0:15 1:15 | 0.35 | 0 | VelPerpendicular | 1 / 1 | 0 |
| dots | 8242018934 dot | 5 | 0 | f5ff97 | 0:0 0.5:0.88±0.13 1:0 | 0.6 | 60-70 | FacingCamera | 0 / 12 | 7 |
| slash1SMOKE | 15784673661 smoke | 1 | 0 | 4f4f4f | 0:12 1:12 | 0.35 | 0 | VelPerpendicular | 1 / 2 | 0 |
| slash1 | 13805841956 4x4/OneShot slash | 1 | 0 | ffef9c | 0:9 1:9 | 0.3 | 0 | VelPerpendicular | 0 / 15 | 0 |
| flare1 | 17834362349 flare | 1 | 0 | 363636 | 0:8.13 1:10 | 0.35 | 0 | FacingCamera | 1 / 1 | 0 |
| slash2 | 17244267128 4x4/OneShot slash | 1 | 0 | ffffff | 0:12 1:12 | 0.3 | 0 | VelPerpendicular | 0.5 / 12 | 0 |
| flare2 | 12160798454 glow | 1 | 0 | fff0b4 | 0:17 1:17 | 0.2 | 0 | VelPerpendicular | 1 / 1 | 0 |
| smoke | 14708058425 8x8/OneShot smoke | 3 | 0 | c2c2c2 | 0:0 → 1:26.77 | 1.2 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| blacksmoke | 14708058425 8x8/OneShot smoke | 20 | 0 | 3b3b3b | 0:0 0.28:5.79±0.13 1:9.84 | 1.2 | 30-40 | FacingCamera | 0 / 15 | 5 |
| slash1DARK | 13805841956 4x4/OneShot slash | 1 | 0 | ffffff | 0:10 1:10 | 0.35 | 0 | VelPerpendicular | 0 / 15 | 0 |

**Sides**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SMOKE | 17806446040 4x4/OneShot smoke | 1 | 0 | 0:969696 1:000000 | 0:3.5 1:5.88 | 0.5 | 0 | VelPerpendicular | 1 / 2 | 0 |
| SMOKE | 17806446040 4x4/OneShot smoke | 1 | 0 | 0:969696 1:000000 | 0:3.5 1:5.88 | 0.5 | 0 | VelPerpendicular | 1 / 2 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| dots | 14007518610 debris | 5 | 0 | f8ffae | 0:0.33 0.5:0.55 1:0 | 1-1.5 | 50-60 | FacingCamera | -1 / 12 | 5 |
| dots | 14007518610 debris | 5 | 0 | f5ff85 | 0:0.33 1:0 | 1-1.5 | 50-70 | FacingCamera | -1 / 12 | 5 |

Raw dump: `structure/Gold_Spin_Slash.txt` (every property).

## Video







Back to [[Slashes]]
