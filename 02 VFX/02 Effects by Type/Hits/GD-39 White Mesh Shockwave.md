---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A white shockwave made from one mesh: no particles.
> - 0 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-39 White Mesh Shockwave

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A white shockwave made from one mesh: no particles. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.White Mesh Shockwave` (was `Shockwave`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | MeshPart Shockwave (24.92 x 23.94 x 33.67). 0 emitters, 1 meshes. |
| **Layers** | 0 emitters, 0 particles per play (EmitCount sum) |
| **Colours** |  |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A white cone mesh stays the same in every frame.

**Video:** `videos/batch35.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0206 angles.jpg`

**How it's built**
- 1 MeshPart (25 × 24 × 34).

**Worth reusing**
- A mesh for a tween-driven shockwave.

ChatGPT check: the gallery called it a "wind-up flash". It is a mesh.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

Raw dump: `structure/White_Mesh_Shockwave.txt` (every property).

Back to [[Hits]]
