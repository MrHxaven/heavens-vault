---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A small bright core pulsing with purple and red shockwaves: an overdrive or power-up marker.
> - 9 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-49 Pink Overdrive Pulse

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A small bright core pulsing with purple and red shockwaves: an overdrive or power-up marker. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.FX.FxStorage.Pink Overdrive Pulse` (was `Overdrive`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Overdrive (5 x 5 x 5). 9 emitters. |
| **Layers** | 9 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `9869ff` `ff4649` `ff696b` `4b3eff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A small white-pink star pulses at the centre from ~0.35 s to ~1.4 s from every angle.

**Video:** `videos/batch10.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0241 angles.jpg`

**How it's built**
- 9 looping emitters: six `Shockwaves` alternating purple `9869ff` and red `ff4649`, life 0.15–0.35; `Slashes` life 0–0.09.

**Worth reusing**
- Alternating two colours across copies of one ring for a flickering two-tone pulse.

ChatGPT check: the gallery called it an "explosion". It is a looping pulse.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 0 | Shockwaves ×6, Slashes, Stars ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shockwaves | 107305506451158 ring | ? | 0 | 9869ff | 0:3.29±2.58 → 1:10±1.93 | 0.15-0.35 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Shockwaves | 107305506451158 ring | ? | 0 | ff4649 | 0:3.29±2.58 → 1:10±1.93 | 0.15-0.35 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Shockwaves | 109679345934818 ring | ? | 0 | ff4649 | 0:3.29±2.58 → 1:10±1.93 | 0.15-0.35 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Shockwaves | 109679345934818 ring | ? | 0 | 9869ff | 0:3.29±2.58 → 1:10±1.93 | 0.15-0.35 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Shockwaves | 127913473810299 ring | ? | 0 | ff4649 | 0:3.29±2.58 → 1:10±1.93 | 0.15-0.35 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Shockwaves | 127913473810299 ring | ? | 0 | 9869ff | 0:3.29±2.58 → 1:10±1.93 | 0.15-0.35 | 0.01 | VelPerpendicular | 1 / 15 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Slashes | 140180394283596 texture | ? | 0 | 0:ff696b 0.49:4b3eff 1:ff696b | 0:2±0.69 1:2±0.53 | 0-0.09 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Stars | 89520195831183 4x4/OneShot flipbook | ? | 0 | 0:ff696b 0.49:4b3eff 1:ff696b | 0:0.62±0.69 1:0 | 0.25-0.56 | 90-150 | FacingCamera | 1 / 15 | 25 |
| Stars | 15472703101 4x4/OneShot dot | ? | 0 | 0:ff696b 0.49:4b3eff 1:ff696b | 0:0.62±0.69 1:0 | 0.25-0.56 | 90-150 | FacingCamera | 1 / 15 | 25 |

Raw dump: `structure/Pink_Overdrive_Pulse.txt` (every property).

Back to [[Auras]]
