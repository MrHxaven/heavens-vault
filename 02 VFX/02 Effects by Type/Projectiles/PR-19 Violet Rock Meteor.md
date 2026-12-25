---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Huge falling rock in violet energy: a meteor ultimate.
> - 88 emitters, 443 particles
> - Watched + read 2026-12-09

# PR-19 Violet Rock Meteor

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Huge falling rock in violet energy: a meteor ultimate. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Meteor > **Violet Rock Meteor** (old name `meteors`) |
| **Built from** | Model 45x71x45 with a rock MeshPart. 59 beams (56 curved), 29 emitters. |
| **Layers** | 88 emitters, 443 particles per play (EmitCount sum) |
| **Colours** | `5c90ff` `0004ff` `ff474a` `8945ff` `b3d244` `ffffff` `dc484b` `ce3adc` `2b2bd1` `8a7521` `dc2225` `4513d8` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A big grey rock falls inside a glowing violet-white shell of curved beams, with purple flames, pink streaks and white sparkles. As it lands the violet clears to black smoke, and the bare rock is left standing. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Rock Meteor refilm.jpg`):** White rock with a dark-violet flame pillar and white wind rings; from above the camera is swallowed by violet streaks and dark smoke. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Violet Rock Meteor switched on.jpg`):** Its 16 beams now show: a huge dark-violet beam funnel pours down onto the rock; from above the view is all violet rays. **Beam pulse 12-10 (`study/refilm-enabled-2026-12-10/videos/pulse01.mp4`):** With the 16 beams pulsed for 0.1 s instead of held: a tall violet-white fire column rises over the white rock with violet sparks and grey wind rings; the beams only flash. From above the camera sits inside dark violet smoke and rays.

**Video:** `batch4 trails and meteors.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-19 Violet Rock Meteor.jpg`

**How it's built**
- **The shell is 59 beams, 56 of them curved.** CurveSize bends each beam into an arc, and together they wrap the rock like a cone of energy.
- Colours: violet and purple `4513d8`, `641bd8`, `8e23d8`, with red `ff474a` and white.
- 26 of 29 emitters have EmitCount, so it can be fired as one burst as well as left running.
- The rock MeshPart stays after the effect ends; hide it or let the landing cover it.

**Worth reusing**
- Many curved beams around a falling mesh make an energy shell (CurveSize bends each one into an arc).
- Hand the colour from bright violet to black smoke as it lands, so the impact reads as the energy burning off.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 75 | 137 | ParticleEmitter, Shockwave0 ×2, Sparks ×2, Shockwave2, Wind, Wind1 ×2, Wind2, 1 ×30, 2 ×30, Top ... |
| 0.20 | 8 | 25 | Glow ×2, Circle1, Shockwave, Shockwave1, Shockwave2, Shard, Shard1 |
| 2.10 | 4 | 280 | Embers2 ×2, Smoke1, Dots1 |
| 10.00 | 1 | 1 | Star |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Comet > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 13875556025 burst | 3 | 0.2 | 0:5c90ff 1:0004ff | 0:0 → 1:46.97±2.38 | 0.8 | 0.01 | FacingCamera | 1 / 0.25 | 0 |
| Glow | 8030760338 dot | 4 | 0.2 | 0:ff474a 0.25:8945ff 0.71:b3d2 | 0:75 1:75 | 1 | 42.19 | FacingCamera | 1 / 4 | 18.75 |
| ParticleEmitter | 14791203530 flare | ? | 0 | ffffff | 0:48 1:48 | 1 | 0.16 | FacingCamera | 1 / 1 | 0 |
| Shockwave0 | 10529371971 ring | 5 | 0 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:5.25 → 1:65.63 | 0.65 | 0.04 | FacingCamera | 1 / 0.01 | 0 |

