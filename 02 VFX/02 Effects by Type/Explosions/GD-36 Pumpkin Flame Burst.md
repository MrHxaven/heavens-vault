---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - An orange flame burst with pumpkin faces.
> - 19 emitters, 230 particles
> - Watched + read 2026-12-10

# GD-36 Pumpkin Flame Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | An orange flame burst with pumpkin faces. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Pumpkin Flame Burst` (was `Pumpkin man`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Pumpkin man. 15 emitters, 4 beams, 2 meshes. |
| **Layers** | 19 emitters, 230 particles per play (EmitCount sum) |
| **Colours** | `ff8839` `ff2a00` `ff9b43` `ff3300` `ff8833` `ff3c00` `ff7b2f` `ff2600` `ffab45` `ff0000` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s an orange burst with pumpkin faces; at ~0.7 s a butterfly-shaped orange glow; gone by ~1.4 s. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Pumpkin Flame Burst switched on.jpg`):** Orange fire burst shaped like wings around a dark stick, then orange square embers; from above an orange ring of blocks around a glowing core.

**Video:** `videos/batch33.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0198 angles.jpg`

**How it's built**
- 15 emitters, 4 beams, a PointLight.

**Worth reusing**
- A themed Halloween hit.

ChatGPT check: the gallery called it a "lingering pool". It is a burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 19 | 230 | Beam ×4, 1, 2, 3, Specs ×2, Specs 2, 4, Dullahan, Souls, F4 ×2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Head > Pumpkin > Pumpkin > 1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 81573694726230 texture | ? | 0 | 0:ff8839 1:ff2a00 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 119681824076490 swirl | ? | 0 | 0:ff8839 1:ff2a00 |  | None | None | FacingCamera | 0.6 / 1 | 0 |
| Beam | 81573694726230 texture | ? | 0 | 0:ff8839 1:ff2a00 |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 119681824076490 swirl | ? | 0 | 0:ff8839 1:ff2a00 |  | None | None | FacingCamera | 0.6 / 1 | 0 |

**Head > Pumpkin > Pumpkin > Scream**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 11865130475 4x4/OneShot flipbook | 15 | 0 | 0:ff9b43 1:ff3300 | 0:1 → 1:15.22±2.92 | 0.35-0.65 | 0 | VelPerpendicular | 0.2 / 2 | 0 |
| 2 | 11827778171 4x4/OneShot flipbook | ? | 0 | 0:ff8833 1:ff3c00 | 0:1 → 1:15.22±2.92 | 0.15-0.65 | 0 | FacingCamera | 0.4 / 2 | 0 |
| 3 | 11823051025 4x4/OneShot flipbook | ? | 0 | 0:ff8833 1:ff3c00 | 0:1 → 1:15.22±2.92 | 0.15-0.65 | 0 | VelPerpendicular | 0.4 / 2 | 0 |
| Specs | 8733488500 4x4/OneShot flipbook | ? | 0 | 0:ff7b2f 1:ff2600 | 0:1.08±1.08 1:0 | 0.15-0.75 | 25-40 | VelParallel | 0.5 / 2 | 4 |
| Specs 2 | 17762024346 4x4/OneShot flipbook | ? | 0 | 0:ff7b2f 1:ff2600 | 0:1.08±1.08 1:2.49±2.49 | 0.15-0.75 | 25-40 | VelParallel | 0.5 / 2 | 4 |
| 4 | 11865130475 4x4/OneShot flipbook | 15 | 0 | 0:ff9b43 1:ff3300 | 0:1 → 1:15.22±2.92 | 0.01-0.15 | 0 | VelPerpendicular | 0.2 / 2 | 0 |
| Dullahan | 14947864431 8x8/OneShot flipbook | 15 | 0 | 0:ffab45 1:ff0000 | 0:15 1:19.8 | 1 | 0 | FacingCamera | 0.2 / 5 | 0 |
| Souls | 15657357309 4x4/OneShot flipbook | 15 | 0 | 0:ff9b43 1:ff3300 | 0:1 → 1:18.66±10.97 | 0.45-0.65 | 0 | VelPerpendicular | 0.2 / 2 | 0 |
| F4 | 11847035494 4x4/OneShot flipbook | 85 | 0 | 0:ff7b2f 1:ff2600 | 0:0 1:2.27±0.86 | 0.25-0.95 | 1-15 | FacingCamera | 0.5 / 3 | 5 |
| F5 | 11847035494 4x4/OneShot flipbook | 85 | 0 | 0:ff7b2f 1:ff2600 | 0:0 1:2.27±0.86 | 0.25-0.95 | 1-15 | VelParallel | 0.5 / 3 | 5 |

**Head**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| F4 | 11847035494 4x4/OneShot flipbook | ? | 0 | 0:ff7b2f 1:ff2600 | 0:0 1:2.27±0.86 | 0.5-1.25 | 1-2.5 | FacingCamera | 0.5 / 3 | 1 |
| F3 | 11844402871 4x4/OneShot flipbook | ? | 0 | 0:ff7b2f 1:ff2600 | 0:0 1:2.27±0.86 | 0.5-1.25 | 1-2.5 | FacingCamera | 0.5 / 3 | 1 |
| Specs | 8733488500 4x4/OneShot flipbook | ? | 0 | 0:ff7b2f 1:ff2600 | 0:0.25±0.25 1:0.25±0.25 | 0.5-1.25 | 1-5 | FacingCamera | 0.5 / 3 | 1 |
| F2 | 11858773923 4x4/OneShot flipbook | ? | 0 | 0:ff7b2f 1:ff2600 | 0:0 1:2.27±0.86 | 0.5-1.25 | 1-2.5 | FacingCamera | 0.5 / 3 | 1 |
| F1 | 11858773923 4x4/OneShot flipbook | ? | 0 | 0:ff7b2f 1:ff2600 | 0:0 1:2.27±0.86 | 0.5-1.25 | 0 | FacingCamera | 0.5 / 3 | 1 |

Raw dump: `structure/Pumpkin_Flame_Burst.txt` (every property).

Back to [[Explosions]]
