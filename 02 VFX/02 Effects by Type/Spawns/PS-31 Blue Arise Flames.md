---
tags: [vfx, effect, spawn, studied]
---
> [!tldr] TL;DR
> - Blue and black flames shooting straight up from a floor patch. Owner: works as a teleport-in, better as an aura; attachment positions are off.
> - 23 emitters, 575 particles
> - Watched + read 2026-12-10

# PS-31 Blue Arise Flames

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Spawn |
| **Use** | Blue and black flames shooting straight up from a floor patch. Owner: works as a teleport-in, better as an aura; attachment positions are off. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Blue Arise Flames` (was `AriseBlue`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part AriseBlue (5 x 2 x 5). 23 emitters. |
| **Layers** | 23 emitters, 575 particles per play (EmitCount sum) |
| **Colours** | `2365ff` `000000` `335fff` `2f71ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.4 s a column of blue-black flame tongues fires upward well above the frame, then thins. Top view shows blue sparks scattering. Gone by ~0.8 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Arise Flames refilm.jpg`):** Rising blue-white flames with black flame tongues on top over a pale-blue ground ring; from above, a blue ring with a black flame plume.

**Video:** `videos/batch02.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0083 angles.jpg`

**How it's built**
- **Four fire flipbooks in pairs**: Fire1–Fire4 (16843373901, 16846880120, 16848303531, 16860424478) each emitted twice in black `000000` (LightEmission 0) and twice in blue `335fff` (0.8). Black copies fly faster (10–45 against 10–35), so dark edges lead the blue.
- Taller flames (16877839414/16877855636, 3.55 × 1.09 stretched) give the long tongues.
- `Sparks3` 25 blue sparks, speed 25–60.

**Worth reusing**
- Black + colour twin of every flame flipbook: a cheap "dark fire" look.

ChatGPT check: the gallery called it "spawn / teleport in". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 23 | 575 | Sparks3 ×2, Fire2 ×4, Fire1 ×9, Fire3 ×4, Fire4 ×4 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sparks3 | 8114157061 streak | 25 | 0 | 2365ff | 0:0 0.13:0.5±0.5 1:0 | 0.6-1.2 | 25-60 | VelParallel | 1 / 5 | 7 |
| Sparks3 | 16878191468 4x4/OneShot flipbook | 25 | 0 | 2365ff | 0:0 0.13:0.5±0.5 1:0 | 0.6-1.2 | 25-60 | FacingCamera | 1 / 5 | 7 |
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
| Fire2 | 16846880120 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-35 | VelParallel | 0.8 / 5 | 4 |
| Fire3 | 16848303531 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-35 | VelParallel | 0.8 / 5 | 4 |
| Fire4 | 16860424478 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-35 | VelParallel | 0.8 / 5 | 4 |
| Fire1 | 16843373901 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 10-35 | VelParallel | 0.8 / 5 | 4 |
| Fire1 | 16843373901 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 5-25 | VelParallel | 0.8 / 5 | 5 |
| Fire2 | 16846880120 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 5-25 | VelParallel | 0.8 / 5 | 5 |
| Fire3 | 16848303531 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 5-25 | VelParallel | 0.8 / 5 | 5 |
| Fire4 | 16860424478 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:0 → 1:1.91±1.91 | 0.4-0.6 | 5-25 | VelParallel | 0.8 / 5 | 5 |

**Part > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire1 | 16877839414 4x4/OneShot flipbook | 25 | 0 | 2f71ff | 0:0 → 1:6.78±1.86 | 0.7-1.4 | 5-15 | VelPerpendicular | 0.8 / 5 | 4 |
| Fire1 | 16877855636 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:6.78±1.86 | 0.7-1.4 | 5-15 | VelPerpendicular | 0 / 5 | 4 |
| Fire1 | 16877839414 4x4/OneShot flipbook | 25 | 0 | 2f71ff | 0:0 → 1:10.91±1.86 | 0.7-1.4 | 0.1 | VelPerpendicular | 0.8 / 5 | 4 |
| Fire1 | 16877855636 4x4/OneShot flipbook | 25 | 0 | 000000 | 0:0 → 1:10.91±1.86 | 0.7-1.4 | 0.1 | VelPerpendicular | 0 / 5 | 4 |
| Fire1 | 116732552719369 4x4/OneShot flipbook | 25 | 0 | 335fff | 0:5 1:5 | 2 | 0 | FacingCamera | 1 / 5 | 4 |

Raw dump: `structure/Blue_Arise_Flames.txt` (every property).

Back to [[Spawns]]
