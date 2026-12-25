---
tags: [vfx, effect, circle, studied]
---
> [!tldr] TL;DR
> - A white halo ring floating up with smoke. Owner: "meh."
> - 15 emitters, 40 particles
> - Watched + read 2026-12-10

# GD-42 White Halo Rings

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Circle |
| **Use** | A white halo ring floating up with smoke. Owner: "meh." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Textures.Textures i recommend!.Examples.White Halo Rings` (was `Part`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Part (1 x 1 x 1). 11 emitters, 4 beams. |
| **Layers** | 15 emitters, 40 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `ff0004` `d0d0d0` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 40 studs: at ~0.6 s a white ring with notches floats with a flash; it stays to ~2.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/White Halo Rings refilm.jpg`):** Small black-and-white swirling column with faint white rings; from above a thin dark stripe.

**Video:** `videos/batch55.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0223 angles.jpg`

**How it's built**
- 11 emitters, 4 beams.

**Worth reusing**
- A halo ring.

ChatGPT check: the gallery called it a "pickup / reward". A halo.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 15 | 40 | Slashes ×2, Sparkles, Sparkles(BLACK), LightDebris, BiggerDebris, Impacts, MainSmoke, SMokeSlash, BigSigil, Shine ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Beam > BeamEnd**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Slashes | 12403112662 ring | ? | 0 | ffffff | 0:0 0.6:2.44 1:6.31±1.25 | 0.5 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Sparkles | 14590086212 sparkle | ? | 0 | ffffff | 0:0 → 1:0 | 0.15-0.25 | 50 | FacingCamera | -3 / 3 | 25 |
| Sparkles(BLACK) | 14590086212 sparkle | ? | 0 | ff0004 | 0:0 → 1:0 | 0.15-0.25 | 50 | FacingCamera | 0 / 0 | 25 |
| LightDebris | 9499725747 4x4/OneShot flipbook | ? | 0 | d0d0d0 | 0:0.15±0.02 → 1:0.05±0.02 | 0.5 | 20-40 | FacingCamera | 3 / 30 | 10 |
| BiggerDebris | 9499725747 4x4/OneShot flipbook | ? | 0 | d0d0d0 | 0:0.4±0.02 → 1:0.2±0.1 | 0.5 | 20-40 | FacingCamera | 3 / 30 | 10 |
| Impacts | 10365553480 ring | ? | 0 | ffffff | 0:0 0.6:2.44 1:7.44 | 0.5 | 0 | FacingCamera | 1 / 1 | 0 |

**Beam > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| MainSmoke | 16924566159 ring | 10 | 0 | ffffff | 0:2.63±1 0.72:4.44±1 1:6.69 | 0.5-0.6 | 0.3 | VelPerpendicular | 1 / 0.5 | 0 |
| SMokeSlash | 16924640817 crescent | 10 | 0 | ffffff | 0:3.56±1 0.72:5.56±1 1:7.63 | 0.5-0.6 | 0.3 | VelPerpendicular | 1 / 0.5 | 0 |
| BigSigil | 16511734784 circle | 10 | 0 | ffffff | 0:6 1:6 | 10 | 0 | VelPerpendicular | 1 / 0.5 | 0 |
| Slashes | 12403112662 ring | ? | 0 | ffffff | 0:0 0.6:1.19 1:3.88±1.25 | 0.5 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Shine | 3052949762 flare | 10 | 0 | ffffff | 0:6 1:6 | 1.01 | 0 | FacingCamera | 1 / 0.5 | 0 |

**Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 10528782340 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 13703813488 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 14952999944 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 6091474388 texture | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/White_Halo_Rings.txt` (every property).

Back to [[Circles]]
