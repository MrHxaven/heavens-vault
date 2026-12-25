---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Classic big fireball.
> - 8 emitters, 15 particles
> - Watched + read 2026-12-09

# PR-05 Blazing Fireball

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Classic big fireball. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Blazing Fireball** (old name `hiken`) |
| **Built from** | Part 5x5x5, **Transparency 0** (a solid yellow ball). 2 trails, 6 emitters. |
| **Layers** | 8 emitters, 15 particles per play (EmitCount sum) |
| **Colours** | `ff5d00` `ff0800` `ff2600` `ff2a00` `ff5100` `ff1500` `ff4800` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A big yellow-red fireball with sparks. The solid yellow ball Part stays visible, and it is still there at the end after the fire fades. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blazing Fireball refilm.jpg`):** Steady orange-yellow fireball held on, with red spiky flares around the core and a short dark smoke tail; it does not fade. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Blazing Fireball switched on.jpg`):** While moving: a big churning orange-yellow fire mass with red flecks, much fuller than the held fireball.

**Video:** `batch2 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-05 Blazing Fireball.jpg`

**How it's built**
- Few layers (6 emitters, 2 trails): orange/red `ff5d00`, `ff2600` fire.
- **The ball is the Part itself** (Transparency 0). It does not fade with the fire, so it pops out at the end unless a script hides it.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 8 | 15 | fire, shards, orba, glow, radiance, inner, outer, fireflipbook1 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| fire | 296874871 smoke | ? | 0 | 0:ff5d00 1:ff0800 | 0:0 0.1:2.5±1.13 1:0 | 0.45-0.85 | 3-25 | VelParallel | 0.45 / 6.04 | 5 |
| inner | 10272644797 noise | ? | 0 | ff4800 |  | 0.45 | None | FacingCamera | 0.5 / 1 | 0 |
| outer | 10311814822 noise | ? | 0 | ff4800 |  | 0.45 | None | FacingCamera | 0.5 / 1 | 0 |
| fireflipbook1 | 10248712647 4x4/OneShot flipbook | ? | 0 | 0:ff4800 0.38:ff5d00 1:ff2600 | 0:0 0.09:2.12±0.75 1:0.87 | 0.45-0.85 | 2-15 | VelParallel | 0.7 / 10 | 5 |

**particles**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| shards | 10423008793 streak | ? | 0 | 0:ff2600 1:ff2a00 | 0:0 0.1:1.06±0.56 1:0 | 0.35-0.5 | 55-75 | VelParallel | 0.6 / 10 | 10 |
| orba | 8662188503 dot | 15 | 0 | 0:ff5100 1:ff1500 | 0:0 0.1:0.87±0.25 1:0 | 0.45-0.85 | 35-55 | FacingCamera | 0.45 / 10 | 8 |
| glow | 10247047209 burst | ? | 0 | ff2600 | 0:0±2 → 1:11±2 | 0.5 | 0 | VelPerpendicular | 0.5 / 7.29 | 0 |
| radiance | 10269759573 burst | ? | 0 | ff2600 | 0:0±2 → 1:20±2 | 0.65 | 0 | VelPerpendicular | 0.5 / 7.29 | 0 |

Raw dump: `structure/Blazing_Fireball.txt` (every property).

Back to [[Projectiles]]
