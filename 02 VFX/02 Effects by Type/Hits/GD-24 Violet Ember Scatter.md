---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A purple pop that scatters glowing embers.
> - 34 emitters, 170 particles
> - Watched + read 2026-12-10

# GD-24 Violet Ember Scatter

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A purple pop that scatters glowing embers. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Yinlin.Violet Ember Scatter` (was `explosion`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part explosion (1.6 x 1.6 x 1.6). 34 emitters. |
| **Layers** | 34 emitters, 170 particles per play (EmitCount sum) |
| **Colours** | `a470fe` `e24cee` `000000` `212121` `ecaefe` `050200` `020100` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 25 studs: at ~0.6 s pink-white embers scatter out; a few remain to ~2.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Ember Scatter refilm.jpg`):** White-violet embers flying out in all directions with faint grey arcs and black shards.

**Video:** `videos/batch48.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0151 angles.jpg`

**How it's built**
- 34 emitters: `Glow2` 43, `Flash` ×2, `embers` and `shards 2 orange` at LightEmission -5.

**Worth reusing**
- Long-life embers after a short hit.

ChatGPT check: the gallery called it a "projectile". It is a hit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 34 | 170 | Glow2, Flash ×2, Shockwave, Glow, shockwave2, embers, shards 2 orange, shards 2 purple, shards `, ParticleEmitter ×3 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow2 | 17061556158 glow | 1 | 0 | a470fe | 0:43.2 1:43.2 | 0.5 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Flash | 10293208499 burst | 1 | 0 | a470fe | 0:0 → 1:40 | 0.08 | 0 | FacingCamera | 0 / 8 | 0 |
| Flash | 14006783533 flare | 1 | 0 | a470fe | 0:0 → 1:48 | 0.08 | 0 | FacingCamera | 0 / 8 | 0 |
| Shockwave | 17487703808 burst | 3 | 0 | a470fe | 0:0 → 1:51.2 | 0.1 | 0 | FacingCamera | -5 / 20 | 0 |
| Glow | 17061556158 glow | 1 | 0 | a470fe | 0:40 1:40 | 0.2 | 0 | FacingCamera | 0 / 15 | 0 |
| shockwave2 | 10553903882 glow | 1 | 0 | e24cee | 0:0 → 1:40 | 0.1 | 0 | FacingCamera | 1 / 5 | 0 |
| embers | 9997556038 dot | 10 | 0 | a470fe | 0:0 0.14:2.08±0.48 1:0 | 0.4-1.4 | 64-112 | FacingCamera | -5 / 15 | 4 |
| shards 2 orange | 16171607099 streak | 12 | 0 | a470fe | 0:0 0.1:2.4±0.32 1:0 | 0.3-0.9 | 64-136 | VelParallel | -5 / 15 | 4.5 |
| shards 2 purple | 16171607099 streak | 12 | 0 | a470fe | 0:0 0.1:2.4±0.32 1:0 | 0.3-0.9 | 64-136 | VelParallel | 0 / 20 | 4.5 |
| shards ` | 16171607099 streak | 15 | 0 | e24cee | 0:0 0.1:2.4±0.32 1:0 | 0.2-0.3 | 96-184 | VelParallel | 0 / 15 | 7 |
| ParticleEmitter | 15873103785 shape | 12 | 0 | a470fe | 0:0.4±0.4 0.1:0.6±0.1 1:0 | 1.13-2.5 | 33.6-54.6 | VelParallel | 1 / 15 | 1.6 |
| Ground Marks | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:a470fe 0.45:000000 1:000000 | 0:17.6 1:17.6 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 8 | 0 |
| Cresents | 17085222506 4x4/OneShot wind | 9 | 0 | 212121 | 0:0±6.4 → 1:36.8±6.4 | 0.4-0.8 | 0 | VelPerpendicular | 0.2 / 0.5 | 2 |
| ParticleEmitter | 15873103785 shape | 15 | 0 | ecaefe | 0:0 → 1:0 | 0.49-4.88 | 4.25-47.17 | VelParallel | 1 / 15 | 2.87 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 10 | 0 | a470fe | 0:0±1.6 → 1:14.4±1.6 | 0.3-0.8 | 8-96 | VelParallel | 0 / 8 | 8 |
| FLAME SHARDS 2 | 15413764911 4x4/OneShot flame | 10 | 0 | e24cee | 0:0±1.6 → 1:14.4±1.6 | 0.3-0.8 | 8-96 | VelParallel | 0 / 14 | 8 |
| Pulse | 17455015143 ring | 1 | 0 | a470fe | 0:0 → 1:32 | 0.15 | 0.02 | VelPerpendicular | -5 / 10 | 0 |
| flash | 16917609331 4x4/OneShot flipbook | 2 | 0 | a470fe | 0:33.6±1.6 → 1:33.6±1.6 | 0.3 | 0 | VelPerpendicular | -2 / 14 | 0 |
| Ground Marks 2 | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:a470fe 0.46:050200 0.87:0201 | 0:12.8 1:12.8 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 8 | 0 |
| Ground Marks 3 | 17061494025 4x4/OneShot flipbook | 1 | 0 | 0:a470fe 0.46:050200 1:000000 | 0:9.6 1:9.6 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 8 | 0 |
| Shock | 15603804067 burst | 2 | 0 | a470fe | 0:0 → 1:46.71 | 0.2 | 0.23 | VelPerpendicular | -5 / 10 | 0 |
| Black Cresents | 17085222506 4x4/OneShot wind | 5 | 0 | 000000 | 0:0±6.4 → 1:36.8±6.4 | 0.8-1.8 | 0 | VelPerpendicular | 0 / 0.1 | 2 |
| ParticleEmitter | 16335927774 streak | 9 | 0 | a470fe | 0:0.39±0.17 → 1:0 | 0.49-2.5 | 3.89-31.1 | VelParallel | 1 / 15 | 4 |
| Shard | 14271209798 4x4/OneShot flipbook | 7 | 0 | e24cee | 0:0 → 1:0 | 0.07-0.21 | 139.18-417.54 | VelParallel | -3 / 15 | 47.6 |
| Shard | 15008355158 shape | 5 | 0 | a470fe | 0:0 → 1:0 | 0.1-0.19 | 96-192 | VelParallel | -1 / 5 | 2 |

