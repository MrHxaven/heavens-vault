---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A whole 5-hit combo with a charge and a dash finisher, ready to drive from EmitDelay alone.
> - 87 emitters, 1715 particles
> - Watched + read 2026-12-09

# SL-09 White 5-Hit Combo

Deep study · Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A whole 5-hit combo with a charge and a dash finisher, ready to drive from EmitDelay alone. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Special Slashes > **White 5-Hit Combo** (old name `WhiteCombo`) |
| **Built from** | Model > folder `SlashCombo`. `Slash1`–`Slash5`, `Charge` and `Dash` are all at the same pivot (-19.6 studs). `Dash` is a 10x10x42 box pointing forward, with the finisher (`Dash > 1` and `Dash > 2`) at its far end. 87 emitters. |
| **Layers** | 87 emitters, 1715 particles per play (EmitCount sum) |
| **Colours** | `ffffff` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** Hit 1 at 0 s, hits 2–5 at 0.5 / 0.7 / 0.9 / 1.1 s, each a white crescent plus a white streak and sparks in alternating directions. At 1.3 s a white ring with a 4-point star flash (charge). At 1.6–1.7 s a dash: a line of white speed streaks and stars into a big final crescent with a spark burst. Mist and specks fade by ~2.9 s.

**Video:** `9 WhiteCombo (Special).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/9 WhiteCombo (Special) shot2.jpg`, `sheets/9 WhiteCombo (Special) shot3.jpg`, `sheets/9 WhiteCombo (Special) shot4.jpg`

**How it's built**
- **One hit kit, reused five times.** Each `SlashN` part has:
  - one arc 13805841956 (size 8, RotSpeed -400);
  - a `Slash1Sparks` thin bar (the thrust kit from White Cross Cut);
  - a `Slash1Sparks` wide box (sphere-surface mist).
- **Left/right swings come only from rotation:** Slash1 is tilted -10°, then hits 2–5 alternate **+35° / -35°**.
- **The combo timing is all EmitDelay:** 0, 0.5, 0.7, 0.9 and 1.1 s.
  - Hits 2 and 3 start their `Smoke` 0.12–0.16 s **before** the slash (0.38 and 0.54), so mist is already there when the arc lands.
- **Charge (1.3 s):**
  - a star sparkle (14638171362) shrinking from size 24 to 0;
  - 10 arcs (14558343616) shrinking from 13.7 to 0 while spinning.

  Things that **shrink in** read as energy gathering.
- **Dash (1.6 s):**
  - the 42-stud box emits stars, shards, dots and smoke from its **surface** along the whole line;
  - wind swirls (14789777643, 14561816934) at the start point.
- **Finisher (1.7 s):** two arcs at **size 16** (double the normal hits), crossed ±35°, each with a full-size thrust kit (speeds and sizes doubled).

**Worth reusing**
- Build one hit kit, then copy, rotate and delay it for a combo. Scale it ×2 for the finisher.
- Start the smoke slightly before the arc so the mist is already there when the arc lands.
- A charge is particles that shrink to 0 while spinning.

**Recolour:** all white. Every layer is `ffffff`, so one Color change per layer recolours it; the arc can also swap to the blue-baked twins.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 11 | 212 | ParticleEmitter ×2, Smoke ×2, Shards2, straightline, Stars, Dots1 ×2, SmokeThrust, Shards1 |
| 0.38 | 2 | 50 | Smoke ×2 |
| 0.50 | 9 | 162 | ParticleEmitter ×2, SmokeThrust, Shards1, Stars, Dots1 ×2, straightline, Shards2 |
| 0.54 | 2 | 50 | Smoke ×2 |
| 0.70 | 9 | 162 | ParticleEmitter ×2, SmokeThrust, Shards1, Shards2, straightline, Stars, Dots1 ×2 |
| 0.90 | 11 | 212 | Shards2, straightline, Stars, Dots1 ×2, SmokeThrust, Shards1, Smoke ×2, ParticleEmitter ×2 |
| 1.10 | 11 | 212 | ParticleEmitter ×2, SmokeThrust, Shards2, Shards1, straightline, Stars, Smoke ×2, Dots1 ×2 |
| 1.30 | 2 | 11 | ParticleEmitter ×2 |
| 1.60 | 8 | 220 | Stars, Shards2, ParticleEmitter, Dots1, Swirl1, Swirl2, Smoke, Shards1 |
| 1.70 | 22 | 424 | ParticleEmitter ×4, Shards1 ×2, Stars ×2, Shards2 ×2, straightline ×2, Smoke ×4, Dots1 ×4, SmokeThrust ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**SlashCombo > Dash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Stars | 14638171362 star | 25 | 1.6 | ffffff | 0:0 0.35:1.08±1.08 1:0 | 0.39-0.97 | 1.44-200 | FacingCamera | 0 / 10 | 5.76 |
| Shards2 | 13802469635 spark | 50 | 1.6 | ffffff | 0:0 → 1:0 | 0.14-1 | 1.44-250 | VelParallel | 0 / 2.7 | 5.76 |
| ParticleEmitter | 14135200984 star | 15 | 1.6 | ffffff | 0:0 0.41:1.84 1:0 | 0.21-0.42 | 1.44-144 | FacingCamera | 0 / 10 | 5.76 |
| Dots1 | 14111878332 dot | 25 | 1.6 | ffffff | 0:0 0.5:1.38±1.38 1:0 | 0.39-1.22 | 1.44-144 | FacingCamera | 0 / 4.59 | 5.76 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.6 | ffffff | 0:2.7 1:6.7±3.04 | 0.3-1.12 | 1.44-200 | VelParallel | 1 / 6 | 5.76 |
| Shards1 | 13802469635 spark | 50 | 1.6 | ffffff | 0:0 → 1:0 | 0.14-1 | 1.44-250 | VelParallel | 0 / 10 | 5.76 |

