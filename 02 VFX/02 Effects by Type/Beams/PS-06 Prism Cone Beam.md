---
tags: [vfx, effect, beam, studied]
---
> [!tldr] TL;DR
> - A big continuous cone beam in white, violet and yellow. Good for a charged laser or a light shaft.
> - 6 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-06 Prism Cone Beam

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Beam |
| **Use** | A big continuous cone beam in white, violet and yellow. Good for a charged laser or a light shaft. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Prism Cone Beam` (was `Beam OS`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Tiny Part with a `Start` attachment and 6 Beams. |
| **Layers** | 6 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `4938ff` `2382ff` `ffc800` `6f1cff` `fff01a` `3462ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A large white/violet/yellow cone beam made of several bands, continuous. The camera was too close: only the base was framed well.

**Video:** `videos/batch03.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0255 angles.jpg`

**How it's built**
- **Six stacked Beams** from one attachment, each with its own texture (15824087323, 15824117965, 15824130839, 15824184093, 15824238175: smoky and streaky tiling bands).
- Colour runs yellow `fff01a` / `ffc800` at the start to blue-violet `3462ff` / `4938ff` at the end.
- Different textures on each band give the wavy, layered body.

**Worth reusing**
- A rich beam = 4–6 Beams on the same two attachments with different tiling textures and colour sequences.

ChatGPT check: labelled "piercing line". Close: it is a beam.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 6 | 0 | Beam ×6 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Start**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 15824087323 beam | ? | 0 | 4938ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 15824087323 beam | ? | 0 | 0:2382ff 1:4938ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 15824117965 beam | ? | 0 | 0:ffc800 1:4938ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 15824130839 beam | ? | 0 | 6f1cff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 15824184093 beam | ? | 0 | 0:fff01a 0.44:3462ff 1:4938ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 15824238175 beam | ? | 0 | 0:fff01a 0.44:3462ff 1:4938ff |  | None | None | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Prism_Cone_Beam.txt` (every property).

Back to [[Beams]]
