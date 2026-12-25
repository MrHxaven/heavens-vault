---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Blue moon-crescent comet with a ground line: a sweeping magic shot.
> - 23 emitters, 72 particles
> - Watched + read 2026-12-09

# PR-03 Blue Crescent Comet

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Blue moon-crescent comet with a ground line: a sweeping magic shot. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Blue Crescent Comet** (old name `moon`) |
| **Built from** | Part 4x1x2 (Transparency 1). 7 beams (4 face the camera), 16 emitters. |
| **Layers** | 23 emitters, 72 particles per play (EmitCount sum) |
| **Colours** | `687eff` `000714` `2e3870` `0d0f1f` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** Blue streaks with a spiky star orb at the head and a blue floor-line beam under it. It ends as a spiky blue orb. Blue with near-black (`000714`, `0d0f1f`) inner layers. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Crescent Comet refilm.jpg`):** Steady pale-blue orb head with a white halo ring sitting on a tall dark-blue beam column that fans out at the base; looping.

**Video:** `batch2 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-03 Blue Crescent Comet.jpg`

**How it's built**
- **Dark layers under the blue.** `000714`, `2e3870` and `0d0f1f` are near-black blues under the bright `687eff`: the same depth trick as the favourite explosions (black edge under bright).
- Every emitter has EmitCount and 15 of 16 are locked: it streams and can also be fired as one burst.
- A beam is dropped to the floor under the path: the "floor line" that shows where it travels.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 23 | 72 | Stars ×3, Specs ×4, Background ×2, Glow ×2, SideLines, Beam2, Beam1, Beam3, Beam4, Runes ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Floor > Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Stars | 18920754055 flare | 0 | 0 | 687eff | 0:0 → 1:0±0 | 4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| Specs | 16171528032 dot | 0 | 0 | 687eff | 0:0 → 1:0±0 | 4 | 0 | VelPerpendicular | 1 / 10 | 0 |

**Floor > Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Background | `None` | ? | 0 | 000714 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Glow | 18926074260 gradient | ? | 0 | 687eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| SideLines | 18921033995 line | ? | 0 | 687eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Main > Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam2 | 18921400741 noise | ? | 0 | 2e3870 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam1 | 18921298309 noise | ? | 0 | 687eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 18921348196 noise | ? | 0 | 0d0f1f |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam4 | 18926074260 gradient | ? | 0 | 687eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Main > Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs | 16171528032 dot | 0 | 0 | 687eff | 0:0.19±0.19 → 1:0 | 4 | 5 | FacingCamera | 1 / 10 | 0 |
| Runes | 14354336687 4x4/OneShot flipbook | 0 | 0 | 687eff | 0:1.5±0.5 → 1:2±0.5 | 2.5-3 | 7 | FacingCamera | 0 / 8 | 0 |
| Stars | 18920754055 flare | 0 | 0 | 687eff | 0:0.19±0.19 → 1:0 | 4 | 5 | FacingCamera | 1 / 10 | 0 |

**Main > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ring | 18923842774 ring | 1 | 0 | 687eff | 0:2.8 1:2.8 | 1.05 | 0 | FacingCamera | 0 / 3 | 0 |
| Glow | 13712004045 glow | 1 | 0 | 687eff | 0:5 → 1:5 | 2 | 0 | FacingCamera | 0 / 4 | 0 |
| Background | 18931511639 dot | 1 | 0 | 2e3870 | 0:1.8 1:1.8 | 1.05 | 0 | FacingCamera | 0 / 1 | 0 |
| Specs | 8030760338 dot | 50 | 0 | 687eff | 0:0 0.37:1.09±0.68 1:0 | 0.25-0.35 | 30.89-37.07 | FacingCamera | 0 / 4 | 15 |
| Lightning | 13406902074 4x4/OneShot flipbook | 4 | 0 | 687eff | 0:2 1:2 | 0.5 | 20-40 | FacingCamera | -5 / 20 | 45 |
| Slashes | 14986440374 4x4/OneShot flipbook | 5 | 0 | 687eff | 0:2.5±0.25 1:3.5±0.25 | 0.5 | 0 | VelPerpendicular | 0 / 10 | 0 |
| Rays | 8700410994 streak | 10 | 0 | 687eff | 0:0 → 1:5.5±2.09 | 0.85-1 | 0 | FacingCamera | 0 / 10 | 0 |

**Main > Sphere**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs | 16171528032 dot | 0 | 0 | 687eff | 0:0 → 1:0±0 | 3.5-3.75 | 0 | FacingCamera | 1 / 10 | 0 |
| Runes2 | 14354336687 4x4/OneShot flipbook | 0 | 0 | 687eff | 0:0.7 1:0.7 | 3.5-3.75 | 0-0.2 | FacingCamera | 0 / 10 | 0 |
| Stars | 18920754055 flare | 0 | 0 | 687eff | 0:0 → 1:0 | 3.5-3.6 | 0-0.2 | FacingCamera | 0 / 10 | 0 |
| Runes1 | 14354336687 4x4/OneShot flipbook | 0 | 0 | 687eff | 0:0.7 1:0.7 | 3.5-3.75 | 0-0.2 | FacingCamera | 0 / 10 | 0 |

Raw dump: `structure/Blue_Crescent_Comet.txt` (every property).

Back to [[Projectiles]]
