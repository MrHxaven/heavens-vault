---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A blue sword-combo hit: a dark-blue flash with crescents and mist. The finishing hit of a combo.
> - 14 emitters, 131 particles
> - Watched + read 2026-12-10

# PS-20 Indigo Burst Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A blue sword-combo hit: a dark-blue flash with crescents and mist. The finishing hit of a combo. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.SwordSlashCombo.Indigo Burst Hit` (was `Impact`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part (2x10x10, Transparency 0.9) with an `ATM` attachment (10 layers) and 4 root layers. 14 emitters. |
| **Layers** | 14 emitters, 131 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `0e1334` `435cff` `0d1130` `0e2263` `4c6dff` `405dff` `4b63ff` `5d75ff` `0e1335` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Nothing until ~0.6 s, then a blue starry burst in a ring with swirls, ~0.3 s. A faint dark box (the Part) shows the rest of the time.

**Video:** `videos/batch10.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0330 angles.jpg`

**How it's built**
- **Every layer waits EmitDelay 0.6**: the hit is timed to land after the combo's slashes.
- Dark navy backing (`0e1334`, `0d1130`) at LightEmission 0 under bright `435cff` layers: the dark gives depth.
- `Mist`, `Mist2`, `Mist3` 8x8 flipbooks, `Crescents`, `Dust`, `Glow`, `Wave`.
- Short: life 0.1–0.6.

**Worth reusing**
- Put dark navy copies under bright blue layers so a blue hit reads on any floor.

ChatGPT check: labelled "wind-up flash". Wrong: an impact.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.60 | 14 | 131 | BG2, BG, Crescents2, Crescents, Wave, Dust, Glow, Glow2, Wave2, Impact ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BG2 | 12403112662 ring | 10 | 0.6 | ffffff | 0:0±6 → 1:5±6 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 0 | 0 |
| BG | 8133065785 ring | 10 | 0.6 | 0e1334 | 0:0±3 → 1:9±3 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Crescents2 | 16822259518 crescent | 15 | 0.6 | 435cff | 0:0±2 → 1:9±2 | 0.15-0.3 | 0.1 | VelPerpendicular | 1 / 1 | 0 |
| Crescents | 10176632695 ring | 5 | 0.6 | 0d1130 | 0:0±2 → 1:7±2 | 0.15-0.3 | 0.1 | VelPerpendicular | 0 / 1 | 0 |
| Wave | 1057939773 ring | 3 | 0.6 | 0e2263 | 0:0±4 → 1:7±4 | 0.5 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Dust | 11974712699 4x4/OneShot smoke | 25 | 0.6 | 4c6dff | 0:0±4 → 1:7±4 | 0.2-0.6 | 20 | FacingCamera | 0 / 1 | 5 |
| Glow | 10527344199 ring | 5 | 0.6 | 435cff | 0:0 1:10 | 0.2 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Glow2 | 12220902787 burst | 1 | 0.6 | 405dff | 0:0 1:21.8 | 0.3 | 0.01 | VelPerpendicular | 0 / 15 | 0 |
| Wave2 | 12994153008 4x4/OneShot impact | 2 | 0.6 | 4b63ff | 0:0±4 → 1:8±4 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Impact | 13417032203 streak | 5 | 0.6 | 5d75ff | 0:12±2 1:0 | 0.1-0.15 | 0 | VelPerpendicular | 0 / 15 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Mist3 | 12441202218 8x8/OneShot smoke | 10 | 0.6 | 0d1130 | 0:0±4 → 1:7±4 | 0.2-0.6 | 0 | FacingCamera | 0 / 1 | 10 |
| Miscs | 16822377172 4x4/OneShot ink | 15 | 0.6 | 435cff | 0:0±1 → 1:1±1 | 0.2-0.5 | 0-90 | FacingCamera | 0 / 5 | 15 |
| Mist2 | 14727016281 8x8/OneShot smoke | 15 | 0.6 | 435cff | 0:0±3 → 1:4±3 | 0.2-0.5 | 0-20 | FacingCamera | 0 / 15 | 15 |
| Mist | 13365068138 8x8/OneShot smoke | 10 | 0.6 | 0e1335 | 0:0±3 → 1:6±3 | 0.2-0.5 | 0-20 | FacingCamera | 0 / 1 | 15 |

Raw dump: `structure/Indigo_Burst_Hit.txt` (every property).

Back to [[Hits]]
