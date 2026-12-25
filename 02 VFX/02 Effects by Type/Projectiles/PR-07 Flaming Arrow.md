---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Fire arrow.
> - 14 emitters, 76 particles
> - Watched + read 2026-12-09

# PR-07 Flaming Arrow

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Fire arrow. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Flaming Arrow** (old name `Fire Arrow`) |
| **Built from** | UnionOperation 11x2x2 (Transparency 0.9, the arrow body). 5 beams, 9 emitters. |
| **Layers** | 14 emitters, 76 particles per play (EmitCount sum) |
| **Colours** | `ff1a05` `ff2c02` `ff4314` `ff705d` `ffc17b` `ff5927` `ff2d08` `ff3b13` `ffd98e` `ff3109` `ff5b1a` `ff2d06` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A thin bright tip leads a fiery orange flame tail. The faint union body (Transparency 0.9) shows as a grey box. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Flaming Arrow refilm.jpg`):** Thin orange fire streak running along a grey ramp with orange sparks rising; a bright tip flare.

**Video:** `batch2 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-07 Flaming Arrow.jpg`

**How it's built**
- **The arrow is a union at Transparency 0.9.** On this lighting it shows as a faint grey box: use 1, or a real arrow mesh.
- The layer list holds odd colours (`ff06f3` magenta, `2fff0f` green) that I did not see in the video; they are probably hidden by tiny size or light. Not checked layer by layer.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 14 | 76 | Beam90, Beam ×2, Spec1, Flare, Spec2, SpecFire, FireTIp, Spec, Fire, Spec4 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Tip**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam90 | 14633984190 smoke | ? | 0 | ff1a05 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 14633984190 smoke | ? | 0 | ff1a05 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Spec1 | 13763005781 4x4/OneShot flipbook | ? | 0 | ff2c02 | 0:0 → 1:1±0.1 | 0.25-0.8 | 10-20 | VelParallel | 0 / 5 | 4.25 |
| Flare | 13711999895 star | 1 | 0 | 0:ff4314 1:ff705d | 0:2.76 → 1:0 | 0.2 | 0 | FacingCamera | 0 / 8 | 0 |
| Spec2 | 13763005781 4x4/OneShot flipbook | ? | 0 | ff2c02 | 0:0 → 1:1±0.1 | 0.25-0.8 | 10-20 | VelParallel | 0 / 5 | 4.25 |
| SpecFire | 15719984396 4x4/OneShot flipbook | ? | 0 | ff2c02 | 0:0.25±0.1 → 1:0.25±0.1 | 0.25-0.8 | 10-20 | VelParallel | 0 / 25 | 4.25 |
| FireTIp | 15734513138 4x4/OneShot flipbook | ? | 0 | 0:ffc17b 0.1:ff5927 0.26:ff2d0 | 0:1±0.1 → 1:2±0.1 | 0.25-0.8 | 10-20 | VelParallel | 0 / 5 | 8 |
| Spec | 15658580283 dot | 25 | 0 | 0:ffffff 0.04:ffc072 0.15:ff3b | 0:0.25±0.1 → 1:0±0 | 0.5-2 | 15-80 | FacingCamera | -1 / 8 | 20 |
| Fire | 15734513138 4x4/OneShot flipbook | ? | 0 | ff2c07 | 0:2±0.1 → 1:2±0.1 | 0.25-0.8 | 15-50 | VelParallel | 0 / 5 | 2.75 |
| Spec4 | 15658580283 dot | 25 | 0 | ff06f3 | 0:0.25±0.1 → 1:0±0 | 0.5-2 | 15-80 | FacingCamera | -1 / 8 | 20 |
| Spec3 | 15658580283 dot | 25 | 0 | 2fff0f | 0:0.25±0.1 → 1:0±0 | 0.5-2 | 15-80 | FacingCamera | -1 / 8 | 20 |

**TipE**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 14633984190 smoke | ? | 0 | ff1a05 |  | None | None | FacingCamera | 0 / 1 | 0 |
| BeamDetail | 15734209306 noise | ? | 0 | ff7d41 |  | None | None | FacingCamera | 0 / 1 | 0 |
| BeamDetail | 15734211551 dot | ? | 0 | 9d00ff |  | None | None | FacingCamera | 0 / 1 | 0 |

Raw dump: `structure/Flaming_Arrow.txt` (every property).

Back to [[Projectiles]]
