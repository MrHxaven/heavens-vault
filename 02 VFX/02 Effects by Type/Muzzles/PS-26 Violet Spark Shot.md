---
tags: [vfx, effect, muzzle, studied]
---
> [!tldr] TL;DR
> - A purple muzzle burst: lightning sparks spray up and out with rings. Gun or magic shot start.
> - 20 emitters, 142 particles
> - Watched + read 2026-12-10

# PS-26 Violet Spark Shot

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Muzzle |
| **Use** | A purple muzzle burst: lightning sparks spray up and out with rings. Gun or magic shot start. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.wa.Violet Spark Shot` (was `shoot`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part (1 stud, Transparency 0.65, red) with an `f` attachment of 20 emitters. |
| **Layers** | 20 emitters, 142 particles per play (EmitCount sum) |
| **Colours** | `987eff` `ffffff` `ababab` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s purple lightning shoots up with sparks and a dark ring on the floor. Gone by ~0.8 s.

**Video:** `videos/batch13.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0376 angles.jpg`

**How it's built**
- Lilac `987eff` on almost every layer, white on the wind rings.
- **Lightning flipbook 14619765617 at four settings:** Loop 60 fps, speed up to 139; Loop 150 fps, life 0.3–1 (`long 1/2`); and a OneShot.
- `sparks` 4x4, `smoke`, `circle 1/2`, `Wind1 ring big/mid/small`, `Wind2`, `Wind3`.
- LightEmission 0 on the lightning: the colour stays solid.

**Worth reusing**
- A high flipbook frame rate (60–150 fps Loop) makes lightning flicker.

ChatGPT check: labelled "explosion". Close: a muzzle burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 20 | 142 | sparks 1, lightnight up 1, lightning around, smoke 1, smoke 2, circle 1, Wind1 ring big 2, shine 1, lightnight weee, sparks 2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**f**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| sparks 1 | 14452364031 4x4/Loop@60 flipbook | 3 | 0 | 987eff | 0:0 0.25:1.31±0.48 1:0 | 0.3-0.6 | 17.5 | VelParallel | 0 / 5 | 6 |
| lightnight up 1 | 14619765617 4x4/Loop@60 flipbook | 16 | 0 | 987eff | 0:2.78±1.79 1:0 | 0.1-0.3 | 0-138.86 | VelParallel | 0 / 5 | 20 |
| lightning around | 14779142352 8x8/OneShot flipbook | 6 | 0 | 987eff | 0:3.5 1:3.5 | 0.6 | 0-0.07 | VelParallel | 1 / 10 | 0 |
| smoke 1 | 14390491754 4x4/OneShot unknown | 15 | 0 | 987eff | 0:0 1:4.28±0.57 | 0.3 | 0-23.18 | FacingCamera | 1 / 1 | 5 |
| smoke 2 | 11871320339 4x4/OneShot smoke | 4 | 0 | 987eff | 0:0 → 1:5.32±1.06 | 0.4 | 0-31.5 | FacingCamera | 1 / 1 | 10 |
| circle 1 | 14633430545 4x4/OneShot flipbook | 2 | 0 | 987eff | 0:2.8 1:2.8 | 0.8 | 0.07 | VelPerpendicular | 0 / 5 | 0 |
| Wind1 ring big 2 | 13832097149 crescent | 6 | 0 | 987eff | 0:0±0.91 → 1:9.1±0.91 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |
| shine 1 | 14787002610 burst | 1 | 0 | 987eff | 0:3.73 1:7.45 | 0.5 | 0.23 | VelPerpendicular | 1 / 5 | 0 |
| lightnight weee | 14619765617 4x4/OneShot flipbook | 5 | 0 | 987eff | 0:2.1 1:2.1 | 0.1 | 0-105 | VelParallel | 0 / 5 | 20 |
| sparks 2 | 14452364031 4x4/OneShot flipbook | 15 | 0 | 987eff | 0:0 0.25:1.31±0.48 1:0 | 0.3-0.6 | 0-33.6 | VelParallel | 0 / 3.4 | 6 |
| lightnight long 2 | 14619765617 4x4/Loop@150 flipbook | 16 | 0 | 987eff | 0:1.36±0.88 1:0 | 0.3-1 | 0-68.04 | VelParallel | 0 / 5 | 20 |
| lightnight long 1 | 14619765617 4x4/Loop@150 flipbook | 16 | 0 | 987eff | 0:1.36±0.88 1:0 | 0.3-1 | 0-68.04 | VelParallel | 0 / 5 | 20 |
| sparks 1 yea | 14452364031 4x4/OneShot flipbook | 3 | 0 | 987eff | 0:0 0.25:2.45±0.48 1:0 | 0.3-0.6 | 17.5 | VelParallel | 0 / 3.4 | 6 |
| Wind1 ring small | 13832097149 crescent | 6 | 0 | ffffff | 0:0±0.45 → 1:4.48±0.45 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |
| circle 2 | 14844123942 ring | 2 | 0 | 987eff | 0:0 → 1:8.4 | 0.4 | 0.07 | VelPerpendicular | 1 / 5 | 0 |
| lightnight long 3 | 11366105234 2x2/Random@1 flipbook | 16 | 0 | 987eff | 0:1.36±1.36 → 1:0 | 0.3-1 | 0-68.04 | VelParallel | 0 / 5 | 20 |
| Wind1 ring big | 13832097149 crescent | 1 | 0 | ffffff | 0:0±0.91 → 1:9.1±0.91 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Wind2 | 14844096558 4x4/OneShot flipbook | 1 | 0 | ababab | 0:0±0.91 → 1:9.1±0.91 | 0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Wind3 | 13406621187 crescent | 6 | 0 | ffffff | 0:0 → 1:8.77 | 0.55-0.9 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Wind1 ring mid | 14858385745 ring | 2 | 0 | ffffff | 0:0±0.77 → 1:7.74±0.77 | 0.45-0.7 | 0 | VelPerpendicular | 1 / 1 | 0 |

Raw dump: `structure/Violet_Spark_Shot.txt` (every property).

Back to [[Muzzles]]
