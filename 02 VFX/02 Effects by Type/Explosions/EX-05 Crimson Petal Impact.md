---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Dark crimson impact (arrow or blade hit) that leaves a crater and a shadow.
> - 36 emitters, 261 particles
> - Watched + read 2026-12-09

# EX-05 Crimson Petal Impact

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Dark crimson impact (arrow or blade hit) that leaves a crater and a shadow. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Full Explosion > **Crimson Petal Impact** (old name `ArrowThingyExplosion`) |
| **Built from** | One Attachment, 36 emitters. |
| **Layers** | 36 emitters, 261 particles per play (EmitCount sum) |
| **Colours** | `ff8258` `ff2655` `ff0000` `ff7835` `ff8256` `ff144b` `ff4221` `ff774e` `ff2a23` `000000` `f60f4d` `ff864e` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** Red ribbon crescents swirl, pink and navy petal shards fly out, white and gold dots spark, and a dark crater splat stays on the floor with a big dark-blue shadow spreading beside it. The burst is over by ~0.4 s; the crater and shadow last past 1.3 s.

**Video:** `05 ArrowThingyExplosion.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/05 ArrowThingyExplosion shot3.jpg`, `sheets/05 ArrowThingyExplosion shot5.jpg`, `sheets/05 ArrowThingyExplosion shot7.jpg`

**How it's built**
- **16 of 36 layers use negative LightEmission**: DARKRedcresents (Brightness 2–5) and others, so the reds stay deep.
- Palette: red `ff0000`, crimson `ff2655` / `ff144b`, orange `ff7835`.
- The `Flash` ×4 runs at Brightness 35.
- All EmitDelay 0.