**Shock**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 17317111249 4x4/OneShot flipbook | 8 | 0 | 0:a470fe 0.71:000000 1:000000 | 0:5.1 0.54:25.14 1:34.15 | 0.3-0.4 | 0 | VelParallel | -0.5 / 3.25 | 0 |
| 3 | 17317111249 4x4/OneShot flipbook | 4 | 0 | 0:a470fe 0.71:000000 1:000000 | 0:5.1 0.54:25.14 1:34.15 | 0.3-0.35 | 0 | VelPerpendicular | -0.5 / 3.25 | 0 |
| cresent | 10558510611 crescent | 1 | 0 | a470fe | 0:6.48 0.32:17.89 1:23.48 | 0.3 | 0 | VelPerpendicular | -0.5 / 10 | 0 |
| cresent1 | 10558510611 crescent | 1 | 0 | a470fe | 0:7.3 0.37:16.85 1:25.82 | 0.25 | 0 | VelPerpendicular | -0.5 / 10 | 0 |
| shockwave | 8172249266 burst | 1 | 0 | 0:a470fe 0.56:000000 1:000000 | 0:6.48 0.32:21.65 1:38.96 | 0.3 | 0 | VelPerpendicular | -0.5 / 3 | 0 |
| shockwave1 | 8172249266 burst | 1 | 0 | 0:a470fe 0.56:000000 1:000000 | 0:6.48 0.32:21.65 1:38.78 | 0.3 | 0 | FacingCamera | -0.5 / 3 | 0 |
| 2 | 17317111249 4x4/OneShot flipbook | 5 | 0 | 0:a470fe 0.71:000000 1:000000 | 0:5.1 0.54:25.14 1:34.15 | 0.3-0.4 | 0 | VelPerpendicular | -0.5 / 3.25 | 0 |
| testshock | 17035480360 ring | 1 | 0 | 0:a470fe 0.67:000000 1:000000 | 0:6.48 0.32:21.65 1:38.96 | 0.3 | 0 | VelPerpendicular | -0.5 / 3 | 0 |
| testshock | 17035480360 ring | 1 | 0 | 0:a470fe 0.67:000000 1:000000 | 0:6.48 0.32:21.65 1:38.78 | 0.3 | 0 | FacingCamera | -0.5 / 3 | 0 |

Raw dump: `structure/Violet_Ember_Scatter.txt` (every property).

Back to [[Hits]]
