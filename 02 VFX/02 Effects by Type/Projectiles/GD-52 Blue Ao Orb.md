---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - The blue recolour of Red Aka Orb.
> - 24 emitters, 186 particles
> - Watched + read 2026-12-10

# GD-52 Blue Ao Orb

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | The blue recolour of Red Aka Orb. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Model.Blue Ao Orb` (was `Ao`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Ao (10 x 10 x 10). 24 emitters. |
| **Layers** | 24 emitters, 186 particles per play (EmitCount sum) |
| **Colours** | `6078ff` `3c4c9f` `3f51a8` `ff2e2e` `000000` `ffffff` `1723ff` `10ff34` `576dff` `3746a2` `4c60df` `4047de` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Same in blue. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Ao Orb refilm.jpg`):** Held dark-blue striped orb with black flecks and pale-blue sparks around it; stays on.

**Video:** `videos/batch41.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0295 angles.jpg`

**How it's built**
- Same as FX-0294.

**Worth reusing**
- Same as FX-0294.

ChatGPT check: the gallery called it a "projectile". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 21 | 56 | Circle ×2, Whirl, Splash ×4, Ring, Smoke ×3, Flame, Effect, Splat ×2, Effect1, Dots ×2 ... |
| 0.08 | 3 | 130 | Light, Symbols, Dots2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Circle | 14635228100 4x4/OneShot flipbook | 5 | 0 | 6078ff | 0:6 1:6 | 0.6 | 0 | FacingCamera | -3 / 3 | 0 |
| Whirl | 13084191700 4x4/OneShot flipbook | 15 | 0 | 3c4c9f | 0:7 1:8 | 0.5-1 | 0.1 | FacingCamera | -3 / 8 | 10 |
| Splash | 11794599322 4x4/OneShot spark | 1 | 0 | 3f51a8 | 0:0 0.21:4.92 1:4.1 | 0.5-1 | 10-45 | VelParallel | -3 / 0 | 10 |
| Splash | 11794599322 4x4/OneShot spark | 0 | 0 | 3f51a8 | 0:0 0.21:5.68 1:4.59 | 0.5-1 | 10-45 | VelParallel | -3 / 8 | 10 |
| Ring | 12410868786 ring | 15 | 0 | ff2e2e | 0:6.28 1:8.2 | 0.5 | 0.1 | FacingCamera | 0 / 0 | 10 |
| Smoke | 14550142746 4x4/OneShot ink | 1 | 0 | 000000 | 0:12 1:12 | 2-2.3 | 0 | VelParallel | 0 / 1 | 0 |
| Flame | 13145063652 4x4/OneShot flipbook | 0 | 0 | 6078ff | 0:0 0.31:12 1:5.46 | 0.5-1 | 1-10 | FacingCamera | -2 / 8 | 10 |
| Effect | 13604373157 4x4/OneShot missing | 1 | 0 | ffffff | 0:18 1:18 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| Circle | 14635196973 8x8/OneShot flipbook | ? | 0 | 6078ff | 0:8.5 1:8.5 | 0.8 | 0 | FacingCamera | 0 / 3 | 0 |
| Light | 1053548563 streak | 70 | 0.08 | 1723ff | 0:0 → 1:25.93±17.39 | 1-2 | 0 | FacingCamera | 1 / 20 | 0 |
| Smoke | 12524470529 4x4/OneShot flipbook | 3 | 0 | 10ff34 | 0:0 0.15:7.38 1:8.58 | 2-4 | 12-35 | FacingCamera | 0 / 0 | 5 |
| Smoke | 12524470529 4x4/OneShot flipbook | 3 | 0 | 3f51a8 | 0:0 0.15:7.38 1:8.58 | 2-4 | 12-25 | FacingCamera | 0 / 1 | 5 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Splash | 14635347535 debris | ? | 0 | 6078ff | 0:1.48 0.23:1.91 1:1.58 | 0.6-0.9 | 0 | FacingCamera | -2 / 15 | 0 |
| Splash | 14635310069 splat | ? | 0 | 6078ff | 0:1.48 → 1:1.58 | 0.6-0.9 | 0-2 | FacingCamera | -2 / 15 | 0 |
| Splat | 14431663347 4x4/OneShot flipbook | ? | 0 | 576dff | 0:4 1:4 | 0.5-0.7 | 0 | FacingCamera | -5 / 0 | 0 |
| Splat | 14431663347 4x4/OneShot flipbook | ? | 0 | 576dff | 0:4 1:4 | 0.5-0.7 | 0 | FacingCamera | -5 / 3 | 0 |
| Effect1 | 14147516093 4x4/OneShot missing | 1 | 0 | 576dff | 0:6 1:6 | 0.8 | 0.01 | FacingCamera | 0 / 0 | 0 |
| Dots | 10205180639 dot | 5 | 0 | 3746a2 | 0:0 0.4:2.02±0.5 1:0 | 1-3 | 1-10 | FacingCamera | 0.5 / 10 | 0 |
| Dots | 10205180639 dot | 5 | 0 | 3746a2 | 0:0 0.4:2.02±0.5 1:0 | 1-3 | 1-10 | FacingCamera | 0.5 / 0 | 0 |
| Effect2 | 14147516093 4x4/OneShot missing | 1 | 0 | 4c60df | 0:6.94 0.62:7.92 1:7.1 | 0.8 | 0.01 | FacingCamera | -6 / 4 | 0 |
| Lightning | 14635791850 2x2/OneShot lightning | ? | 0 | 3f51a8 | 0:7 1:7 | 0.4 | 0 | FacingCamera | -3 / 8 | 0 |
| Lightning | 14635800069 2x2/OneShot lightning | ? | 0 | 3f51a8 | 0:9 1:9 | 0.4 | 0 | FacingCamera | -3 / 8 | 0 |
| Symbols | 12505672712 4x4/OneShot flipbook | 20 | 0.08 | 4047de | 0:5±2.56 1:5.06±2.56 | 0.3-1.5 | 55 | FacingCamera | 1 / 8 | 10 |
| Dots2 | 9781687320 dot | 40 | 0.08 | 1723ff | 0:0 → 1:0 | 0.3-4 | 10-80 | FacingCamera | 1 / 20 | 10 |

Raw dump: `structure/Blue_Ao_Orb.txt` (every property).

Back to [[Projectiles]]