**Worth reusing**
- Use dark red crescents with negative LightEmission beside bright ones (Brightness 35) for a blood or crimson look that doesn't wash out to pink.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 36 | 261 | Light1, Flash ×4, Fire, Splash, Splash2, ParticleEmitter ×2, Crack2, Splash4, Splash3, Shockwave ×2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Light1 | 14354678512 4x4/OneShot flipbook | 4 | 0 | ff8258 | 0:29.97 1:29.97 | 0.12-0.5 | 0.05 | VelPerpendicular | 0 / 10 | 0 |
| Flash | 9710916533 flare | 2 | 0 | 0:ff2655 0.34:ff0000 0.52:ff78 | 0:27.24 → 1:0 | 0.2 | 0 | FacingCamera | 1 / 35 | 0 |
| Flash | 9710916533 flare | 2 | 0 | 0:ff2655 0.34:ff0000 0.52:ff78 | 0:27.24 → 1:0 | 0.2 | 0 | FacingCamera | 1 / 35 | 0 |
| Flash | 9710916533 flare | 2 | 0 | 0:ff2655 0.34:ff0000 0.52:ff78 | 0:27.24 → 1:0 | 0.2 | 0 | FacingCamera | 1 / 35 | 0 |
| Flash | 9710916533 flare | 2 | 0 | 0:ff2655 0.34:ff0000 0.52:ff78 | 0:27.24 → 1:0 | 0.2 | 0 | FacingCamera | 1 / 35 | 0 |
| Fire | 12693242441 4x4/OneShot flipbook | 2 | 0 | 0:ff2655 0.35:ff0000 0.57:ff77 | 0:0 0.15:6.56±6.56 1:13.62 | 0.2-0.45 | 47.68 | VelParallel | 0 / 15 | 3 |
| Splash | 11794599322 4x4/OneShot spark | 5 | 0 | 0:ff2655 0.35:ff2a23 0.57:ff77 | 0:0 0.15:6.56±6.56 1:13.62 | 0.2-0.7 | 47.68 | VelParallel | 0 / 5 | 3 |
| Splash2 | 14431663347 4x4/OneShot flipbook | 5 | 0 | 0:ff2655 0.35:ff2a23 0.57:ff77 | 0:0 0.15:6.56±6.56 1:13.62 | 0.2-0.7 | 47.68 | VelParallel | 0 / 5 | 3 |
| ParticleEmitter | 18707464177 4x4/OneShot flipbook | 2 | 0 | 0:000000 0.13:f60f4d 0.22:ff86 | 0:0 0.16:19.59 1:26.92 | 0.7-1.2 | 0 | VelPerpendicular | -2 / 15 | 0 |
| ParticleEmitter | 15667561065 4x4/OneShot flipbook | 2 | 0 | 0:000000 0.19:f60f4d 0.34:ff51 | 0:0 0.12:14.34 1:19.76 | 0.2-0.5 | 0 | VelPerpendicular | -4 / 15 | 0 |
| Crack2 | 15314567032 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:24.52 1:24.52 | 2 | 0.03 | VelPerpendicular | 0.3 / 15 | 3.5 |
| Splash4 | 16021249467 4x4/OneShot flipbook | 15 | 0 | 0:ff7247 0.46:ff2659 0.66:ff00 | 0:0 0.15:6.56±6.56 1:13.62 | 1 | 74.92 | VelParallel | -1 / 15 | 7 |
| Splash3 | 14677140208 streak | 25 | 0 | 0:ff6d40 0.47:b31b3c 0.71:ff25 | 0:0 0.15:6.56±6.56 1:13.62 | 0.5 | 88.54 | VelParallel | -1 / 15 | 7 |
| Shockwave | 15314587909 burst | 2 | 0 | 0:ff2554 0.49:2c0707 1:ff0000 | 0:0 0.03:15.02 1:40.86 | 0.5 | 0.01 | VelPerpendicular | -0.5 / 15 | 0 |
| Shockwave1 | 15314587909 burst | 2 | 0 | 0:ff2554 0.49:2c0707 1:ff0000 | 0:0 0.03:15.02 1:40.86 | 0.5 | 0.01 | VelPerpendicular | -0.5 / 15 | 0 |
| Shockwave2 | 15315925771 burst | 2 | 0 | 0:ff2554 0.49:2c0707 1:ff0000 | 0:0 0.03:15.02 1:40.86 | 0.5 | 0.01 | VelPerpendicular | -0.5 / 15 | 0 |
| Crack3 | 13552358660 4x4/OneShot flipbook | 2 | 0 | 0:ac3222 0.47:ac174b 1:ac3222 | 0:0 0.21:22.02 1:36.23 | 0.6 | 0.03 | VelPerpendicular | 0 / 15 | 3.5 |
| ParticleEmitter2 | 11845281419 4x4/OneShot flipbook | 2 | 0 | 0:ff1178 0.45:ff783a 1:ff0004 | 0:0 0.02:17.08±1.75 1:27.07 | 0.2-0.8 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Specs2 | 8084996370 spark | 10 | 0 | ffb65c | 0:0 0.16:2.81±2.81 1:0 | 0.2-2.3 | 1.36-74.92 | FacingCamera | 1 / 5 | 2 |
| Specs | 8084996370 spark | 7 | 0 | ff4b8a | 0:0 0.16:2.81±2.81 1:0 | 0.2-2.3 | 1.36-74.92 | FacingCamera | 0 / 5 | 2 |
| Specs | 8084996370 spark | 15 | 0 | ff4040 | 0:0 0.16:2.81±2.81 1:0 | 0.2-2.3 | 1.36-74.92 | FacingCamera | 0 / 5 | 2 |
| Shockwave3 | 73090298247659 4x4/OneShot flipbook | 2 | 0 | 0:ff8945 0.31:5f1018 0.62:1a04 | 0:34.06 1:34.06 | 0.5-0.8 | 0.01 | VelPerpendicular | -0.5 / 15 | 0 |
| Shockwave | 97791845516200 4x4/OneShot flipbook | 2 | 0 | 0:ff8243 0.49:2c0707 1:ff0000 | 0:47.68 1:47.68 | 0.5 | 0.01 | VelPerpendicular | 0 / 15 | 0 |
| DARKRedcresents | 17085222506 4x4/OneShot wind | 6 | 0 | 0:941631 1:590303 | 0:20.43 1:51.37 | 0.3-1 | 0 | VelPerpendicular | -1 / 5 | 2 |
| DARKRedcresents | 17085222506 4x4/OneShot wind | 6 | 0 | 0:941631 1:590303 | 0:20.43 1:51.37 | 0.3-1 | 0.01 | VelPerpendicular | -1 / 5 | 2 |
| Redcresents | 17085222506 4x4/OneShot wind | 6 | 0 | 0:941631 1:590303 | 0:20.43 1:51.37 | 0.3-1 | 0.01 | VelPerpendicular | -3 / 35 | 2 |
| Redcresents | 17085222506 4x4/OneShot wind | 6 | 0 | 0:941631 1:590303 | 0:20.43 1:51.37 | 0.3-1 | 0 | VelPerpendicular | -3 / 35 | 2 |
| DARKRedcresents | 17085222506 4x4/OneShot wind | 6 | 0 | ff774a | 0:20.43 1:51.37 | 0.3-1 | 0.01 | VelPerpendicular | -1 / 5 | 2 |
| ParticleEmitter3 | 15431912045 spark | 17 | 0 | 0:ff181c 0.24:ff1453 0.47:ff7d | 0:0 0.19:7.7±4.69 1:0 | 0.3-1.2 | 75-102 | VelParallel | 0 / 15 | 3 |
| ParticleEmitter3 | 15431912045 spark | 17 | 0 | ff1e2d | 0:0 0.19:7.7±4.69 1:0 | 0.3-1.2 | 75-102 | VelParallel | 0 / 5 | 3 |
| Glow | 12159555294 glow | 7 | 0 | 0:ff1b06 1:ff7700 | 0:55 1:55 | 1 | 0 | VelPerpendicular | 1 / 5 | 0 |
| ParticleEmiter | 15413764911 4x4/OneShot flame | 5 | 0 | ff8649 | 0:0 0.16:14.55 1:10 | 1 | 55-95 | VelParallel | 0 / 15 | 3 |
| ParticleEmiter | 15413764911 4x4/OneShot flame | 5 | 0 | ff224b | 0:0 0.16:14.55 1:10 | 1 | 55-95 | VelParallel | 0 / 15 | 3 |
| DARKRedcresents | 17085222506 4x4/OneShot wind | 25 | 0 | 150c56 | 0:20.43 1:51.37 | 0.3-1 | 0 | VelPerpendicular | -1 / 2 | 2 |
| ParticleEmiter | 15413764911 4x4/OneShot flame | 5 | 0 | 150c56 | 0:0 0.16:14.55 1:10 | 1 | 55-95 | VelParallel | -1 / 2 | 3 |
| ParticleEmitter3 | 15431912045 spark | 35 | 0 | 150c56 | 0:0 0.19:7.7±4.69 1:0 | 0.3-1.2 | 75-122 | VelParallel | -1 / 1 | 3 |

Raw dump: `structure/Crimson_Petal_Impact.txt` (every property).

Back to [[Explosions]]
