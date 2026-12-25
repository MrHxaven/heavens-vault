---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A big blue aura around a rig: a sigil floor, rising blue flames and bright lens flares. Owner: "kinda bugged."
> - 87 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-09 Blue Crown Aura Field

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A big blue aura around a rig: a sigil floor, rising blue flames and bright lens flares. Owner: "kinda bugged." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Blue Crown Aura Field` (was ``, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model  . 24 emitters, 63 beams, 1 meshes. |
| **Layers** | 87 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `4750ff` `6b3eff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s blue flames rise around a rig over a glowing blue sigil; from ~0.7 s bright white-blue lens flares fill the side view.

**Video:** `videos/batch20.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0068 angles.jpg`

**How it's built**
- 24 emitters and **63 beams**; `Fire1` 4x4 Loop ×10, `Smoke45` ×5, `Circle29`, `Circle16`.
- Beams 101/11/127 with gradients `4750ff` → `6b3xxx`.

**Worth reusing**
- Flare layers are too big (bug); the sigil floor + flame ring is the useful part.

ChatGPT check: the gallery called it an "aura". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 87 | 0 | Fire1 ×10, Smoke45 ×5, Flare28, Rainbow3, Flares12, Circle29 ×2, Circle16, Beam127 ×22, Beam101, Beam11 ×40 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Torso**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.75±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 4 | 2 |
| Smoke45 | 16867563190 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.8 1:0.8 | 0.6-1 | 0-1 | FacingCamera | 0 / 10 | 2 |
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:1±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 0 | 2 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam101 | 125449362531870 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Torso > Middle**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flare28 | 122881636456623 flare | ? | 0 | 0:4750ff 1:6b3eff | 0:5 1:5 | 1 | 0 | VelParallel | 0 / 6 | 0 |
| Rainbow3 | 85664013418740 ring | ? | 0 | 0:4750ff 1:6b3eff | 0:4 1:4±0.63 | 1 | 0 | FacingCamera | 1 / 15 | 0 |
| Flares12 | 86170160520422 burst | ? | 0 | 0:4750ff 1:6b3eff | 0:4 1:4±0.63 | 0.8-1.3 | 0 | FacingCamera | 0 / 5 | 0 |

**Torso > Floor**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Circle29 | 16878102398 ring | ? | 0 | 0:4750ff 1:6b3eff | 0:5 1:5 | 1.01 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Circle29 | 16878102398 ring | ? | 0 | 0:4750ff 1:6b3eff | 0:5 1:0 | 1.01 | 0 | VelPerpendicular | 0 / 6 | 0 |
| Circle16 | 16878073342 ring | ? | 0 | 0:4750ff 1:6b3eff | 0:0 1:10 | 1-1.5 | 0 | VelPerpendicular | 0 / 2 | 0 |

**Left Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.75±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 4 | 2 |
| Smoke45 | 16867563190 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.8 1:0.8 | 0.6-1 | 0-1 | FacingCamera | 0 / 10 | 2 |
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:1±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 0 | 2 |

**Left Arm > Bottom**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Left Arm > Bottom1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Left Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.75±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 4 | 2 |
| Smoke45 | 16867563190 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.8 1:0.8 | 0.6-1 | 0-1 | FacingCamera | 0 / 10 | 2 |
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:1±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 0 | 2 |

**Left Leg > Bottom**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Left Leg > Bottom1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Right Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.75±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 4 | 2 |
| Smoke45 | 16867563190 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.8 1:0.8 | 0.6-1 | 0-1 | FacingCamera | 0 / 10 | 2 |
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:1±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 0 | 2 |

**Right Leg > Bottom**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Right Leg > Bottom1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**auraPart**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Spec43 | 16879847192 streak | ? | 0 | 0:4750ff 1:6b3eff | 0:0.5±0.5 1:0 | 0.3-0.6 | 2-6 | VelParallel | 0 / 5 | 0 |
| Spec43 | 16879847192 streak | ? | 0 | 0:4750ff 1:6b3eff | 0:0.5±0.5 1:0 | 0.3-0.6 | 2-6 | VelParallel | 0 / 5 | 0 |
| Smoke32 | 16867490141 4x4/OneShot flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:4 1:4 | 0.5-1 | 0 | FacingCamera | 0 / 5 | 0 |

**Right Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.75±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 4 | 2 |
| Fire1 | 16841991986 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:1±0.44 1:0 | 0.6-1 | 0-3 | FacingCamera | 0 / 0 | 2 |
| Smoke45 | 16867563190 4x4/Loop@25 flipbook | ? | 0 | 0:4750ff 1:6b3eff | 0:0.8 1:0.8 | 0.6-1 | 0-1 | FacingCamera | 0 / 10 | 2 |

**Right Arm > Bottom**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

**Right Arm > Bottom1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam11 | 16892453445 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam127 | 135482100082072 texture | ? | 0 | 0:4750ff 1:6b3eff |  | None | None | FacingCamera | 0 / 1 | 0 |

Raw dump: `structure/Blue_Crown_Aura_Field.txt` (every property).

Back to [[Auras]]
