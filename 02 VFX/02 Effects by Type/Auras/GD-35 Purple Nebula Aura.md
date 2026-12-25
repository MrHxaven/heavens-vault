---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A dark purple nebula aura with dust, cubes and beams around a rig.
> - 58 emitters, 630 particles
> - Watched + read 2026-12-10

# GD-35 Purple Nebula Aura

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A dark purple nebula aura with dust, cubes and beams around a rig. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Purple Nebula Aura` (was `Nebula`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Nebula. 56 emitters, 2 beams, 1 meshes. |
| **Layers** | 58 emitters, 630 particles per play (EmitCount sum) |
| **Colours** | `7455ff` `000000` `9985ff` `1b143d` `44348e` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Faint purple mist and a bright purple flare stay around a rig from 0 s to ~2.4 s. Dim. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Purple Nebula Aura refilm.jpg`):** Barely visible: faint violet streaks above a small rig even with the loops on. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Purple Nebula Aura switched on.jpg`):** Still almost nothing: a faint violet glow at the feet of a tiny rig.

**Video:** `videos/batch33.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0192 angles.jpg`

**How it's built**
- 56 emitters, 2 beams, `PurpleAura` 8x8 ×12, `BLackDust`.

**Worth reusing**
- Black + purple dust loops.

ChatGPT check: the gallery called it an "environment". It is an aura.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 58 | 630 | PurpleAura ×6, BlackAura ×6, BLackDust ×2, Cubes ×2, Debri ×4, Dust ×2, Lines ×2, smoke2 ×2, smoke3 ×2, smoke ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Head**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| PurpleAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |
| BlackAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |

**Torso**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BlackAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:5.19 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |
| PurpleAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:5.19 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |

**Left Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| PurpleAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |
| BlackAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |

**Right Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| PurpleAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |
| BlackAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |

**Left Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| PurpleAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |
| BlackAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |

**Right Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| PurpleAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |
| BlackAura | 12683695494 8x8/OneShot flipbook | ? | 0 | 7455ff | 0:0 → 1:1.9 | 2.8-3.1 | 0 | FacingCamera | 0 / 0 | 1 |

**HumanoidRootPart > partistop**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BLackDust | 100300862060592 4x4/Loop@20 missing | ? | 0 | 000000 | 0:1.52 → 1:5 | 1 | 2-4 | FacingCamera | 0 / 10 | 1 |
| Cubes | 13273852131 shape | 20 | 0 | 7455ff | 0:0.5 1:0.5 | 0.5-0.8 | 5-10 | FacingCameraWorldUp | 0.66 / 1 | 0.98 |
| Debri | 77314639029763 streak | ? | 0 | 7455ff | 0:0.45 1:0 | 0.5-0.8 | 5-10 | VelParallel | 1 / 25 | 1 |
| Debri | 137030586714000 2x2/OneShot debris | 55 | 0 | 7455ff | 0:0.23 1:0 | 1.9-2.25 | 6-12 | FacingCamera | 1 / 8 | 1 |
| Dust | 100300862060592 4x4/Loop@20 missing | ? | 0 | 7455ff | 0:1.52 → 1:5 | 1 | 2-4 | FacingCamera | 1 / 10 | 1 |
| Lines | 11226108137 streak | 20 | 0 | 7455ff | 0:0.5 1:0.5 | 0.5-0.8 | 5-10 | FacingCameraWorldUp | 0.66 / 1 | 0.98 |
| smoke2 | 13401485455 swirl | 20 | 0 | 7455ff | 0:0.24 → 1:15 | 8 | 0.1 | FacingCamera | 1 / 1 | 1 |
| smoke3 | 93245648535243 sphere | ? | 0 | 7455ff | 0:0 → 1:4.76 | 3 | 0 | FacingCamera | 1 / 1 | 0 |
| smoke | 98792625311685 sphere | 20 | 0 | 7455ff | 0:3.33 → 1:8.33 | 3 | 0.1 | FacingCamera | 0.5 / 1 | 1 |

**HumanoidRootPart > partistop > Star**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| shine | 1847258023 flare | ? | 0 | 7455ff | 0:20 1:20 | 3 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| star | 8037777212 sparkle | ? | 0 | 7455ff | 0:20 1:20 | 3 | 0 | FacingCameraWorldUp | 1 / 1 | 0 |
| black star | 101786769953348 sparkle | ? | 0 | 9985ff | 0:10 1:10 | 3 | 0 | FacingCameraWorldUp | 0.5 / 1 | 0 |
| teststar1 | 101786769953348 sparkle | 0 | 0 | 0:7455ff 1:1b143d | 0:8 1:8 | 3 | 0.03 | VelParallel | 1 / 1 | 0 |
| testStar Shape | 17391818367 sparkle | 0 | 0 | 0:7455ff 1:1b143d | 0:5 1:5 | 3 | 0.03 | FacingCamera | 1 / 1 | 0 |
| teststar | 101786769953348 sparkle | 0 | 0 | 0:7455ff 1:1b143d | 0:5 1:5 | 3 | 0.03 | VelParallel | 1 / 1 | 0 |

**HumanoidRootPart > ground**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ground fog 1 | 95981596731268 swirl | 20 | 0 | 0:44348e 1:7455ff | 0:0 → 1:19.29 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Hid Ground fog 1 | 90794097141486 swirl | 20 | 0 | 7455ff | 0:0 → 1:38.58 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Ground fog 2 | 17218042034 ring | 20 | 0 | 7455ff | 0:0 → 1:24.11 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Ground fog 3 | 1525327413 smoke | 20 | 0 | 0:000000 1:7455ff | 0:0 → 1:38.58 | 3 | 0 | VelPerpendicular | 0.85 / 0 | 0 |
| Ground fog 4 | 258126401 smoke | 20 | 0 | 7455ff | 0:0 → 1:28.94 | 3 | 0 | VelPerpendicular | 0.85 / 0 | 0 |
| Ground fog 5 | 72302626415815 swirl | 20 | 0 | 0:000000 1:7455ff | 0:0 → 1:28.94 | 3 | 0 | VelPerpendicular | 1 / 0 | 0 |
| Ground fog 6 | 76056597100004 swirl | 20 | 0 | 0:44348e 1:7455ff | 0:0 → 1:19.29 | 3 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Ground fog 7 | 7150933366 ring | 20 | 0 | 0:000000 1:7455ff | 0:0 → 1:24.11 | 3 | 0 | VelPerpendicular | 1 / 0 | 0 |
| Ground fog 8 | 1525327413 smoke | 20 | 0 | 0:44348e 1:7455ff | 0:0 → 1:38.58 | 3 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Ground fog 9 | 18950556384 swirl | 20 | 0 | 0:44348e 1:7455ff | 0:0 → 1:19.29 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Ground fog 10 | 76056597100004 swirl | 20 | 0 | 000000 | 0:0 → 1:20.99 | 3 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Ground fog 11 | 126203834853784 swirl | 20 | 0 | 0:44348e 1:7455ff | 0:0 → 1:24.29 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Sigil 1 | 14221329252 circle | 20 | 0 | 0:44348e 1:7455ff | 0:0 → 1:19.29 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Sigil 2 | 14221329252 circle | 20 | 0 | 0:44348e 1:7455ff | 0:5 1:5 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Sigil 3 | 14221329252 circle | 20 | 0 | 0:44348e 1:7455ff | 0:10 1:10 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Sigil 4 | 14221329252 circle | 20 | 0 | 0:44348e 1:7455ff | 0:5 1:5 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Sigil 5 | 14221329252 circle | 20 | 0 | 0:44348e 1:7455ff | 0:10 1:10 | 3 | 0 | VelPerpendicular | 0.85 / 1 | 0 |
| Sigil 6 | 17511004183 circle | 20 | 0 | 0:44348e 1:7455ff | 0:10 1:10 | 3 | 0 | VelPerpendicular | 1 / 1 | 0 |
| purple full beam | 15687629443 swirl | ? | 0 | 7455ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| black full beam | 15687629443 swirl | ? | 0 | 000000 |  | None | None | FacingCamera | 0 / 1 | 0 |

**HumanoidRootPart > partisground**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BLackDust | 100300862060592 4x4/Loop@20 missing | ? | 0 | 000000 | 0:1.52 → 1:5 | 1 | 2-4 | FacingCamera | 0 / 10 | 1 |
| Cubes | 13273852131 shape | 20 | 0 | 7455ff | 0:0.5 1:0.5 | 0.5-0.8 | 5-10 | FacingCameraWorldUp | 0.66 / 1 | 0.98 |
| Debri | 77314639029763 streak | ? | 0 | 7455ff | 0:0.45 1:0 | 0.5-0.8 | 5-10 | VelParallel | 1 / 25 | 1 |
| Debri | 137030586714000 2x2/OneShot debris | 55 | 0 | 7455ff | 0:0.23 1:0 | 1.9-2.25 | 6-12 | FacingCamera | 1 / 8 | 1 |
| Dust | 100300862060592 4x4/Loop@20 missing | ? | 0 | 7455ff | 0:1.52 → 1:5 | 1 | 2-4 | FacingCamera | 1 / 10 | 1 |
| smoke1 | 98792625311685 sphere | 20 | 0 | 7455ff | 0:3.33 → 1:8.33 | 3 | 0.1 | FacingCamera | 0.5 / 1 | 1 |
| Lines | 11226108137 streak | 20 | 0 | 7455ff | 0:0.5 1:0.5 | 0.5-0.8 | 5-10 | FacingCameraWorldUp | 0.66 / 1 | 0.98 |
| smoke2 | 13401485455 swirl | 20 | 0 | 7455ff | 0:0.24 → 1:15 | 8 | 0.1 | FacingCamera | 1 / 1 | 1 |
| smoke3 | 93245648535243 sphere | ? | 0 | 7455ff | 0:0 → 1:4.76 | 3 | 0 | FacingCamera | 1 / 1 | 0 |
| smoke4 | 11355872735 8x8/Loop@5-10 flipbook | ? | 0 | 7455ff | 0:7.5±3.19 1:7.5±3.16 | 2-4 | 0 | FacingCamera | 1 / 0.1 | 0 |
| fog | 11336710093 4x4/OneShot flipbook | 0 | 0 | 7455ff | 0:10 1:10 | 3-6 | 0 | VelParallel | 1 / 0.2 | 0 |

Raw dump: `structure/Purple_Nebula_Aura.txt` (every property).

Back to [[Auras]]
