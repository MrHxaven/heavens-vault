---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A red burst with a wide shockwave ring and dark smoke. Owner: "Decent hit effect … really only good for studying."
> - 16 emitters, 143 particles
> - Watched + read 2026-12-10

# PS-57 Red Cast Shockwave

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A red burst with a wide shockwave ring and dark smoke. Owner: "Decent hit effect … really only good for studying." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Red Cast Shockwave` (was `casted`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part casted (1 x 1 x 1). 16 emitters. |
| **Layers** | 16 emitters, 143 particles per play (EmitCount sum) |
| **Colours** | `000000` `ffffff` `ff5825` `ff2c19` `ff2a02` `130300` `ff2a00` `ffa962` `ff300b` `320501` `ff5930` `ff3714` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.4 s a dark red burst with a thin white ring expanding wide and speed lines in the top view; by ~0.8 s dark smoke rises and lingers to ~1.6 s.

**Video:** `videos/batch56.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0360 angles.jpg`

**How it's built**
- `fire outline` 8x8 **black**, `shockwave` white 30 → 37, `shards` 30 at 300–800 speed, `back` 4x4 at 200–600.
- All LightEmission 0 except `back` and `Shockwave0`.

**Worth reusing**
- Study: a black outline flipbook behind a coloured burst.

ChatGPT check: the gallery called it a "wind-up flash". It is a hit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 16 | 143 | fire outline, shockwave, Flash, shards, Flare2, back, Shockwave0, wind, Spec1, Shockwave2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| fire outline | 13410359900 8x8/OneShot flipbook | 5 | 0 | 000000 | 0:5±10 → 1:20±10 | 0.6-1 | 10 | FacingCamera | 0 / 4 | 2 |
| Spec1 | 15887200134 2x2/Loop@0 dots | 15 | 0 | 0:ffa962 0.1:ff300b 1:320501 | 0:2±0.2 → 1:0±0.2 | 0.2-0.4 | 200-400 | FacingCamera | 0 / 8 | 2 |
| Shockwave2 | 16074687112 ring | 13 | 0 | ff5930 | 0:0±11.12 → 1:44.48±11.12 | 0.25-0.5 | 0.07 | VelPerpendicular | 0 / 5 | 0 |
| Shockwave1 | 13712007548 burst | 5 | 0 | 0:ff3714 0.42:060100 1:000000 | 0:10±20 → 1:50±20 | 0.25-0.75 | 0.05 | VelPerpendicular | 0 / 10 | 0 |
| ShWave1 | 16074687112 ring | 4 | 0 | 0:ffa200 0.51:ff441b 0.74:0e04 | 0:0±15 → 1:44±15 | 0.25-0.5 | 0.07 | VelPerpendicular | 0 / 5 | 0 |
| Smoke2 | 13712007292 4x4/Loop@5-10 flipbook | 15 | 0 | 0:ffbe9d 0.05:fd2f0b 0.13:7d18 | 0:10±20 → 1:50±20 | 1-2 | 0-25 | FacingCamera | 0 / 3 | 0 |
| Smoke1 | 13712007292 4x4/Loop@5-10 flipbook | 15 | 0 | 0:ffbe9d 0.06:fd6601 0.13:7d18 | 0:0±4.59 → 1:22.97±4.59 | 1-2 | 10-20 | FacingCamera | 0 / 3 | 0 |
| Flare | 13909361910 smoke | 5 | 0 | ff4010 | 0:44.29±1.77 → 1:44.29±1.77 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| Glow | 13712004045 glow | 1 | 0 | ff4010 | 0:48.07±1.92 → 1:48.07±1.92 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| shockwave | 535593642 ring | 2 | 0 | ffffff | 0:30±30 → 1:50±30 | 0.5-0.6 | 0.01 | VelPerpendicular | 0 / 10 | 0 |
| Flash | 15292526242 sparkle | 5 | 0 | ff5825 | 0:3±10 → 1:50±10 | 0.08-0.18 | 0.01 | VelParallel | 0 / 10 | 0 |
| shards | 10423008793 streak | 30 | 0 | 0:ff2c19 0.68:ff2a02 0.82:1303 | 0:0 0.1:2.87±2 1:0 | 0.35-0.5 | 300-800 | VelParallel | 0 / 100 | 14 |
| Flare2 | 10598374841 flare | 1 | 0 | ffffff | 0:0 0.3:38.03 1:50.7 | 0.1 | 0.01 | FacingCamera | 0 / 5 | 0 |
| back | 99447768356616 4x4/OneShot flipbook | 9 | 0 | ff2a00 | 0:5 1:5 | 0.06-0.45 | 200-600 | VelParallel | 1 / 25 | 15 |
| Shockwave0 | 10529371971 ring | 3 | 0 | ffffff | 0:3±10 → 1:50±10 | 0.2 | 0.02 | FacingCamera | 1 / 0.1 | 0 |
| wind | 14674845469 burst | 15 | 0 | ffffff | 0:29±20 → 1:100±20 | 0.25-1.2 | 0 | VelPerpendicular | 0 / 1 | 0 |

Raw dump: `structure/Red_Cast_Shockwave.txt` (every property).

Back to [[Hits]]