**Comet > Front**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Circle1 | 10269309720 ring | 3 | 0.2 | 4513d8 | 0:0 → 1:33.64±1.19 | 0.8 | 34 | VelPerpendicular | 1 / 0.05 | 0 |
| Shockwave | 13875556025 burst | 3 | 0.2 | 641bd8 | 0:0 → 1:61.5±1.9 | 0.8 | 50 | VelPerpendicular | 1 / 0.07 | 0 |
| Shockwave1 | 10269759573 burst | 3 | 0.2 | 8e23d8 | 0:0 → 1:48.68±1.9 | 0.8 | 50 | VelPerpendicular | 1 / 0.2 | 0 |
| Shockwave2 | 12216496300 ring | 3 | 0.2 | 3e38d7 | 0:0 → 1:33.64±1.19 | 0.7 | 34 | VelPerpendicular | 1 / 0.05 | 0 |
| Shard | 7545397747 streak | 3 | 0.2 | 000000 | 0:0 → 1:32.17±2.83 | 0.7 | 100 | VelParallel | 0.5 / 8 | 6 |
| Shard1 | 7545397747 streak | 3 | 0.2 | 000000 | 0:0 → 1:64.35±5.65 | 0.7 | 100 | VelParallel | 0.5 / 8 | 2 |
| Embers2 | 14229909590 2x2/OneShot shards | 70 | 2.1 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:0 0.19:2.62±1.75 1:0 | 1-2 | 0-200 | FacingCamera | 1 / 1 | 5 |
| Embers2 | 14229909590 2x2/OneShot shards | 70 | 2.1 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:0 0.19:3.28±2.18 1:0 | 1-2 | 100-150 | FacingCamera | 1 / 5 | 5 |
| Smoke1 | 14201241100 8x8/OneShot flipbook | 70 | 2.1 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:0 0.19:26.21±17.48 1:0 | 1-2 | 0-200 | FacingCamera | 1 / 1 | 5 |
| Dots1 | 10598374841 flare | 70 | 2.1 | 8687dc | 0:0 → 1:0 | 1-2 | 0-200 | FacingCamera | 1 / 20 | 5 |
| Sparks | 8271975883 shape | 10 | 0 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:0 → 1:0 | 0.75-0.8 | 200 | VelParallel | 0.1 / 20 | 4 |
| Sparks | 8271975883 shape | 8 | 0 | 5c72ff | 0:0.18 → 1:0 | 0.4-0.5 | 81.9-109.2 | VelParallel | 0.1 / 13 | 6 |
| Shockwave0 | 10529371971 ring | 3 | 0 | ffffff | 0:8 → 1:40 | 0.5 | 0.02 | VelPerpendicular | 1 / 0.1 | 0 |
| Shockwave2 | 10529371971 ring | 1 | 0 | ffffff | 0:5.25 → 1:65.63 | 0.65 | 0 | VelPerpendicular | 1 / 0 | 0 |
| Star | 2038571567 streak | 1 | 10 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:10 1:10 | 1.01 | 0 | FacingCamera | 1 / 10 | 0 |

**Comet > Top**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 12823611043 smoke | ? | 0 | 0:6111f6 0.39:2600ef 1:6111f6 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Wind1 | 13105589524 smoke | ? | 0 | 0:6111f6 0.39:2600ef 1:6111f6 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Wind2 | 12191903502 smoke | ? | 0 | 722fef |  | None | None | FacingCamera | 1 / 1 | 0 |

**Comet**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind1 | 10558425570 crescent | ? | 0 | ffffff | 0:44.63 1:60 | 0.25 | 0.06 | VelPerpendicular | 1 / 1 | 5 |

**Comet > Smoke**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 13712000835 8x8/OneShot flipbook | 20 | 0 | 383838 | 0:30 1:60 | 0.8-1.2 | 0-600 | FacingCamera | 0 / 1 | 6 |
| 2 | 11397993418 4x4/OneShot flipbook | 20 | 0 | 111111 | 0:0±10 → 1:70±10 | 0.8-1.2 | 0-750 | FacingCamera | 0 / 1 | 6 |
| Top | 13410359900 8x8/OneShot flipbook | 10 | 0 | 302f2c | 0:15±10 → 1:50±10 | 2-4 | 0.01 | FacingCameraWorldUp | -1 / 3 | 6 |
| 1 | 13712000835 8x8/OneShot flipbook | 20 | 0 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:30 1:60 | 0.8-1.2 | 0-600 | FacingCamera | 1 / 1 | 6 |
| spikes | 8599882518 streak | ? | 0 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:0 0.17:7.27±7.27 1:0 | 0.25-0.4 | 200-400 | VelParallel | 1 / 10 | 4 |
| Specs | 8030760338 dot | 15 | 0 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:0 0.31:16.11±4.69 1:0 | 0.3-0.5 | 292.9-878.71 | FacingCamera | 0 / 7 | 20 |
| Specs | 9997556038 dot | 0 | 0 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:0 0.29:7.32±3.56 1:0 | 0.5-0.9 | 175.74-410.07 | FacingCamera | 0 / 4.25 | 5 |
| SparkDebris2 | 7483357409 streak | 5 | 0 | 0:dc484b 0.22:ce3adc 0.5:2b2bd | 0:0 0.14:10.4 0.57:2.16 1:0 | 0.25-0.5 | 151.33-227 | VelParallel | 0 / 5 | 20 |

**Comet > Smoke > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 13712000835 8x8/OneShot flipbook | 20 | 0 | 383838 | 0:30 → 1:100 | 0.8-1.2 | 0-1000 | FacingCamera | -0.5 / 1 | 6 |

**Layer 1 > Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |

**Layer 2(disabled) > Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 2 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |
| 1 | 12171850345 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 0 / 1 | 0 |

**Layer 3 > Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 13712011229 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 13712011229 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 13712011229 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 13712011229 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 13703813488 smoke | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 13703813488 smoke | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 13703813488 smoke | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 13703813488 smoke | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 13712011229 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 13712011229 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 13712011229 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 13712011229 streak | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 13703813488 smoke | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 13703813488 smoke | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 13703813488 smoke | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 13703813488 smoke | ? | 0 | 17104f |  | None | None | FacingCamera | 1 / 1 | 0 |

**Layer 4 > Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 15318023961 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 15318023961 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 15318023961 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 2 | 15318023961 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 15318023961 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 15318023961 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 15318023961 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |
| 1 | 15318023961 smoke | ? | 0 | ffffff |  | None | None | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Violet_Rock_Meteor.txt` (every property).

Back to [[Projectiles]]
