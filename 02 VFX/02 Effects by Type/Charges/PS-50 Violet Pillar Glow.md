---
tags: [vfx, effect, charge, studied]
---
> [!tldr] TL;DR
> - A glowing purple pillar of light growing on the floor: a charge-up or summon column.
> - 18 emitters, 140 particles
> - Watched + read 2026-12-10

# PS-50 Violet Pillar Glow

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Charge |
| **Use** | A glowing purple pillar of light growing on the floor: a charge-up or summon column. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Violet Pillar Glow` (was `Part`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Part (1 x 1 x 1). 18 emitters. |
| **Layers** | 18 emitters, 140 particles per play (EmitCount sum) |
| **Colours** | `5a23ff` `aaff7f` `535353` `6f6f6f` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s a purple glow grows into a bright layered pillar, strongest at ~1–1.4 s. Top view: a white-hot disc with a purple rim. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Pillar Glow refilm.jpg`):** Violet magic circle with black smoke and violet lightning wisps, then a big white glow pillar; from above a huge white-violet sphere.

**Video:** `videos/batch10.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0249 angles.jpg`

**How it's built**
- **LightEmission 15** on almost every layer (`slash`, `Glow1`, `Ground1/2`) in `5a23ff`: purple pushed to near-white.
- `Imp1` green `aaff7f` at LightEmission 0.2 (an odd accent).

**Worth reusing**
- Very high LightEmission to whiten a saturated colour in the centre while edges stay coloured.

ChatGPT check: the gallery called it an "explosion". It is a growing pillar.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 18 | 140 | slash, ParticleEmitter ×4, Glow1, Glow2, Ground1, Ground1B, Ground2, Imp1, slashes, Smoke2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**floor**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| slash | 88239525997293 circle | 10 | 0 | 5a23ff | 0:0 1:16.53 | 0.24-0.9 | 0.1 | VelPerpendicular | 15 / 100 | 0 |
| ParticleEmitter | 16316090099 ring | ? | 0 | 5a23ff | 0:0 1:8.03 | 0.6-0.9 | 0 | VelPerpendicular | 15 / 100 | 0 |
| ParticleEmitter | 16316071228 ring | ? | 0 | 5a23ff | 0:0 1:8.03 | 0.6-0.9 | 0 | VelPerpendicular | 15 / 100 | 0 |
| Glow1 | 8708637750 glow | ? | 0 | 5a23ff | 0:8 1:8 | 0.4-0.6 | 0.01 | VelPerpendicular | 15 / 5 | 0 |
| Glow2 | 8708637750 glow | ? | 0 | 5a23ff | 0:11 1:11 | 0.4-0.6 | 0.01 | VelPerpendicular | 15 / 5 | 0 |
| Ground1 | 7860864106 ring | ? | 0 | 5a23ff | 0:7.5 1:0.87 | 0.4-0.6 | 0.01 | VelPerpendicular | 15 / 5 | 0 |
| Ground1B | 7860864106 ring | ? | 0 | 5a23ff | 0:10 1:2.56 | 1 | 0.01 | VelPerpendicular | 15 / 5 | 0 |
| Ground2 | 11058965417 ring | ? | 0 | 5a23ff | 0:7.5 1:5.31 | 0.4-0.6 | 0.01 | VelPerpendicular | 15 / 5 | 0 |
| Imp1 | 7216856402 ring | ? | 0 | aaff7f | 0:11.13 1:3.9 | 0.5 | 0.01 | VelPerpendicular | 0.2 / 3.2 | 0 |
| ParticleEmitter | 8491911536 smoke | ? | 0 | 535353 | 0:3 1:3 | 0.35 | 100 | FacingCamera | 0 / 1 | 7 |
| ParticleEmitter | 8491911536 smoke | ? | 0 | 6f6f6f | 0:3 1:3 | 0.35 | 100 | FacingCamera | 0 / 1 | 7 |

**main tornado**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| slashes | 76428060399243 crescent | 10 | 0 | 5a23ff | 0:0 1:14.65 | 0.25-1 | 20 | VelPerpendicular | 15 / 100 | 0 |
| Smoke2 | 12017078613 smoke | 0 | 0 | 5a23ff | 0:6.1 1:19.89 | 0.3-0.55 | 30-120 | FacingCamera | 15 / 100 | 4 |

**debris**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| star1 | 119603605066163 streak | 10 | 0 | 5a23ff | 0:0.22±0.37 1:1.43 | 0.6-1 | 25 | VelParallel | 15 / 100 | 0 |
| star2 | 72971664221634 sparkle | 10 | 0 | 5a23ff | 0:2.86±0.37 1:1.8±0.87 | 0.6-1 | 25 | VelParallel | 15 / 100 | 0 |
| star | 8037777212 sparkle | ? | 0 | 5a23ff | 0:3.42±0.5 1:6.83±0.56 | 0.6-1 | 20 | VelParallel | 15 / 100 | 0 |
| Light | 14278104413 4x4/OneShot flipbook | 50 | 0 | 5a23ff | 0:4.97±4.97 → 1:0 | 0.13-0.44 | 0-230 | VelParallel | 0 / 8 | 20 |
| Light | 14278104413 4x4/OneShot flipbook | 50 | 0 | 5a23ff | 0:4.97±4.97 → 1:0 | 0.13-0.44 | 0-230 | VelParallel | 0 / 8 | 20 |

Raw dump: `structure/Violet_Pillar_Glow.txt` (every property).

Back to [[Charges]]
