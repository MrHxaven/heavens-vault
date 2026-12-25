---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Water orb that bursts on hit.
> - 20 emitters, 10231 particles
> - Watched + read 2026-12-09

# PR-10 Water Orb Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Water orb that bursts on hit. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Water Orb Burst** (old name `Water Orb`) |
| **Built from** | Part 5x5x5 (Transparency 1) with a Manager script, 2 trails, 18 emitters (8 not Enabled = the burst). |
| **Layers** | 20 emitters, 10231 particles per play (EmitCount sum) |
| **Colours** | `a9c4ff` `ffffff` `8aa9ff` `4284ff` `3e58ff` `6085ff` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A small blue-white orb with a long thin streak behind it and a faint swirl around the orb. On impact it bursts into a white water sphere with ring ripples, ice-like spikes and droplets, then fades to a soft blue glow ring (about 1 s). **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Water Orb Burst refilm.jpg`):** White star flash, then a big clear water bubble with sparkles and a blue core.

**Video:** `batch3 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-10 Water Orb Burst.jpg`

**How it's built**
- **Flight and burst in one part.** 10 emitters are Enabled (flight); 8 are off and carry EmitCount (the `Explosion` burst).
- Its Manager script spins it 1.5° a frame and emits the burst every 2.5 s: a demo loop, not game code. My stage removed it and emitted the burst once at the end.
- Brightness up to 100 on the burst flash.
- **The 10 flight layers have EmitCount 1000, but it is never used.** Owner (2026-12-09): projectiles are always emitted (Enabled, Rate 1–25), so the count does not fire. Only the 8 off layers are emitted once as the burst.

**Worth reusing**
- One part can hold both flight (Enabled layers) and burst (off layers with EmitCount). In the game the impact is a separate effect (P-209), so use this only for a demo or test.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 20 | 10231 | ripples, water ×3, charge, bubble, galaxy, glow ×2, dots ×4, flash, smoke, rings ×2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Orb**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ripples | 122565690363399 4x4/OneShot flipbook | 1000 | 0 | a9c4ff | 0:1.5 1:1.5 | 1 | 0 | FacingCamera | 1 / 0.1 | 0 |
| water | 106756120617085 ring | 1000 | 0 | ffffff | 0:0 1:5 | 2 | 0 | FacingCamera | 1 / 0.1 | 0 |
| charge | 98278260966962 4x4/OneShot flipbook | 1000 | 0 | 8aa9ff | 0:3 1:3 | 0.75 | 0 | FacingCamera | -2 / 5 | 0 |
| bubble | 122971515214929 4x4/OneShot missing | 1000 | 0 | a9c4ff | 0:1.5 1:1.5 | 1 | 0 | FacingCamera | 1 / 0.1 | 0 |
| galaxy | 135397984808314 4x4/OneShot missing | 1000 | 0 | a9c4ff | 0:2.75 1:2.75 | 2 | 0 | FacingCamera | 0 / 1 | 0 |
| glow | 6288018083 glow | 1000 | 0 | 4284ff | 0:4 1:4 | 2 | 0 | FacingCamera | 1 / 0.1 | 0 |
| glow | 6288018083 glow | 1000 | 0 | 4284ff | 0:1.5 1:1.5 | 2 | 0 | FacingCamera | 1 / 3 | 0 |
| water | 106756120617085 ring | 1000 | 0 | a9c4ff | 0:0 1:5 | 1.5 | 0 | FacingCamera | 1 / 10 | 0 |
| dots | 16543943176 dot | 1000 | 0 | 8aa9ff | 0:3 1:0 | 0.5-1 | 0 | FacingCamera | 1 / 0.1 | 0 |
| dots | 16543943176 dot | 1000 | 0 | 8aa9ff | 0:3 1:0 | 0.5-1 | 0 | FacingCamera | 1 / 10 | 0 |

**Orb > Explosion**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| dots | 16543943176 dot | 100 | 0 | 8aa9ff | 0:2±2 1:0 | 0.5-1.25 | 25-50 | FacingCamera | 1 / 10 | 10 |
| flash | 106149270930214 2x2/OneShot flipbook | 1 | 0 | 8aa9ff | 0:5 1:5 | 0.1 | 0 | FacingCamera | 1 / 100 | 10 |
| water | 108754645749927 4x4/OneShot flipbook | 10 | 0 | 8aa9ff | 0:3 1:3 | 0.5-1.25 | 15-40 | FacingCamera | 0.9 / 0.25 | 10 |
| smoke | 108754645749927 4x4/OneShot flipbook | 25 | 0 | ffffff | 0:3 1:3 | 1-2 | 15-40 | FacingCamera | 1 / 0.01 | 10 |
| dots | 71720333939459 4x4/OneShot flipbook | 50 | 0 | 8aa9ff | 0:0.5±0.5 1:0 | 0.5-1.25 | 25-50 | FacingCamera | 1 / 10 | 10 |
| rings | 100138357409128 ring | 10 | 0 | 8aa9ff | 0:0 → 1:8.14 | 0.5-1 | 0 | FacingCamera | 1 / 1 | 10 |
| rings | 82935638975202 ring | 10 | 0 | ffffff | 0:0 → 1:8.14 | 0.75-2 | 0 | FacingCamera | 1 / 0.1 | 10 |
| shards | 108953983479866 4x4/OneShot flipbook | 25 | 0 | 3e58ff | 0:2±2 1:0 | 0.25-1 | 15-60 | VelParallel | 1 / 25 | 10 |

**Orb > Trail**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 127327609726837 noise | ? | 0 | 6085ff |  | 1 | None | FacingCamera | 1 / 1 | 0 |
| Trail | 84752823708639 streak | ? | 0 | 6085ff |  | 0.5 | None | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Water_Orb_Burst.txt` (every property).

Back to [[Projectiles]]
