---
tags: [vfx, effect, ground, studied]
---
> [!tldr] TL;DR
> - A big blue thunder slam on the ground: flash, lightning lines, flying debris and dust, cracks that stay.
> - 28 emitters, 442 particles
> - Watched + read 2026-12-10

# PS-19 Azure Thunder Slam

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Ground |
| **Use** | A big blue thunder slam on the ground: flash, lightning lines, flying debris and dust, cracks that stay. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Azure Thunder Slam` (was `Strike`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part (9 studs, Transparency 0.95) with Explode, Ground, Wavevy attachments and root layers, PointLight `0188ff`. 28 emitters. |
| **Layers** | 28 emitters, 442 particles per play (EmitCount sum) |
| **Colours** | `001aff` `0073ff` `0037ff` `0346ff` `007bff` `0062ff` `ff3f0f` `f0f4ff` `0026ff` `0066ff` `ababab` `4a4a4a` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.1 s a blue splash with smoke rising up. Glowing blue crack shards spread on the floor. Grey smoke rings spread wide. By ~1.8 s only a faint blue glow and crack marks remain (cracks live 4 s).

**Video:** `videos/batch10.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0329 angles.jpg`

**How it's built**
- **Fast debris:** `Debris1` (rock, speed 150–250) and `Debris2` (rock 2x2 sheet), `Star`, `Spec`, `Dot`, `Linedown` at speed 100–300, ×50 each.
- **Floor:** `Crack` (4x4 flipbook, life 4) plus `Blackcrack` (black, same size) under it.
- `Smokeblack` at speed **500–1000** for an instant wide smoke ring.
- An orange `Specs 2` (`ff3f0f`, Brightness 0) is the only warm colour.
- `Slam` (upward fan) and `Impact` flashes, life 0.1.
- All on `EmitDelay` 0.1.

**Worth reusing**
- A heavy slam: a white crack decal with a black copy under it, long life, plus very fast debris and smoke with short life.

ChatGPT check: labelled "impact / hit spark". Close, but it is a ground slam.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.10 | 28 | 442 | Electic, Impact ×2, Electic2, Dot, Linedown, Glow, Lines, Specs 2, LineCurcle ×2, Impact2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Explode**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Electic | 16735912209 4x4/OneShot flipbook | 0 | 0.1 | 001aff | 0:20±2 → 1:30±2 | 0.2 | 5 | VelPerpendicular | 1 / 10 | 0 |
| Impact | 16735840012 burst | 1 | 0.1 | 0073ff | 0:50 → 1:1 | 0.1 | 0 | FacingCamera | 1 / 10 | 0 |
| Electic2 | 16735889784 4x4/OneShot flipbook | 0 | 0.1 | 0037ff | 0:20±2 → 1:30±2 | 0.1-0.2 | 5 | VelPerpendicular | 1 / 10 | 0 |
| Dot | 13712004045 glow | 50 | 0.1 | 0346ff | 0:0.87±0.31 → 1:0 | 0.5-2 | 200-250 | FacingCamera | 1 / 20 | 6 |
| Linedown | 16736002401 streak | 20 | 0.1 | 0346ff | 0:2 1:2 | 0.5-2 | 200-250 | VelParallel | 1 / 100 | 6.5 |
| Glow | 8663278927 glow | 1 | 0.1 | 007bff | 0:50 1:50 | 0.6 | 0 | FacingCamera | 1 / 1 | 0 |
| Lines | 10439119562 streak | 50 | 0.1 | 0062ff | 0:0 0.2:2.54±1.67 1:0 | 0.37-1 | 100-200 | VelParallel | 0 / 20 | 1.25 |
| Specs 2 | 16725851424 dot | 20 | 0.1 | ff3f0f | 0:0 0.2:2.06±2.06 1:0 | 0.7-1 | 100-200 | FacingCamera | 0 / 0 | 4 |
| LineCurcle | 15124806555 2x2/OneShot wind | 10 | 0.1 | 0062ff | 0:20±2 → 1:40±2 | 0.3-0.8 | 0 | VelPerpendicular | 1 / 10 | 0 |
| LineCurcle | 15124806555 2x2/OneShot wind | 2 | 0.1 | f0f4ff | 0:20±2 → 1:40±2 | 0.3-0.8 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Impact | 16736107398 burst | 1 | 0.1 | 0073ff | 0:80±2 → 1:40±2 | 0.1 | 0 | FacingCamera | 1 / 10 | 0 |
| Impact2 | 13145063652 4x4/OneShot flipbook | 8 | 0.1 | 0026ff | 0:30 1:30 | 0.18-0.25 | 55-80 | VelParallel | 1 / 15 | 10 |
| Flash 2 | 5076152048 4x4/OneShot glow | 1 | 0.1 | 0066ff | 0:20±2 → 1:80±2 | 0.05-0.08 | 0.02 | FacingCamera | 1 / 10 | 0 |
| Smoke | 16699140662 8x8/OneShot flipbook | 8 | 0.1 | 0:ababab 1:4a4a4a | 0:20±2 → 1:60±2 | 0.55-2 | 1-5 | FacingCamera | 1 / 0.35 | 0 |
| Smoke | 16699140662 8x8/OneShot flipbook | 8 | 0.1 | 0:ababab 1:4a4a4a | 0:20±2 → 1:60±2 | 0.55-2 | 1-5 | FacingCamera | 0 / 0 | 0 |
| Smokearound | 16727476354 ring | 5 | 0.1 | ffffff | 0:30±2 → 1:70±2 | 1-2.5 | 0 | VelPerpendicular | 1 / 0.2 | 2 |
| Slam | 16736410615 burst | 25 | 0.1 | 1548ff | 0:30 1:30 | 0.2 | 100 | VelParallel | 1 / 2 | 1 |
| Smokearound2 | 16727476354 ring | 5 | 0.1 | ffffff | 0:30±2 → 1:70±2 | 1-2.5 | 0 | VelPerpendicular | 0 / 0 | 2 |

**Ground**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Impactgroun | 16735875158 star | 1 | 0.1 | 0073ff | 0:100±2 → 1:50±2 | 0.1 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Crack | 16735935799 4x4/OneShot flipbook | 1 | 0.1 | 0073ff | 0:40±2 → 1:50±2 | 4 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Blackcrack | 13781849388 4x4/OneShot flipbook | 1 | 0.1 | 000000 | 0:40±2 → 1:50±2 | 4 | 0.01 | VelPerpendicular | 0 / 10 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star | 14960943986 flare | 50 | 0.1 | 1938ff | 0:1.58±1.05 → 1:0 | 0.5-2 | 100-300 | FacingCamera | 1 / 20 | 10 |
| Debris1 | 16727775295 debris | 50 | 0.1 | a3a3a3 | 0:6.73±1.99 1:2.47±1.99 | 2 | 150-250 | FacingCamera | 0 / 1 | 3 |
| Debris2 | 12333067034 2x2/PingPong@0 debris | 50 | 0.1 | 464646 | 0:0 0.26:1.18±0.9 1:0 | 0.6-1 | 100-150 | FacingCamera | 0 / 0 | 1 |
| Spec | 13712004045 glow | 50 | 0.1 | 1938ff | 0:0.87±0.44 → 1:0 | 0.5-2 | 50-250 | FacingCamera | 1 / 20 | 10 |

**Wavevy**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wave1 | 10358014393 ring | 2 | 0.1 | ffffff | 0:20±2 → 1:80±2 | 1-2 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Wave2 | 16736189521 4x4/OneShot flipbook | 2 | 0.1 | ffffff | 0:20±2 → 1:80±2 | 1-2 | 0 | VelPerpendicular | 0 / 0 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Smokeblack | 16727265224 8x8/OneShot flipbook | 20 | 0.1 | ffffff | 0:20±10 → 1:50±10 | 1-3 | 500-1000 | FacingCamera | 0 / 0 | 10 |

Raw dump: `structure/Azure_Thunder_Slam.txt` (every property).

Back to [[Grounds]]
