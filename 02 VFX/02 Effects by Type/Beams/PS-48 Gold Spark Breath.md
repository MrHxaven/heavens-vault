---
tags: [vfx, effect, beam, studied]
---
> [!tldr] TL;DR
> - A long spray of gold sparks and lightning streaming from a source with beams. Owner: "Helpful for learning beams, but the effect is actually bad, and needs better recoloring."
> - 47 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-48 Gold Spark Breath

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Beam |
| **Use** | A long spray of gold sparks and lightning streaming from a source with beams. Owner: "Helpful for learning beams, but the effect is actually bad, and needs better recoloring." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.FX.FxStorage.Gold Spark Breath` (was `Inferno Breath`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Folder Inferno Breath. 40 emitters, 7 beams. |
| **Layers** | 47 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ffdf60` `ffd779` `ffb867` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s a bright pale-gold burst sits at the source with dust-coloured streaks spraying back along the ground; side view shows a long diagonal beam of sparks. Loops through ~1.4 s.

**Video:** `videos/batch10.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0240 angles.jpg`

**How it's built**
- 40 emitters and **7 beams** (14762426483, 15358194109, 16154654441, 16154716060) in `ffdf60` → `ffd77x`.
- `Flame` ×16 in two directions (speed 35–40 and -40 to -35) so fire spreads both ways.
- `Specs` with LightEmission 3.

**Worth reusing**
- Beam study only (owner). Do not use this colour: pale gold reads as yellow smoke (N-012).

ChatGPT check: the gallery called it an "explosion". It is a breath/beam stream.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 47 | 0 | Flame ×16, Lighting ×12, Specs ×8, Specs2 ×4, Beam ×4, 1, 2, 3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Start > FX**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flame | 16154385929 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:4 0.42:3.02 1:0 | 0.15-0.85 | 35-40 | VelParallel | 1 / 5 | 0 |
| Flame | 16154385929 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:4 0.42:3.02 1:0 | 0.15-0.85 | -40--35 | VelParallel | 1 / 5 | 0 |
| Flame | 15350834372 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:4 0.42:3.02 1:0 | 0.15-0.85 | -40--35 | VelParallel | 1 / 5 | 0 |
| Flame | 15350834372 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:4 0.42:3.02 1:0 | 0.15-0.85 | 35-40 | VelParallel | 1 / 5 | 0 |
| Flame | 16154385929 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:4 0.42:3.02 1:0 | 0.15-0.85 | -40--35 | VelParallel | 0 / 0 | 0 |
| Flame | 15350834372 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:4 0.42:3.02 1:0 | 0.15-0.85 | 35-40 | VelParallel | 0 / 0 | 0 |
| Flame | 16154385929 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:4 0.42:3.02 1:0 | 0.15-0.85 | 35-40 | VelParallel | 0 / 0 | 0 |
| Flame | 15350834372 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:4 0.42:3.02 1:0 | 0.15-0.85 | -40--35 | VelParallel | 0 / 0 | 0 |

**Start**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 → 1:7 | 0.15-0.75 | 15-20 | FacingCamera | 0 / 2.15 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 → 1:7 | 0.15-0.75 | 15-20 | FacingCamera | 1 / 15 | 2.15 |
| Specs | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 1:1 | 0.15-0.75 | 15-80 | VelParallel | 1 / 15 | 2.15 |
| Specs | 14834666396 dot | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 0.34:5.57 1:0 | 0.15-0.75 | 15-80 | FacingCamera | 3 / 15 | 2.15 |
| Specs2 | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:2 1:2 | 0.15-0.75 | 15-80 | VelParallel | 1 / 15 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 → 1:7 | 0.15-0.75 | 15-20 | FacingCamera | 0 / 0 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 → 1:7 | 0.15-0.75 | 15-20 | FacingCamera | 0 / 0 | 2.15 |
| Specs | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 1:1 | 0.15-0.75 | 15-80 | VelParallel | 0 / 0 | 2.15 |
| Specs | 14834666396 dot | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 0.34:5.57 1:0 | 0.15-0.75 | 15-80 | FacingCamera | 0 / 0 | 2.15 |
| Specs2 | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:2 1:2 | 0.15-0.75 | 15-80 | VelParallel | 0 / 0 | 2.15 |

