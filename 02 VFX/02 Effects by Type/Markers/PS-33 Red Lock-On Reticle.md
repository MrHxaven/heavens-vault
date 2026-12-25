---
tags: [vfx, effect, marker, studied]
---
> [!tldr] TL;DR
> - A red targeting reticle: a triangle inside broken ring arcs. Owner: "better as floor".
> - 2 emitters, 2 particles
> - Watched + read 2026-12-10

# PS-33 Red Lock-On Reticle

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Marker |
| **Use** | A red targeting reticle: a triangle inside broken ring arcs. Owner: "better as floor". |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Yinlin.Red Lock-On Reticle` (was `LockonTarget`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part LockonTarget (0.3 x 0.3 x 0.3). 2 emitters. |
| **Layers** | 2 emitters, 2 particles per play (EmitCount sum) |
| **Colours** | `ff3a17` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A red triangle in a ring of three arcs appears at ~0.35 s, seen flat from the top, then is gone by ~0.7 s.

**Video:** `videos/batch03.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0143 angles.jpg`

**How it's built**
- Only two emitters (`Stars` ×2: 9563796105 and 9563800758) in `ff3a17`, life 0.4, LightEmission 0.35. The outer one shrinks 6.75 → 5.8, the inner grows 0.68 → 1.45: they close in on each other.

**Worth reusing**
- Two-layer lock-on: outer shrinks, inner grows. Lay it flat as a floor target marker.

ChatGPT check: the gallery called it an "aim / lock-on marker". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 2 | 2 | Stars ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Launch**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Stars | 9563796105 ring | 1 | 0 | ff3a17 | 0:6.75 → 1:3.38 | 0.4 | 0.84 | VelPerpendicular | 0.35 / 5 | 5 |
| Stars | 9563800758 shape | 1 | 0 | ff3a17 | 0:0.68 → 1:3.38 | 0.4 | 0.84 | VelPerpendicular | 0.35 / 5 | 5 |

Raw dump: `structure/Red_Lock-On_Reticle.txt` (every property).

Back to [[Markers]]
