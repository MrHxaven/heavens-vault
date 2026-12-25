---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A big red diagonal slash.
> - 55 emitters, 1075 particles
> - Watched + read 2026-12-10

# GD-59 Red Diagonal Big Slash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A big red diagonal slash. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.bigslash.Red Diagonal Big Slash` (was `Part #2`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Part (4 x 1 x 2). 55 emitters. |
| **Layers** | 55 emitters, 1075 particles per play (EmitCount sum) |
| **Colours** | `ff0000` `ff5b1a` `ff2929` `000000` `ff4040` `ff631a` `ff2626` `6d4747` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.55 s a red diagonal slash with black shards; fades by ~1.6 s.

**Video:** `videos/batch45.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0395 angles.jpg`

**How it's built**
- 55 emitters at EmitDelay 0.3.

**Worth reusing**
- A big slash.

ChatGPT check: the gallery called it "smoke". A slash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.30 | 55 | 1075 | Slash2, ParticleEmitter ×41, Flare1, SpecFlare ×9, Smoke1 ×3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**SlashMark**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Slash2 | 8030734851 streak | 40 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 1-2 | 0-300 | VelParallel | 0.5 / 10 | 10 |
| Flare1 | 10598374841 flare | 2 | 0.3 | ff631a | 0:75 0.7:75 1:0 | 0.08 | 0.07 | FacingCamera | 1 / 10 | 0 |

**SlashMark > SlashFlash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2929 | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2929 | 0:13.3 1:10.59 | 0.11 | -425.47-425.47 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2929 | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 14960943986 flare | 5 | 0.3 | ff2929 | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | -1 / 10 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 000000 | 0:13.3 1:10.59 | 0.11 | -425.47-425.47 | VelParallel | 0 / 0 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2929 | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | -2 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2929 | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | -2 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2929 | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff4040 | 0:40 → 1:8.74±8.74 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2929 | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2929 | 0:0 → 1:0 | 0.11 | -720-720 | VelParallel | -2 / 8 | 20 |

**SlashCut Upper**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:9.31 1:7.41 | 1 | -297.83-297.83 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:28 → 1:6.12±6.12 | 0.31-0.66 | -504-504 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:0 → 1:0 | 0.31-0.6 | -504-504 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 16156625487 shape | 10 | 0.3 | 000000 | 0:2.6±2.6 1:0 | 0.3-1.6 | 364 | FacingCamera | 0 / 0 | 20 |
| ParticleEmitter | 16156625487 shape | 10 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:5.66±5.66 → 1:0 | 0.3-0.7 | 364 | FacingCamera | 0 / 0 | 20 |
| ParticleEmitter | 15431912045 spark | 25 | 0.3 | ff2929 | 0:0 → 1:0 | 0.4-1 | -504-504 | VelParallel | 0 / 70 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -504-504 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:9.31 1:7.41 | 1 | -297.83-297.83 | VelParallel | 0 / 0 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -504-504 | VelParallel | -2 / 8 | 20 |
| SpecFlare | 14960943986 flare | 14 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-1.66 | -504-504 | VelParallel | -1 / 10 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -504-504 | VelParallel | 0 / 8 | 20 |
| SpecFlare | 14960943986 flare | 7 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-1.66 | -504-504 | VelParallel | 1 / 10 | 20 |
| SpecFlare | 13455668887 4x4/OneShot flipbook | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:5.6±1.4 → 1:1.4±1.4 | 1-1.6 | -504-504 | VelParallel | -0.5 / 10 | 20 |
| Smoke1 | 13410359900 8x8/OneShot flipbook | 50 | 0.3 | 6d4747 | 0:0 → 1:16.8 | 1.5-2.5 | -448-448 | FacingCamera | 0.1 / 3 | 13 |

**SlashCut**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:13.3 1:10.59 | 1 | -425.47-425.47 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:40 → 1:8.74±8.74 | 0.31-0.66 | -720-720 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:0 → 1:0 | 0.31-0.6 | -720-720 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 16156625487 shape | 10 | 0.3 | 000000 | 0:3.72±3.72 1:0 | 0.3-1.6 | 520 | FacingCamera | 0 / 0 | 20 |
| ParticleEmitter | 16156625487 shape | 10 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:8.09±8.09 → 1:0 | 0.3-0.7 | 520 | FacingCamera | 0 / 0 | 20 |
| ParticleEmitter | 15431912045 spark | 25 | 0.3 | ff2929 | 0:0 → 1:0 | 0.4-1 | -720-720 | VelParallel | 0 / 70 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -720-720 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:13.3 1:10.59 | 1 | -425.47-425.47 | VelParallel | 0 / 0 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -720-720 | VelParallel | -2 / 8 | 20 |
| SpecFlare | 14960943986 flare | 14 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-1.66 | -720-720 | VelParallel | -1 / 10 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -720-720 | VelParallel | 0 / 8 | 20 |
| SpecFlare | 14960943986 flare | 7 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-1.66 | -720-720 | VelParallel | 1 / 10 | 20 |
| SpecFlare | 13455668887 4x4/OneShot flipbook | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:8±2 → 1:2±2 | 1-1.6 | -720-720 | VelParallel | -0.5 / 10 | 20 |
| Smoke1 | 13410359900 8x8/OneShot flipbook | 50 | 0.3 | 6d4747 | 0:0 → 1:24 | 1.5-2.5 | -640-640 | FacingCamera | 0.1 / 3 | 13 |

**SlashCut Lower**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:9.31 1:7.41 | 1 | -297.83-297.83 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:28 → 1:6.12±6.12 | 0.31-0.66 | -504-504 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | ff2626 | 0:0 → 1:0 | 0.31-0.6 | -504-504 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 16156625487 shape | 10 | 0.3 | 000000 | 0:2.6±2.6 1:0 | 0.3-1.6 | 364 | FacingCamera | 0 / 0 | 20 |
| ParticleEmitter | 16156625487 shape | 10 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:5.66±5.66 → 1:0 | 0.3-0.7 | 364 | FacingCamera | 0 / 0 | 20 |
| ParticleEmitter | 15431912045 spark | 25 | 0.3 | ff2929 | 0:0 → 1:0 | 0.4-1 | -504-504 | VelParallel | 0 / 70 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -504-504 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:9.31 1:7.41 | 1 | -297.83-297.83 | VelParallel | 0 / 0 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -504-504 | VelParallel | -2 / 8 | 20 |
| SpecFlare | 14960943986 flare | 14 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-1.66 | -504-504 | VelParallel | -1 / 10 | 20 |
| ParticleEmitter | 15431912045 spark | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-0.6 | -504-504 | VelParallel | 0 / 8 | 20 |
| SpecFlare | 14960943986 flare | 7 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.31-1.66 | -504-504 | VelParallel | 1 / 10 | 20 |
| SpecFlare | 13455668887 4x4/OneShot flipbook | 20 | 0.3 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:5.6±1.4 → 1:1.4±1.4 | 1-1.6 | -504-504 | VelParallel | -0.5 / 10 | 20 |
| Smoke1 | 13410359900 8x8/OneShot flipbook | 50 | 0.3 | 6d4747 | 0:0 → 1:16.8 | 1.5-2.5 | -448-448 | FacingCamera | 0.1 / 3 | 13 |

Raw dump: `structure/Red_Diagonal_Big_Slash.txt` (every property).

Back to [[Slashes]]