**SlashCombo > Dash > 2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 1.7 | ffffff | 0:16 1:16 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |

**SlashCombo > Dash > 2 > Slash1Sparks**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shards1 | 13802469635 spark | 25 | 1.7 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 10-70 | VelParallel | 0 / 10 | 3 |
| Stars | 14638171362 star | 1 | 1.7 | ffffff | 0:0 0.35:1.25±1.25 1:0 | 0.56-1.4 | 2-50 | FacingCamera | 0 / 4.59 | 2 |
| Shards2 | 13802469635 spark | 25 | 1.7 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 10-70 | VelParallel | 0 / 2.7 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.7 | ffffff | 0:3.13 1:7.75±3.52 | 0.43-1.62 | 2.6-65 | VelParallel | 1 / 6 | 3.9 |
| Dots1 | 14111878332 dot | 25 | 1.7 | ffffff | 0:0 0.5:1.6±1.6 1:0 | 0.56-1.75 | 2-50 | FacingCamera | 0 / 4.59 | 3 |
| ParticleEmitter | 14135200984 star | 15 | 1.7 | ffffff | 0:0 0.41:2.12 1:0 | 0.3-0.6 | 10-100 | FacingCamera | 0 / 10 | 3 |
| SmokeThrust | 13765167337 4x4/OneShot smoke | 5 | 1.7 | ffffff | 0:2 1:9.31±3.25 | 0.42-0.72 | 25-30 | VelParallel | 0 / 6 | 0 |
| Dots1 | 14111878332 dot | 25 | 1.7 | ffffff | 0:0 0.5:1.6±1.6 1:0 | 0.6-1.2 | 2-50 | FacingCamera | 0 / 4.59 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.7 | ffffff | 0:3.13 1:14.25±3.52 | 0.43-1.62 | 2.6-65 | FacingCamera | 1 / 6 | 3.9 |

**SlashCombo > Dash > 2 > Slash1Sparks > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 13701677824 spark | 40 | 1.7 | ffffff | 0:8.5 → 1:0 | 0.3 | 2-50 | VelParallel | 0 / 10 | 5 |

**SlashCombo > Dash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Swirl1 | 14789777643 4x4/OneShot wind | 15 | 1.6 | ffffff | 0:4.93 1:12.32±5.6 | 0.42-1.04 | 5.16-288 | VelPerpendicular | 0 / 2.46 | 9 |
| Swirl2 | 14561816934 4x4/OneShot wind | 15 | 1.6 | ffffff | 0:4.93 1:12.32±5.6 | 0.42-1.04 | 5.16-288 | VelPerpendicular | 1 / 2.46 | 9 |

**SlashCombo > Dash > 1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 1.7 | ffffff | 0:16 1:16 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |

