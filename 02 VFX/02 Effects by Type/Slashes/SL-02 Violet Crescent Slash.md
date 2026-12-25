---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - Basic attack (M1) slash. Slash only.
> - 27 emitters, 72 particles
> - Watched + read 2026-12-09

# SL-02 Violet Crescent Slash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | Basic attack (M1) slash. Slash only. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Slashes [SlashOnly] > **Violet Crescent Slash** (old name `m1`) |
| **Built from** | Model. A zero-size `Slash` part holds the arc attachments; five boxes (1.3x5x2.66) are placed along the arc's path. |
| **Layers** | 27 emitters, 72 particles per play (EmitCount sum) |
| **Colours** | `000000` `a470fe` `030100` `000001` `040100` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A big diagonal crescent. Its dark purple edge flashes white-hot at 0.07 s, purple flame shards burst along the top tip, and dark smoke stays on the arc and fades. ~0.45 s.

**Video:** `2 m1 (SlashOnly).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/2 m1 (SlashOnly) shot2.jpg`, `sheets/2 m1 (SlashOnly) shot3.jpg`

**How it's built**
- **Four arc layers on one point**, each attachment rotated 60° so the arc is diagonal:
  - `slash` (17325340717, purple `a470fe`, size 13.6, LightEmission -1, Brightness 12): the main body.
  - A layered arc 17325373335: purple fading to black, life 0.25, **RotSpeed 600**. This fast-spinning flash makes the white-hot edge.
  - A sharp crescent 17325409764: **LightEmission -10**. A strong negative value keeps the purple deep and saturated, even on bright ground.
  - `slash 6` (15594482786, **black**, 85% transparent, ZOffset -0.1): a dark shadow behind the arc that gives it contrast.
- **Flame shards on the tip.** Three single `FLAME SHARDS` (15413764911) sit on attachments along the top of the arc.
  - Lifetimes are 0.40 / 0.50 / 0.55, so they finish one after another, with no EmitDelay needed.
  - VelocityParallel, speed 8.5, Drag 8, squash 0.8.
  - Colour goes purple → black over life.
- **The lingering arc comes from parts placed along it.** Each of the five boxes, rotated to follow the curve, emits:
  - `SmokeDark` (10180479311, black, 93% transparent, LockedToPart);
  - two kinds of `Specs` (dots 9997556038 and chips 15841621175), purple → black.

  This is how the debris follows the arc's shape.

**Worth reusing**
- A negative LightEmission (-1 to -10) keeps dark colours deep instead of washing out.
- A black copy of the arc behind it, at low opacity, gives the slash contrast.
- Lifetime differences stagger the tip shards for free.
- Small parts placed along the path emit the debris along the arc.

**Recolour:** every colour layer uses `a470fe` (or a ramp from it to black). Swap that one hex.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 27 | 72 | slash 6, ParticleEmitter ×2, FLAME SHARDS ×3, slash, SmokeDark ×5, Specs ×15 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| slash 6 | 15594482786 4x4/OneShot slash | 1 | 0 | 000000 | 0:11.9 1:11.9 | 0.65 | 0 | VelPerpendicular | -1 / 5 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | 0:a470fe 0.43:a470fe 1:000000 | 0:11.9 1:11.9 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| ParticleEmitter | 17325409764 crescent | 1 | 0 | a470fe | 0:11.9 1:11.9 | 0.25 | 0 | VelPerpendicular | -10 / 7 | 0 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.55 | 8.5 | VelParallel | 0 / 15 | 8 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | a470fe | 0:13.6 1:13.6 | 0.4 | 0 | VelPerpendicular | -1 / 12 | 0 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.5 | 8.5 | VelParallel | 0 / 15 | 8 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.4 | 8.5 | VelParallel | 0 / 15 | 8 |

**Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |

Raw dump: `structure/Violet_Crescent_Slash.txt` (every property).

## Video







Back to [[Slashes]]
