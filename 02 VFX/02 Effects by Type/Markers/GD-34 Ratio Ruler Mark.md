---
tags: [vfx, effect, marker, studied]
---
> [!tldr] TL;DR
> - A white ruler-like line mark.
> - 1 emitters, 1 particles
> - Watched + read 2026-12-10

# GD-34 Ratio Ruler Mark

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Marker |
| **Use** | A white ruler-like line mark. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Nanami.Ratio Ruler Mark` (was `RATIO`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part RATIO (0.5 x 0.5 x 0.5). 1 emitters. |
| **Layers** | 1 emitters, 1 particles per play (EmitCount sum) |
| **Colours** | `ffffff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s to ~1 s a thin white ruler with tick marks shows, flat from the front and the top.

**Video:** `videos/batch32.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0189 angles.jpg`

**How it's built**
- 1 emitter: `Ratio` white, life 1.2.

**Worth reusing**
- A one-layer UI-like mark.

ChatGPT check: the gallery called it a "piercing line". It is a marker.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 1 | 1 | Ratio |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Explosion**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ratio | 16182328924 shape | 1 | 0 | ffffff | 0:0 → 1:8 | 1.2 | 0.1 | VelParallel | 1 / 5 | 0 |

Raw dump: `structure/Ratio_Ruler_Mark.txt` (every property).

Back to [[Markers]]
