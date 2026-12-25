---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Purple magic crystal burst that lingers (slash finisher or dark-magic hit).
> - 49 emitters, 73 particles
> - Watched + read 2026-12-09

# EX-03 Violet Crystal Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Purple magic crystal burst that lingers (slash finisher or dark-magic hit). |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Full Explosion > **Violet Crystal Burst** (old name `purple-slash`) |
| **Built from** | Parts slash1 (center, lights) and impact (Part, center, impact-center), 49 emitters and 9 mesh models. Many slash1 layers have no EmitCount attribute (`?`). |
| **Layers** | 49 emitters, 73 particles per play (EmitCount sum) |
| **Colours** | `3d47ff` `a34aff` `6038e8` `7433ff` `3d46ff` `ff3def` `74e1ff` `000000` `18ff0c` `1c20ff` `ffffff` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A faint purple glow on the floor (0.13–0.37 s), then a big white-pink X star flash (0.40–0.50 s), then a cluster of purple crystals and violet lightning with teal and green glows. It holds and slowly darkens to a purple-black cracked base, ~2.5 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Crystal Burst refilm.jpg`):** Violet floor glow, then a ring of violet crystal shards bursting outward; from above a violet four-point star, then a dark-violet shard cluster.

**Video:** `03 purple-slash.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/03 purple-slash shot2.jpg`, `sheets/03 purple-slash shot3.jpg`, `sheets/03 purple-slash shot4.jpg`

**How it's built**
- Palette: violet `a34aff`, blue-violet `3d46ff` / `7433ff`, pink `ff3def`, black.
- The slash1 layers with no EmitCount are likely enabled by a script or by EmitDuration; I could not tell which (unverified). The 0.4 s wait before the X flash is not in any EmitDelay; it may come from the 9 meshes or from my stage (unverified).
- The impact part holds `crescents`, `impact1-3`, `outer-rings` and `ripple-waves`; the long crystal hold is the meshes.

**Worth reusing**
- A long crystal or lightning hold after a short X flash makes a magic hit feel like it leaves something behind.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 49 | 73 | right ×2, long ×2, glow ×4, shard ×2, glow-shard ×2, faded-shard ×2, left ×2, smoke2 ×2, smoke ×3, shard4 ×2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**slash1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| right | 13371641256 shape | ? | 0 | 0:3d47ff 1:a34aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| long | 13371641256 shape | ? | 0 | 6038e8 |  | None | None | FacingCamera | 1 / 1 | 0 |
| left | 13371641256 shape | ? | 0 | 0:3d47ff 1:a34aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| smoke2 | 13371214265 smoke | ? | 0 | 3d46ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| right | 13371641256 shape | ? | 0 | 0:3d47ff 1:a34aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| long | 13371641256 shape | ? | 0 | 6038e8 |  | None | None | FacingCamera | 1 / 1 | 0 |
| left | 13371641256 shape | ? | 0 | 0:3d47ff 1:a34aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| smoke2 | 13371214265 smoke | ? | 0 | 3d46ff |  | None | None | FacingCamera | 1 / 1 | 0 |

**slash1 > center**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| glow | 12160798454 glow | 0 | 0 | 7433ff | 0:15 1:15 | 2 | 0 | FacingCamera | 0 / 4 | 0 |
| shard | 13417032203 streak | 0 | 0 | 7433ff | 0:6 1:6 | 2 | 0 | VelPerpendicular | 1 / 1 | 0 |
| glow-shard | 12160798454 glow | 0 | 0 | 3d47ff | 0:0 0.5:10 1:0 | 8 | 0 | VelPerpendicular | 1 / 1 | 0 |
| faded-shard | 13410128984 streak | 0 | 0 | 3d47ff | 0:0 0.5:6.89 1:0 | 8 | 0 | VelPerpendicular | 1 / 1 | 0 |
| glow-shard | 12160798454 glow | 0 | 0 | 3d47ff | 0:0 0.5:10 1:0 | 8 | 0 | VelPerpendicular | 1 / 1 | 0 |
| faded-shard | 13410128984 streak | 0 | 0 | 3d47ff | 0:0 0.5:6.89 1:0 | 8 | 0 | VelPerpendicular | 1 / 1 | 0 |
| glow | 12160798454 glow | 0 | 0 | 7433ff | 0:15 1:15 | 2 | 0 | FacingCamera | 0 / 4 | 0 |
| shard | 13417032203 streak | 0 | 0 | 7433ff | 0:6 1:6 | 2 | 0 | VelPerpendicular | 1 / 1 | 0 |

**slash1 > lights**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| smoke | 12823974848 4x4/Loop@5-15 flipbook | 0 | 0 | 0:7433ff 1:ff3def | 0:0±1 → 1:5±1 | 1.25-2 | 4-8 | FacingCamera | 1 / 4 | 1.5 |
| shard4 | 12860827734 4x4/OneShot flipbook | 0 | 0 | 3d46ff | 0:1.28 0.5:4.01±1.4 1:1.01 | 2-4 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| shards | 12844904134 4x4/OneShot flipbook | 0 | 0 | ff3def | 0:5.02 0.5:7.9±1.25 1:5.02 | 1 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| shard2 | 12860827734 4x4/OneShot flipbook | 0 | 0 | a34aff | 0:5.02 0.5:7.9±1.25 1:5.02 | 1 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| circles | 11720115906 dot | 0 | 0 | a34aff | 0:0 0.1:0.4±0.05 1:0 | 2-4 | 1-8 | FacingCamera | 0 / 4 | 1 |
| shard3 | 12860827734 4x4/OneShot flipbook | 0 | 0 | 74e1ff | 0:1.28 0.5:2.84±0.54 1:1.01 | 1 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| black-smoke | 12823974848 4x4/Loop@5-10 flipbook | 0 | 0 | 000000 | 0:0±2 → 1:5±2 | 2-4 | 5-13 | FacingCamera | 0 / 0 | 1.25 |
| circles | 11720115906 dot | 0 | 0 | a34aff | 0:0 0.1:0.4±0.05 1:0 | 2-4 | 1-8 | FacingCamera | 0 / 4 | 1 |
| shard3 | 12860827734 4x4/OneShot flipbook | 0 | 0 | 74e1ff | 0:1.28 0.5:2.84±0.54 1:1.01 | 1 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| shard2 | 12860827734 4x4/OneShot flipbook | 0 | 0 | a34aff | 0:5.02 0.5:7.9±1.25 1:5.02 | 1 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| black-smoke | 12823974848 4x4/Loop@5-10 flipbook | 0 | 0 | 000000 | 0:0±2 → 1:5±2 | 2-4 | 5-13 | FacingCamera | 0 / 0 | 1.25 |
| shard4 | 12860827734 4x4/OneShot flipbook | 0 | 0 | 3d46ff | 0:1.28 0.5:4.01±1.4 1:1.01 | 2-4 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| shards | 12844904134 4x4/OneShot flipbook | 0 | 0 | ff3def | 0:5.02 0.5:7.9±1.25 1:5.02 | 1 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| smoke | 12823974848 4x4/Loop@5-15 flipbook | 0 | 0 | 0:7433ff 1:ff3def | 0:0±1 → 1:5±1 | 1.25-2 | 4-8 | FacingCamera | 1 / 4 | 1.5 |

**impact > center**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| glow2 | 13401773488 ring | 1 | 0 | 000000 | 0:0 → 1:25 | 2 | 0 | VelPerpendicular | 0 / 0 | 0 |
| ripple-waves | 12810256703 8x8/Loop@60 flipbook | 1 | 0 | 000000 | 0:0 → 1:25 | 3 | 0 | VelPerpendicular | -1 / 4 | 0 |
| shockwave | 13019841097 4x4/Loop@10 missing | 1 | 0 | a34aff | 0:0 → 1:25 | 1.5 | 0 | VelPerpendicular | 0 / 0 | 0 |
| circles | 13348146849 ring | 4 | 0 | 000000 | 0:0 → 1:30 | 0.5-0.8 | 0 | VelPerpendicular | 0 / 4 | 0 |
| impact1 | 13312871240 shape | 1 | 0 | a34aff | 0:15 1:15 | 1.5 | 0 | VelPerpendicular | 1 / 10 | 0 |
| crescents | 13450910969 2x2/OneShot ring | 3 | 0 | 0:a34aff 0.51:3d46ff 1:3d46ff | 0:0 → 1:20 | 0.2-0.5 | 0 | VelPerpendicular | 1 / 10 | 0 |
| impact3 | 13452273491 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:20 1:20 | 4 | 0 | VelPerpendicular | 0 / 0 | 0 |
| impact2 | 13452217224 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:15 1:15 | 3 | 0 | VelPerpendicular | 0 / 0 | 0 |
| glow | 13401773376 burst | 1 | 0 | 0:18ff0c 0.5:3d46ff 1:3d46ff | 0:0 → 1:25 | 1 | 0 | VelPerpendicular | 0 / 10 | 0 |
| outer-rings | 13409952468 4x4/Loop@5 flipbook | 4 | 0 | 0:a34aff 1:1c20ff | 0:0 → 1:30 | 1 | 0 | FacingCamera | 0 / 0 | 0 |
| leftover1 | 12985993958 smoke | 2 | 0 | 0:a34aff 1:3d46ff | 0:22.5 1:22.5 | 1.5-2.5 | 0 | VelPerpendicular | 1 / 4 | 0 |

**impact > impact-center**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| burst | 13401773376 burst | 4 | 0 | 3d46ff | 0:15.02 → 1:25 | 4 | 0 | VelPerpendicular | 0 / 10 | 0 |
| impact | 13417032203 streak | 5 | 0 | a34aff | 0:25.35 → 1:0 | 0.25-0.45 | 0 | VelPerpendicular | 1 / 4 | 0 |
| glow | 12160798454 glow | 1 | 0 | 7433ff | 0:0 → 1:25 | 4 | 0 | FacingCamera | 1 / 4 | 0 |
| faded-impact | 12160798454 glow | 12 | 0 | 0:a34aff 0.52:3d46ff 1:3d46ff | 0:0±1 → 1:9±1 | 2-4 | 0 | VelParallel | 0 / 4 | 0 |
| fast-burst | 13401773376 burst | 4 | 0 | 7433ff | 0:0±1 → 1:30±1 | 1 | 0 | VelParallel | 1 / 10 | 0 |
| flare | 13417142950 glow | 1 | 0 | ffffff | 0:25 1:25 | 2 | 0 | FacingCamera | 1 / 4 | 0 |

**impact > Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| smoke | 12823974848 4x4/Loop@2-5 flipbook | 13 | 0 | 0:a34aff 1:3d46ff | 0:0 → 1:5±2 | 1.5-2.5 | 0 | FacingCamera | 1 / 4 | 0 |
| black-smoke | 12823974848 4x4/Loop@2-5 flipbook | 13 | 0 | 000000 | 0:0±2 → 1:5±2 | 2-3 | 0 | FacingCamera | -1 / 1 | 0 |

Raw dump: `structure/Violet_Crystal_Burst.txt` (every property).

Back to [[Explosions]]
