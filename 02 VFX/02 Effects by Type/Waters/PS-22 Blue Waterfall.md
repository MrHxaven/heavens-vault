---
tags: [vfx, effect, water, studied]
---
> [!tldr] TL;DR
> - A waterfall: a curved sheet of falling blue water with foam. Owner note: "decent waterfall".
> - 16 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-22 Blue Waterfall

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Water |
| **Use** | A waterfall: a curved sheet of falling blue water with foam. Owner note: "decent waterfall". |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.WaterVFXPack.Blue Waterfall` (was `Model`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Model with 2 Parts; 8 Beams on one attachment and 8 emitters. |
| **Layers** | 16 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `4ca8ff` `2f66ff` `0655ff` `50a5ff` `0749ff` `7ccdff` `1028ff` `11a0ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From the side: a wide blue-white sheet of falling water. From the front and back: a thin curved line (the sheet is flat). From the top: a quarter-circle fan of blue streaks. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Waterfall refilm.jpg`):** Bright cyan beam fan pouring down plus a white splash and spray at the base; the top view is filled by the cyan beam.

**Video:** `videos/batch11.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0337 angles.jpg`

**How it's built**
- **The water is 8 Beams with curve.** Textures: falling drip lines (14919963322), wavy ribbons (14919848175), foam bands (13280040004, 14920106523), a gradient (13447961965) and one with texture 0 (colour only).
- Blue `0655ff`→`50a5ff` and white layers stacked.
- Emitters (`s`, mist, splash flipbooks) at EmitCount 0: they only run when Enabled.
- **It is flat.** Seen edge-on it almost disappears.

**Worth reusing**
- Water sheets from stacked curved Beams with different water textures.
- Face it to the camera or add a second sheet at an angle; it is a thin line edge-on.

ChatGPT check: labelled "spawn / teleport". Wrong: a waterfall.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 16 | 0 | Beam ×8, ParticleEmitter ×7, s |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Part > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 14919963322 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 14919848175 beam | ? | 0 | 4ca8ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 14919848175 beam | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 13530570401 beam | ? | 0 | 2f66ff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | `0` blank | ? | 0 | 0:0655ff 1:50a5ff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 13280040004 beam | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 14920106523 beam | ? | 0 | 0749ff |  | None | None | FacingCamera | 0.5 / 1 | 0 |
| Beam | 13447961965 gradient | ? | 0 | 0:0655ff 1:50a5ff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 11891936366 dust | 0 | 0 | ffffff | 0:0 1:5.19±2.73 | 0.3-0.8 | 0.72-28.83 | FacingCamera | 1 / 0.4 | 9 |
| s | 11156590261 smoke | 0 | 0 | 7ccdff | 0:2.16±2.16 → 1:2.16±2.16 | 0.5-1 | 0.72-54.05 | FacingCamera | 0.7 / 0.7 | 12 |
| ParticleEmitter | 14559977179 4x4/OneShot flipbook | 0 | 0 | ffffff | 0:0±2.16 → 1:10.81±2.16 | 1 | 0.01 | VelPerpendicular | 1 / 0.2 | 0 |
| ParticleEmitter | 13694920592 dot | 0 | 0 | 1028ff | 0:0.36±0.36 → 1:0 | 0.5-1 | 3.6-108.11 | FacingCamera | 1 / 30 | 12 |
| ParticleEmitter | 14216651706 smoke | 0 | 0 | ffffff | 0:0 0.5:2.62±2.62 1:0 | 0.4-1 | 1-3 | FacingCamera | 0.5 / 0.2 | 9 |
| ParticleEmitter | 13505055012 4x4/OneShot flipbook | 0 | 0 | ffffff | 0:0±3 → 1:5±3 | 0.4-0.7 | 1-3 | FacingCamera | 1 / 0.2 | 9 |
| ParticleEmitter | 12441202218 8x8/OneShot smoke | 0 | 0 | 11a0ff | 0:0±6 → 1:12±6 | 1-2 | 15-75 | FacingCamera | 1 / 2 | 12 |
| ParticleEmitter | 13271107028 4x4/OneShot flipbook | 0 | 0 | 11a0ff | 0:5 1:5 | 0.5-1 | 15-75 | FacingCamera | 0.3 / 2 | 12 |

Raw dump: `structure/Blue_Waterfall.txt` (every property).

Back to [[Waters]]
