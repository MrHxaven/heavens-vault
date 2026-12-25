---
tags: [vfx, effect, lightning, studied]
---
> [!tldr] TL;DR
> - Small purple and pink lightning crackle with an eye flash. A corruption or curse tick on a target.
> - 8 emitters, 59 particles
> - Watched + read 2026-12-10

# PS-35 Violet Corruption Spark

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Lightning |
| **Use** | Small purple and pink lightning crackle with an eye flash. A corruption or curse tick on a target. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Yinlin.Violet Corruption Spark` (was `corrup`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part corrup (2 x 2 x 2). 8 emitters. |
| **Layers** | 8 emitters, 59 particles per play (EmitCount sum) |
| **Colours** | `ff55ff` `513aff` `000000` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed close: a knot of purple and magenta lightning flashes at once, with a soft violet glow, then is gone by ~0.35 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Corruption Spark refilm.jpg`):** White-violet electric spark burst with black ink strokes and a violet bolt shooting up.

**Video:** `videos/batch47.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0150 angles.jpg`

**How it's built**
- Three copies of one lightning flipbook (10080798513): magenta `ff55ff` LightEmission 1, violet `513aff` LightEmission **-1** and black. Same trick as the dark flames: one bright, one dark, one black.
- `Eye` (991687067) violet → black, 7 → 3 → 4.9 over 1.5 s.
- `Lightning Debris` 30 bits at LightEmission -2.

**Worth reusing**
- Bright/negative/black triple of one lightning flipbook.

ChatGPT check: the gallery called it a "chain / lightning arc". Close: a stationary crackle.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 8 | 59 | Lightning ×3, Eye, ParticleEmitter, Lightning 4, Lightning Debris, Lightning 5 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning | 10080798513 4x4/OneShot flipbook | 0 | 0 | ff55ff | 0:3.9±1.65 1:4.53±1.58 | 0.6 | 0.1 | VelParallel | 1 / 25 | 0 |
| Lightning | 10080798513 4x4/OneShot flipbook | 0 | 0 | 513aff | 0:3.9±1.65 1:4.53±1.58 | 0.6 | 0.1 | VelParallel | -1 / 25 | 0 |
| Eye | 991687067 shock | 0 | 0 | 0:513aff 1:000000 | 0:7.02 0.4:3.23 1:4.89 | 1.5 | 0 | FacingCamera | 0 / 5 | 5 |
| Lightning | 10080798513 4x4/OneShot flipbook | 0 | 0 | 000000 | 0:3.9±1.65 1:4.53±1.58 | 0.6 | 0.1 | VelParallel | 0 / 5 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15316365653 streak | 25 | 0 | ff55ff | 0:0 0.5:1.56±0.41 1:0 | 0.05-0.2 | 0 | FacingCamera | 1 / 25 | 5 |
| Lightning 4 | 13780092154 4x4/OneShot flipbook | 2 | 0 | ff55ff | 0:0 → 1:5.72 | 0.14-0.42 | 0 | VelParallel | 1 / 25 | 5 |
| Lightning Debris | 14354125704 4x4/OneShot flipbook | 30 | 0 | 513aff | 0:0.95±0.76 1:0.95±0.76 | 0.34-0.64 | 0-228.64 | FacingCamera | -2 / 25 | 90 |
| Lightning 5 | 11862051043 4x4/OneShot flipbook | 2 | 0 | 513aff | 0:0 → 1:5.72 | 0.34-0.42 | 0 | VelParallel | -2 / 25 | 5 |

Raw dump: `structure/Violet_Corruption_Spark.txt` (every property).

Back to [[Lightnings]]
