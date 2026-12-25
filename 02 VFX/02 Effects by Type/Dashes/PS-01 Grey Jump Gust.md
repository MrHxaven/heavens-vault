---
tags: [vfx, effect, dash, studied]
---
> [!tldr] TL;DR
> - Jump or dash launch: grey wind rings and a dust kick under the feet. Owner note: "great for jumping".
> - 24 emitters, 41 particles
> - Watched + read 2026-12-10

# PS-01 Grey Jump Gust

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Dash |
| **Use** | Jump or dash launch: grey wind rings and a dust kick under the feet. Owner note: "great for jumping". |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).Grey Jump Gust` (was `GoUp`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part GoUp (1x1x1, Transparency 0.5) holding a `Dash` attachment set with two halves, `Attachment` (start) and `finaldash` (end). 24 emitters. |
| **Layers** | 24 emitters, 41 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `000000` `959595` `6b6b6b` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Faint grey and black wind rings flash flat at 0 s and spread out. A small grey dust kick sprays out. Very dim on the black stage. Gone by ~0.7 s.

**Video:** `videos/batch01.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0059 angles.jpg`

**How it's built**
- **Two copies, start and end.** `Attachment` and `finaldash` hold the same 11 layers; the `finaldash` copy lives about 1.4x longer (life 0.21–1.16 against 0.15–0.97). Placed at each end of a dash, the end burst lingers more.
- **Wind rings lie flat.** Every ring is VelocityPerpendicular, speed 0, EmitCount 0.5 (Forge fraction), using five different wind ring textures (`Sw1` ×5).
- **One dark ring.** One `Sw1` (81574759803255) has LightEmission **-3** and Brightness 15. It darkens what is behind, so the gust reads on bright floors.
- **A black ring** (17309629279, colour `000000`) sits under the white ones as a backing.
- **Dust kick:** `s` layers, a 4x4 Loop flipbook and grey `959595` bits at speed 7–90, life 0.2–0.5.
- `Thing` (finaldash only): one 4x4 flash at Brightness 8 plus a grey twin at LightEmission -2.

**Worth reusing**
- For a jump: a start burst and a longer end burst of the same kit.
- Pair each bright wind ring with one negative-light ring so it reads on light and dark maps.

ChatGPT check: the gallery called this a "ground slam / shockwave" for "magic circle / placement ring". Wrong: it is a dash/jump wind burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 24 | 41 | ParticleEmitter ×8, Sw1 ×10, s ×4, Thing ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Dash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 115692375305535 shock | 0.5 | 0 | ffffff | 0:0±1 → 1:8.36±1 | 0.15-0.2 | 0 | VelPerpendicular | 0 / 1 | 0 |
| ParticleEmitter | 115692375305535 shock | 0.5 | 0 | ffffff | 0:0±1.62 → 1:13.51±1.62 | 0.47-0.61 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| ParticleEmitter | 93908841822778 shock | 0.5 | 0 | ffffff | 0:0±1.62 → 1:13.48±1.62 | 0.3-0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 17309629279 shock | 0.5 | 0 | 000000 | 0:0±1.62 → 1:13.51±1.62 | 0.65-0.83 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Sw1 | 81574759803255 shock | 0.5 | 0 | ffffff | 0:0±2.37 → 1:8.9±2.37 | 0.29-0.54 | 0 | VelPerpendicular | -3 / 15 | 0 |
| Sw1 | 114656597667803 wind | 0.5 | 0 | ffffff | 0:0±2.49 → 1:9.35±2.49 | 0.4-0.97 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 116387802988546 shock | 0.5 | 0 | ffffff | 0:0±2.7 → 1:10.13±2.7 | 0.46-0.85 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 126294351777027 shock | 0.5 | 0 | ffffff | 0:0±2.7 → 1:10.13±2.7 | 0.46-0.85 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 130735466535625 shock | 0.5 | 0 | ffffff | 0:0±2.85 → 1:10.71±2.85 | 0.46-0.85 | 0 | VelPerpendicular | 1 / 1 | 0 |

**Dash > Attachment > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| s | 98684647031074 4x4/Loop@1.03 smoke | 6 | 0 | ffffff | 0:0 → 1:6.81 | 0.2-0.3 | 7.01-34.16 | FacingCamera | 0 / 1 | 2.68 |
| s | 110251224697940 smoke | 9 | 0 | 959595 | 0:0 → 1:3.28 | 0.2-0.3 | 16.4-45.93 | FacingCamera | 0 / 1 | 15 |

**Dash > finaldash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 115692375305535 shock | 0.5 | 0 | ffffff | 0:0±1.95 → 1:16.29±1.95 | 0.21-0.27 | 0 | VelPerpendicular | 0 / 1 | 0 |
| ParticleEmitter | 115692375305535 shock | 0.5 | 0 | ffffff | 0:0±3.16 → 1:26.32±3.16 | 0.65-0.83 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| ParticleEmitter | 93908841822778 shock | 0.5 | 0 | ffffff | 0:0±3.15 → 1:26.28±3.15 | 0.41-0.69 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 17309629279 shock | 0.5 | 0 | 000000 | 0:0±3.16 → 1:26.32±3.16 | 0.89-1.14 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Sw1 | 81574759803255 shock | 0.5 | 0 | ffffff | 0:0±4.63 → 1:17.35±4.63 | 0.4-0.74 | 0 | VelPerpendicular | -3 / 15 | 0 |
| Sw1 | 114656597667803 wind | 0.5 | 0 | ffffff | 0:0±4.86 → 1:18.22±4.86 | 0.55-1.33 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 116387802988546 shock | 0.5 | 0 | ffffff | 0:0±5.26 → 1:19.74±5.26 | 0.62-1.16 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 126294351777027 shock | 0.5 | 0 | ffffff | 0:0±5.26 → 1:19.74±5.26 | 0.62-1.16 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 130735466535625 shock | 0.5 | 0 | ffffff | 0:0±5.56 → 1:20.86±5.56 | 0.62-1.16 | 0 | VelPerpendicular | 1 / 1 | 0 |

**Dash > finaldash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| s | 98684647031074 4x4/Loop@0.61 smoke | 6 | 0 | ffffff | 0:0 → 1:9.97 | 0.34-0.51 | 6.06-29.53 | FacingCamera | 0 / 1 | 1.58 |
| s | 110251224697940 smoke | 9 | 0 | 959595 | 0:0 → 1:4.8 | 0.34-0.51 | 14.18-89.71 | FacingCamera | 0 / 1 | 8.86 |
| Thing | 133366514440748 4x4/OneShot spark | 1 | 0 | ffffff | 0:0 0.17:9.62 0.63:7.46 1:0 | 0.19 | 3.96 | VelParallel | 0 / 8 | 26.7 |
| Thing | 83121028619202 wind | 1 | 0 | 6b6b6b | 0:0 0.17:7.79 0.63:6.04 1:0 | 0.19 | 3.21 | VelParallel | -2 / 8 | 26.7 |

Raw dump: `structure/Grey_Jump_Gust.txt` (every property).

Back to [[Dashes]]
