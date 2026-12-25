---
tags: [vfx, effect, smoke, studied]
---
> [!tldr] TL;DR
> - A brown dust puff with debris. Owner: "good for teaching."
> - 2 emitters, 40 particles
> - Watched + read 2026-12-10

# GD-08 Brown Dust Puff

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Smoke |
| **Use** | A brown dust puff with debris. Owner: "good for teaching." |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).Brown Dust Puff` (was `Smoke/Debris`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Smoke/Debris (4 x 1 x 2). 2 emitters. |
| **Layers** | 2 emitters, 40 particles per play (EmitCount sum) |
| **Colours** | `322b26` `1d130e` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 30 studs: a soft brown-tan dust cloud at ~0.35 s, drifting and fading by ~1.4 s.

**Video:** `videos/batch46.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0065 angles.jpg`

**How it's built**
- 2 emitters: `SmokeMain` `322b26` 25 puffs, `Debris` `1d130e` 15 bits.

**Worth reusing**
- The smallest smoke + debris pair (teaching example).

ChatGPT check: the gallery called it "debris / rocks". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 2 | 40 | SmokeMain, Debris |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SmokeMain | 10446047726 smoke | 25 | 0 | 322b26 | 0:0 → 1:8.51±0.43 | 0.75-1.7 | 14.01-68.49 | FacingCamera | 0 / 11 | 11 |
| Debris | 9860671127 debris | 15 | 0 | 1d130e | 0:0 0.05:0.31±0.31 1:0 | 0.5-1 | 73.87-110.8 | FacingCamera | 0 / 11 | 7.5 |

Raw dump: `structure/Brown_Dust_Puff.txt` (every property).

Back to [[Smokes]]
