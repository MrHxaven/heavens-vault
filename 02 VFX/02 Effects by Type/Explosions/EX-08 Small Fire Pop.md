---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Small quick fire pop (projectile impact, small hit).
> - 23 emitters, 193 particles
> - Watched + read 2026-12-09

# EX-08 Small Fire Pop

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Small quick fire pop (projectile impact, small hit). |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Special Explosion > **Small Fire Pop** (old name `explosion`) |
| **Built from** | centeratt with a groundatt child, 23 emitters. |
| **Layers** | 23 emitters, 193 particles per play (EmitCount sum) |
| **Colours** | `d6d6d6` `c0c0c0` `ff311a` `ee4d25` `e14823` `4e130e` `f62c14` `8f2b17` `5e5e5e` `531912` `000000` `fe3b1f` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A small red-orange spark flash with a dark smoke puff (0.00–0.17 s), then orange sparks scatter and fade on the ground. Gone by ~0.6 s.

**Video:** `08 explosion.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/08 explosion shot2.jpg`, `sheets/08 explosion shot4.jpg`, `sheets/08 explosion shot6.jpg`

**How it's built**
- `flash1a`, `sphere1a` and `groundflash1` at Brightness 50.
- `sparks1a/2` ×20–30, `fire` ×10, smoke ×10 ×3 at Brightness 0.5.
- Cracks `cracka1` / `crackb1` / `crackc1` are on the ground attachment.
- Palette: `f62c14`, `ff311a`, grey `c0c0c0`.
- All EmitDelay 0.

**Worth reusing**
- A small hit needs only flash, sparks and one puff: about 23 layers and under 0.6 s.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 23 | 193 | smoke1a, smoke1b, smoke1c, groundslash, groundshade1, groundsphere1, cracka1, crackb1, groundsmoke1, groundflash1 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**centeratt > groundatt**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| smoke1a | 115498973868996 4x4/OneShot flipbook | 10 | 0 | d6d6d6 | 0:0±1 → 1:3±1 | 0.5-1 | 40-60 | FacingCamera | 0 / 0.5 | 10 |
| smoke1b | 89287393208800 4x4/OneShot flipbook | 10 | 0 | d6d6d6 | 0:0±1 → 1:3±1 | 0.5-1 | 40-60 | FacingCamera | 0 / 0.5 | 10 |
| smoke1c | 111074155179460 4x4/OneShot flipbook | 10 | 0 | c0c0c0 | 0:0±1 → 1:3±1 | 0.5-1 | 40-60 | FacingCamera | 0 / 0.5 | 10 |
| groundslash | 72840733104917 8x8/OneShot flipbook | 10 | 0 | 0:ff311a 0.55:ff311a 1:ff311a | 0:0±5 → 1:5±5 | 0.1-0.3 | 0 | VelPerpendicular | 0 / 30 | 0 |
| groundshade1 | 1075864321 glow | 1 | 0 | 0:ee4d25 0.23:e14823 1:4e130e | 0:4 → 1:15 | 0.5 | 0 | VelPerpendicular | 0.5 / 10 | 0 |
| groundsphere1 | 14480839965 4x4/OneShot flipbook | 1 | 0 | f62c14 | 0:6 1:6 | 0.2 | 0 | VelPerpendicular | 0.5 / 20 | 0 |
| cracka1 | 13782458713 4x4/OneShot flipbook | 1 | 0 | 0:ee4d25 0.24:8f2b17 1:4e130e | 0:5.5 1:5.5 | 1 | 0 | VelPerpendicular | 0.4 / 2 | 0 |
| crackb1 | 14163275307 burst | 1 | 0 | 5e5e5e | 0:15 1:15 | 1.5 | 0 | VelPerpendicular | 0.2 / 10 | 0 |
| groundsmoke1 | 16172858603 4x4/OneShot smoke | 3 | 0 | 0:531912 1:000000 | 0:0 → 1:10 | 1.3 | 0 | VelPerpendicular | 0.5 / 0 | 0 |
| groundflash1 | 12363771712 flare | 2 | 0 | fe3b1f | 0:10 1:10 | 0.4 | 0 | VelPerpendicular | 1 / 50 | 0 |
| crackc1 | 11705672210 decal | 1 | 0 | 5e5e5e | 0:10 1:10 | 1.5 | 0 | VelPerpendicular | 0.2 / 10 | 0 |

**centeratt**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| sparks1a | 18777652007 8x8/OneShot flipbook | 20 | 0 | 0:ff2a14 0.91:fd2a14 1:652615 | 0:5±1 → 1:1±1 | 0.2-0.3 | 20-100 | VelParallel | 0.3 / 30 | 5 |
| sphere1a | 15314450862 8x8/OneShot flipbook | 1 | 0 | f62c14 | 0:3 → 1:5 | 0.15 | 0 | FacingCamera | 0 / 50 | 0 |
| specs1a | 15011464541 8x8/OneShot flipbook | 5 | 0 | c0c0c0 | 0:0±5 → 1:10±5 | 0.5-1 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| wind1a | 15314650876 4x4/OneShot flipbook | 5 | 0 | c0c0c0 | 0:0±5 → 1:10±5 | 0.5-1 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| wind2a | 15314650876 4x4/OneShot flipbook | 10 | 0 | 464646 | 0:0±5 → 1:10±5 | 0.7-1.2 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| flash1a | 15314495414 flare | 1 | 0 | f62c14 | 0:0 → 1:5 | 0.1 | 0 | FacingCamera | 0.5 / 50 | 0 |
| flash1b | 15314495414 flare | 1 | 0 | f62c14 | 0:0 → 1:4 | 0.1 | 0 | FacingCamera | 0 / 1 | 0 |
| sparks2 | 18777652007 8x8/OneShot flipbook | 30 | 0 | 0:ff2a14 0.91:fd2a14 1:652615 | 0:5±1 → 1:1±1 | 0.1-0.2 | 20-100 | VelParallel | 1 / 5 | 5 |
| sparks1b | 18777652007 8x8/OneShot flipbook | 20 | 0 | 0:ff2a14 0.91:fd2a14 1:652615 | 0:5±1 → 1:1±1 | 0.2-0.3 | 20-100 | VelParallel | 0 / 0 | 5 |
| specs2a | 10747986900 dot | 20 | 0 | c0c0c0 | 0:0 → 1:0 | 0.5-1 | 40-80 | FacingCamera | 0 / 0.5 | 10 |
| specs2b | 10747986900 dot | 20 | 0 | ff1c00 | 0:0 → 1:0 | 0.4-0.6 | 40-80 | FacingCamera | 0 / 30 | 10 |
| fire | 15314376121 4x4/OneShot flipbook | 10 | 0 | fe300f | 0:0±1 → 1:2±1 | 0.2-0.5 | 20 | FacingCamera | 0.5 / 20 | 10 |

Raw dump: `structure/Small_Fire_Pop.txt` (every property).

Back to [[Explosions]]
