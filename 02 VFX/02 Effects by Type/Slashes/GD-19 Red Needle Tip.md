---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A cluster of thin red needles standing up: a slash tip.
> - 12 emitters, 26 particles
> - Watched + read 2026-12-10

# GD-19 Red Needle Tip

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A cluster of thin red needles standing up: a slash tip. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Changli.Red Needle Tip` (was `SlashTip`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part SlashTip. 8 emitters, 4 beams. |
| **Layers** | 12 emitters, 26 particles per play (EmitCount sum) |
| **Colours** | `ff4e4e` `ff3c3c` `ff5555` `ff2929` `fe4a4a` `ff3131` `ff1515` `ff4646` `f63838` `e12929` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.8 s a bundle of thin red vertical needles stands up and stays to ~3 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Red Needle Tip refilm.jpg`):** Tall thin red-pink needle beams fanning up from a point; from above a fan of red rays.

**Video:** `videos/batch25.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0137 angles.jpg`

**How it's built**
- 8 emitters and **4 beams** (`Test`, `Wind`, `Wind1`, `Wind2`).

**Worth reusing**
- Thin vertical beams for a needle tip.

ChatGPT check: the gallery called it a "piercing line". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 10 | 24 | shard ×2, Impact ×2, FLAME SHARDS, FLAME SHARDS 2, Wind, Wind1, Wind2, Test |
| 10.00 | 2 | 2 | Star1, Star |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| shard | 15413764911 4x4/OneShot flame | 1 | 0 | ff4e4e | 0:0 → 1:13.49 | 0.5 | 22.49 | VelParallel | 1 / 15 | 8 |
| shard | 15413764911 4x4/OneShot flame | 1 | 0 | ff3c3c | 0:0 → 1:14.99 | 0.5 | 24.99 | VelParallel | 0 / 15 | 8 |
| Impact | 14953951877 8x8/OneShot impact | 1 | 0 | ff5555 | 0:0 → 1:5.46 | 0.25 | 0 | VelParallel | 1 / 15 | 8 |
| Impact | 16927006068 4x4/OneShot impact | 1 | 0 | ff2929 | 0:0 → 1:9.21 | 0.25 | 0 | VelParallel | 1 / 10 | 8 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 10 | 0 | fe4a4a | 0:0±0.8 → 1:7.2±0.8 | 0.3-0.8 | -100-100 | VelParallel | 0 / 8 | 8 |
| FLAME SHARDS 2 | 15413764911 4x4/OneShot flame | 10 | 0 | fe4a4a | 0:0±0.8 → 1:7.2±0.8 | 0.3-0.8 | -100-100 | VelParallel | 0 / 14 | 8 |

**MainBeamEnd**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 12823611043 smoke | ? | 0 | ff3131 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Wind1 | 13105589524 smoke | ? | 0 | ff1515 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Wind2 | 12191903502 smoke | ? | 0 | ff4646 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Test | 13105633098 beam | ? | 0 | f63838 |  | None | None | FacingCamera | 0 / 1 | 0 |

**Middle > Star**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star1 | 2038571567 streak | 1 | 10 | e12929 | 0:6 1:6 | 1.01 | 0 | FacingCamera | 1 / 15 | 0 |
| Star | 2038571567 streak | 1 | 10 | e12929 | 0:6 1:6 | 1.01 | 0 | FacingCamera | 1 / 15 | 0 |

Raw dump: `structure/Red_Needle_Tip.txt` (every property).

Back to [[Slashes]]
