---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A blue-white orb that flares and shrinks to a star point.
> - 28 emitters, 49 particles
> - Watched + read 2026-12-10

# PS-59 Blue Orb Flash

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A blue-white orb that flares and shrinks to a star point. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Blue Orb Flash` (was `part`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part part (0.4 x 0.6 x 0.4). 28 emitters. |
| **Layers** | 28 emitters, 49 particles per play (EmitCount sum) |
| **Colours** | `4e83ff` `bdd4ff` `9a9a9a` `29bfff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a bright blue-white orb with curved flares; at ~0.7 s it shrinks to a four-point star; a speck remains at ~1 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Orb Flash refilm.jpg`):** Small white-blue orb with swirling arcs; from above a bright white-blue spark burst.

**Video:** `videos/batch14.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0365 angles.jpg`

**How it's built**
- 28 emitters, all `4e83ff` at LightEmission 2. `10` stretched 11 × 4 → 0; `ai` ×5 10 → 7.9 → 0.

**Worth reusing**
- Orb to star collapse for an end-of-projectile pop.

ChatGPT check: the gallery called it a "shield / barrier". Wrong: a flash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 28 | 49 | 10 ×2, 22222222222222, 24252525, 2414141, ai, k, 244242424, clipped, 555555555555555555555555555555555, 13131313141 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 10147761123 ring | 1 | 0 | 4e83ff | 0:11.42±3.97 1:0 | 0.18-0.35 | 0.35 | FacingCamera | 2 / 6 | 0 |
| 10 | 7536926390 burst | 2 | 0 | 4e83ff | 0:11.42±3.97 1:0 | 0.18-0.35 | 0.35 | FacingCamera | 2 / 6 | 0 |
| 22222222222222 | 14837505709 4x4/OneShot flipbook | 2 | 0 | 4e83ff | 0:0±1.03 → 1:4.1±1.03 | 0.35 | 0 | VelPerpendicular | 2 / 5 | 0 |
| 24252525 | 14765154052 crescent | 2 | 0 | 4e83ff | 0:0±0.92 → 1:3.69±0.92 | 0.05-0.5 | 0 | VelPerpendicular | 2 / 1.35 | 0 |
| 2414141 | 8079219224 burst | 2 | 0 | 4e83ff | 0:2.51±2.15 1:5.01±2.66 | 0.17-0.33 | 0.01 | VelPerpendicular | 2 / 25 | 0 |
| ai | 1084996536 crescent | 2 | 0 | 4e83ff | 0:10 0.4:7.88 1:0 | 0.15-0.45 | 0 | VelPerpendicular | 2 / 2 | 0 |
| k | 1084996536 crescent | 2 | 0 | 4e83ff | 0:2.28±1.95 1:4.55±2.42 | 0.17-0.33 | 0.01 | VelPerpendicular | 2 / 25 | 0 |
| 244242424 | 11519516443 swirl | 2 | 0 | 4e83ff | 0:10 0.4:7.88 1:0 | 0.15-0.45 | 0 | VelPerpendicular | 2 / 2 | 0 |
| clipped | 1084996536 crescent | 2 | 0 | 4e83ff | 0:2.51±2.15 1:5.01±2.66 | 0.17-0.33 | 0.01 | VelPerpendicular | 2 / 25 | 0 |
| 555555555555555555555555555555555 | 1084996536 crescent | 2 | 0 | 4e83ff | 0:2.51±2.15 1:5.01±2.66 | 0.17-0.33 | 0.01 | VelPerpendicular | 2 / 25 | 0 |
| 13131313141 | 1084963972 crescent | 2 | 0 | 4e83ff | 0:2.51±2.15 1:5.01±2.66 | 0.17-0.33 | 0.01 | VelPerpendicular | 2 / 25 | 0 |
| wasd | 11037776044 sparkle | 2 | 0 | 4e83ff | 0:0 → 1:0 | 0.5 | 0 | FacingCamera | 2 / 1 | 0 |
| 5 | 7162072137 burst | 2 | 0 | 4e83ff | 0:0 0.28:2.56 1:10 | 0.1-0.4 | 0.01 | VelPerpendicular | 2 / 5 | 0 |
| 5 | 7517429886 crescent | 2 | 0 | 4e83ff | 0:0 0.39:2.38±1.64 1:0 | 0.3-0.6 | 0.02 | VelPerpendicular | 2 / 2 | 0 |
| swwilrr | 10357952493 swirl | 0 | 0 | 4e83ff | 0:6 1:3 | 0.4 | 0.01 | FacingCamera | 1 / 3 | 0 |
| Smoke1 | 10357918337 splat | 0 | 0 | bdd4ff | 0:0 → 1:10 | 0.4-0.6 | 0 | FacingCamera | 1 / 1 | 4 |
| 123445566 | 11492870634 4x4/OneShot flipbook | 2 | 0 | 4e83ff | 0:2.3 1:2.3 | 0.4-0.6 | 0 | FacingCamera | 1 / 3 | 0 |
| powerrrrrrrr | 10558510611 crescent | 0 | 0 | 4e83ff | 0:2.5 1:4 | 0.4 | 0.01 | VelPerpendicular | 1 / 5 | 0 |
| afwaf | 1084996536 crescent | 2 | 0 | 9a9a9a | 0:8.31 1:4.02±4.02 | 0.1-0.55 | 0.01 | VelPerpendicular | 2 / 1 | 0 |
| asfafw | 8625703339 burst | 2 | 0 | 4e83ff | 0:0 → 1:9.78±3.69 | 0.25-0.35 | -0.47-0.47 | VelPerpendicular | 2 / 6 | 0 |
| awfafw | 14837899287 burst | 2 | 0 | 29bfff | 0:0 → 1:10 | 0.25-0.65 | 0 | VelPerpendicular | 2 / 1 | 0 |
| cadk | 13944066209 burst | 2 | 0 | 4e83ff | 0:0±2.05 → 1:4.1±2.05 | 0.1-0.35 | 0 | FacingCamera | 2 / 1 | 0 |
| fwafawf | 8600390434 crescent | 2 | 0 | 4e83ff | 0:0 → 1:11.33 | 0.15-0.2 | -0.35-0.7 | VelPerpendicular | 2 / 9 | 0 |
| im, | 14871040630 ring | 2 | 0 | 4e83ff | 0:0±1.18 → 1:5.9±1.18 | 0.1-0.25 | 0 | VelPerpendicular | 2 / 0.5 | 0 |
| leololo | 14837881881 burst | 2 | 0 | 4e83ff | 0:0±1.18 → 1:4.72±1.18 | 0.1-0.2 | 0 | FacingCamera | 2 / 0.5 | 0 |
| thing | 1084996536 crescent | 2 | 0 | 4e83ff | 0:1.94±1.94 1:6.81 | 0.15-0.55 | 0 | VelPerpendicular | 2 / 15 | 0 |
| wafawfafaga | 1084996536 crescent | 2 | 0 | 9a9a9a | 0:8.31 1:4.02±4.02 | 0.1-0.55 | 0.01 | VelPerpendicular | 2 / 1 | 0 |
| wasjed | 8625703339 burst | 2 | 0 | 4e83ff | 0:0 → 1:9.78±3.69 | 0.25-0.35 | -0.47-0.47 | VelPerpendicular | 2 / 6 | 0 |

Raw dump: `structure/Blue_Orb_Flash.txt` (every property).

Back to [[Hits]]
