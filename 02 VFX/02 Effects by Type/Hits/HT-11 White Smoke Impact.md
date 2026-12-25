---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A white shock impact with lingering smoke: a heavy landing or a big punch.
> - 20 emitters, 47 particles
> - Watched + read 2026-12-09

# HT-11 White Smoke Impact

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A white shock impact with lingering smoke: a heavy landing or a big punch. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **White Smoke Impact** (old name `main_impact`) |
| **Built from** | Part 5.55x6.15x2 (Transparency 1), one attachment, 20 emitters. |
| **Layers** | 20 emitters, 47 particles per play (EmitCount sum) |
| **Colours** | `ffffff` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A white star flash with a long streak and a light beam under it (0–0.03 s). Then white ring orbs appear, a big white puff (0.13–0.17 s) and swirling white rings. Grey smoke clouds with ring outlines linger and fade slowly until ~0.7 s and later.

**Video:** `batch3 other and favs.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-11 White Smoke Impact.jpg`

**How it's built**
- **All white** (`ffffff`) on all 20 layers. Every texture is a flipbook (2x2 or 4x4), with no plain sprites.
- **One-frame flash:** `main` layers (94431438472232, 112955185671593) live 0.03–0.04 s, about one frame at 30 fps.
- **Smoke at two speeds:** `smoke` 104917373499083 ×5 flies out at speed 17–35 and lives 0.8–2.6 s, while `smoke` 14006773822 stays put (speed 0, size 8.7).
- **Shockwave flipbooks:** 129638913127631, 105829439983765, 98161445784635 and 92353261735516, lives 0.25–1.3 s. `circle` 90970720514150 grows to size 14.
- The layers have no EmitDelay attribute, so everything fires at once.

**Worth reusing**
- A one-frame flash (life ~0.03 s) at full size reads as a hard "pop" before the shapes grow.
- Mix two kinds of smoke: one flying out fast and one sitting still and big. The impact keeps a body after the burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 20 | 47 | main ×5, smoke ×8, shockwave ×6, circle |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| main | 94431438472232 2x2/OneShot flipbook | 1 | 0 | ffffff | 0:5.82 1:5.82 | 0.03 | 0 | VelParallel | 0 / 5 | 0 |
| smoke | 104917373499083 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:0 → 1:3.42 | 0.8-1.2 | 29.11-34.94 | FacingCamera | 0 / 3 | 10 |
| main | 112955185671593 burst | 1 | 0 | ffffff | 0:5.17 1:5.17 | 0.04 | 0 | FacingCamera | 0 / 5 | 0 |
| smoke | 14006773822 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:0 → 1:8.83 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| smoke | 14006773822 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:0 → 1:8.99 | 1.07 | 0 | FacingCamera | 0 / 1 | 8 |
| shockwave | 129638913127631 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:8.02 | 0.5-0.6 | 0 | FacingCamera | 1 / 1 | 0 |
| shockwave | 105829439983765 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:7.94 | 0.25-0.3 | 0 | VelPerpendicular | 0 / 10 | 0 |
| smoke | 104917373499083 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:0 → 1:4.34 | 1.71-2.57 | 17.24-20.69 | FacingCamera | 0 / 0 | 8 |
| smoke | 14006773822 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:8.83 | 1.2 | 0 | FacingCamera | 0 / 0 | 0 |
| main | 112955185671593 burst | 2 | 0 | ffffff | 0:0 → 1:7.49 | 0.04 | 0 | FacingCamera | 0 / 5 | 0 |
| smoke | 104917373499083 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:0 → 1:3.48 | 0.86-1.28 | 27.68-33.22 | FacingCamera | 0 / 3 | 8 |
| shockwave | 105829439983765 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:11.1 | 0.28-0.33 | 0 | VelParallel | 0 / 5 | 0 |
| smoke | 14006773822 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:8.99 | 1.28 | 0 | FacingCamera | 0 / 0 | 8 |
| shockwave | 98161445784635 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:0 → 1:8.68 | 1.11-1.33 | 0 | VelPerpendicular | 0 / 5 | 0 |
| smoke | 104917373499083 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:0 → 1:4.26 | 1.6-2.4 | 18.14-21.76 | FacingCamera | 0 / 0 | 5 |
| shockwave | 92353261735516 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:9.86 | 0.5-0.6 | 0 | VelPerpendicular | 0 / 2 | 0 |
| main | 112955185671593 burst | 1 | 0 | ffffff | 0:0 → 1:6.4 | 0.04 | 0 | FacingCamera | 0 / 0 | 0 |
| circle | 90970720514150 burst | 1 | 0 | ffffff | 0:0 → 1:14.9 | 1-1.2 | 0 | FacingCamera | 0 / 2 | 0 |
| main | 94431438472232 2x2/OneShot flipbook | 1 | 0 | ffffff | 0:7.52 1:7.52 | 0.04 | 0 | VelPerpendicular | 0 / 5 | 0 |
| shockwave | 98161445784635 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:0 → 1:7.45 | 1-1.2 | 0 | FacingCamera | 0 / 2 | 0 |

Raw dump: `structure/White_Smoke_Impact.txt` (every property).

Back to [[Hits]]
