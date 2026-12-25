---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A small blue and white splash on a rig's hand that turns into cyan sparks.
> - 24 emitters, 85 particles
> - Watched + read 2026-12-10

# GD-31 Purple Cyan Hand Spark

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A small blue and white splash on a rig's hand that turns into cyan sparks. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Model.Purple Cyan Hand Spark` (was `Rig`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Rig. 24 emitters, 1 meshes. |
| **Layers** | 24 emitters, 85 particles per play (EmitCount sum) |
| **Colours** | `000000` `6826da` `882ada` `38bfda` `ffffff` `0f2791` `0011ff` `b0ddff` `0044ff` `4681ff` `0a16ff` `0374ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a blue splash with white bits at one hand; cyan sparks remain to ~1.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Purple Cyan Hand Spark refilm.jpg`):** Pale-blue ground ring and white spark at the hand, then a violet flame with black flecks and a teal orb on the arm.

**Video:** `videos/batch31.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0183 angles.jpg`

**How it's built**
- 24 emitters: `Dots`, `Fog`, purple and cyan pairs, black copies.

**Worth reusing**
- A hand charge on a rig.

ChatGPT check: the gallery called it an "aura". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 24 | 85 | Dots ×4, ParticleEmitter ×4, Fog, Splash1, Splash2, Splash3, WaterFx1, WaterFx2, WaterFx4, WaterFx5 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Left Arm > HandFx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 13887114225 dot | 10 | 0 | 000000 | 0:0 0.21:0.18±0.22 1:0 | 1-1.5 | 0-10 | FacingCamera | 0 / 5 | 5 |
| ParticleEmitter | 14166133842 4x4/OneShot ink | 10 | 0 | 6826da | 0:0.7 1:0.7 | 0.5 | 1-8 | FacingCamera | 1 / 1 | 1 |
| Dots | 13887114225 dot | 10 | 0 | 882ada | 0:0 0.21:0.18±0.22 1:0 | 1-1.5 | 1-10 | FacingCamera | 1 / 1 | 5 |
| ParticleEmitter | 14166133842 4x4/OneShot ink | 10 | 0 | 000000 | 0:1 1:1 | 0.7 | 1-7 | FacingCamera | 0 / 1 | 1 |

**Right Arm > HandFx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 13887114225 dot | ? | 0 | 38bfda | 0:0 0.21:0.18±0.22 1:0 | 1-1.5 | 1-10 | FacingCamera | 1 / 1 | 5 |
| Dots | 13887114225 dot | ? | 0 | 38bfda | 0:0 0.21:0.18±0.22 1:0 | 1-1.5 | 0-10 | FacingCamera | 0 / 5 | 5 |
| ParticleEmitter | 14166133842 4x4/OneShot ink | ? | 0 | 000000 | 0:1 1:1 | 0.7 | 1-7 | FacingCamera | 0 / 1 | 1 |
| ParticleEmitter | 14166133842 4x4/OneShot ink | ? | 0 | 38bfda | 0:0.7 1:0.7 | 0.5 | 1-8 | FacingCamera | 1 / 1 | 1 |

**HumanoidRootPart > SplashingEffect**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fog | 12350056117 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:1.3 1:2.02±0.25 | 1.2-1.4 | 1-10 | FacingCamera | 0 / 1 | 3 |
| Splash1 | 14086261229 smoke | 1 | 0 | ffffff | 0:0.8 1:0.8 | 0.55 | 13-20 | FacingCamera | -10 / 2.5 | 3 |
| Splash2 | 11544852621 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:0 0.47:0.67±0.67 1:0 | 0.25-0.5 | 15-30 | FacingCamera | -10 / 4 | 6 |
| Splash3 | 13069381792 splat | 3 | 0 | ffffff | 0:0 1:2.1 | 0.3-0.6 | 25-30 | FacingCamera | -1 / 5 | 10 |
| WaterFx1 | 13973332586 4x4/OneShot ink | 4 | 0 | ffffff | 0:0±0.42 → 1:0.58±0.42 | 0.4-1 | 1-15 | FacingCamera | -5 / 1 | 3 |
| WaterFx2 | 10205180639 dot | 3 | 0 | ffffff | 0:0 0.32:0.42±0.42 1:0 | 0.5-1 | 5-15 | FacingCamera | -50 / 150 | 3 |
| WaterFx4 | 13069381792 splat | 3 | 0 | ffffff | 0:0 1:1.49 | 0.3-0.7 | 0.1 | VelPerpendicular | 1 / 5 | 0 |
| WaterFx5 | 15814918201 4x4/OneShot flipbook | 1 | 0 | 0f2791 | 0:2.49 1:2.49 | 0.4 | 0.25 | VelPerpendicular | 1 / 50 | 10 |
| explosion | 1084962479 glow | 1 | 0 | 0011ff | 0:1.4 1:2.19 | 0.42 | 0 | FacingCamera | 1 / 10 | 0 |
| fire spec 1 | 13433257482 ring | 2 | 0 | b0ddff | 0:1.06 → 1:2.63 | 0.4 | 0 | VelPerpendicular | 1 / 10 | 0 |
| ground | 7216856402 ring | 1 | 0 | 0044ff | 0:1.75 → 1:5.94 | 0.65 | 0 | VelPerpendicular | 1 / 10 | 0 |
| shock1 | 7216854379 ring | 1 | 0 | 4681ff | 0:3.25 1:5.06 | 0.5 | 0 | VelPerpendicular | 1 / 4.61 | 0 |
| shock2 | 13435263260 burst | 1 | 0 | 0a16ff | 0:2.69 0.2:4.31 1:6.44 | 0.3 | 0 | VelPerpendicular | 1 / 1 | 0 |
| shock2 | 13434922767 burst | 1 | 0 | 0374ff | 0:4.56 0.7:5.56 1:5.06 | 0.3 | 0 | VelPerpendicular | 1 / 1 | 0 |
| spark | 7216848832 flare | 1 | 0 | 0:001aff 1:ffffff | 0:1.4 0.9:6.38 1:6.44 | 0.25 | 0 | FacingCamera | 1 / 0.68 | 0 |
| Embers1 | 10558378459 glow | 15 | 0 | 86bcff | 0:0 0.5:0.1±0.1 1:0 | 0.5-0.8 | 9 | FacingCamera | 1 / 20 | 1.7 |

Raw dump: `structure/Purple_Cyan_Hand_Spark.txt` (every property).

Back to [[Auras]]
