---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Big beam-built comet: a blue lance for a strong single-target shot. The second deep study (owner picked it after the favourite).
> - 25 emitters, 0 particles
> - Watched + read 2026-12-09

# PR-01 Azure Comet Lance

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Big beam-built comet: a blue lance for a strong single-target shot. The second deep study (owner picked it after the favourite). |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Azure Comet Lance** (old name `I`) |
| **Built from** | Part 4.96x4.95x9.35 (Transparency 1), ~20 attachments along it, a PointLight. 12 beams, 1 trail, 12 emitters, all always on. |
| **Layers** | 25 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `597dff` `5d90ff` `8fb1ff` `ffffff` `6996ff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A white-hot star head with thin blue curves sweeping back from it leads a long blue streaky body and trail. Sparkle dust is left behind along the path. When it stops, the head fades to a soft blue glow. Blue and white only.

**Video:** `batch2 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-01 Azure Comet Lance.jpg`

**How it's built** (textures previewed: `texture-sheets/lance-tex.jpg`)
- **The opposite of the spear: everything is additive.** Every beam and almost every particle has LightEmission 1, in one blue (`5d90ff` beams, `8fb1ff` particles). Where layers overlap the blue adds up to white, so the core and head burn white with no white texture needed. The spear does the reverse (LightEmission 0, deep red, dark backing).
- **The core is a solid bar.** `Arrow Main` 457102813 (a soft-edged white bar), FaceCamera, Width 4 → 1, scrolling; a second `Arrow Main` with a flame streak 14093901492 (Width 1 → 4) over it.
- **The head is four crystal cones.** `Head`, `Head 2`, `Head 3`, `Head 4` all use the facet texture 5889857268, Width 0 → 2, each on an attachment rolled 0°, 90°, 180°, -90°. Four flat cones at right angles read as one pointed crystal tip from any side.
- **The "lightning wisps" are not lightning.** They are four `Accel` beams with soft smoke 14093926877 and CurveSize ±2.5, so they bow out from the head like speed lines; plus `Main` / `Main 2` with a thin curvy line texture 5259486177 that widens 5 → 25 behind the head.
- **The halo is chromatic flares tinted white.** `Radiant` layers 12105193694 and 14032901187 are rainbow lens flares at white, life 0.25, Rate 25: a fast-flickering halo with a faint rainbow edge. `Star` 14197583306 adds the 4-point glint. `Glow` 1075864321 sits behind at ZOffset -1.
- **One streaky Trail** (3517446796, life 1.5, Width 0.2 → 0.83) is the long tail.
- **Locked head, free dust.** 11 of 12 emitters are locked. The free one is `Aura` (sparkle dots 14054642335, life 2–3.5 s, Acceleration (0,1,0)): the dust left behind that drifts up.
- **No impact.** All emitters are Enabled; the hit is a separate effect (owner, P-209).

**Worth reusing**
- Make a white-hot core from one colour at LightEmission 1: overlapping additive layers turn white on their own.
- Build a pointed tip from 4 flat cone beams rolled 0/90/180/-90 degrees around the flight axis.
- Fake lightning or speed lines with curved (CurveSize ±2.5) soft-smoke beams instead of lightning textures.
- Tint rainbow lens flares white for a halo with only a hint of colour.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 25 | 0 | Trail, Head 3, Spec, Arrow Main ×2, Accel, Aura main, Main 2, Head 4, Accel 3, Head ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 3517446796 streak | ? | 0 | 597dff |  | 1.5 | None | FacingCamera | 1 / 1 | 0 |
| Head 3 | 5889857268 facets | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Spec | 14197920028 glow | ? | 0 | 8fb1ff | 0:0.44±0.44 1:0 | 0.6-1 | 5-10 | VelParallel | 0 / 5 | 0 |
| Arrow Main | 457102813 bar | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Accel | 14093926877 smoke | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Aura main | 14054642335 spark | ? | 0 | 8fb1ff | 0:0 1:2.04±1.16 | 2-3.5 | 0.5-3 | FacingCamera | 1 / 15 | 0 |
| Main 2 | 5259486177 line | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Head 4 | 5889857268 facets | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Accel 3 | 14093926877 smoke | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Head | 5889857268 facets | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Aura | 14054642335 spark | ? | 0 | 8fb1ff | 0:0 1:2.04±1.16 | 2-3.5 | 0.5-3 | FacingCamera | 1 / 15 | 0 |
| Main | 5259486177 line | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Accel 4 | 14093926877 smoke | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Fire | 11844017484 4x4/OneShot flame | ? | 0 | 8fb1ff | 0:1.88±1.66 1:0 | 0.6-1 | 5-10 | VelParallel | 0 / 5 | 0 |
| Head 2 | 5889857268 facets | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Arrow Main | 14093901492 flame | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Accel 2 | 14093926877 smoke | ? | 0 | 5d90ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Radiant | 14032901187 flare | ? | 0 | ffffff | 0:6 1:6 | 1 | 0 | VelParallel | 1 / 1 | 0 |
| Glow | 1075864321 glow | ? | 0 | 6996ff | 0:7 1:7 | 1.25 | 0 | VelParallel | 1 / 1 | 0 |
| Radiant | 12105193694 ring | ? | 0 | ffffff | 0:6 1:6 | 0.25 | 0 | VelParallel | 1 / 1 | 0 |

**Head**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 1075864321 glow | ? | 0 | 6996ff | 0:3±0.5 1:4.31 | 1.25 | 0 | FacingCamera | 1 / 1 | 0 |
| Aura | 14050526759 2x2/Loop@0 smoke | ? | 0 | 8fb1ff | 0:4.64±1.66 1:0 | 0.6-1 | 10-15 | VelParallel | 0 / 5 | 0 |
| Radiant | 14032901187 flare | ? | 0 | ffffff | 0:3±0.5 1:4.03 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Radiant | 12105193694 ring | ? | 0 | ffffff | 0:3±0.5 1:3.98 | 0.25 | 0 | FacingCamera | 1 / 1 | 0 |
| Star | 14197583306 flare | ? | 0 | 8fb1ff | 0:1 1:1 | 0.25 | 0 | FacingCamera | 0.5 / 1 | 0 |

Raw dump: `structure/Azure_Comet_Lance.txt` (every property).

Back to [[Projectiles]]
