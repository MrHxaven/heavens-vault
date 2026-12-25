---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A huge red and orange burst of curved slashes and fire, settling into a spinning red slash ball. Owner: "Better as a hit effect." FX-0396 is an exact copy.
> - 36 emitters, 265 particles
> - Watched + read 2026-12-10

# PS-46 Crimson Slash Explosion

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A huge red and orange burst of curved slashes and fire, settling into a spinning red slash ball. Owner: "Better as a hit effect." FX-0396 is an exact copy. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Crimson Slash Explosion` (was `SlashesExplosion`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part SlashesExplosion (4 x 1 x 2). 36 emitters. |
| **Layers** | 36 emitters, 265 particles per play (EmitCount sum) |
| **Colours** | `ff3725` `ffffff` `ff360e` `ffd12b` `ff672b` `ff2915` `ff0000` `ff5b1a` `ff4719` `ff2b18` `ff3a20` `ff5c2b` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.4 s orange fire and curved red slashes fill a wide sphere. At ~0.8 s it pulls in to a tight red slash ball with dark shockwave rings, which spins and fades to ~1.6 s.

**Video:** `videos/batch55.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0211 angles.jpg`

**How it's built**
- `SlashE1` ×3 and `SlashE2` with **LightEmission -1 and -5** on red `ff3725`: dark-cored slashes.
- `CUTS` and `Cut1` 8x8 flipbooks, 48 × 6 and 32 × 4, life up to 2 s.
- `Shockwave1` white, `15` ×2 white rings at LightEmission 0; `Dots2` 80–300 speed.

**Worth reusing**
- Negative-light slashes inside bright fire: the slashes stay readable inside the glow.

ChatGPT check: the gallery called it an "explosion". Owner: a hit effect.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 36 | 265 | SlashE1 ×2, SlashE2, CUTS, Shockwave1, Cut1, Cut2, Dots2, 15 ×2, Fire ×2, RealisticRippleLoop ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SlashE1 | 13805841956 4x4/OneShot slash | 0 | 0 | ff3725 | 0:20±12 → 1:19.2±12 | 0.1 | 0.06 | VelPerpendicular | -1 / 10 | 0 |
| SlashE2 | 12817881196 4x4/OneShot flipbook | 0 | 0 | ff3725 | 0:18.75±9.38 → 1:18.75±9.38 | 0.1 | 0.06 | VelPerpendicular | -5 / 20 | 0 |
| SlashE1 | 13805841956 4x4/OneShot slash | 0 | 0 | ff3725 | 0:25±15 → 1:24±15 | 0.1 | 0.07 | VelPerpendicular | -2 / 10 | 0 |
| CUTS | 10536350143 8x8/OneShot flipbook | 0 | 0 | ff3725 | 0:48±6 1:48±6 | 1-2 | 0.03 | VelPerpendicular | 1 / 0.5 | 0 |
| Shockwave1 | 15726457027 burst | 0 | 0 | ffffff | 0:0±12.13 → 1:72.77±12.13 | 0.1-0.2 | 0.01 | VelPerpendicular | 0 / 3 | 0 |
| Cut1 | 12390165968 8x8/OneShot flipbook | 0 | 0 | ff3725 | 0:32±4 1:32±4 | 0.5-1 | 0.02 | VelPerpendicular | 1 / 3 | 0 |
| Cut2 | 13805841956 4x4/OneShot slash | 0 | 0 | ff3725 | 0:20±14 → 1:19.2±14 | 0.1 | 0.02 | VelPerpendicular | -1 / 10 | 0 |
| Dots2 | 9781687320 dot | 0 | 0 | ff360e | 0:0 → 1:0 | 0.1-1 | 80-300 | FacingCamera | 1 / 20 | 10 |
| 15 | 9281305957 ring | 0 | 0 | ffffff | 0:0±11.04 → 1:66.24±11.04 | 0.25-0.6 | 0.01 | VelPerpendicular | 0 / 5 | 0 |
| Fire | 14961587118 4x4/OneShot flipbook | 0 | 0 | ffffff | 0:12.94±5.65 1:12.94±6.59 | 0.1-0.3 | 0.01 | VelPerpendicular | 0.3 / 2 | 0 |
| RealisticRippleLoop | 11865187518 8x8/OneShot flipbook | 0 | 0 | ffd12b | 0:36 1:36 | 1.2 | 0.16 | FacingCamera | -1 / 3 | 0 |

**s**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 9281305957 ring | 4 | 0 | ffffff | 0:0±31.05 → 1:186.3±31.05 | 0.25-0.6 | 0.02 | VelPerpendicular | 0 / 5 | 0 |
| Crescents | 15314650876 4x4/OneShot flipbook | 10 | 0 | 0:ff672b 1:ff2915 | 0:0±3.75 → 1:93.75±3.75 | 0.35-0.55 | 0.01 | VelPerpendicular | -2 / 20 | 3.5 |
| Exploding | 13374130611 streak | 20 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 0.08:14.63 1:0 | 0.2-0.6 | 379.69-506.25 | VelParallel | 2 / 15 | 12 |
| Fire | 15314376121 4x4/OneShot flipbook | 20 | 0 | 0:ff672b 1:ff4719 | 0:0±3.75 → 1:11.25±3.75 | 0.45-0.75 | 168.75-180 | FacingCamera | 0.35 / 5 | 4 |
| Fire1 | 15314394993 4x4/OneShot flipbook | 20 | 0 | 0:ff672b 1:ff4719 | 0:0±3.75 → 1:26.25±3.75 | 0.45-0.55 | 168.75-180 | FacingCamera | 0 / 5 | 3 |
| Fire2 | 15314545396 4x4/OneShot flipbook | 20 | 0 | 0:ff672b 1:ff2b18 | 0:0±3.75 → 1:26.25±3.75 | 0.35-0.45 | 225-285 | FacingCamera | -3 / 5 | 3 |
| Flare | 10556525755 star | 30 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.13-0.25 | 0.02 | FacingCamera | 1 / 15 | 0 |
| Flare2 | 10598374841 flare | 20 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.3-1 | 0.04 | FacingCamera | 0 / 5 | 40 |
| Impact | 15407160710 2x2/OneShot lightning | 3 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:67.5 1:67.5 | 0.25 | 0 | FacingCamera | 1 / 5 | 0 |
| Impact2 | 15407092070 4x4/OneShot flipbook | 3 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:75.94±21.09 → 1:75.94±21.09 | 0.75 | 0.08 | VelPerpendicular | 1 / 5 | 0 |
| ParticleEmitter | 15840292831 swirl | 2 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:121.38±17.59 | 0.45-1.46 | 0.02 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 13722228396 4x4/OneShot flipbook | 20 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:22.5 | 0.45-1.46 | 225-810 | FacingCamera | 0 / 0 | 20 |
| ParticleEmitter | 14619765617 4x4/OneShot flipbook | 4 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:43.25±25.57 → 1:0 | 0.3-1 | 825.85 | VelParallel | 1 / 9 | 20 |
| ParticleEmitter | 15431912045 spark | 10 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:94.63±34.97 → 1:0 | 0.1-0.3 | 188.24 | VelParallel | 0 / 8 | 0 |
| ParticleEmitter | 15852721014 flare | 1 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:0 | 0.11 | 0.02 | FacingCamera | 1 / 8 | 0 |
| ParticleEmitter | 15020647902 ring | 3 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:90 | 0.25-0.67 | 0 | FacingCamera | 1 / 8 | 0 |
| ParticleEmitter | 14619765617 4x4/OneShot flipbook | 10 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:68.82 → 1:15.79±15.79 | 0.45-0.46 | 825.85 | FacingCamera | 1 / 9 | 20 |
| ParticleEmitter | 13722228396 4x4/OneShot flipbook | 20 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:22.5 | 0.45-1.46 | 225-810 | FacingCamera | 0 / 0 | 20 |
| ParticleEmitter | 16010661934 burst | 5 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:116.99 | 1-2 | 0.01 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 15098067965 crescent | 3 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:90 | 0.25-0.67 | 0 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 15269685466 ring | 2 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:0 → 1:121.38±17.59 | 0.3-1.6 | 0.02 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 15431912045 spark | 10 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:17.3±6.39 → 1:0 | 0.31-0.4 | 825.85 | VelParallel | 0 / 8 | 20 |
| ParticleEmitter | 8030760338 dot | 10 | 0 | 0:ff0000 0.4:ff5b1a 1:ff0000 | 0:5.66 1:0 | 0.3-0.6 | 855 | FacingCamera | 1 / 40 | 20 |
| Shockwave | 15314587909 burst | 5 | 0 | ff3a20 | 0:0±3.75 → 1:116.25±3.75 | 0.15-0.25 | 0.01 | VelParallel | 0 / 5 | 0 |
| ShockwaveGround1 | 15314730915 splat | 10 | 0 | 0:ff5c2b 1:ff2617 | 0:0±3.75 → 1:150±3.75 | 0.1-0.25 | 0.01 | VelPerpendicular | 0.25 / 2.75 | 3.5 |

Raw dump: `structure/Crimson_Slash_Explosion.txt` (every property).

Back to [[Hits]]
