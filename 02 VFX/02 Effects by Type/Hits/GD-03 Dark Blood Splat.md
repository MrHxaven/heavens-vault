---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A small dark-red blood splash with a trail.
> - 5 emitters, 11 particles
> - Watched + read 2026-12-10

# GD-03 Dark Blood Splat

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A small dark-red blood splash with a trail. |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).Dark Blood Splat` (was `Blood2`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Blood2 (0.35 x 0.35 x 0.35). 4 emitters. |
| **Layers** | 5 emitters, 11 particles per play (EmitCount sum) |
| **Colours** | `480000` `590000` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Refilmed 12-10 in VFX Obsidian (daylight, grey floor) from 7 studs: at ~0.3 s a dark-red splat bursts out and throws a ring of blood drops; from the top it is a round dark-red splash with droplets around it. Gone by ~1 s. (The first film on the black UNSORTED stage showed almost nothing.) **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Dark Blood Splat switched on.jpg`):** While moving: a short dark-red trail streak, then the dark-red splat and droplet ring. Small.

**Video:** `videos/batch57.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0053 angles.jpg`

**How it's built**
- A trail and 4 emitters, `480000`/`590000`, sizes 1.3–2.6.

**Worth reusing**
- Size reference for a blood splash; needs a lit scene to judge.

ChatGPT check: the gallery called it a "debuff / status". It is a blood hit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 5 | 11 | Trail, Blood ×3, splash |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**A0**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | `None` | ? | 0 | 480000 |  | 0.25 | None | FacingCamera | None / 1 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Blood | 14431663347 4x4/OneShot flipbook | 5 | 0 | 480000 | 0:0 1:1.3 | 0.5-0.8 | 0.01 | FacingCamera | 0 / 1 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| splash | 10637699514 4x4/OneShot flipbook | 4 | 0 | 590000 | 0:1.8 1:1.8 | 0.44 | 0.01 | VelPerpendicular | 0 / 1 | 0 |

**HitGround**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Blood | 16510832655 4x4/OneShot flipbook | 1 | 0 | 480000 | 0:0 → 1:2.61 | 0.5-0.8 | 0.01 | VelPerpendicular | 0 / 1 | 0 |
| Blood | 16510842532 4x4/OneShot flipbook | 1 | 0 | 480000 | 0:2.5 1:2.5 | 0.5-0.8 | 0.01 | VelPerpendicular | 0 / 1 | 0 |

Raw dump: `structure/Dark_Blood_Splat.txt` (every property).

Back to [[Hits]]
