---
tags: [vfx, effect, death, studied]
---
> [!tldr] TL;DR
> - A death or disintegrate effect: glowing paper flakes drift away. Owner note: "good death effect".
> - 4 emitters, 20 particles
> - Watched + read 2026-12-10

# PS-07 Ember Paper Fade

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Death |
| **Use** | A death or disintegrate effect: glowing paper flakes drift away. Owner note: "good death effect". |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Ember Paper Fade` (was `Brother died :sob:`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part 4.8x6.3x5 (box around a body, Transparency 0.9) with 4 root emitters. |
| **Layers** | 4 emitters, 20 particles per play (EmitCount sum) |
| **Colours** | `ff8f45` `ffc35a` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Glowing gold-orange paper flakes drift up and out over ~4 s and more. A faint dark box (the Part) is visible.

**Video:** `videos/batch04.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0257 angles.jpg`

**How it's built**
- **The Part is the body volume.** Emitting from a box the size of a character makes the flakes come off the whole body.
- Two flipbooks: 8x8 tumbling paper (15841621175, Loop at 10–25 fps) and 4x4 paper squares (11137599166), each in two colours (`ff8f45`, `ffc35a`).
- Long life 3.5–5 s, speed 5–20, ×5 each. LightEmission 0, Brightness 5.

**Worth reusing**
- A death fade: emit from a body-sized box, tumbling flipbook, long life, warm colours. Change the texture (ash, petals, pixels) for other deaths.

ChatGPT check: labelled "debris / rocks, earth". Wrong: it is paper flakes, a death fade.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 4 | 20 | Paper 1, Paper 2, Paper 1.1, Paper 2.2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Paper 1 | 15841621175 8x8/Loop@10-25 debris | 5 | 0 | ff8f45 | 0:2.15±0.67 → 1:0 | 3.5-5 | 5-20 | VelParallel | 0 / 5 | 5 |
| Paper 2 | 15841621175 8x8/Loop@10-25 debris | 5 | 0 | ffc35a | 0:2.15±0.67 → 1:0 | 3.5-5 | 5-20 | VelParallel | 0 / 5 | 5 |
| Paper 1.1 | 11137599166 4x4/Loop@5-10 flipbook | 5 | 0 | ff8f45 | 0:1±0.67 0.57:0.33±0.33 1:0 | 3.5-5 | 5-20 | FacingCamera | 0 / 5 | 5 |
| Paper 2.2 | 11137599166 4x4/Loop@5-10 flipbook | 5 | 0 | ffc35a | 0:1±0.67 0.57:0.33±0.33 1:0 | 3.5-5 | 5-20 | FacingCamera | 0 / 5 | 5 |

Raw dump: `structure/Ember_Paper_Fade.txt` (every property).

Back to [[Deaths]]
