---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A finishing cut: crescent plus a cross-thrust spark line. It is WhiteCombo's dash finisher on its own.
> - 11 emitters, 212 particles
> - Watched + read 2026-12-09

# SL-05 White Cross Cut

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A finishing cut: crescent plus a cross-thrust spark line. It is WhiteCombo's dash finisher on its own. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Full Slashes > **White Cross Cut** (old name `1`) |
| **Built from** | A zero-size root part (rotated 35°) holds the arc. Two `Slash1Sparks` parts: a thin bar (14.4x1x1.1) 16 studs out, and a wide box (12.5x1x14) round the centre. **Every layer has EmitDelay 1.7** because it was cut out of White 5-Hit Combo. |
| **Layers** | 11 emitters, 212 particles per play (EmitCount sum) |
| **Colours** | `ffffff` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A clean white crescent cut with a vertical white thrust burst crossing it (sparks, 4-point stars), then soft white specks and mist that linger. ~1.2 s after the 1.7 s delay.

**Video:** `5 1 (Full).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/5 1 (Full) shot3.jpg`, `sheets/5 1 (Full) shot5.jpg`

**How it's built**
- **The arc:** one white 13805841956, size 16, RotSpeed **-400** (a fast sweep), LightEmission 1, Brightness 6.
- **The "Slash1Sparks" thrust kit** (the thin bar) is used in every white slash:
  - `straightline`: 40 zig-zag streaks (13701677824). Size 8.5 → 0, squash -2, so they are stretched thin.
  - `Shards1` and `Shards2`: needle glints (13802469635), VelocityParallel, speed 10–70. `Shards2` is a 90%-transparent copy that blurs the edge.
  - Stars: 14135200984 and 14638171362.
  - Puffy `SmokeThrust` (13765167337) and faint `Smoke` (15123700665).
  - Soft `Dots1`.
  - Everything sprays along one axis (EmissionDirection Right or Left).
- **The wide box** emits `Dots1` + `Smoke` from a **Sphere surface, outward**: the soft mist ring round the cut.

**Worth reusing**
- The Slash1Sparks bar is one ready "thrust" kit: put it on any arc to turn a slash into a thrust or cross cut.
- A 90%-transparent copy of a spark layer softens it.

**Recolour:** all white (`ffffff`). Tint by changing Color on every layer, or use the blue twin arc textures (13805828128, 13780281187).

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 1.70 | 11 | 212 | Dots1 ×2, Shards2, Smoke ×2, straightline, ParticleEmitter ×2, SmokeThrust, Stars, Shards1 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Slash1Sparks**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots1 | 14111878332 dot | 25 | 1.7 | ffffff | 0:0 0.5:1.6±1.6 1:0 | 0.56-1.75 | 2-50 | FacingCamera | 0 / 4.59 | 3 |
| Shards2 | 13802469635 spark | 25 | 1.7 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 10-70 | VelParallel | 0 / 2.7 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.7 | ffffff | 0:3.13 1:7.75±3.52 | 0.43-1.62 | 2.6-65 | VelParallel | 1 / 6 | 3.9 |
| ParticleEmitter | 14135200984 star | 15 | 1.7 | ffffff | 0:0 0.41:2.12 1:0 | 0.3-0.6 | 10-100 | FacingCamera | 0 / 10 | 3 |
| SmokeThrust | 13765167337 4x4/OneShot smoke | 5 | 1.7 | ffffff | 0:2 1:9.31±3.25 | 0.42-0.72 | 25-30 | VelParallel | 0 / 6 | 0 |
| Stars | 14638171362 star | 1 | 1.7 | ffffff | 0:0 0.35:1.25±1.25 1:0 | 0.56-1.4 | 2-50 | FacingCamera | 0 / 4.59 | 2 |
| Shards1 | 13802469635 spark | 25 | 1.7 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 10-70 | VelParallel | 0 / 10 | 3 |
| Dots1 | 14111878332 dot | 25 | 1.7 | ffffff | 0:0 0.5:1.6±1.6 1:0 | 0.6-1.2 | 2-50 | FacingCamera | 0 / 4.59 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.7 | ffffff | 0:3.13 1:14.25±3.52 | 0.43-1.62 | 2.6-65 | FacingCamera | 1 / 6 | 3.9 |

**Slash1Sparks > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 13701677824 spark | 40 | 1.7 | ffffff | 0:8.5 → 1:0 | 0.3 | 2-50 | VelParallel | 0 / 10 | 5 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 1.7 | ffffff | 0:16 1:16 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |

Raw dump: `structure/White_Cross_Cut.txt` (every property).

## Video







Back to [[Slashes]]
