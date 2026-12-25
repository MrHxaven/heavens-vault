---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A long horizontal line of blue and orange sparks and prisms: a straight cut or beam-line hit.
> - 121 emitters, 1572 particles
> - Watched + read 2026-12-10

# PS-45 Blue Orange Line Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A long horizontal line of blue and orange sparks and prisms: a straight cut or beam-line hit. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Blue Orange Line Burst` (was `SlashParticles`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part SlashParticles (5.1 x 5.1 x 5.1). 121 emitters. |
| **Layers** | 121 emitters, 1572 particles per play (EmitCount sum) |
| **Colours** | `353fff` `ff951c` `4a53ff` `4f49ff` `ff6011` `ff670f` `9040ff` `7a62ff` `7b2eff` `000000` `45576a` `4852db` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.5 s a long flat line of white-blue light with orange and blue sparks stretches across; side view shows it as a narrow vertical spray. Fades by ~1.5 s.

**Video:** `videos/batch09.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0210 angles.jpg`

**How it's built**
- 121 emitters along a line, blue `353fff` and orange `ff951c` pairs (`ParticleEmitter` ×16 blue, ×6 orange; `Prisms` ×2 each).
- `Lines` stretched 3 × 2.5 → 5; `Smoke2` 4x4 ×3.

**Worth reusing**
- Complementary blue/orange pairs on one line read clearly at a distance.

