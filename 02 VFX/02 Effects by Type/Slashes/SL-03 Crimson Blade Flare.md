---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - Weapon tip/edge flare (attach to a blade). Not a full slash.
> - 6 emitters, 24 particles
> - Watched + read 2026-12-09

# SL-03 Crimson Blade Flare

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | Weapon tip/edge flare (attach to a blade). Not a full slash. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Slash [TipOnly] > **Crimson Blade Flare** (old name `SlashTipT`) |
| **Built from** | Part 1.4x7x1.4 (the blade length). The part and its attachment carry EmitDelay 0.35 as attributes; Forge reads EmitDelay per emitter, so this is probably a leftover (unverified). |
| **Layers** | 6 emitters, 24 particles per play (EmitCount sum) |
| **Colours** | `fe4a4a` `ff5555` `ff3c3c` `ff2929` `ff4e4e` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A column of crimson flame shards and a white-pink flare along a 7-stud blade. ~0.6 s.

**Video:** `3 SlashTipT (TipOnly).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/3 SlashTipT (TipOnly) shot2.jpg`, `sheets/3 SlashTipT (TipOnly) shot3.jpg`, `sheets/3 SlashTipT (TipOnly) shot5.jpg`

**How it's built**
- **Two `FLAME SHARDS` layers (10 each) emit from the whole 7-stud part.**
  - Speed is **-100 to 100**, so shards fly both ways along the blade.
  - Drag 8 stops them quickly; life is 0.3–0.8 s.
  - The size curve is the eased 11-key "grow and settle" curve (0 → 7.2).
  - Two Brightness passes, 14 and 8, so some shards read hotter.
- **The attachment holds the same impact kit as Crimson Slash + Hit:**
  - `Impact` (14953951877, 8x8 strike dashes): emits from a **Disc with ShapePartial 0**, which means only the edge. Squash ramps 0 → 5 into a stretched flash.
  - A second `Impact` (16927006068, spiky splash crown), squash 3.
  - Two big single `shard`s (15413764911, size up to 15) at speed 22–25.

**Worth reusing**
- Speed with a negative minimum (-100 to 100) sprays both ways along a part. This is good for blade glints.
- A Disc shape with ShapePartial 0 emits from the ring edge only.

**Recolour:** every layer is a red hex (`fe4a4a`, `ff5555`, `ff2929`, `ff3c3c`, `ff4e4e`).

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 6 | 24 | FLAME SHARDS 2, FLAME SHARDS, Impact ×2, shard ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| FLAME SHARDS 2 | 15413764911 4x4/OneShot flame | 10 | 0 | fe4a4a | 0:0±0.8 → 1:7.2±0.8 | 0.3-0.8 | -100-100 | VelParallel | 0 / 14 | 8 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 10 | 0 | fe4a4a | 0:0±0.8 → 1:7.2±0.8 | 0.3-0.8 | -100-100 | VelParallel | 0 / 8 | 8 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Impact | 14953951877 8x8/OneShot impact | 1 | 0 | ff5555 | 0:0 → 1:5.46 | 0.25 | 0 | VelParallel | 1 / 15 | 8 |
| shard | 15413764911 4x4/OneShot flame | 1 | 0 | ff3c3c | 0:0 → 1:14.99 | 0.5 | 24.99 | VelParallel | 0 / 15 | 8 |
| Impact | 16927006068 4x4/OneShot impact | 1 | 0 | ff2929 | 0:0 → 1:9.21 | 0.25 | 0 | VelParallel | 1 / 10 | 8 |
| shard | 15413764911 4x4/OneShot flame | 1 | 0 | ff4e4e | 0:0 → 1:13.49 | 0.5 | 22.49 | VelParallel | 1 / 15 | 8 |

Raw dump: `structure/Crimson_Blade_Flare.txt` (every property).

## Video









Back to [[Slashes]]
