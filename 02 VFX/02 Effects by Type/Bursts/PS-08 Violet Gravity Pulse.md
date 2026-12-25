---
tags: [vfx, effect, burst, studied]
---
> [!tldr] TL;DR
> - A purple pulse on the caster: ring burst with streaks and soft wisps. Cast or push start.
> - 13 emitters, 41 particles
> - Watched + read 2026-12-10

# PS-08 Violet Gravity Pulse

Deep study · Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Burst |
| **Use** | A purple pulse on the caster: ring burst with streaks and soft wisps. Cast or push start. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.GravityPushVFX.Violet Gravity Pulse` (was `CasterFX`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part (0.5 stud) with one Attachment (12 layers) and 1 root layer. 13 emitters. |
| **Layers** | 13 emitters, 41 particles per play (EmitCount sum) |
| **Colours** | `5930ff` `ffffff` `6e35ff` `6739ff` `6435ff` `7d31ff` `6332f8` `6b3aff` `5219ff` `8758ff` `6c2afb` `5a31ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A purple ring burst with streaks and wisps, ~0.7 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Gravity Pulse refilm.jpg`):** Small violet ring, then violet sparks gathering into a cluster.

**Video:** `videos/batch04.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0278 angles.jpg`

**How it's built**
- All purple `5930ff`–`8758ff`.
- 8x8 flipbooks for the pulse (11447021694, 14261754295, 12602224662), a 4x4 shockwave (12844593455), a `PulsingFX` flipbook at Brightness 25.
- `Specs 2` at speed 40–56 for the streaks.
- A `RainbowFlareFX` (12105193694) in white for a lens shine.
- Fractional counts (0.5, 1.5, 2.5, 3.5): Forge scaling.

**Worth reusing**
- A cast pulse: two or three ring flipbooks + fast specs + one white flare.

ChatGPT check: labelled "projectile". Wrong: a cast pulse.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 13 | 41 | Specs 2 ×2, RainbowFlareFX, shockwave12, PulsingFX, Glow1, ParticleEmitter ×5, Rays, Glow |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs 2 | 8693786705 dot | 15 | 0 | 5930ff | 0:0 0.5:2.5 1:0 | 0.5-1 | 40-56 | FacingCamera | 1 / 5 | 3 |
| RainbowFlareFX | 12105193694 ring | 3.5 | 0 | ffffff | 0:24 1:24 | 1 | 0.8 | FacingCamera | 0 / 5 | 0 |
| Specs 2 | 11381731904 4x4/OneShot unknown | 5 | 0 | 6e35ff | 0:0 0.5:2 1:0 | 0.5-1 | 40 | FacingCamera | 1 / 5 | 3 |
| shockwave12 | 12844593455 4x4/OneShot flipbook | 1.5 | 0 | 6739ff | 0:16 1:27.5 | 0.5-1 | 0.08 | FacingCamera | 1 / 10 | 0 |
| PulsingFX | 12906276200 4x4/OneShot flipbook | 0.5 | 0 | 6435ff | 0:16 1:16 | 0.5 | 0.8 | FacingCamera | 1 / 25 | 5 |
| Glow1 | 10527344199 ring | 2.5 | 0 | 7d31ff | 0:3.5 1:10 | 0.5 | 0.01 | FacingCamera | 0 / 15 | 0 |
| ParticleEmitter | 11447021694 8x8/OneShot flipbook | 2.5 | 0 | 6332f8 | 0:24 1:24 | 1 | 0.8 | FacingCamera | 0 / 2 | 2 |
| ParticleEmitter | 11447021694 8x8/OneShot flipbook | 0.5 | 0 | 0:6b3aff 0.49:5219ff 1:8758ff | 0:20.5 1:29.5 | 1 | 0.8 | FacingCamera | 1 / 10 | 5 |
| ParticleEmitter | 14261754295 8x8/OneShot flipbook | 0.5 | 0 | 6c2afb | 0:10.4 1:10.4 | 0.6 | 0 | FacingCamera | 1 / 10 | 0 |
| ParticleEmitter | 12602224662 8x8/OneShot flipbook | 1.5 | 0 | 5a31ff | 0:7.5 1:21 | 1 | 0 | FacingCamera | 1 / 5 | 1 |
| ParticleEmitter | 13802469635 spark | 5 | 0 | 7b39ff | 0:0 1:3.2 | 0.5 | 24-32 | VelParallel | 1 / 15 | 0 |
| Rays | 1084999891 rays | 0 | 0 | 542bd1 | 0:6 1:28.5 | 1 | 0.8 | FacingCamera | 1 / 1 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 5076152048 glow | 3.5 | 0 | 2e1773 | 0:29.6 1:29.6 | 0.55-1 | 0.08 | FacingCamera | 1 / 5 | 0 |

Raw dump: `structure/Violet_Gravity_Pulse.txt` (every property).

Back to [[Bursts]]