**Start > Left**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 16154716060 texture | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 16154716060 texture | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 |  | None | None | FacingCamera | 1 / 1 | 0 |

**Start > Right**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 16154716060 texture | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 16154716060 texture | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 |  | None | None | FacingCamera | 1 / 1 | 0 |

**End**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flame | 16154385929 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:12 0.42:9.06 1:0 | 0.15-0.85 | 45-270 | VelParallel | 1 / 5 | 4.15 |
| Flame | 16154385929 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:12 0.42:9.06 1:0 | 0.15-0.85 | 45-270 | VelParallel | 1 / 5 | 4.15 |
| Flame | 15350834372 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:12 0.42:9.06 1:0 | 0.15-0.85 | 45-270 | VelParallel | 1 / 5 | 4.15 |
| Flame | 15350834372 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:12 0.42:9.06 1:0 | 0.15-0.85 | 45-270 | VelParallel | 1 / 5 | 4.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:3 → 1:21 | 0.15-0.75 | 45-60 | FacingCamera | 1 / 15 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:3 → 1:21 | 0.15-0.75 | 45-60 | FacingCamera | 0 / 2.15 | 2.15 |
| Flame | 16154385929 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:12 0.42:9.06 1:0 | 0.15-0.85 | 45-270 | VelParallel | 0 / 0 | 4.15 |
| Flame | 16154385929 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:12 0.42:9.06 1:0 | 0.15-0.85 | 45-270 | VelParallel | 0 / 0 | 4.15 |
| Flame | 15350834372 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:12 0.42:9.06 1:0 | 0.15-0.85 | 45-270 | VelParallel | 0 / 0 | 4.15 |
| Flame | 15350834372 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:12 0.42:9.06 1:0 | 0.15-0.85 | 45-270 | VelParallel | 0 / 0 | 4.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:3 → 1:21 | 0.15-0.75 | 45-60 | FacingCamera | 0 / 0 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:3 → 1:21 | 0.15-0.75 | 45-60 | FacingCamera | 0 / 0 | 2.15 |

**End > FX**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:3 1:3 | 0.15-0.75 | 45-240 | VelParallel | 1 / 15 | 2.15 |
| Specs2 | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:6 1:6 | 0.15-0.75 | 45-240 | VelParallel | 1 / 15 | 2.15 |
| Specs | 14834666396 dot | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 0.34:16.7 1:0 | 0.15-0.75 | 45-240 | FacingCamera | 3 / 15 | 2.15 |
| Specs | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:3 1:3 | 0.15-0.75 | 45-240 | VelParallel | 0 / 0 | 2.15 |
| Specs | 14834666396 dot | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:0 0.34:16.7 1:0 | 0.15-0.75 | 45-240 | FacingCamera | 0 / 0 | 2.15 |
| Specs2 | 14851056482 streak | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:6 1:6 | 0.15-0.75 | 45-240 | VelParallel | 0 / 0 | 2.15 |

**Body**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 14762426483 texture | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 15358194109 texture | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 |  | None | None | FacingCamera | 1 / 1 | 0 |
| 3 | 16154654441 texture | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 → 1:7 | 0.15-0.75 | 15-20 | FacingCamera | 1 / 15 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 → 1:7 | 0.15-0.75 | 15-20 | FacingCamera | 0 / 2.15 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 → 1:7 | 0.15-0.75 | 15-20 | FacingCamera | 0 / 0 | 2.15 |
| Lighting | 15134927040 4x4/OneShot flipbook | ? | 0 | 0:ffdf60 0.62:ffd779 1:ffb867 | 0:1 → 1:7 | 0.15-0.75 | 15-20 | FacingCamera | 0 / 0 | 2.15 |

Raw dump: `structure/Gold_Spark_Breath.txt` (every property).

Back to [[Beams]]
