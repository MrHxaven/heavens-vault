---
tags: [vfx, effect, floor, studied]
---
> [!tldr] TL;DR
> - A large X cut into the floor with white flashes and smoke. Owner: "better as floor".
> - 51 emitters, 165 particles
> - Watched + read 2026-12-10

# PS-34 White X Mark Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Floor |
| **Use** | A large X cut into the floor with white flashes and smoke. Owner: "better as floor". |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Yinlin.White X Mark Burst` (was `Xmark`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Xmark (1 x 1 x 1). 41 emitters, 10 beams. |
| **Layers** | 51 emitters, 165 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `ff7640` `ff0000` `000000` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Refilmed 12-10 in VFX Obsidian (daylight): it is not white but a **gold-orange fiery X** with a dark red core along each arm. At ~0.3 s the X flashes bright white-orange with sparks and grey smoke, then the two burning lines stay on the floor and fade slowly over ~3 s. From the top it is a clean X about 45 studs across.

**Video:** `videos/batch57.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0149 angles.jpg`

**How it's built**
- Two `x` parts (44 × 0.68 × 4.9) form the cross. 41 emitters and 10 beams along them.
- Many white one-frame flashes (18118833929, 18527700887, 18682826321 …) life 0.02–0.39.
- Smoke in three textures (18118931443, 82761263816477, 16867490141) speed 68–225, life up to 3.8 s.

**Worth reusing**
- Building a mark from two long parts so emitters spread along each arm.

ChatGPT check: the gallery called it an "impact / hit spark". Better as a floor mark (owner).

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 51 | 165 | ParticleEmitter ×16, Smoke ×4, B2, Beam ×10, Sparks ×4, Specs ×2, SpeedLines ×12, Slash ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Dust4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 127940423551603 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0±16.16 → 1:57.7±16.16 | 0.21-0.35 | 34.19 | VelPerpendicular | 0 / 1 | 19.31 |
| ParticleEmitter | 109440284900004 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0±16.16 → 1:57.7±16.16 | 0.21-0.35 | 34.19 | VelPerpendicular | 0 / 1 | 19.31 |
| ParticleEmitter | 127940423551603 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0±18.93 → 1:67.61±18.93 | 0.5-0.83 | 34.19 | VelPerpendicular | 0 / 1 | 8.15 |
| ParticleEmitter | 109440284900004 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0±18.93 → 1:67.61±18.93 | 0.5-0.83 | 34.19 | VelPerpendicular | 0 / 1 | 8.15 |
| Smoke | 18118931443 smoke | 4 | 0 | ffffff | 0:0±6.06 → 1:15.15±6.06 | 0.47-1.56 | 67.61-225.38 | FacingCamera | 0 / 1 | 4.64 |
| Smoke | 18118931443 smoke | 4 | 0 | ffffff | 0:0±6.06 → 1:15.15±6.06 | 0.47-1.56 | 67.61-225.38 | FacingCamera | 0 / 1 | 4.64 |
| Smoke | 82761263816477 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0 → 1:15.51 | 1.14-1.95 | 67.61-225.38 | FacingCamera | 0.15 / 1 | 6.22 |
| Smoke | 16867490141 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0 → 1:24.24 | 2.22-3.81 | 67.61-225.38 | FacingCamera | 0.15 / 1 | 6.22 |

**Dust4 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 18118833929 ring | 2 | 0 | ffffff | 0:0±14.69 → 1:29.38±14.69 | 0.09-0.21 | 0.03 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 18682826321 ring | 2 | 0 | ffffff | 0:0 → 1:26.12 | 0.19 | 0.06 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 18527700887 ring | 2 | 0 | ffffff | 0:0±11.75 → 1:23.5±11.75 | 0.15-0.29 | 0.03 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 18527700887 ring | 2 | 0 | ffffff | 0:0±14.69 → 1:29.38±14.69 | 0.03-0.05 | 43.04 | VelPerpendicular | 1 / 15 | 32.19 |
| ParticleEmitter | 18682835879 ring | 2 | 0 | ffffff | 0:0 → 1:40.8 | 0.19 | 0.1 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 18118762332 burst | 2 | 0 | ffffff | 0:51.01 1:0 | 0.02 | 0.03 | FacingCamera | 1 / 5 | 0 |
| ParticleEmitter | 8048608283 shock | 2 | 0 | ffffff | 0:0±16.32 → 1:48.97±16.32 | 0.19-0.35 | 0.24 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 17388367001 crescent | 2 | 0 | ffffff | 0:0±14.69 → 1:29.38±14.69 | 0.2-0.39 | 0.03 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 18527700887 ring | 2 | 0 | ffffff | 0:0±18.36 → 1:36.72±18.36 | 0.36-0.69 | 0.02 | VelPerpendicular | 1 / 1 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| B2 | 18601496949 burst | 1 | 0 | ffffff | 0:54.43 1:0 | 0.06 | 0.09 | FacingCameraWorldUp | 0 / 5 | 0 |
| ParticleEmitter | 18601630691 2x2/OneShot burst | 2 | 0 | 0:ff7640 1:ff0000 | 0:0±20.86 → 1:62.58±20.86 | 0.04-0.07 | 0 | FacingCamera | 1 / 25 | 130.97 |

**x > SlashBeam**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 87213428899516 streak | ? | 0 | 000000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 108889129350756 shape | ? | 0 | 0:ff7640 1:ff0000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 108889129350756 shape | ? | 0 | 000000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 108889129350756 shape | ? | 0 | 0:ff7640 1:ff0000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 92886533174322 texture | ? | 0 | 000000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 87213428899516 streak | ? | 0 | 000000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 108889129350756 shape | ? | 0 | 0:ff7640 1:ff0000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 108889129350756 shape | ? | 0 | 000000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 108889129350756 shape | ? | 0 | 0:ff7640 1:ff0000 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 92886533174322 texture | ? | 0 | 000000 |  | None | None | FacingCamera | 0 / 1 | 0 |

**x > End > Hit > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sparks | 17450657969 star | 6 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:0 | 0.13-0.23 | 151.96-911.76 | VelParallel | 0 / 25 | 15.63 |
| Sparks | 17062454177 star | 5 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:0 | 0.41-0.61 | 8.54-970.89 | FacingCamera | 1 / 25 | 23.44 |
| Specs | 16878181512 dot | 12 | 0 | 0:ff7640 1:ff0000 | 0:0 0.23:4.27±1.17 1:0 | 0.23-0.84 | 0.01-395.23 | VelParallel | -5 / 25 | 7.81 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:16.9±3.59 1:6.34±1.06 | 0.04-0.05 | 1510.79 | VelParallel | 0 / 25 | 14.14 |
| SpeedLines | 18116056206 spark | 2 | 0 | 0:ff7640 1:ff0000 | 0:26.56±5.64 1:9.96±1.66 | 0.04-0.06 | 0 | VelParallel | -5 / 25 | 21.46 |
| SpeedLines | 18465146997 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:12.31±2.61 1:4.62±0.77 | 0.04-0.05 | 1100.12 | VelParallel | 1 / 25 | 22.63 |
| SpeedLines | 18465146997 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:12.31±2.61 1:4.62±0.77 | 0.09-0.13 | 1100.12 | VelParallel | 0 / 25 | 9.27 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:12.31±2.61 1:4.62±0.77 | 0.09-0.13 | 1100.12 | VelParallel | 0.5 / 25 | 5.79 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:12.31±2.61 1:4.62±0.77 | 0.04-0.05 | 1100.12 | VelParallel | 1 / 25 | 14.14 |
| Slash | 18118860997 spark | 4 | 0 | 0:ff7640 1:ff0000 | 0:0 0.2:41.72 1:0 | 0.19-0.35 | 0.01 | VelParallel | 0 / 25 | 10.3 |
| ParticleEmitter | 18601591823 2x2/OneShot spark | 12 | 0 | 0:ff7640 1:ff0000 | 0:0±3.5 → 1:10.5±3.5 | 0.06-0.12 | 586.73-2724.01 | VelParallel | 0.5 / 25 | 83.82 |
| Sparks | 17450657969 star | 6 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:0 | 0.13-0.23 | 151.96-911.76 | VelParallel | 0 / 25 | 15.63 |
| Sparks | 17062454177 star | 5 | 0 | 0:ff7640 1:ff0000 | 0:0 → 1:0 | 0.41-0.61 | 8.54-970.89 | FacingCamera | 1 / 25 | 23.44 |
| Specs | 16878181512 dot | 12 | 0 | 0:ff7640 1:ff0000 | 0:0 0.23:4.27±1.17 1:0 | 0.23-0.84 | 0.01-395.23 | VelParallel | -5 / 25 | 7.81 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:16.9±3.59 1:6.34±1.06 | 0.04-0.05 | 1510.79 | VelParallel | 0 / 25 | 14.14 |
| SpeedLines | 18116056206 spark | 2 | 0 | 0:ff7640 1:ff0000 | 0:26.56±5.64 1:9.96±1.66 | 0.04-0.06 | 0 | VelParallel | -5 / 25 | 21.46 |
| SpeedLines | 18465146997 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:12.31±2.61 1:4.62±0.77 | 0.04-0.05 | 1100.12 | VelParallel | 1 / 25 | 22.63 |
| SpeedLines | 18465146997 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:12.31±2.61 1:4.62±0.77 | 0.09-0.13 | 1100.12 | VelParallel | 0 / 25 | 9.27 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:12.31±2.61 1:4.62±0.77 | 0.09-0.13 | 1100.12 | VelParallel | 0.5 / 25 | 5.79 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff7640 1:ff0000 | 0:12.31±2.61 1:4.62±0.77 | 0.04-0.05 | 1100.12 | VelParallel | 1 / 25 | 14.14 |
| Slash | 18118860997 spark | 4 | 0 | 0:ff7640 1:ff0000 | 0:0 0.2:41.72 1:0 | 0.19-0.35 | 0.01 | VelParallel | 0 / 25 | 10.3 |
| ParticleEmitter | 18601591823 2x2/OneShot spark | 12 | 0 | 0:ff7640 1:ff0000 | 0:0±3.5 → 1:10.5±3.5 | 0.06-0.12 | 586.73-2724.01 | VelParallel | 0.5 / 25 | 83.82 |

Raw dump: `structure/White_X_Mark_Burst.txt` (every property).

Back to [[Floors]]
