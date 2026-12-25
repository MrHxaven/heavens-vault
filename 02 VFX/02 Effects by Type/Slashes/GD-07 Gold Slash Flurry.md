---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - Gold slashes and lines crossing on a box. Owner: "Honestly, wouldn't recommend."
> - 3 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-07 Gold Slash Flurry

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | Gold slashes and lines crossing on a box. Owner: "Honestly, wouldn't recommend." |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).Gold Slash Flurry` (was `Slashes`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Slashes (15 x 15 x 15). 7 emitters. |
| **Layers** | 3 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ffdf60` `ffd779` `ffb867` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s gold-white curved slashes and long lines cross around a cube, repeating to ~1.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Gold Slash Flurry refilm.jpg`):** White-gold slash arcs and black ink swirls crossing in front of a glass cube; several layered crescents.

**Video:** `videos/batch19.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0064 angles.jpg`

**How it's built**
- 7 looping emitters: `Slash` 4x4, `Flares`, `Lines` 13 × 1 → 8.

**Worth reusing**
- Little (owner).

ChatGPT check: the gallery called it an "explosion". It is a slash flurry.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 3 | 0 | Slash, Flares, Lines |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**FX**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Slash | 14006234837 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:5±3 → 1:15±3 | 0.15-0.25 | 0.01 | VelPerpendicular | 1 / 15 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flares | 1084970835 sparkle | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:3.87±1 1:0.32 | 0-0.15 | 0.01 | FacingCamera | 1 / 5 | 0 |
| Lines | 15292043166 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:13.15±1 → 1:0 | 0-0.15 | 0.01 | FacingCamera | 1 / 5 | 0 |

Raw dump: `structure/Gold_Slash_Flurry.txt` (every property).

Back to [[Slashes]]
