---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A sphere of orange embers bursting from a parry point.
> - 44 emitters, 332 particles
> - Watched + read 2026-12-10

# PS-42 Ember Parry Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A sphere of orange embers bursting from a parry point. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Ember Parry Burst` (was `PARRY`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part PARRY (1 x 1 x 1). 44 emitters. |
| **Layers** | 44 emitters, 332 particles per play (EmitCount sum) |
| **Colours** | `b52501` `b42400` `b43502` `660b03` `c24100` `ff7525` `ffffff` `ee2800` `ffa080` `ff4000` `9a2400` `c68470` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed close: a round cloud of small orange-red sparks fills a sphere at ~0.6 s with a faint ring, then thins to a few embers by ~1.2 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Ember Parry Burst refilm.jpg`):** Small orange spark sphere around a block; from above a bright orange flash with red spikes, quickly gone.

**Video:** `videos/batch52.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0194 angles.jpg`

**How it's built**
- 44 emitters, mostly unnamed, in burnt orange `b42400`–`b52501`, life 0.1–0.5.
- Stretched flash (17802218212) 5 × 1.6 → 9; small rings (15021737014, 13938110511) at 0.94–2.4.

**Worth reusing**
- Dense dull-orange embers (not yellow) for a parry spark that does not blind.

ChatGPT check: the gallery called it an "explosion". It is a parry hit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 44 | 332 | ParticleEmitter ×44 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATTACHTMENT**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13522089613 4x4/OneShot flipbook | 1 | 0 | b52501 | 0:0 → 1:4.08 | 0.41 | 0.03 | FacingCamera | 1 / 2 | 0 |
| ParticleEmitter | 17802218212 4x4/OneShot flipbook | 2 | 0 | b42400 | 0:1 → 1:9.07±0.93 | 0.25 | 0 | VelPerpendicular | 0.7 / 25 | 0 |
| ParticleEmitter | 15021737014 ring | 5 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:5.63 | 0.1 | 0.02 | VelParallel | 1 / 100 | 0 |
| ParticleEmitter | 13938110511 ring | 5 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:5.63 | 0.1 | 0.02 | VelParallel | 1 / 100 | 0 |
| ParticleEmitter | 96806560443322 glow | 1 | 0 | ff7525 | 0:5 1:5 | 0.46 | 0.04 | FacingCamera | 1 / 5 | 0 |
| ParticleEmitter | 14590086212 sparkle | 2 | 0 | b42400 | 0:3 0.68:0 1:0 | 0.5 | 0 | FacingCamera | 0.7 / 25 | 0 |
| ParticleEmitter | 8196169974 ring | 1 | 0 | ffffff | 0:0 0.25:2.3 1:2.85 | 0.3 | 0 | FacingCamera | 0 / 5 | 0 |
| ParticleEmitter | 7216855914 glow | 35 | 0 | b42400 | 0:0.33±0.33 1:0 | 0.01-0.75 | 5-15 | VelParallel | 0.7 / 25 | 5 |
| ParticleEmitter | 14093540059 2x2/Loop@0 debris | 35 | 0 | b42400 | 0:0.33±0.33 1:0 | 0.01-0.75 | 5-16 | VelParallel | 0.7 / 25 | 5 |
| ParticleEmitter | 17802218212 4x4/OneShot flipbook | 2 | 0 | b42400 | 0:1 → 1:9.07±0.93 | 0.25 | 0 | VelPerpendicular | 0.7 / 25 | 0 |
| ParticleEmitter | 8189326437 burst | 1 | 0 | b42400 | 0:8.19 1:0 | 0.02-0.1 | 0 | FacingCamera | 0.7 / 25 | 0 |
| ParticleEmitter | 14590086212 sparkle | 1 | 0 | b42400 | 0:0 0.1:4.7 1:0 | 0.15 | 0 | FacingCamera | 0.7 / 25 | 0 |
| ParticleEmitter | 13889049714 4x4/OneShot flipbook | 5 | 0 | b42400 | 0:0±0.6 → 1:2.5±0.6 | 0.6-3 | 5-8 | FacingCamera | 0.7 / 25 | 5 |
| ParticleEmitter | 9563725311 shape | 35 | 0 | ee2800 | 0:0.33±0.33 1:0 | 0.01-0.75 | 5-20 | VelParallel | 0 / 100 | 5 |
| ParticleEmitter | 9563725311 shape | 35 | 0 | ee2800 | 0:0.33±0.33 1:0 | 0.01-0.75 | 5-20 | VelParallel | 0 / 100 | 5 |
| ParticleEmitter | 86248454539509 4x4/OneShot flipbook | 35 | 0 | ee2800 | 0:0.33±0.33 1:0 | 0.01-0.75 | 5-20 | VelParallel | 0 / 100 | 5 |
| ParticleEmitter | 14985988624 streak | 1 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:5.63 | 0.1 | 31.09 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 15635861050 4x4/OneShot flipbook | 5 | 0 | 0:ffffff 0.29:ffa080 1:ff4000 | 0:1 → 1:5.88 | 0.5-1.25 | 8 | FacingCamera | 0.7 / 1 | 7.5 |
| ParticleEmitter | 86248454539509 4x4/OneShot flipbook | 8 | 0 | b52501 | 0:0 → 1:0 | 0.65-1.25 | 5-15 | FacingCamera | 1 / 2 | 5 |
| ParticleEmitter | 9563725311 shape | 8 | 0 | b52501 | 0:0 → 1:0 | 0.25-0.65 | 5-15 | FacingCamera | 1 / 2 | 5 |
| ParticleEmitter | 16599022233 4x4/OneShot flipbook | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 0.5-1.25 | 0.27 | VelPerpendicular | 0.5 / 3 | 0 |
| ParticleEmitter | 16599202420 4x4/OneShot flipbook | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 0.2 | 0.27 | VelParallel | 0.5 / 3 | 0 |
| ParticleEmitter | 16599299778 4x4/OneShot flipbook | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 1-1.5 | 0.34 | VelPerpendicular | 0.5 / 3 | 0 |
| ParticleEmitter | 16599022233 4x4/OneShot flipbook | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 0.2-0.4 | 0.27 | VelParallel | 0.5 / 3 | 0 |
| ParticleEmitter | 15021706755 wind | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 0.22-0.7 | 0.6 | VelPerpendicular | 1 / 3 | 0 |
| ParticleEmitter | 15008670938 wind | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 0.22-0.65 | 0.52 | VelPerpendicular | 1 / 2 | 0 |
| ParticleEmitter | 14850804522 ring | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 0.2-1 | 0.1 | VelPerpendicular | 1 / 7 | 0 |
| ParticleEmitter | 15814288909 ring | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 0.58-2.81 | 0.2 | VelPerpendicular | 1 / 2 | 0 |
| ParticleEmitter | 15154476954 ring | 5 | 0 | 0:9a2400 0.52:c68470 1:ffffff | 0:0 → 1:7.19 | 0.34-1.62 | 0.34 | VelPerpendicular | 1 / 2 | 0 |
| ParticleEmitter | 14229268831 burst | 2 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 15017690999 sparkle | 2 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0 | FacingCamera | 0.75 / 100 | 0 |
| ParticleEmitter | 14046537645 4x4/OneShot flipbook | 2 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0.01 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 15134750202 4x4/OneShot flipbook | 2 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 15358602923 4x4/OneShot flipbook | 2 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 14277915348 burst | 5 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0.01 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 14277915348 burst | 5 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 14115237898 ring | 2 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 15017717512 burst | 2 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 15106742733 ring | 2 | 0 | 0:b43502 0.5:660b03 1:c24100 | 0:0 → 1:3.88 | 0.1 | 0 | VelParallel | 0.75 / 100 | 0 |
| ParticleEmitter | 16125610617 4x4/OneShot flare | 2 | 0 | b42400 | 0:2.06 → 1:6.69 | 0.26-0.43 | 0 | FacingCamera | 0.7 / 25 | 0 |
| ParticleEmitter | 13778611432 4x4/OneShot flare | 5 | 0 | b42400 | 0:2.56 → 1:6.63 | 0.43 | 0.03 | FacingCamera | 0.7 / 25 | 0 |
| ParticleEmitter | 9563725311 shape | 10 | 0 | b42400 | 0:1.19 0.29:0.63±0.27 1:0 | 0.5 | 22 | VelParallel | 0.7 / 25 | 10 |
| ParticleEmitter | 9563725311 shape | 20 | 0 | b42400 | 0:1±1 → 1:0 | 0.25 | 20 | VelParallel | 0.7 / 25 | 10 |
| ParticleEmitter | 13522089613 4x4/OneShot flipbook | 1 | 0 | 9e2800 | 0:0 → 1:3.13 | 0.41 | 0.03 | FacingCamera | 0.85 / 5 | 0 |

Raw dump: `structure/Ember_Parry_Burst.txt` (every property).

Back to [[Hits]]
