---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A playful red and blue star pop: a cute or comic hit, or a crit on a toy-like unit.
> - 6 emitters, 36 particles
> - Watched + read 2026-12-09

# HT-13 Star Spark Pop

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A playful red and blue star pop: a cute or comic hit, or a crit on a toy-like unit. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Star Spark Pop** (old name `Explosion`) |
| **Built from** | Part 1x1x1 (Transparency 1), one attachment, 6 emitters. |
| **Layers** | 6 emitters, 36 particles per play (EmitCount sum) |
| **Colours** | `7898ff` `747dff` `fb555c` `ff5457` `6d2c2d` `ff6265` `32366d` `ff6366` `7797ff` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A red-outlined white star (0 s) shrinks to a dot, then pops back big at 0.1–0.13 s. Red and blue spark dots ring out and drift down until ~0.7 s.

**Video:** `batch3 other and favs.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-13 Star Spark Pop.jpg`

**How it's built**
- It is the Orange Cross Burst recipe. `Star` 12362728616 has the same pulsing size curve (4.69 → 1.24 → 8.53 → 1.4).
- Two spark colours: `Dot Spec Blue` `7898ff` and `Dot Spec Red` `ff6265`. `Back` 109920824813240 has two dark tints (`6d2c2d`, `32366d`).

**Worth reusing**
- Two spark colours (red + blue) from the same texture make a light, toy-like hit without extra textures.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 6 | 36 | Dot Spec Blue, F, Back ×2, Dot Spec Red, Star |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dot Spec Blue | 132654312582150 dot | 15 | 0 | 7898ff | 0:0.74±0.3 → 1:0 | 0.3-0.8 | 39.58 | FacingCamera | 0 / 5 | 5 |
| F | 110017652984281 4x4/OneShot flipbook | 3 | 0 | 0:747dff 0.76:fb555c 1:ff5457 | 0:0.03 1:7.62 | 0.3 | 1.52 | FacingCamera | 0 / 5 | 3 |
| Back | 109920824813240 4x4/OneShot flipbook | 1 | 0 | 6d2c2d | 0:7.07 1:7.07 | 0.6 | 1.41 | FacingCamera | 0 / 1 | 3 |
| Dot Spec Red | 132654312582150 dot | 15 | 0 | ff6265 | 0:0.51±0.3 → 1:0 | 0.3-0.8 | 23.75 | FacingCamera | 0 / 5 | 5 |
| Back | 109920824813240 4x4/OneShot flipbook | 1 | 0 | 32366d | 0:7.07 1:7.07 | 0.6 | 1.41 | FacingCamera | 0 / 1 | 3 |
| Star | 12362728616 icon | 1 | 0 | 0:ff6366 1:7797ff | 0:4.69 → 1:0 | 0.3 | 0 | FacingCamera | 0 / 5 | 0 |

Raw dump: `structure/Star_Spark_Pop.txt` (every property).

Back to [[Hits]]
