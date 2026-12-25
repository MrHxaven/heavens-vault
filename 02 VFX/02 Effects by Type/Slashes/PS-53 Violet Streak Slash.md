---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - One purple slash streak: a single flipbook.
> - 1 emitters, 1 particles
> - Watched + read 2026-12-10

# PS-53 Violet Streak Slash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | One purple slash streak: a single flipbook. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Violet Streak Slash` (was `Part #2`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Part (4 x 1 x 2). 1 emitters. |
| **Layers** | 1 emitters, 1 particles per play (EmitCount sum) |
| **Colours** | `b96aff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Frame by frame at 20 fps: a long pale-purple diagonal streak appears for about 0.1 s and fades. Missed by the 6-frame sheet; seen in the dense strip.

**Video:** `videos/batch51.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0315 angles.jpg`

**How it's built**
- One emitter: `Slashh` 4x4 OneShot (13364170884) `b96aff`, size 6, life 0.4, VelocityParallel.

**Worth reusing**
- A one-emitter slash layer to add to other effects (P-212).

ChatGPT check: the gallery called it an "explosion". Wrong: a single slash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 1 | 1 | Slashh |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Slashh | 13364170884 4x4/OneShot flipbook | 1 | 0 | b96aff | 0:6 1:6 | 0.4 | 0.01 | VelParallel | 1 / 1 | 0 |

Raw dump: `structure/Violet_Streak_Slash.txt` (every property).

Back to [[Slashes]]
