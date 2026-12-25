---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - An orange flame ring burst.
> - 20 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-47 Orange Ring Flame Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | An orange flame ring burst. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.FX.FxStorage.Orange Ring Flame Burst` (was `Flame Burst`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Flame Burst (50 x 50 x 50). 20 emitters. |
| **Layers** | 20 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff2600` `ff3f2e` `ff6f43` `ff6a2f` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s an orange fire ring with sparks loops to ~1.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Orange Ring Flame Burst refilm.jpg`):** Big orange-yellow fire burst with white flash puffs, black smoke and rings of flame on the floor; from above concentric orange fire rings.

**Video:** `videos/batch39.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0237 angles.jpg`

**How it's built**
- 20 emitters: `Shockwave` ×12, `Specs` ×4, `Waves` ×4.

**Worth reusing**
- A fire ring.

ChatGPT check: the gallery called it an "explosion". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 20 | 0 | Shockwave ×12, Specs ×4, Waves ×4 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shockwave | 112216570098182 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 1 / 15 | 0 |
| Shockwave | 98688140033983 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 1 / 15 | 0 |
| Shockwave | 106968256555875 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 1 / 15 | 0 |
| Shockwave | 98688140033983 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 1 / 15 | 0 |
| Shockwave | 106968256555875 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 1 / 15 | 0 |
| Shockwave | 112216570098182 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 1 / 15 | 0 |
| Shockwave | 112216570098182 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 0 / 0 | 0 |
| Shockwave | 98688140033983 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 0 / 0 | 0 |
| Shockwave | 106968256555875 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 0 / 0 | 0 |
| Shockwave | 106968256555875 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 0 / 0 | 0 |
| Shockwave | 98688140033983 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 0 / 0 | 0 |
| Shockwave | 112216570098182 ring | 0 | 0 | 0:ff2600 0.48:ff2600 0.7:ff3f2 | 0:2.15 1:30.63±9.5 | 0.15-0.3 | 0.02 | VelPerpendicular | 0 / 0 | 0 |
| Specs | 74000104542786 dot | 0 | 0 | ff6f43 | 0:25±9.79 → 1:2.96±5.91 | 0.15-0.25 | 100-250 | FacingCamera | 1 / 1 | 5 |
| Specs | 74000104542786 dot | 0 | 0 | ff6a2f | 0:25±9.79 → 1:2.96±5.91 | 0.15-0.25 | 100-250 | FacingCamera | 1 / 5 | 5 |
| Specs | 74000104542786 dot | 0 | 0 | ff6a2f | 0:25±9.79 → 1:2.96±5.91 | 0.15-0.25 | 100-250 | FacingCamera | 0 / 0 | 5 |
| Specs | 74000104542786 dot | 0 | 0 | ff6f43 | 0:25±9.79 → 1:2.96±5.91 | 0.15-0.25 | 100-250 | FacingCamera | 0 / 0 | 5 |
| Waves | 79483218699146 burst | 0 | 0 | ff6a2f | 0:8.91±2.3 1:4.78±1.24 | 0.15-0.25 | 100-350 | VelParallel | 0 / 0 | 5 |
| Waves | 79483218699146 burst | 0 | 0 | ff6f43 | 0:8.91±2.3 1:4.78±1.24 | 0.15-0.25 | 100-350 | VelParallel | 0 / 0 | 5 |
| Waves | 79483218699146 burst | 0 | 0 | ff6a2f | 0:8.91±2.3 1:4.78±1.24 | 0.15-0.25 | 100-350 | VelParallel | 1 / 5 | 5 |
| Waves | 79483218699146 burst | 0 | 0 | ff6f43 | 0:8.91±2.3 1:4.78±1.24 | 0.15-0.25 | 100-350 | VelParallel | 1 / 1 | 5 |

Raw dump: `structure/Orange_Ring_Flame_Burst.txt` (every property).

Back to [[Explosions]]
