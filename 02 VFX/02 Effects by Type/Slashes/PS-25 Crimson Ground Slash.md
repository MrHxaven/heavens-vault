---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A red-and-black slash along the ground with grey wind rings. A heavy sword slash or dash cut.
> - 19 emitters, 262 particles
> - Watched + read 2026-12-10

# PS-25 Crimson Ground Slash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A red-and-black slash along the ground with grey wind rings. A heavy sword slash or dash cut. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Crimson Ground Slash` (was `redblackslash`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part (4x1x2, hidden) with one Attachment, 19 emitters. |
| **Layers** | 19 emitters, 262 particles per play (EmitCount sum) |
| **Colours** | `fcf4ff` `ff3c3b` `000000` `ffffff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.4 s a long red slash line with sparks cuts across, with grey wind rings around it. Wind rings linger to ~0.8 s; gone by ~1.2 s.

**Video:** `videos/batch13.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0367 angles.jpg`

**How it's built**
- **Red and black twins:** the 4x4 slash flipbook (18721953503) in red `ff3c3b` at Brightness 10 and in black `000000` at LightEmission 0; `flame` the same (red ×25, black ×50).
- `specs` and `darker specs` at speed -130 to 130, ×50 + ×30: a line of sparks both ways.
- `Wind 1/2/4` crescent rings in near-white `fcf4ff`, life 0.8–1.
- Very short slash layers (life 0.1–0.28).

**Worth reusing**
- Black twin layers (more black than red) make a red slash look dark and heavy.

ChatGPT check: labelled "slash / sword trail". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 19 | 262 | Wind 1, Wind 2, Wind 4 ×3, ParticleEmitter ×8, specs ×2, darker specs ×2, flame ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind 1 | 16673115421 crescent | 1 | 0 | fcf4ff | 0:20.67±3.6 → 1:28.62±3.6 | 0.8-1 | 1.59 | VelPerpendicular | 1 / 1 | 0 |
| Wind 2 | 16673118674 crescent | 3 | 0 | fcf4ff | 0:20.67±3.6 → 1:28.62±3.6 | 0.8-1 | 1.59 | VelPerpendicular | 1 / 1 | 0 |
| Wind 4 | 18406462215 crescent | 2 | 0 | fcf4ff | 0:20.67±3.6 → 1:28.62±3.6 | 0.8-1 | 1.59 | VelPerpendicular | 1 / 1 | 0 |
| Wind 4 | 18418924299 crescent | 4 | 0 | fcf4ff | 0:20.67±3.6 → 1:28.62±3.6 | 0.8-1 | 1.91 | VelPerpendicular | 1 / 1 | 0 |
| Wind 4 | 18418924299 crescent | 4 | 0 | fcf4ff | 0:20.67±3.6 → 1:28.62±3.6 | 0.8-1 | 1.91 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 18721953503 4x4/OneShot flipbook | 1 | 0 | ff3c3b | 0:19.8 1:19.8 | 0.28 | 0.01 | VelPerpendicular | 1 / 10 | 0 |
| ParticleEmitter | 18856727243 4x4/OneShot flipbook | 1 | 0 | ff3c3b | 0:19.8 1:19.8 | 0.28 | 0.01 | VelPerpendicular | 1 / 10 | 0 |
| ParticleEmitter | 18721953503 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:18 1:18 | 0.28 | 0.01 | VelPerpendicular | 0 / 1 | 0 |
| ParticleEmitter | 18858443672 4x4/OneShot flipbook | 1 | 0 | ff3c3b | 0:19.8 1:19.8 | 0.28 | 0.01 | VelPerpendicular | 1 / 10 | 0 |
| ParticleEmitter | 18722166283 8x8/OneShot flipbook | 4 | 0 | ffffff | 0:10 1:15 | 1-1.6 | 20 | FacingCamera | 1 / 1 | 1 |
| ParticleEmitter | 18857210928 4x4/OneShot flipbook | 1 | 0 | ff3c3b | 0:20.7 1:20.7 | 0.5 | 0.02 | VelPerpendicular | 0 / 6 | 0 |
| specs | 18355198739 star | 50 | 0 | ff3c3b | 0:2.71±0.9 → 1:2.71±0.9 | 0.3-0.4 | -130-130 | VelParallel | 1 / 6 | 3.5 |
| specs | 18345172430 streak | 50 | 0 | ff3c3b | 0:2.71±0.9 → 1:0 | 0.3-0.4 | -130-130 | VelParallel | 1 / 6 | 3.5 |
| ParticleEmitter | 18406058438 2x2/OneShot flipbook | 2 | 0 | ff3c3b | 0:13.25 0.4:22.05 1:13.15 | 0.1 | 0.16 | VelParallel | 1 / 10 | 0 |
| ParticleEmitter | 18355381340 4x4/OneShot flipbook | 2 | 0 | ff3c3b | 0:13.25 0.4:22.05 1:13.15 | 0.1 | 0.16 | VelParallel | 1 / 10 | 0 |
| darker specs | 18345172430 streak | 30 | 0 | ff3c3b | 0:2.71±0.9 → 1:0 | 0.3-0.4 | -130-130 | VelParallel | 1 / 6 | 3.5 |
| darker specs | 18355198739 star | 30 | 0 | ff3c3b | 0:2.71±0.9 → 1:2.71±0.9 | 0.3-0.4 | -130-130 | VelParallel | 1 / 6 | 3.5 |
| flame | 18395645523 4x4/OneShot flipbook | 25 | 0 | ff3c3b | 0:4.17 1:4.17 | 0.4-0.7 | -140-140 | VelParallel | 1 / 6 | 3.5 |
| flame | 18395645523 4x4/OneShot flipbook | 50 | 0 | 000000 | 0:3.79 1:3.79 | 0.4-0.7 | -140-140 | VelParallel | 0 / 0 | 3.5 |

Raw dump: `structure/Crimson_Ground_Slash.txt` (every property).

Back to [[Slashes]]
