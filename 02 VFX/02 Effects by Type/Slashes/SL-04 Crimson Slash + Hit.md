---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A full strike: swing arc, then an impact about 20 studs away.
> - 27 emitters, 158 particles
> - Watched + read 2026-12-09

# SL-04 Crimson Slash + Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A full strike: swing arc, then an impact about 20 studs away. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Full Slashes > **Crimson Slash + Hit** (old name `m4`) |
| **Built from** | Model. `Slash` part (1x1x1) at the origin; the hit `Part` sits 20.5 studs forward with three `Hit` attachments. The Part and its attachment carry EmitDelay 0.35 (the hit layers themselves say 0). |
| **Layers** | 27 emitters, 158 particles per play (EmitCount sum) |
| **Colours** | `fe4040` `ff5555` `ff4e4e` `ff2929` `ff3e3e` `ff5959` `ff3c3c` `ff0000` `ff3d3d` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A red crescent swing, long red speed streaks shooting about 20 studs, then a red splatter impact with star glints, red mist and embers at the hit point. ~0.8 s.

**Video:** `4 m4 (Full).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/4 m4 (Full) shot3.jpg`, `sheets/4 m4 (Full) shot4.jpg`

**How it's built**
- **The swing** is 3 big flat arcs (size ~23):
  - 13805841956, RotSpeed -70;
  - the layered arc 17325373335, RotSpeed 600;
  - 17325340717, LightEmission -5.

  These are the red twins of the Violet Crescent Slash layers: the same textures, recoloured `ff5555`, almost double the size.
