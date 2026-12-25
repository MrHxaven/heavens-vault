---
tags: [vfx, effect, spawn, studied]
---
> [!tldr] TL;DR
> - The purple recolour of Blue Arise Flames. Owner: could also be used as an aura.
> - 23 emitters, 575 particles
> - Watched + read 2026-12-10

# PS-32 Purple Arise Flames

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Spawn |
| **Use** | The purple recolour of Blue Arise Flames. Owner: could also be used as an aura. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Purple Arise Flames` (was `ArisePurple`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part ArisePurple (5 x 2 x 5). 23 emitters. |
| **Layers** | 23 emitters, 575 particles per play (EmitCount sum) |
| **Colours** | `8c66ff` `5500ff` `000000` `7d41ff` `974cff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Same shape and timing as Blue Arise Flames in violet `7d41ff` with dark tongues. Gone by ~0.8 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Purple Arise Flames refilm.jpg`):** Rising violet flames with black flame tongues; from above a violet core inside a black ring.

**Video:** `videos/batch02.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0084 angles.jpg`

**How it's built**
- Layer for layer the same as FX-0083 with blue → `7d41ff` and sparks on a `8c66ff` → `5500ff` gradient.

**Worth reusing**
- Proof that the black/colour flame pairing recolours cleanly.

ChatGPT check: the gallery called it a "spike / eruption from the ground". Close: an upward flame burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 23 | 575 | Sparks3 ×2, Fire2 ×4, Fire1 ×9, Fire3 ×4, Fire4 ×4 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sparks3 | 8114157061 streak | 25 | 0 | 0:8c66ff 1:5500ff | 0:0 0.13:0.5±0.5 1:0 | 0.6-1.2 | 25-60 | VelParallel | 1 / 5 | 7 |
| Sparks3 | 16878191468 4x4/OneShot flipbook | 25 | 0 | 0:8c66ff 1:5500ff | 0:0 0.13:0.5±0.5 1:0 | 0.6-1.2 | 25-60 | FacingCamera | 1 / 5 | 7 |
| Fire2 | 16846880120 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-45 | VelParallel | 0 / 5 | 4 |
| Fire1 | 16843373901 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-45 | VelParallel | 0 / 5 | 4 |
| Fire3 | 16848303531 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-45 | VelParallel | 0 / 5 | 4 |
| Fire4 | 16860424478 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-45 | VelParallel | 0 / 5 | 4 |
| Fire1 | 16843373901 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 20-25 | VelParallel | 0 / 5 | 5 |
| Fire2 | 16846880120 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 20-25 | VelParallel | 0 / 5 | 5 |
| Fire3 | 16848303531 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 20-25 | VelParallel | 0 / 5 | 5 |
| Fire4 | 16860424478 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 20-25 | VelParallel | 0 / 5 | 5 |

**Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire2 | 16846880120 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-35 | VelParallel | 0.8 / 5 | 4 |
| Fire3 | 16848303531 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-35 | VelParallel | 0.8 / 5 | 4 |
| Fire4 | 16860424478 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-35 | VelParallel | 0.8 / 5 | 4 |
| Fire1 | 16843373901 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-35 | VelParallel | 0.8 / 5 | 4 |
| Fire1 | 16843373901 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 5-25 | VelParallel | 0.8 / 5 | 5 |
| Fire2 | 16846880120 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 5-25 | VelParallel | 0.8 / 5 | 5 |
| Fire3 | 16848303531 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 5-25 | VelParallel | 0.8 / 5 | 5 |
| Fire4 | 16860424478 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 5-25 | VelParallel | 0.8 / 5 | 5 |

**Part > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire1 | 16877839414 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:6.78±1.86 | 0.7-1.4 | 5-15 | VelPerpendicular | 0.8 / 5 | 4 |
| Fire1 | 16877855636 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:6.78±1.86 | 0.7-1.4 | 5-15 | VelPerpendicular | 0 / 5 | 4 |
| Fire1 | 16877839414 4x4/OneShot flipbook | 25 | 0 | 7d41ff | 0:0 → 1:10.91±1.86 | 0.7-1.4 | 0.1 | VelPerpendicular | 0.8 / 5 | 4 |
| Fire1 | 16877855636 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:10.91±1.86 | 0.7-1.4 | 0.1 | VelPerpendicular | 0 / 5 | 4 |
| Fire1 | 116732552719369 4x4/OneShot flipbook | 25 | 0 | 974cff | 0:5 1:5 | 2 | 0 | FacingCamera | 1 / 5 | 4 |

Raw dump: `structure/Purple_Arise_Flames.txt` (every property).

Back to [[Spawns]]
