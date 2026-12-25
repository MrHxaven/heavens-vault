---
tags: [vfx, effect, portal, studied]
---
> [!tldr] TL;DR
> - A dark purple twirl spinning flat on the floor, with a dome part. A dark portal or summon floor.
> - 4 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-47 Dusk Twirl Portal

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Portal |
| **Use** | A dark purple twirl spinning flat on the floor, with a dome part. A dark portal or summon floor. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.FX.FxStorage.Dusk Twirl Portal` (was `FW_Portal`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part FW_Portal (15 x 15 x 15). 4 emitters. |
| **Layers** | 4 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `4c4167` `000000` `56006a` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 25 studs: a dark violet spiral spins under a grey dome from ~0.35 s and stays to ~1.4 s. Dim: the colours are dark (`4c4167`, black, `56006a`).

**Video:** `videos/batch50.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0236 angles.jpg`

**How it's built**
- Only 4 emitters: `Twirl` and two black `Twirl Variant`s (one 4x4) at 17–20 studs shrinking to 0, plus `Star` growing 25 → 46.
- No EmitCount: they run as loops.

**Worth reusing**
- Dark colours with LightEmission 0 for a portal that reads as a hole, not a light.

ChatGPT check: the gallery called it a "portal / gate". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 4 | 0 | Twirl, Twirl Variants ×2, Star |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Twirl | 14426232568 swirl | ? | 0 | 4c4167 | 0:17.62±5.49 1:0 | 1-1.15 | 0.01 | VelPerpendicular | 0 / 2 | 0 |
| Twirl Variants | 14426232568 swirl | ? | 0 | 000000 | 0:17.62±5.49 1:0 | 1-1.15 | 0.01 | VelPerpendicular | 0 / 2 | 0 |
| Twirl Variants | 14595543880 4x4/OneShot flipbook | ? | 0 | 000000 | 0:20.26±6.31 1:0 | 1-1.15 | 0.01 | VelPerpendicular | 0 / 2 | 0 |
| Star | 7216849325 star | ? | 0 | 56006a | 0:25 1:45.75 | 1 | 0.01 | VelPerpendicular | 0 / 1 | 0 |

Raw dump: `structure/Dusk_Twirl_Portal.txt` (every property).

Back to [[Portals]]
