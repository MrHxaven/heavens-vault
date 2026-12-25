---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - Cyan diamond sparks, wind rings and grey smoke: a sharp cursed-energy hit.
> - 24 emitters, 197 particles
> - Watched + read 2026-12-10

# PS-40 Cyan Cursed Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | Cyan diamond sparks, wind rings and grey smoke: a sharp cursed-energy hit. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Nanami.Cyan Cursed Hit` (was `CursedHit`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part CursedHit (0.5 x 0.5 x 0.5). 24 emitters. |
| **Layers** | 24 emitters, 197 particles per play (EmitCount sum) |
| **Colours** | `00eaff` `000000` `ffffff` `e7e7e7` `670002` `7e0006` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed close: a bright cyan and white burst with diamond shards and a horizontal streak at the start, then cyan bits and grey wisps fade by ~0.5 s.

**Video:** `videos/batch49.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0188 angles.jpg`

**How it's built**
- **Strongly negative light:** `DivergentRing` LightEmission -20, `DiamondSparksS` -10, `Sparks` -8, `DiamondSparks` -3. Cyan `00eaff` with negative light gives a dark-edged, saturated cyan.
- `WindRing` ×2 (9281305957) cyan and grey; `DebrisWhite` 20 white bits.
- Grey smoke in three textures, one a 4x4 Loop stretched `SmokeStretch`.

**Worth reusing**
- Very negative LightEmission on a bright colour for an inky outline look.

ChatGPT check: the gallery called it an "impact / hit spark". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 24 | 197 | DiamondSparkOut, DiamondSparks ×2, DivergentRing, DiamondSparksSlash, Sparks, DebrisWhite, WindRing ×2, StationarySmoke, Smoke ×2, SmokeStretch ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Explosion**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| DiamondSparkOut | 15583586686 burst | 10 | 0 | 00eaff | 0:6.2±2.24 → 1:0 | 0.4-0.7 | -150-150 | VelParallel | -1.5 / 4 | 10 |
| DiamondSparks | 7216979807 streak | 10 | 0 | 00eaff | 0:0 → 1:0 | 0.5-1 | -120-120 | VelParallel | -3 / 4 | 10 |
| DivergentRing | 15613847392 4x4/OneShot flipbook | 5 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:0±4 → 1:10±4 | 0.3-0.4 | 0.1 | VelPerpendicular | -20 / 4 | 0 |
| Sparks | 7922645282 dot | 10 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:0 0.07:0.77±0.33 1:0 | 0.4-1 | 0-100 | FacingCamera | -8 / 3 | 10 |
| DebrisWhite | 9693675240 shape | 20 | 0 | ffffff | 0:0 → 1:0 | 0.4-0.5 | -100-100 | FacingCamera | 1 / 1 | 10 |
| WindRing | 9281305957 ring | 5 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:8±4 → 1:40±4 | 0.2-0.3 | 0.1 | VelPerpendicular | 1 / 4 | 0 |
| StationarySmoke | 12823974848 4x4/Loop@4 flipbook | 5 | 0 | e7e7e7 | 0:0 → 1:9.29±0.67 | 1.5-2.5 | 0-50 | FacingCamera | 1 / 1 | 4 |
| Debris | 9693675240 shape | 15 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:0 → 1:0 | 0.4-0.8 | -100-100 | FacingCamera | -1.5 / 3 | 10 |
| DiamondSparks | 7216979807 streak | 10 | 0 | 00eaff | 0:0 → 1:0 | 0.3-0.5 | -150-150 | VelParallel | -3 / 4 | 10 |
| DiamondSparksControlled | 7216979807 streak | 10 | 0 | 00eaff | 0:0 → 1:0 | 1-2.5 | -120-120 | VelParallel | -3 / 4 | 10 |
| Paint | 15630220466 4x4/Loop@4 flipbook | 10 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:0 0.08:2.08±0.33 1:0 | 0.4-1 | -100-100 | FacingCamera | -8 / 3 | 10 |
| Slash | 15583586686 burst | 3 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:2.08±0.49 → 1:1.8±0.66 | 0.4-0.6 | -100-100 | VelParallel | -1.5 / 3 | 10 |
| Smoke | 12823974848 4x4/Loop@10 flipbook | 6 | 0 | 000000 | 0:0 → 1:9.29±0.67 | 0.6-1 | -100-100 | VelParallel | 0 / 3 | 10 |
| SmokeBright | 12823974848 4x4/Loop@10 flipbook | 6 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:0 → 1:8.03±1.43 | 0.8-1 | -100-100 | VelParallel | 1 / 3 | 8 |
| SmokeBrightSprite | 15583321724 4x4/OneShot flipbook | 6 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:0 → 1:4.1±1.43 | 0.4-1 | -100-100 | VelParallel | 1 / 3 | 8 |

**Explosion > Slash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| DiamondSparksSlash | 8358978083 shape | 10 | 0 | 0:00eaff 0.61:00eaff 0.91:0000 | 0:0 → 1:1.69±0.71 | 0.2-0.5 | -100-100 | VelParallel | -10 / 4 | 10 |

**Explosion > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Smoke | 7216851093 smoke | 10 | 0 | e7e7e7 | 0:0 → 1:5.46±2.13 | 0.8-1.5 | 0-100 | FacingCamera | 0 / 1 | 10 |
| SmokeStretch | 15583321724 4x4/Loop@20 flipbook | 10 | 0 | e7e7e7 | 0:0 → 1:6.99±2.13 | 0.7-0.9 | -100-100 | VelParallel | 0 / 1 | 6 |
| WindRing | 9281305957 ring | 4 | 0 | e7e7e7 | 0:0±6 → 1:16±6 | 0.2-0.5 | 0.1 | VelPerpendicular | 1 / 1 | 0 |

**Explosion > Blood**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Splatter | 15630080561 2x2/OneShot flipbook | 3 | 0 | 670002 | 0:0±5 → 1:10±5 | 0.2-0.5 | 0-10 | FacingCamera | 0.2 / 1 | 10 |
| SplatterSprite | 15630088147 4x4/OneShot flipbook | 3 | 0 | 7e0006 | 0:0±2 → 1:6±2 | 0.2-0.5 | 0-50 | FacingCamera | 0.2 / 1 | 8 |
| SplatterSprite | 15630088147 4x4/OneShot flipbook | 3 | 0 | 7e0006 | 0:0±2 → 1:4±2 | 0.2-0.5 | 0-50 | FacingCamera | 0.2 / 1 | 8 |
| Tornado | 15630072009 2x2/OneShot splat | 3 | 0 | e7e7e7 | 0:0±2 → 1:6±2 | 0.2-0.5 | 0-10 | FacingCamera | 0.2 / 1 | 10 |
| Paint | 15630220466 4x4/Loop@4 flipbook | 20 | 0 | 7e0006 | 0:0 → 1:1.42±0.55 | 0.4-0.6 | -70-70 | FacingCamera | 0.2 / 1 | 10 |

Raw dump: `structure/Cyan_Cursed_Hit.txt` (every property).

Back to [[Hits]]