- **The hit kit** (on the hit part's first attachment) is the same as Crimson Blade Flare: the Impact dashes, the spiky Impact crown and 2 big flame shards. It adds:
  - `Specs 3` (16725902774): its size curve jumps up and down 5 times, so the dots **twinkle**;
  - `Dots1` from a cylinder surface;
  - `embers` with gravity (Acceleration y -5).
- **Speed lines:** the second Hit attachment uses `SpeedLines` with tiny lifetimes (0.04–0.13 s) and speed 825–1133.
  - **TimeScale 0.7** slows them a little.
  - Each line is on screen for only 1–3 frames, which reads as a whip-crack flash.
- **Sparks:**
  - `Sparks` (17450657969) use speed up to 684 with Drag 15.6, so they pop out and stop.
  - The last attachment fires lightning shards (18601591823) at speed 440–2043 with **Drag 84**: the instant pop-out of jagged bolts.
- **Splatter:** three splash flipbooks (16860219678, 16860461660, 16867567145) at speed 22–370, Brightness 25. Colour goes `ff0000` → `ff3d3d`.

**Worth reusing**
- Huge speed with huge drag gives an instant burst that freezes in place. Use it for hit sparks and lightning chips.
- 0.04 s lifetimes give one-frame speed-line flashes.
- A size curve with several peaks makes something twinkle without a flipbook.

**Recolour:** the swing is `fe4040`/`ff5555`; the hit is a `ff0000` → `ff3d3d` ramp on every layer.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 27 | 158 | ParticleEmitter ×9, slash, Impact ×2, shard ×2, Specs 3, Dots1, embers, SpeedLines ×6, Sparks ×2, Specs ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | fe4040 | 0:23.72 1:23.72 | 0.15-0.4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | ff5555 | 0:23.55 1:23.55 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | ff5555 | 0:23.06 1:23.06 | 0.4 | 0 | VelPerpendicular | -5 / 12 | 0 |

**Part > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Impact | 14953951877 8x8/OneShot impact | 1 | 0 | ff5555 | 0:0 → 1:7.8 | 0.25 | 0 | VelParallel | 1 / 15 | 8 |
| shard | 15413764911 4x4/OneShot flame | 1 | 0 | ff4e4e | 0:0 → 1:19.28 | 0.5 | 32.13 | VelParallel | 1 / 15 | 8 |
| Impact | 16927006068 4x4/OneShot impact | 1 | 0 | ff2929 | 0:0 → 1:13.16 | 0.25 | 0 | VelParallel | 1 / 10 | 8 |
| Specs 3 | 16725902774 dot | 20 | 0 | ff3e3e | 0:0 → 1:0 | 0.2-0.7 | -150-150 | FacingCamera | 1 / 10 | 6 |
| Dots1 | 14111878332 dot | 20 | 0 | ff5959 | 0:0 0.5:1.6±1.6 1:0 | 0.6-1.2 | -50-50 | FacingCamera | 0 / 10 | 3 |
| embers | 9997556038 dot | 20 | 0 | ff5959 | 0:0 0.14:1.31±0.46 1:0 | 0.3-2 | -100-100 | FacingCamera | 1 / 10 | 6 |
| shard | 15413764911 4x4/OneShot flame | 1 | 0 | ff3c3c | 0:0 → 1:21.42 | 0.5 | 35.7 | VelParallel | 0 / 15 | 8 |

**Part > Hit > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 16860219678 4x4/OneShot ink | 8 | 0 | 0:ff0000 1:ff3d3d | 0:0±1.75 → 1:5.26±1.75 | 0.18-0.68 | 40.1-200.5 | FacingCamera | 0 / 25 | 9.16 |
| ParticleEmitter | 16860461660 4x4/OneShot smoke | 5 | 0 | 0:ff0000 1:ff3d3d | 0:0±2.13 → 1:10.63±2.13 | 0.18-0.68 | 32.48-162.4 | FacingCamera | 0 / 9 | 9.16 |
| ParticleEmitter | 6755657357 dot | 7 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.27:1.16±0.51 1:0 | 0.2-0.37 | 114.06-380.2 | VelParallel | 0 / 9 | 11.44 |
| ParticleEmitter | 16867567145 4x4/OneShot ink | 4 | 0 | 0:ff0000 1:ff3d3d | 0:0±2.34 → 1:11.68±2.34 | 0.16-0.58 | 21.84-371.71 | VelParallel | -1.5 / 15 | 10.73 |
| ParticleEmitter | 16879845558 spark | 4 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.3:7.31±0.9 1:0 | 0.2-0.37 | 114.06-380.2 | VelParallel | 0 / 25 | 11.44 |
| ParticleEmitter | 16879845558 spark | 7 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.3:7.31±0.9 1:0 | 0.2-0.37 | 114.06-380.2 | VelParallel | 0 / 9 | 11.44 |
| SpeedLines | 18116056206 spark | 2 | 0 | 0:ff0000 1:ff3d3d | 0:19.92±4.23 1:7.47±1.24 | 0.04-0.06 | 0 | VelParallel | -5 / 25 | 21.46 |
| Sparks | 17450657969 star | 6 | 0 | 0:ff0000 1:ff3d3d | 0:0 → 1:0 | 0.13-0.23 | 113.97-683.82 | VelParallel | 0 / 25 | 15.63 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:9.23±1.96 1:3.46±0.58 | 0.04-0.05 | 825.09 | VelParallel | 1 / 25 | 14.14 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:12.68±2.69 1:4.75±0.79 | 0.04-0.05 | 1133.09 | VelParallel | 0 / 25 | 14.14 |
| SpeedLines | 18116056206 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:9.23±1.96 1:3.46±0.58 | 0.09-0.13 | 825.09 | VelParallel | 0.5 / 25 | 5.79 |
| Specs | 16878181512 dot | 12 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.23:3.2±0.88 1:0 | 0.23-0.84 | 0-296.42 | VelParallel | -5 / 25 | 7.81 |
| SpeedLines | 18465146997 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:9.23±1.96 1:3.46±0.58 | 0.09-0.13 | 825.09 | VelParallel | 0 / 25 | 9.27 |
| Sparks | 17062454177 star | 5 | 0 | 0:ff0000 1:ff3d3d | 0:0 → 1:0 | 0.41-0.61 | 6.41-728.17 | FacingCamera | 1 / 25 | 23.44 |
| Slash | 18118860997 spark | 4 | 0 | 0:ff0000 1:ff3d3d | 0:0 0.2:31.29 1:0 | 0.19-0.35 | 0.01 | VelParallel | 0 / 25 | 10.3 |
| SpeedLines | 18465146997 spark | 3 | 0 | 0:ff0000 1:ff3d3d | 0:9.23±1.96 1:3.46±0.58 | 0.04-0.05 | 825.09 | VelParallel | 1 / 25 | 22.63 |
| ParticleEmitter | 18601591823 2x2/OneShot spark | 12 | 0 | 0:ff0000 1:ff3d3d | 0:0±2.63 → 1:7.88±2.63 | 0.06-0.12 | 440.05-2043.01 | VelParallel | 0.5 / 25 | 83.82 |

Raw dump: `structure/Crimson_Slash_and_Hit.txt` (every property).

## Video







Back to [[Slashes]]
