---
tags: [vfx, effect, flash, studied]
---
> [!tldr] TL;DR
> - A warp flash with lens flares.
> - 16 emitters, 27 particles
> - Watched + read 2026-12-10

# GD-57 Warp Lens Flare

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Flash |
| **Use** | A warp flash with lens flares. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Warp Lens Flare` (was `WarpFlare`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part WarpFlare (4 x 1 x 2). 16 emitters. |
| **Layers** | 16 emitters, 27 particles per play (EmitCount sum) |
| **Colours** | `ff8f0f` `8102ff` `0048bc` `b3a9ff` `ffffff` `257cff` `73deff` `ff4010` `ffff00` `00ddff` `d50cff` `e100ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 140 studs: at ~0.6 s a big rainbow flare; at ~1.2 s green spots; fades to ~2.4 s.

**Video:** `videos/batch56.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0388 angles.jpg`

**How it's built**
- 16 emitters, `RainbowFlare` 300 studs.

**Worth reusing**
- Lens flares.

ChatGPT check: the gallery called it a "ground slam". A flash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 16 | 27 | circle-flare-line, flarebright, RainbowFlareFX ×2, flare, linear-flare3, Flare ×2, hexagon-flare-line, flare-offst, SunFlare, flare1 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| circle-flare-line | 14128174359 streak | 1 | 0 | ff8f0f | 0:60 1:60 | 5 | 0 | FacingCamera | 1 / 4 | 0 |
| flarebright | 10598374841 flare | 2 | 0 | 0:8102ff 0.47:0048bc 1:b3a9ff | 0:30 1:30 | 0.1-0.2 | 0 | FacingCamera | 1 / 3 | 15 |
| RainbowFlareFX | 12105193694 ring | 4 | 0 | ffffff | 0:300 1:300 | 1 | 0.8 | FacingCamera | 0 / 3 | 0 |
| flare | 17062426399 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:100 → 1:30 | 0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| linear-flare3 | 13816054573 glow | 1 | 0 | 257cff | 0:25 1:25 | 2 | 0 | FacingCamera | 1 / 4 | 0 |
| Flare | 14791203530 flare | 1 | 0 | ffffff | 0:130 1:130 | 1 | 0.32 | FacingCamera | 1 / 0.3 | 0 |
| hexagon-flare-line | 14128174572 streak | 1 | 0 | 73deff | 0:160 1:160 | 5 | 0 | FacingCamera | 1 / 4 | 0 |
| flare-offst | 14128174788 ring | 1 | 0 | ffffff | 0:160 1:160 | 5 | 0 | FacingCamera | 1 / 4 | 0 |
| Flare | 13909361910 smoke | 1 | 0 | 0:ff4010 0.14:ffff00 0.56:00dd | 0:30 → 1:100 | 0.1-0.3 | 0 | FacingCamera | 1 / 1 | 0 |
| SunFlare | 15688329284 burst | 1 | 0 | 334eff | 0:150 1:150 | 1.5-2 | 0 | FacingCamera | 1 / 15 | 0 |
| flare1 | 17834362349 flare | 5 | 0 | 363636 | 0:40 → 1:200 | 0.1-1 | 0 | FacingCamera | 1 / 1 | 0 |
| flare2 | 12160798454 glow | 1 | 0 | fff0b4 | 0:100 → 1:30 | 0.2 | 0 | FacingCamera | 1 / 1 | 0 |
| Flare 2 | 6583154921 ring | 4 | 0 | ffffff | 0:30 → 1:100 | 1 | 0.3 | VelPerpendicular | 1 / 1 | 0 |
| lensFlare | 14010452821 flare | 1 | 0 | 7889ff | 0:100 1:100 | 0.8 | 0 | FacingCamera | 1 / 10 | 0 |
| RainbowFlareFX | 12105193694 ring | 1 | 0 | ffffff | 0:40 → 1:200 | 1 | 0.8 | FacingCamera | 0 / 5 | 0 |
| rb-flare | 13417142950 glow | 1 | 0 | ffffff | 0:100 → 1:30 | 2 | 0 | FacingCamera | 1 / 4 | 0 |

Raw dump: `structure/Warp_Lens_Flare.txt` (every property).

Back to [[Flashes]]
