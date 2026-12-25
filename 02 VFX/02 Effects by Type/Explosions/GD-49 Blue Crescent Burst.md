---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - A blue burst of crescents.
> - 27 emitters, 209 particles
> - Watched + read 2026-12-10

# GD-49 Blue Crescent Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | A blue burst of crescents. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Blue Crescent Burst` (was `BlueExplosion`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part BlueExplosion (7 x 0 x 7). 27 emitters. |
| **Layers** | 27 emitters, 209 particles per play (EmitCount sum) |
| **Colours** | `3442ff` `393939` `3a3a3a` `406dff` `2d2d2d` `383838` `2e5bff` `2e3cff` `3741ff` `334eff` `ffffff` `242424` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a white-blue burst; at ~0.7 s blue rings; gone by ~1.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Crescent Burst refilm.jpg`):** Big white-blue cloud burst with blue crescent arcs and black shards; from above a full white burst with sparks.

**Video:** `videos/batch40.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0256 angles.jpg`

**How it's built**
- 27 emitters at -1.

**Worth reusing**
- Crescent rings after a burst.

ChatGPT check: the gallery called it an "explosion". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 26 | 199 | 2 ×5, BTip, Crescents ×4, Specs ×2, line ×2, line1, Tip, square, shards, ShockwaveFacingCam1 ... |
| 0.20 | 1 | 10 | specsbig |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 17317111249 4x4/OneShot flipbook | 8 | 0 | 3442ff | 0:2.55 0.54:10 1:10 | 0.3-0.4 | 0 | VelParallel | -1 / 35 | 0 |
| BTip | 17317111249 4x4/OneShot flipbook | 4 | 0 | 393939 | 0:2.55 0.54:9.01 1:9.85 | 0.3-0.35 | 0 | VelPerpendicular | -1 / 1 | 0 |
| 2 | 17317111249 4x4/OneShot flipbook | 4 | 0 | 3442ff | 0:0 0.43:8.59 1:10.28±1.9 | 0.3-0.4 | 0 | VelPerpendicular | -1 / 35 | 0 |
| Crescents | 16047548771 4x4/OneShot flipbook | 10 | 0 | 3a3a3a | 0:0 → 1:14.93±2.52 | 0.3 | 50 | VelPerpendicular | -1 / 1 | 30 |
| Crescents | 17613682860 ring | 2 | 0 | 406dff | 0:0 1:13.78±0.72 | 0.2 | 0 | VelPerpendicular | -1 / 10 | 0 |
| 2 | 17317111249 4x4/OneShot flipbook | 2 | 0 | 2d2d2d | 0:0 0.43:8.59 1:10.28±1.9 | 0.3-0.4 | 0 | VelPerpendicular | -1 / 1 | 0 |
| Specs | 8084996370 spark | 10 | 0 | 3442ff | 0:0 0.28:0.89±0.89 1:0 | 0.4-1.15 | 26.75-53.5 | FacingCamera | -1 / 15 | 3.5 |
| Specs | 8084996370 spark | 30 | 0 | 2d2d2d | 0:0 0.28:0.89±0.89 1:0 | 0.4-1.15 | 26.75-53.5 | FacingCamera | -1 / 5 | 3.5 |
| line | 13920637365 streak | 6 | 0 | 383838 | 0:0 → 1:0 | 0.3-0.4 | 50-70 | VelParallel | -2 / 5 | 3 |
| line | 13920637365 streak | 5 | 0 | 2e5bff | 0:0 → 1:0 | 0.3-0.4 | 50-60 | VelParallel | -1 / 15 | 3 |
| line1 | 13920637365 streak | 3 | 0 | 2e5bff | 0:0 → 1:0 | 0.25-0.3 | 70-80 | VelParallel | 1 / 35 | 3 |
| 2 | 17317111249 4x4/OneShot flipbook | 4 | 0 | 2d2d2d | 0:0 0.43:8.59 1:10.28±1.9 | 0.3-0.4 | 0 | VelPerpendicular | -1 / 1 | 0 |
| 2 | 17317111249 4x4/OneShot flipbook | 6 | 0 | 3442ff | 0:0 0.43:8.59 1:10.28±1.9 | 0.3-0.4 | 0 | VelPerpendicular | -1 / 35 | 0 |
| Tip | 17317111249 4x4/OneShot flipbook | 4 | 0 | 2e3cff | 0:2.55 0.54:9.01 1:9.85 | 0.3-0.35 | 0 | VelPerpendicular | -1 / 35 | 0 |
| square | 1195495135 square | 10 | 0 | 3442ff | 0:0 0.2:0.33±0.22 1:0 | 0.2-0.4 | 150 | FacingCamera | 0.5 / 25 | 15 |
| shards | 8114157061 streak | 25 | 0 | 3741ff | 0:1.03±0.5 → 1:0 | 0.5-0.8 | 40-60 | VelParallel | 1 / 15 | 5 |
| specsbig | 11583750711 dot | 10 | 0.2 | 3741ff | 0:0 → 1:0 | 0.85-1 | 50-60 | FacingCamera | 1 / 25 | 7 |
| ShockwaveFacingCam1 | 15386766846 4x4/OneShot flipbook | 1 | 0 | 334eff | 0:0 0.25:5.35±0.02 1:17.36 | 0.45 | 0.01 | FacingCamera | 1 / 15 | 0 |
| Crescents | 16047548771 4x4/OneShot flipbook | 10 | 0 | 406dff | 0:0 → 1:16.76±2.52 | 0.3 | 50 | VelPerpendicular | 1 / 15 | 30 |
| DarkSmoke1 | 15072761142 4x4/OneShot flipbook | 10 | 0 | ffffff | 0:5 1:10 | 0.65-0.75 | 10-75 | FacingCamera | 0 / 0 | 10 |
| Fire1 | 17730653813 4x4/OneShot flipbook | 5 | 0 | 242424 | 0:3.77±1.48 1:2.4 | 0.3-0.5 | 35-45 | FacingCamera | -3 / 1 | 3 |
| Fire1 | 17730653813 4x4/OneShot flipbook | 10 | 0 | 3442ff | 0:6.07±1.48 1:4.37 | 0.3-0.5 | 35-45 | FacingCamera | 1 / 15 | 3 |
| Fire2 | 17691952804 4x4/OneShot flipbook | 10 | 0 | 262626 | 0:2.17 0.45:6.07 1:4.92 | 0.1-0.6 | 20-35 | FacingCamera | -2 / 1 | 3 |
| GlowMain1 | 9973574373 ring | 1 | 0 | 306eff | 0:0 0.23:4.8 1:10 | 0.25 | 0.01 | FacingCamera | 1 / 5 | 0 |
| Shockwave1 | 10176632695 ring | 2 | 0 | 334eff | 0:0 → 1:9.51±0.49 | 0.2-0.25 | 0.01 | VelPerpendicular | 1 / 25 | 0 |
| Crescents | 17706608548 4x4/OneShot flipbook | 10 | 0 | 3442ff | 0:0 → 1:16.76±2.52 | 0.3 | 50 | VelPerpendicular | 1 / 35 | 30 |
| Fire1 | 17730607886 4x4/OneShot flipbook | 7 | 0 | 3442ff | 0:2.17 0.45:4.04 1:0 | 0.4-0.75 | 15-45 | FacingCamera | 0.5 / 15 | 3 |

Raw dump: `structure/Blue_Crescent_Burst.txt` (every property).

Back to [[Explosions]]
