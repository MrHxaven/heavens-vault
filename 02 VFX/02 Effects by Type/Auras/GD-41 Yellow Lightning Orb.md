---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A yellow lightning orb.
> - 11 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-41 Yellow Lightning Orb

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A yellow lightning orb. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Textures.Yellow Lightning Orb` (was `Lightning`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | MeshPart Lightning (0.71 x 3 x 1.33). 11 emitters, 1 meshes. |
| **Layers** | 11 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `f8da2e` `f8d032` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.6 s a yellow orb with lightning and ring arcs stays to ~2.4 s. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Yellow Lightning Orb switched on.jpg`):** A small yellow glow grows into a big yellow magic circle and bright yellow orb.

**Video:** `videos/batch36.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0218 angles.jpg`

**How it's built**
- 11 emitters, a mesh, a Highlight.

**Worth reusing**
- A lightning orb.

ChatGPT check: the gallery called it a "chain / lightning arc". It is an orb.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 11 | 0 | Glow ×5, Lightning3, Spec ×2, ConstGlow, Circ ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 16879962690 4x4/OneShot flipbook | ? | 0 | f8da2e | 0:0±4 → 1:2±4 | 0.5-1 | 0.01 | FacingCamera | 0.55 / 9.65 | 5 |
| Lightning3 | 17005881987 4x4/OneShot flipbook | ? | 0 | f8d032 | 0:0±3 → 1:2±3 | 1-1.5 | 1-5 | FacingCamera | 0.55 / 4.47 | 4 |
| Glow | 16997086012 4x4/OneShot flipbook | ? | 0 | f8da2e | 0:0±2 → 1:1±2 | 0.5-1 | 0.01 | FacingCamera | 0.55 / 9.65 | 5 |
| Glow | 17006200673 4x4/OneShot flipbook | ? | 0 | f8da2e | 0:0 → 1:4 | 0.5-1 | 0.01 | FacingCamera | 0.55 / 9.65 | 5 |
| Spec | 17062426399 4x4/OneShot flipbook | ? | 0 | f8d032 | 0:1±0.37 → 1:1±0.44 | 1-1.5 | 5-20 | FacingCamera | 1 / 10 | 6 |
| Spec | 16878181512 dot | ? | 0 | f8d032 | 0:0.2 1:0.2 | 1-1.5 | 5-20 | FacingCamera | 1 / 10 | 6 |
| Glow | 16867342570 4x4/OneShot flipbook | ? | 0 | f8da2e | 0:0 → 1:4 | 0.2-0.5 | 0.01 | FacingCamera | 0.55 / 9.65 | 5 |
| Glow | 16867347280 4x4/OneShot flipbook | ? | 0 | f8da2e | 0:0 → 1:4 | 0.2-0.5 | 0.01 | FacingCamera | 0.55 / 9.65 | 5 |
| ConstGlow | 16892359595 spark | ? | 0 | f8da2e | 0:4 1:4 | 10 | 0.01 | VelParallel | 1 / 9.65 | 5 |
| Circ | 16878076248 4x4/OneShot ring | ? | 0 | f8da2e | 0:4 1:4 | 1 | 0.01 | FacingCamera | 0.35 / 9.65 | 5 |
| Circ | 16878096297 circle | ? | 0 | f8da2e | 0:4 1:4 | 1 | 0.01 | FacingCamera | 0.35 / 9.65 | 5 |

Raw dump: `structure/Yellow_Lightning_Orb.txt` (every property).

Back to [[Auras]]
