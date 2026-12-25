---
tags: [vfx, effect, circle, studied]
---
> [!tldr] TL;DR
> - A purple magic circle on the floor with stars and constellation lines. Summon or ultimate area.
> - 17 emitters, 53 particles
> - Watched + read 2026-12-10

# PS-14 Violet Star Circle

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Circle |
| **Use** | A purple magic circle on the floor with stars and constellation lines. Summon or ultimate area. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Violet Star Circle` (was `Model #6`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Model with a flat Part (27x26) holding Attachment0 (9 layers) and 4 root layers, plus two crossed bar Parts (25x1x2) with smoke and shards. PointLight `6c59ff`. 17 emitters. |
| **Layers** | 17 emitters, 53 particles per play (EmitCount sum) |
| **Colours** | `6c59ff` `7361ff` `ffb686` `6a4cff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A flash ring, then a purple circle with cross lines and sparks, looping. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Star Circle refilm.jpg`):** Violet magic circle with a four-point star cross unfolding on the floor around a white ball. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Violet Star Circle switched on.jpg`):** Violet magic circle with a four-point star cross unfolds on the floor, fills with white-violet light and outer rings spin around it.

**Video:** `videos/batch07.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0292 angles.jpg`

**How it's built**
- `MagicCircle1` (12805007943, text ring) and `glow`, `Glow1`, `Star1/2` on the floor, VelocityPerpendicular.
- **Constellation lines** (12505672712, 12505673869: 4x4 flipbooks of line drawings) and `star` in **peach `ffb686`**: the only warm colour, it lifts the purple.
- The two crossed bars make the cross lines.
- `WindBlack` (7387058218) at LightEmission 0 Brightness 10.

**Worth reusing**
- A star circle: text ring + constellation flipbook in a contrasting warm tint.
- Magic circles: ask magic or normal circle (P-210).

ChatGPT check: labelled "wind-up flash / lock-on". Wrong: a magic circle.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 15 | 33 | Star1, Star2, water, thingy outwards, glow, WindBlack, MidBubble, Glow1, MagicCircle1, specs ... |
| 0.20 | 2 | 20 | smallshards ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**part > Attachment0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star1 | 9867695043 streak | ? | 0 | 6c59ff | 0:6 1:6 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Star2 | 9867695043 streak | ? | 0 | 6c59ff | 0:6 1:6 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |
| water | 12994153008 4x4/OneShot impact | 1 | 0 | 6c59ff | 0:0 → 1:17.52 | 2 | 0 | VelPerpendicular | 1 / 4 | 0 |
| thingy outwards | 12220902787 burst | 10 | 0 | 6c59ff | 0:0 1:21.8 | 1 | 0.01 | VelPerpendicular | 1 / 3 | 0 |
| glow | 12160798454 glow | 1 | 0 | 6c59ff | 0:0 → 1:25 | 3 | 0 | FacingCamera | 1 / 1 | 0 |
| WindBlack | 7387058218 shock | 8 | 0 | 6c59ff | 0:0±6.81 → 1:23.84±6.81 | 1 | 0.34-10.22 | VelPerpendicular | 0 / 10 | 0 |
| MidBubble | 1084991215 glow | 1 | 0 | 6c59ff | 0:2.68 → 1:26.76 | 1 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Glow1 | 10527344199 ring | ? | 0 | 7361ff | 0:15 1:15 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |
| MagicCircle1 | 12805007943 rune | ? | 0 | 7361ff | 0:15 1:15 | 0.45-0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |

**part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| specs | 12159555294 glow | ? | 0 | ffb686 | 0:0 → 1:0 | 0.65-1.5 | 22-27 | FacingCamera | 1 / 1.6 | 5 |
| constelation | 12505672712 4x4/OneShot flipbook | ? | 0 | ffb686 | 0:0 → 1:0 | 0.65-1.5 | 22-27 | FacingCamera | 1 / 1.6 | 5 |
| star | 12409026765 star | ? | 0 | ffb686 | 0:0 → 1:0 | 0.65-1.5 | 10 | FacingCamera | 1 / 1.6 | 5 |
| constelation2 | 12505673869 4x4/OneShot flipbook | ? | 0 | ffb686 | 0:0 → 1:0 | 0.65-1.5 | 22-27 | FacingCamera | 1 / 1.6 | 5 |

**Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| smokeorange | 11974778836 4x4/OneShot flipbook | 6 | 0 | 6c59ff | 0:5.63 → 1:7.6±0.12 | 0.5-1 | 10 | FacingCamera | 1 / 4.5 | 0 |
| smallshards | 12844861921 streak | 10 | 0.2 | 6a4cff | 0:0 → 1:2±0.67 | 0.25-0.5 | 5 | VelParallel | 1 / 5 | 0 |
| smoke[urple | 11974778836 4x4/OneShot flipbook | 6 | 0 | 6c59ff | 0:5.63 → 1:7.6±0.12 | 0.5-1 | 10 | FacingCamera | 1 / 4.5 | 0 |
| smallshards | 12844861921 streak | 10 | 0.2 | 6a4cff | 0:0 → 1:2±0.67 | 0.25-0.5 | 5 | VelParallel | 1 / 5 | 0 |

Raw dump: `structure/Violet_Star_Circle.txt` (every property).

Back to [[Circles]]
