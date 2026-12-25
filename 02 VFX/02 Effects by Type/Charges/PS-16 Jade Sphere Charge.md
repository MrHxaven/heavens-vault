---
tags: [vfx, effect, charge, studied]
---
> [!tldr] TL;DR
> - A charge-up: a red ring flash, then a teal glowing orb with small rings and sparks drawn in. Owner note: "better as a charge up".
> - 21 emitters, 4 particles
> - Watched + read 2026-12-10

# PS-16 Jade Sphere Charge

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Charge |
| **Use** | A charge-up: a red ring flash, then a teal glowing orb with small rings and sparks drawn in. Owner note: "better as a charge up". |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Model.Jade Sphere Charge` (was `CeroSphereCharge`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Sphere MeshPart (0.8 stud) with an Attachment, root layers, a `Converging` model (4 tiny Parts with Beams) and a PointLight (`69ffd2`, 3). 17 emitters and 4 Beams. |
| **Layers** | 21 emitters, 4 particles per play (EmitCount sum) |
| **Colours** | `ff2727` `45ffbb` `3aff5b` `8bffa6` `a4b5ff` `0fff33` `b0ffff` `94ffdf` `fffb8a` `7d41ff` `97fdff` `bbc7ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A red ring flash, then a teal glowing orb with small rings and a big teal floor glow from the PointLight. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Jade Sphere Charge refilm.jpg`):** Soft teal floor glow, a red targeting ring flashes, then small teal sparks converge to a point. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Jade Sphere Charge switched on.jpg`):** Teal floor glow with a red targeting ring and a teal core; same as before, the switched-on layers add little.

**Video:** `videos/batch08.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0298 angles.jpg`

**How it's built**
- **Red first.** `Charge1`–`Charge4` are red `ff2727` rings and bursts (life 0.5–0.7); the orb is teal. The colour change marks the start.
- **Sparks fly in:** `Sparks`, `Sparks2` have **negative speed** (-25 to -5), so they converge on the orb.
- `Converging`: 4 tiny Parts with short Beams (7216847958) and `Flare1`, `Wind2`, `Wind4`, specs in white-yellow `fffb8a` and purple `7d41ff`.
- `Glow` ×2 (8708637750) teal and green.

**Worth reusing**
- Converging sparks = negative speed.
- Start a charge with a short burst in a contrasting colour.

ChatGPT check: labelled "projectile / charge-up". Right on charge-up.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 21 | 4 | Charge1, Charge2, Charge3, Charge4, Glow ×2, Sparks, Sparks2 ×2, Embers1, Embers2, Beam ×4 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Charge1 | 11437566437 ring | ? | 0 | ff2727 | 0:4.04 0.83:0 1:0 | 0.5-0.7 | 0.01 | FacingCamera | 1 / 10 | 0 |
| Charge2 | 12940449392 burst | ? | 0 | ff2727 | 0:10 0.83:0 1:0 | 0.5-0.7 | 0.01 | FacingCamera | 1 / 10 | 0 |
| Charge3 | 12940452089 burst | ? | 0 | ff2727 | 0:7.54 0.83:0 1:0 | 0.5-0.7 | 0.01 | FacingCamera | 1 / 10 | 0 |
| Charge4 | 14641375183 4x4/OneShot flipbook | ? | 0 | ff2727 | 0:15 0.83:0 1:0 | 0.5-0.7 | 0.01 | FacingCamera | 1 / 10 | 0 |
| Glow | 8708637750 glow | 0 | 0 | 45ffbb | 0:0 1:0.63 | 1 | 0 | FacingCamera | 1 / 2 | 0 |
| Glow | 8708637750 glow | 0 | 0 | 3aff5b | 0:0 1:0.63 | 1 | 0 | FacingCamera | 0 / 4 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sparks | 12072489236 glow | ? | 0 | 8bffa6 | 0:0 0.22:0.1 1:0 | 0.3-0.8 | -25--5 | FacingCamera | 0 / 10 | 8 |
| Sparks2 | 12072489236 glow | ? | 0 | a4b5ff | 0:0 0.22:0.1 1:0 | 0.3-0.8 | -25--5 | FacingCamera | 0 / 10 | 8 |
| Embers1 | 10205180639 dot | 0 | 0 | 0fff33 | 0:0 0.6:0.49±0.06 1:0 | 0-1 | 31-48 | FacingCamera | 1 / 5 | 12 |
| Embers2 | 10205180639 dot | 0 | 0 | 0fff33 | 0:0 0.6:0.49±0.06 1:0 | 0-1 | 40-58 | FacingCamera | 1 / 5 | 12 |

**Converging > 1 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 7216847958 streak | ? | 0 | b0ffff |  | None | None | FacingCamera | 1 / 1 | 0 |

**Converging > 1.5 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 7216847958 streak | ? | 0 | b0ffff |  | None | None | FacingCamera | 1 / 1 | 0 |

**Converging > 2 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 7216847958 streak | ? | 0 | b0ffff |  | None | None | FacingCamera | 1 / 1 | 0 |

**Converging > 3 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 7216847958 streak | ? | 0 | b0ffff |  | None | None | FacingCamera | 1 / 1 | 0 |

**Converging**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flare1 | 3052949762 flare | ? | 0 | 94ffdf | 0:0 0.41:5.25 1:5.63 | 0.45 | 0 | FacingCamera | 1 / 3 | 0 |
| Specs1 | 10205180639 dot | ? | 0 | fffb8a | 0:0 0.5:0.17±0.13 1:0 | 0.7 | 6-13 | FacingCamera | 1 / 3 | 4 |
| Specs2 | 10205180639 dot | ? | 0 | 7d41ff | 0:0 0.5:0.31±0.25 1:0 | 0.7 | 8-15 | FacingCamera | 1 / 3.5 | 3.35 |
| Wind2 | 12423457994 crescent | ? | 0 | 97fdff | 0:0 0.35:3.06±0.5 1:4 | 0.7 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Wind4 | 10357952493 swirl | ? | 0 | bbc7ff | 0:2.63 0.55:1.31 1:0 | 0.8 | 0 | FacingCamera | 1 / 1 | 0 |
| Sparks2 | 7845168136 streak | 2 | 0 | 4eff86 | 0:0 0.38:0.37±0.37 1:0 | 0.25 | 15 | VelParallel | 0 / 5 | 0 |
| Sparks1 | 6893847210 streak | 2 | 0 | 50fcff | 0:0 0.38:0.37±0.37 1:0 | 0.25 | 16-23 | VelParallel | 0 / 3 | 0 |

Raw dump: `structure/Jade_Sphere_Charge.txt` (every property).

Back to [[Charges]]