**SlashCombo > Dash > 1 > Slash1Sparks**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots1 | 14111878332 dot | 25 | 1.7 | ffffff | 0:0 0.5:1.6±1.6 1:0 | 0.56-1.75 | 2-50 | FacingCamera | 0 / 4.59 | 3 |
| Shards1 | 13802469635 spark | 25 | 1.7 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 10-70 | VelParallel | 0 / 10 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.7 | ffffff | 0:3.13 1:7.75±3.52 | 0.43-1.62 | 2.6-65 | VelParallel | 1 / 6 | 3.9 |
| ParticleEmitter | 14135200984 star | 15 | 1.7 | ffffff | 0:0 0.41:2.12 1:0 | 0.3-0.6 | 10-100 | FacingCamera | 0 / 10 | 3 |
| Shards2 | 13802469635 spark | 25 | 1.7 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 10-70 | VelParallel | 0 / 2.7 | 3 |
| SmokeThrust | 13765167337 4x4/OneShot smoke | 5 | 1.7 | ffffff | 0:2 1:9.31±3.25 | 0.42-0.72 | 25-30 | VelParallel | 0 / 6 | 0 |
| Stars | 14638171362 star | 1 | 1.7 | ffffff | 0:0 0.35:1.25±1.25 1:0 | 0.56-1.4 | 2-50 | FacingCamera | 0 / 4.59 | 2 |
| Dots1 | 14111878332 dot | 25 | 1.7 | ffffff | 0:0 0.5:1.6±1.6 1:0 | 0.6-1.2 | 2-50 | FacingCamera | 0 / 4.59 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.7 | ffffff | 0:3.13 1:14.25±3.52 | 0.43-1.62 | 2.6-65 | FacingCamera | 1 / 6 | 3.9 |

**SlashCombo > Dash > 1 > Slash1Sparks > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 13701677824 spark | 40 | 1.7 | ffffff | 0:8.5 → 1:0 | 0.3 | 2-50 | VelParallel | 0 / 10 | 5 |

**SlashCombo > Charge > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 14638171362 star | 1 | 1.3 | ffffff | 0:24 1:0 | 0.2 | 0 | FacingCamera | 0 / 5 | 0 |
| ParticleEmitter | 14558343616 crescent | 10 | 1.3 | ffffff | 0:13.65 1:0 | 0.2 | 0 | FacingCamera | 1 / 10 | 0 |

**SlashCombo > Slash4 > Slash1Sparks**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shards2 | 13802469635 spark | 25 | 0.9 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 2.7 | 3 |
| Stars | 14638171362 star | 1 | 0.9 | ffffff | 0:0 0.35:0.63±0.63 1:0 | 0.56-1.4 | 1-25 | FacingCamera | 0 / 4.59 | 2 |
| Dots1 | 14111878332 dot | 25 | 0.9 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.56-1.75 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| SmokeThrust | 13765167337 4x4/OneShot smoke | 5 | 0.9 | ffffff | 0:1 1:4.66±1.63 | 0.42-0.72 | 12.5-15 | VelParallel | 0 / 6 | 0 |
| Shards1 | 13802469635 spark | 25 | 0.9 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 10 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0.9 | ffffff | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| ParticleEmitter | 14135200984 star | 15 | 0.9 | ffffff | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0 / 10 | 3 |
| Dots1 | 14111878332 dot | 25 | 0.9 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.6-1.2 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0.9 | ffffff | 0:1.56 1:7.13±1.76 | 0.43-1.62 | 1.3-32.5 | FacingCamera | 1 / 6 | 3.9 |

**SlashCombo > Slash4 > Slash1Sparks > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 13701677824 spark | 40 | 0.9 | ffffff | 0:4.25 → 1:0 | 0.3 | 1-25 | VelParallel | 0 / 10 | 5 |

**SlashCombo > Slash4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.9 | ffffff | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |

**SlashCombo > Slash3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.7 | ffffff | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |

**SlashCombo > Slash3 > Slash1Sparks**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SmokeThrust | 13765167337 4x4/OneShot smoke | 5 | 0.7 | ffffff | 0:1 1:4.66±1.63 | 0.42-0.72 | 12.5-15 | VelParallel | 0 / 6 | 0 |
| Shards1 | 13802469635 spark | 25 | 0.7 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 10 | 3 |
| Shards2 | 13802469635 spark | 25 | 0.7 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 2.7 | 3 |
| ParticleEmitter | 14135200984 star | 15 | 0.7 | ffffff | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0 / 10 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0.54 | ffffff | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| Stars | 14638171362 star | 1 | 0.7 | ffffff | 0:0 0.35:0.63±0.63 1:0 | 0.56-1.4 | 1-25 | FacingCamera | 0 / 4.59 | 2 |
| Dots1 | 14111878332 dot | 25 | 0.7 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.56-1.75 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| Dots1 | 14111878332 dot | 25 | 0.7 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.6-1.2 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0.54 | ffffff | 0:1.56 1:7.13±1.76 | 0.43-1.62 | 1.3-32.5 | FacingCamera | 1 / 6 | 3.9 |

**SlashCombo > Slash3 > Slash1Sparks > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 13701677824 spark | 40 | 0.7 | ffffff | 0:4.25 → 1:0 | 0.3 | 1-25 | VelParallel | 0 / 10 | 5 |

**SlashCombo > Slash2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.5 | ffffff | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |

**SlashCombo > Slash2 > Slash1Sparks**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SmokeThrust | 13765167337 4x4/OneShot smoke | 5 | 0.5 | ffffff | 0:1 1:4.66±1.63 | 0.42-0.72 | 12.5-15 | VelParallel | 0 / 6 | 0 |
| Shards1 | 13802469635 spark | 25 | 0.5 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 10 | 3 |
| Stars | 14638171362 star | 1 | 0.5 | ffffff | 0:0 0.35:0.63±0.63 1:0 | 0.56-1.4 | 1-25 | FacingCamera | 0 / 4.59 | 2 |
| Dots1 | 14111878332 dot | 25 | 0.5 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.56-1.75 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0.38 | ffffff | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| Shards2 | 13802469635 spark | 25 | 0.5 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 2.7 | 3 |
| ParticleEmitter | 14135200984 star | 15 | 0.5 | ffffff | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0 / 10 | 3 |
| Dots1 | 14111878332 dot | 25 | 0.5 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.6-1.2 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0.38 | ffffff | 0:1.56 1:7.13±1.76 | 0.43-1.62 | 1.3-32.5 | FacingCamera | 1 / 6 | 3.9 |

**SlashCombo > Slash2 > Slash1Sparks > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 13701677824 spark | 40 | 0.5 | ffffff | 0:4.25 → 1:0 | 0.3 | 1-25 | VelParallel | 0 / 10 | 5 |

**SlashCombo > Slash5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 1.1 | ffffff | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |

**SlashCombo > Slash5 > Slash1Sparks**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SmokeThrust | 13765167337 4x4/OneShot smoke | 5 | 1.1 | ffffff | 0:1 1:4.66±1.63 | 0.42-0.72 | 12.5-15 | VelParallel | 0 / 6 | 0 |
| Shards2 | 13802469635 spark | 25 | 1.1 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 2.7 | 3 |
| Shards1 | 13802469635 spark | 25 | 1.1 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 10 | 3 |
| Stars | 14638171362 star | 1 | 1.1 | ffffff | 0:0 0.35:0.63±0.63 1:0 | 0.56-1.4 | 1-25 | FacingCamera | 0 / 4.59 | 2 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.1 | ffffff | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| Dots1 | 14111878332 dot | 25 | 1.1 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.56-1.75 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| ParticleEmitter | 14135200984 star | 15 | 1.1 | ffffff | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0 / 10 | 3 |
| Dots1 | 14111878332 dot | 25 | 1.1 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.6-1.2 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1.1 | ffffff | 0:1.56 1:7.13±1.76 | 0.43-1.62 | 1.3-32.5 | FacingCamera | 1 / 6 | 3.9 |

**SlashCombo > Slash5 > Slash1Sparks > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 13701677824 spark | 40 | 1.1 | ffffff | 0:4.25 → 1:0 | 0.3 | 1-25 | VelParallel | 0 / 10 | 5 |

**SlashCombo > Slash1 > Slash1Sparks**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 14135200984 star | 15 | 0 | ffffff | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0 / 10 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0 | ffffff | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| Shards2 | 13802469635 spark | 25 | 0 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 2.7 | 3 |
| Stars | 14638171362 star | 1 | 0 | ffffff | 0:0 0.35:0.63±0.63 1:0 | 0.56-1.4 | 1-25 | FacingCamera | 0 / 4.59 | 2 |
| Dots1 | 14111878332 dot | 25 | 0 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.56-1.75 | 1-25 | FacingCamera | 0 / 4.59 | 3 |
| SmokeThrust | 13765167337 4x4/OneShot smoke | 5 | 0 | ffffff | 0:1 1:4.66±1.63 | 0.42-0.72 | 12.5-15 | VelParallel | 0 / 6 | 0 |
| Shards1 | 13802469635 spark | 25 | 0 | ffffff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 10 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0 | ffffff | 0:1.56 1:7.13±1.76 | 0.43-1.62 | 1.3-32.5 | FacingCamera | 1 / 6 | 3.9 |
| Dots1 | 14111878332 dot | 25 | 0 | ffffff | 0:0 0.5:0.8±0.8 1:0 | 0.6-1.2 | 1-25 | FacingCamera | 0 / 4.59 | 3 |

**SlashCombo > Slash1 > Slash1Sparks > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 13701677824 spark | 40 | 0 | ffffff | 0:4.25 → 1:0 | 0.3 | 1-25 | VelParallel | 0 / 10 | 5 |

**SlashCombo > Slash1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | ffffff | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |

Raw dump: `structure/White_5-Hit_Combo.txt` (every property).

## Video









Back to [[Slashes]]