ChatGPT check: the gallery called it a "beam / laser". Close: a line burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 121 | 1572 | ParticleEmitter ×37, Prisms ×4, Lines ×4, Smoke2 ×6, Squashed ×4, BgLines ×2, Line ×2, Shards ×2, Shards2 ×2, RealFlame ×2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 8242018934 dot | 20 | 0 | 353fff | 0:1.26 0.6:0.6 1:0 | 0.68-0.9 | 12-40 | FacingCamera | 0 / 0 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | 353fff | 0:1.26 0.6:0.6 1:0 | 0.68-0.9 | 12-40 | FacingCamera | 1 / 10 | 5 |
| ParticleEmitter | 8030734851 streak | 20 | 0 | 353fff | 0:1.26 0.6:0.6 1:0 | 0.4-0.68 | 20-65 | VelParallel | 0 / 0 | 5 |
| ParticleEmitter | 8030734851 streak | 30 | 0 | 353fff | 0:4.92 0.6:4.15 1:0 | 0.2-0.5 | 0-52 | VelParallel | 0 / 0 | 5 |
| ParticleEmitter | 8030734851 streak | 20 | 0 | 353fff | 0:1.26 0.6:0.6 1:0 | 0.4-0.68 | 20-65 | VelParallel | 1 / 10 | 5 |
| ParticleEmitter | 8030734851 streak | 30 | 0 | 353fff | 0:2.84 0.6:1.2 1:0 | 0.2-0.5 | 0-45 | VelParallel | 0.5 / 1.73 | 5 |
| ParticleEmitter | 8030734851 streak | 40 | 0 | 353fff | 0:2.84 1:2.02 | 0.3 | 0-20 | VelParallel | 0.5 / 1.38 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | 353fff | 0:0.44 0.6:0.33 1:0 | 0.5-0.8 | 12-40 | FacingCamera | 1 / 10 | 5 |
| ParticleEmitter | 8030734851 streak | 20 | 0 | 353fff | 0:1.26 0.6:0.6 1:0 | 0.4-0.68 | 20-65 | VelParallel | 0 / 0 | 5 |
| ParticleEmitter | 8030734851 streak | 30 | 0 | 353fff | 0:4.92 0.6:4.15 1:0 | 0.2-0.5 | 0-52 | VelParallel | 0 / 0 | 5 |
| ParticleEmitter | 8030734851 streak | 20 | 0 | 353fff | 0:1.26 0.6:0.6 1:0 | 0.4-0.68 | 20-65 | VelParallel | 1 / 10 | 5 |
| ParticleEmitter | 8030734851 streak | 30 | 0 | 353fff | 0:2.84 0.6:1.2 1:0 | 0.2-0.5 | 0-45 | VelParallel | 0.5 / 1.73 | 5 |
| ParticleEmitter | 8030734851 streak | 40 | 0 | 353fff | 0:2.84 1:2.02 | 0.3 | 0-20 | VelParallel | 0.5 / 1.38 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | 353fff | 0:0.44 0.6:0.33 1:0 | 0.5-0.8 | 12-40 | FacingCamera | 1 / 10 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | 353fff | 0:1.26 0.6:0.6 1:0 | 0.68-0.9 | 12-40 | FacingCamera | 0 / 0 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | 353fff | 0:1.26 0.6:0.6 1:0 | 0.68-0.9 | 12-40 | FacingCamera | 1 / 10 | 5 |
| Prisms | 13455955840 sparkle | 5 | 0 | ff951c | 0:1.4±0.2 → 1:0±0.2 | 0.7-1 | 25-35 | VelParallel | 0.3 / 5 | 5 |
| Lines | 8489296565 streak | 1 | 0 | 353fff | 0:3±2.5 → 1:10±2.5 | 0.7-1 | 27 | VelParallel | 1 / 7 | 5 |
| Prisms | 13455955840 sparkle | 5 | 0 | 353fff | 0:1.4±0.2 → 1:0±0.2 | 0.7-1 | 25-30 | VelParallel | 0 / 15 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | ff951c | 0:1.26 0.6:0.6 1:0 | 0.68-0.9 | 12-40 | FacingCamera | 0 / 0 | 5 |
| Smoke2 | 13464811688 4x4/OneShot flipbook | 1 | 0 | 353fff | 0:2 → 1:7.5 | 0.7-1 | 25-35 | FacingCamera | 0.5 / 5 | 5 |
| Squashed | 13085290240 4x4/OneShot flipbook | 5 | 0 | 353fff | 0:3 → 1:7 | 0.6-0.9 | 27 | VelParallel | 1 / 1 | 5 |
| Squashed | 13085290240 4x4/OneShot flipbook | 5 | 0 | ff951c | 0:3 → 1:7 | 0.6-0.9 | 27 | VelParallel | 1 / 1 | 5 |
| Smoke2 | 13464811688 4x4/OneShot flipbook | 1 | 0 | ff951c | 0:5 → 1:23 | 1 | 45-60 | FacingCamera | 1 / 1 | 6 |
| Lines | 8489296565 streak | 1 | 0 | 353fff | 0:3±2.5 → 1:10±2.5 | 0.7-1 | 27 | VelParallel | 1 / 7 | 5 |
| Prisms | 13455955840 sparkle | 5 | 0 | 353fff | 0:1.4±0.2 → 1:0±0.2 | 0.7-1 | 25-35 | VelParallel | 0.3 / 5 | 5 |
| ParticleEmitter | 8030734851 streak | 30 | 0 | ff951c | 0:2.84 0.6:1.2 1:0 | 0.2-0.5 | 0-45 | VelParallel | 0.5 / 1.73 | 5 |
| Smoke2 | 13464811688 4x4/OneShot flipbook | 1 | 0 | 353fff | 0:2 → 1:7.5 | 0.7-1 | 25-35 | FacingCamera | 0.5 / 5 | 5 |
| Squashed | 13085290240 4x4/OneShot flipbook | 5 | 0 | 353fff | 0:3 → 1:7 | 0.6-0.9 | 27 | VelParallel | 1 / 1 | 5 |
| Lines | 8489296565 streak | 1 | 0 | ff951c | 0:3±2.5 → 1:10±2.5 | 0.7-1 | 27 | VelParallel | 1 / 7 | 5 |
| BgLines | 8517750479 streak | 1 | 0 | 353fff | 0:35 → 1:0 | 1.5 | -175-175 | VelParallel | 0.8 / 5 | 8 |
| Line | 8517750479 streak | 1 | 0 | 353fff | 0:20 → 1:0 | 1.5 | -175-175 | VelParallel | 1 / 1 | 8 |
| ParticleEmitter | 8030734851 streak | 20 | 0 | ff951c | 0:1.26 0.6:0.6 1:0 | 0.4-0.68 | 20-65 | VelParallel | 0 / 0 | 5 |
| ParticleEmitter | 8030734851 streak | 20 | 0 | ff951c | 0:1.26 0.6:0.6 1:0 | 0.4-0.68 | 20-65 | VelParallel | 1 / 10 | 5 |
| Smoke2 | 13464811688 4x4/OneShot flipbook | 1 | 0 | ff951c | 0:2 → 1:7.5 | 0.7-1 | 25-35 | FacingCamera | 0.5 / 5 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | ff951c | 0:0.44 0.6:0.33 1:0 | 0.5-0.8 | 12-40 | FacingCamera | 1 / 10 | 5 |
| Prisms | 13455955840 sparkle | 5 | 0 | ff951c | 0:1.4±0.2 → 1:0±0.2 | 0.7-1 | 25-30 | VelParallel | 0 / 15 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | ff951c | 0:0.44 0.6:0.33 1:0 | 0.5-0.8 | 12-40 | FacingCamera | 1 / 10 | 5 |
| ParticleEmitter | 8030734851 streak | 20 | 0 | ff951c | 0:1.26 0.6:0.6 1:0 | 0.4-0.68 | 20-65 | VelParallel | 1 / 10 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | ff951c | 0:1.26 0.6:0.6 1:0 | 0.68-0.9 | 12-40 | FacingCamera | 0 / 0 | 5 |
| ParticleEmitter | 8030734851 streak | 20 | 0 | ff951c | 0:1.26 0.6:0.6 1:0 | 0.4-0.68 | 20-65 | VelParallel | 0 / 0 | 5 |
| Squashed | 13085290240 4x4/OneShot flipbook | 5 | 0 | ff951c | 0:3 → 1:7 | 0.6-0.9 | 27 | VelParallel | 1 / 1 | 5 |
| Shards | 13380372076 4x4/OneShot flipbook | 12 | 0 | 353fff | 0:10±2 → 1:0±2 | 1 | 100-150 | FacingCamera | 1 / 3 | 7 |
| Shards2 | 13380372076 4x4/OneShot flipbook | 12 | 0 | 353fff | 0:13±2 → 1:0±2 | 1 | 1-150 | FacingCamera | 1 / 8 | 7 |
| Smoke2 | 13464811688 4x4/OneShot flipbook | 1 | 0 | 353fff | 0:5 → 1:23 | 1 | 45-60 | FacingCamera | 1 / 1 | 6 |
| ParticleEmitter | 8030734851 streak | 30 | 0 | ff951c | 0:4.92 0.6:4.15 1:0 | 0.2-0.5 | 0-52 | VelParallel | 0 / 0 | 5 |
| Smoke2 | 13464811688 4x4/OneShot flipbook | 1 | 0 | ff951c | 0:2 → 1:7.5 | 0.7-1 | 25-35 | FacingCamera | 0.5 / 5 | 5 |
| BgLines | 8517750479 streak | 1 | 0 | ff951c | 0:35 → 1:0 | 1.5 | -175-175 | VelParallel | 0.8 / 5 | 8 |
| ParticleEmitter | 8030734851 streak | 40 | 0 | ff951c | 0:2.84 1:2.02 | 0.3 | 0-20 | VelParallel | 0.5 / 1.38 | 5 |
| Shards | 13380372076 4x4/OneShot flipbook | 12 | 0 | ff951c | 0:10±2 → 1:0±2 | 1 | 1-150 | FacingCamera | 1 / 3 | 7 |
| Shards2 | 13380372076 4x4/OneShot flipbook | 12 | 0 | ff951c | 0:13±2 → 1:0±2 | 1 | 1-150 | FacingCamera | 1 / 8 | 7 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | ff951c | 0:1.26 0.6:0.6 1:0 | 0.68-0.9 | 12-40 | FacingCamera | 1 / 10 | 5 |
| ParticleEmitter | 8030734851 streak | 30 | 0 | ff951c | 0:2.84 0.6:1.2 1:0 | 0.2-0.5 | 0-45 | VelParallel | 0.5 / 1.73 | 5 |
| ParticleEmitter | 8030734851 streak | 40 | 0 | ff951c | 0:2.84 1:2.02 | 0.3 | 0-20 | VelParallel | 0.5 / 1.38 | 5 |
| ParticleEmitter | 8242018934 dot | 20 | 0 | ff951c | 0:1.26 0.6:0.6 1:0 | 0.68-0.9 | 12-40 | FacingCamera | 1 / 10 | 5 |
| ParticleEmitter | 8030734851 streak | 30 | 0 | ff951c | 0:4.92 0.6:4.15 1:0 | 0.2-0.5 | 0-52 | VelParallel | 0 / 0 | 5 |
| Line | 8517750479 streak | 1 | 0 | ff951c | 0:20 → 1:0 | 1.5 | -175-175 | VelParallel | 1 / 1 | 8 |
| Lines | 8489296565 streak | 1 | 0 | ff951c | 0:3±2.5 → 1:10±2.5 | 0.7-1 | 27 | VelParallel | 1 / 7 | 5 |
| ParticleEmitter | 8030734851 streak | 100 | 0 | 4a53ff | 0:2.84 0.6:1.2 1:0 | 2.5 | 0-100 | VelParallel | 0.5 / 1.73 | 5 |
| RealFlame | 17077939650 4x4/OneShot flipbook | 2 | 0 | 0:4f49ff 0.49:4f49ff 1:4f49ff | 0:7.5 0.48:7.31±2.69 1:7.5 | 1-2 | -100-100 | VelParallel | 1 / 5 | 5 |
| RealFlame | 17077939650 4x4/OneShot flipbook | 2 | 0 | ff6011 | 0:7.5 0.48:7.31±2.69 1:7.5 | 1-2 | -100-100 | VelParallel | 1 / 5 | 5 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.5-1 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.2-0.3 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.5-1 | 1-100 | FacingCamera | 0 / 4 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.2-0.3 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.6-1.3 | 1-100 | FacingCamera | 0 / 6 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.6-1.2 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 4 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 6 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | ff670f | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.5-1 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.2-0.3 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.5-1 | 1-100 | FacingCamera | 0 / 4 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.2-0.3 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.6-1.3 | 1-100 | FacingCamera | 0 / 6 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.6-1.2 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 4 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 6 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 9040ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.5-1 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.2-0.3 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.5-1 | 1-100 | FacingCamera | 0 / 4 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.2-0.3 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.6-1.3 | 1-100 | FacingCamera | 0 / 6 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.6-1.2 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 4 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 6 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 0 / 5 | 8 |
| Spec1 | 16878181512 dot | 5 | 0 | 7a62ff | 0:1.5±0.41 → 1:0 | 0.5-0.75 | 1-100 | FacingCamera | 1 / 15 | 8 |
| Flame | 18198549229 4x4/OneShot flipbook | 10 | 0 | 0:7b2eff 0.5:000000 1:7b2eff | 0:0 → 1:15 | 0.5-1 | 1-250 | FacingCamera | 0 / 1.66 | 10 |
| Flame | 18198549229 4x4/OneShot flipbook | 10 | 0 | 45576a | 0:0 → 1:15 | 0.5-1 | 1-250 | FacingCamera | 0 / 1.66 | 10 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| E2 | 18600375096 4x4/OneShot flipbook | 5 | 0 | 4852db | 0:5 → 1:5 | 1 | -100-100 | FacingCamera | 1 / 5 | 5 |
| E3 | 18600375096 4x4/OneShot flipbook | 5 | 0 | db5c12 | 0:5 → 1:5 | 1 | -100-100 | FacingCamera | 1 / 5 | 5 |
| Flame | 18369800560 4x4/OneShot flipbook | 50 | 0 | 2b40ff | 0:0 → 1:5 | 1.3-1.7 | -100-100 | FacingCamera | 1 / 1 | 7 |
| Flame | 18369800560 4x4/OneShot flipbook | 50 | 0 | ff5917 | 0:0 → 1:5 | 1.3-1.7 | -100-100 | FacingCamera | 1 / 1 | 7 |
| ParticleEmitter | 17732225977 4x4/OneShot flipbook | 5 | 0 | 6b6bff | 0:0±15 → 1:10±15 | 0.3-0.7 | 0 | FacingCamera | 0 / 5 | 0 |
| ParticleEmitter | 17732225977 4x4/OneShot flipbook | 5 | 0 | 6b6bff | 0:0±15 → 1:10±15 | 0.2 | 0 | FacingCamera | 0 / 5 | 0 |
| ParticleEmitter | 17732225977 4x4/OneShot flipbook | 5 | 0 | ff6810 | 0:0±15 → 1:10±15 | 0.3-0.7 | 0 | FacingCamera | 0 / 5 | 0 |
| ParticleEmitter | 17732225977 4x4/OneShot flipbook | 5 | 0 | ff6810 | 0:0±15 → 1:10±15 | 0.2 | 0 | FacingCamera | 0 / 5 | 0 |
| FlameFX | 14933985610 4x4/OneShot flipbook | 15 | 0 | 3a47ff | 0:0 → 1:1.9 | 1-2 | 1-100 | FacingCamera | 0.2 / 12 | 5 |
| FlameFX | 11845281419 4x4/OneShot flipbook | 15 | 0 | 3a47ff | 0:0±0.46 → 1:3.24±0.46 | 1-2 | 1-100 | FacingCamera | 1 / 10 | 5 |
| OrientForward | 17834796043 4x4/OneShot flipbook | 25 | 0 | 0:4f49ff 0.43:ffb53d 1:4f49ff | 0:0 → 1:5 | 0.5-1 | 1-250 | VelParallel | 0 / 2.13 | 5 |
| OrientForward | 17834796043 4x4/OneShot flipbook | 25 | 0 | 4f49ff | 0:0 → 1:5 | 0.5-1 | 1-250 | VelParallel | 0 / 2.13 | 5 |
| E1 | 13997926164 4x4/OneShot flame | 13 | 0 | 533bdb | 0:1 1:1 | 0.25-0.33 | 1-150 | VelParallel | 0 / 8 | 6.76 |
| E1 | 13997926164 4x4/OneShot flame | 13 | 0 | 533bdb | 0:1 1:1 | 0.25-0.33 | 1-150 | VelParallel | 0 / 8 | 6.76 |
| E2 | 18600375096 4x4/OneShot flipbook | 25 | 0 | 533bdb | 0:2.95 → 1:0 | 1 | 1-150 | FacingCamera | 1 / 5 | 5 |
| E2 | 18600375096 4x4/OneShot flipbook | 25 | 0 | 533bdb | 0:2.95 → 1:0 | 1 | 1-150 | FacingCamera | 1 / 50 | 5 |
| E2 | 18600375096 4x4/OneShot flipbook | 1 | 0 | 533bdb | 0:8.52 1:0 | 0.16 | 1-150 | FacingCamera | 1 / 4 | 5 |
| E2 | 18600375096 4x4/OneShot flipbook | 1 | 0 | 533bdb | 0:8.52 1:0 | 0.16 | 1-150 | FacingCamera | 1 / 4 | 5 |
| E3 | 18252909156 dot | 35 | 0 | 533bdb | 0:0.56±0.56 1:0 | 0.57-0.89 | 1-150 | FacingCamera | 0 / 6 | 5 |
| E3 | 18252909156 dot | 35 | 0 | 533bdb | 0:0.56±0.56 1:0 | 0.57-0.89 | 1-150 | FacingCamera | 0 / 6 | 5 |
| E4 | 12189101933 glow | 4 | 0 | 533bdb | 0:0.38±0.38 1:5.3 | 0.45 | 1-150 | FacingCamera | 1 / 2 | 5 |
| E4 | 12189101933 glow | 4 | 0 | 533bdb | 0:0.38±0.38 1:5.3 | 0.45 | 1-150 | FacingCamera | 1 / 2 | 5 |

Raw dump: `structure/Blue_Orange_Line_Burst.txt` (every property).

Back to [[Slashes]]
