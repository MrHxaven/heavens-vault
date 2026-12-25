---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - Weapon clash spark: two blades meeting, a guard hit or a metal hit.
> - 5 emitters, 53 particles
> - Watched + read 2026-12-09

# HT-03 Blade Crash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | Weapon clash spark: two blades meeting, a guard hit or a metal hit. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Blade Crash** |
| **Built from** | Part 1x1x1 (Transparency 1), attachment ATM, 5 emitters, a BillboardGui label. |
| **Layers** | 5 emitters, 53 particles per play (EmitCount sum) |
| **Colours** | `ff7839` `ff6f27` `ff862f` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** An orange-gold star of spikes bursts out in 0.03 s, with sparks thrown wide. By 0.2 s only orange spark dots drift outward, gone by ~0.4 s. Orange only.

**Video:** `batch2 kit close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-03 Blade Crash.jpg`

**How it's built**
- **This is the shared kit recipe.** It has `Glow` 6679618752 (size 0 → 7.3, life 0.15–0.2), `Rays` 8700410994 (pop to size 4 at 0.22 and back to 0), `Squares` 9499725747 (4x4 flipbook dots, LightEmission 3, speed 20–60) and `Lines` / `BigLines` 13417032203 (VelocityParallel streaks, speed 10–60).
- One colour family: `ff7839`, `ff862f`, `ff6f27`.
- Size curves are `0 → peak at ~0.2 → 0`. Every piece swells and shrinks, so nothing pops off at full size.

**Worth reusing**
- Kit size curve: start at 0, peak at 20% of life, end at 0. Each spark grows then shrinks, so the burst feels soft even in 0.3 s.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 5 | 53 | Glow, Squares, Rays, Lines, BigLines |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 6679618752 glow | 1 | 0 | ff7839 | 0:0 1:7.33 | 0.15-0.2 | 0 | FacingCamera | 1 / 5 | 0 |
| Squares | 9499725747 4x4/OneShot flipbook | 15 | 0 | ff7839 | 0:0 0.19:0.26±0.17 1:0 | 0.5 | 20-60 | FacingCamera | 3 / 5 | 20 |
| Rays | 8700410994 streak | 7 | 0 | ff6f27 | 0:0 0.22:4±1.5 1:0 | 0.2-0.4 | 0.01 | VelPerpendicular | 0 / 10 | 0 |
| Lines | 13417032203 streak | 15 | 0 | ff7839 | 0:0 0.19:0.49±0.4 1:0 | 0.2-0.4 | 20-45 | VelParallel | 3 / 5 | 15 |
| BigLines | 13417032203 streak | 15 | 0 | ff862f | 0:0 → 1:0 | 0.3 | 10-60 | VelParallel | 0 / 5 | 10 |

Raw dump: `structure/Blade_Crash.txt` (every property).

Back to [[Hits]]
