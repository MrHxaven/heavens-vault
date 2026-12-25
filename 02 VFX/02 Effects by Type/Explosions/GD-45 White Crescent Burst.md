---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - White crescent wind arcs bursting out.
> - 14 emitters, 151 particles
> - Watched + read 2026-12-10

# GD-45 White Crescent Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | White crescent wind arcs bursting out. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.White Crescent Burst` (was `UltExplode3`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part UltExplode3 (1 x 1 x 1). 14 emitters. |
| **Layers** | 14 emitters, 151 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `5d5d5d` `6c6c6c` `4c4c4c` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 140 studs: at ~0.35 s white crescent arcs and dark smoke; at ~0.7 s one arc; gone by ~1 s.

**Video:** `videos/batch54.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0228 angles.jpg`

**How it's built**
- 14 emitters; `impact` ×2 100 studs.

**Worth reusing**
- Wind crescents for an ult burst.

ChatGPT check: the gallery called it a "wind-up flash". A burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 14 | 151 | sidagains2, bigslow, bigfast, Black Cresents, Windsfr, impact ×3, mainimpact, Main swirl body ×3, Main swirl effect ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| sidagains2 | 128566185991541 crescent | 1 | 0 | 0:ffffff 1:5d5d5d | 0:0 → 1:100 | 0.2-0.6 | 0 | VelPerpendicular | -0.3 / 15 | 0 |
| bigslow | 15814288909 ring | 0 | 0 | 0:ffffff 1:5d5d5d | 0:0 → 1:100 | 0.2-0.6 | 0 | VelPerpendicular | 0 / 6 | 0 |
| bigfast | 15021706755 wind | 0 | 0 | 0:ffffff 1:5d5d5d | 0:0 → 1:100 | 0.2-0.6 | 0 | VelPerpendicular | 0 / 6 | 0 |
| Black Cresents | 17085222506 4x4/OneShot wind | 8 | 0 | 0:ffffff 1:5d5d5d | 0:0 → 1:100 | 0.2-0.6 | 0 | VelPerpendicular | 0 / 15 | 2 |
| Main swirl body | 18584658493 swirl | 0 | 0 | 4c4c4c | 0:0 → 1:100 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Main swirl body | 18584658493 swirl | 0 | 0 | 4c4c4c | 0:0 → 1:100 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Main swirl body | 18584658493 swirl | 0 | 0 | 4c4c4c | 0:0 → 1:100 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Main swirl effect | 8746501634 crescent | 0 | 0 | 4c4c4c | 0:0 → 1:100 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Main swirl effect | 8746501634 crescent | 0 | 0 | 4c4c4c | 0:0 → 1:100 | 0.3-1.8 | 0 | VelPerpendicular | 1 / 5 | 0 |

**Attachmentsmuke**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Windsfr | 17006200673 4x4/OneShot flipbook | 5 | 0 | 6c6c6c | 0:0±20 → 1:150±20 | 0.5-1.6 | 0 | VelPerpendicular | 1 / 2 | 0 |
| impact | 16892242416 burst | 1 | 0 | ffffff | 0:100 → 1:0 | 0.1 | 0.01 | FacingCamera | 0 / 40 | 0 |
| impact | 16892226410 burst | 1 | 0 | ffffff | 0:100 → 1:0 | 0.1 | 0.01 | FacingCamera | 0 / 40 | 0 |
| impact | 16431771159 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:0±20 → 1:30±20 | 0.25-0.35 | 0 | VelPerpendicular | 0 / 50 | 0 |
| mainimpact | 14674577220 sparkle | 130 | 0 | ffffff | 0:156±35 → 1:0±35 | 0.04 | 0 | VelPerpendicular | 0 / 50 | 0 |

Raw dump: `structure/White_Crescent_Burst.txt` (every property).

Back to [[Explosions]]
