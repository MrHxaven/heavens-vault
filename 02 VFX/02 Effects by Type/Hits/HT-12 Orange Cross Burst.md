---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A stylised orange X hit with black specks: a cartoon "crit" mark.
> - 8 emitters, 38 particles
> - Watched + read 2026-12-09

# HT-12 Orange Cross Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A stylised orange X hit with black specks: a cartoon "crit" mark. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Orange Cross Burst** (old name `RETEXTURED`) |
| **Built from** | Part 1x1x1 (Transparency 1), one attachment, 8 emitters. |
| **Layers** | 8 emitters, 38 particles per play (EmitCount sum) |
| **Colours** | `ff8a50` `000000` `ff8d58` `ff704c` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** An orange X inside an orange ring (0 s). It shrinks, then pops huge and white-hot at 0.1 s, then shrinks again. Orange and black spark dots fly out. Gone by ~0.4 s.

**Video:** `batch3 other and favs.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-12 Orange Cross Burst.jpg`

**How it's built**
- **The pulse is one size curve.** `X` 97336637983665 goes 7.47 → 1.97 (at 0.18) → 13.58 (at 0.41) → 2.23 (at 0.52) → ... within life 0.3. One particle beats like a heart: big, small, huge, small.
- `Dot Spec Blue` (orange, Brightness 5) and `Dot Spec Black` (`000000`, Brightness 0), both texture 132654312582150 ×15. Black specks among the orange give depth.
- Two `Ring` layers (16878076248, 16878071396) and two `Back` flipbooks 116065221253511 (one lit, one black).
- Same recipe as Star Spark Pop (HT-13), with a different centre shape and colours. Old name `RETEXTURED` says the same.

**Worth reusing**
- Make a centre shape pulse with a zig-zag size curve (big → small → bigger → small) in one particle. It reads as a punchy double-beat.
- Add a black copy of the spark layer for contrast.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 8 | 38 | Dot Spec Blue, F, Back ×2, Dot Spec Black, X, Ring ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dot Spec Blue | 132654312582150 dot | 15 | 0 | ff8a50 | 0:0.74±0.3 → 1:0 | 0.3-0.8 | 39.58 | FacingCamera | 0 / 5 | 5 |
| F | 110017652984281 4x4/OneShot flipbook | 3 | 0 | 000000 | 0:0.03 1:7.62 | 0.3 | 1.52 | FacingCamera | 0 / 0 | 3 |
| Back | 116065221253511 4x4/OneShot flipbook | 1 | 0 | ff8d58 | 0:8.65 1:8.65 | 0.3 | 1.73 | FacingCamera | 0 / 5 | 3 |
| Dot Spec Black | 132654312582150 dot | 15 | 0 | 000000 | 0:0.51±0.3 → 1:0 | 0.3-0.8 | 23.75 | FacingCamera | 0 / 0 | 5 |
| Back | 116065221253511 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:8.65 1:8.65 | 0.3 | 1.73 | FacingCamera | 0 / 0 | 3 |
| X | 97336637983665 icon | 1 | 0 | ff704c | 0:7.47 → 1:0 | 0.3 | 0 | FacingCamera | 0 / 5 | 0 |
| Ring | 16878076248 ring | 1 | 0 | ff8d58 | 0:3.16 0.31:5.88 1:6.47 | 0.2 | 0 | FacingCamera | 0 / 0 | 3 |
| Ring | 16878071396 ring | 1 | 0 | ff8d58 | 0:3.63 0.31:6.75 1:7.43 | 0.2 | 0 | FacingCamera | 0 / 1.78 | 3 |

Raw dump: `structure/Orange_Cross_Burst.txt` (every property).

Back to [[Hits]]
