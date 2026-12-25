---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A red rings aura.
> - 72 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-46 Abyssal Red Aura

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A red rings aura. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.FX.FxStorage.Abyssal Red Aura` (was `Abyssal Red`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Folder Abyssal Red. 24 emitters, 48 beams. |
| **Layers** | 72 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `300001` `ff6366` `410001` `ff0004` `7d080a` `ff262a` `ff9378` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** From ~0.35 s red rings swirl round a ball to ~1.4 s.

**Video:** `videos/batch38.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0234 angles.jpg`

**How it's built**
- 24 emitters, 48 beams.

**Worth reusing**
- A red ring aura.

ChatGPT check: the gallery called it a "debuff". An aura.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 72 | 0 | Aura ×10, Waves ×12, Ring ×2, White Aura Flame ×24, Black Auras ×24 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Projectile**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura | 105410706857208 4x4/OneShot flipbook | ? | 0 | 300001 | 0:1.23±0.59 1:0.01 | 0.15-0.45 | 8.2-25.78 | FacingCamera | 0 / 15 | 15 |
| Aura | 105410706857208 4x4/OneShot flipbook | ? | 0 | ff6366 | 0:1.23±0.59 1:0.01 | 0.15-0.45 | 8.2-25.78 | FacingCamera | 0 / 0 | 15 |
| Aura | 113847227614788 4x4/OneShot flipbook | ? | 0 | 300001 | 0:1.23±0.59 1:0.01 | 0.15-0.45 | 8.2-25.78 | FacingCamera | 0 / 15 | 15 |
| Aura | 127080084565365 4x4/OneShot flipbook | ? | 0 | ff6366 | 0:1.23±0.59 1:0.01 | 0.15-0.45 | 8.2-25.78 | FacingCamera | 0 / 0 | 15 |
| Aura | 127080084565365 4x4/OneShot flipbook | ? | 0 | 300001 | 0:1.23±0.59 1:0.01 | 0.15-0.45 | 8.2-25.78 | FacingCamera | 0 / 15 | 15 |

**Projectile > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Waves | 139761684048900 crescent | ? | 0 | 410001 | 0:0.52 1:3.74±0.98 | 0.15-0.45 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Waves | 77923114488985 crescent | ? | 0 | ff0004 | 0:0.39 1:2.83±0.74 | 0.15-0.45 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Waves | 139761684048900 crescent | ? | 0 | 410001 | 0:0.52 1:3.74±0.98 | 0.15-0.45 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Waves | 77923114488985 crescent | ? | 0 | ff0004 | 0:0.39 1:2.83±0.74 | 0.15-0.45 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Waves | 139761684048900 crescent | ? | 0 | 410001 | 0:0.52 1:3.74±0.98 | 0.15-0.45 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Waves | 139761684048900 crescent | ? | 0 | 410001 | 0:0.52 1:3.74±0.98 | 0.15-0.45 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Ring | 129727221973521 ring | ? | 0 | 7d080a | 0:2.97 1:2.97 | 1 | 0 | FacingCamera | 0 / 1 | 0 |

**Explosion > Beams**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| White Aura Flame | 4979919970 smoke | ? | 0 | ff262a |  | None | None | FacingCamera | 1 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Black Auras | 76234974546283 streak | ? | 0 | ff9378 |  | None | None | FacingCamera | 0 / 1 | 0 |

**Explosion**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura | 127080084565365 4x4/OneShot flipbook | ? | 0 | 300001 | 0:5.24±2.53 1:0.04 | 0.15-0.45 | 35-110 | FacingCamera | 0 / 15 | 15 |
| Aura | 105410706857208 4x4/OneShot flipbook | ? | 0 | 300001 | 0:5.24±2.53 1:0.04 | 0.15-0.45 | 35-110 | FacingCamera | 0 / 15 | 15 |
| Aura | 105410706857208 4x4/OneShot flipbook | ? | 0 | ff6366 | 0:5.24±2.53 1:0.04 | 0.15-0.45 | 35-110 | FacingCamera | 0 / 0 | 15 |
| Aura | 113847227614788 4x4/OneShot flipbook | ? | 0 | 300001 | 0:5.24±2.53 1:0.04 | 0.15-0.45 | 35-110 | FacingCamera | 0 / 15 | 15 |
| Aura | 127080084565365 4x4/OneShot flipbook | ? | 0 | ff6366 | 0:5.24±2.53 1:0.04 | 0.15-0.45 | 35-110 | FacingCamera | 0 / 0 | 15 |

**Explosion > Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ring | 129727221973521 ring | ? | 0 | 7d080a | 0:13 1:13 | 1 | 0.01 | FacingCamera | 0 / 1 | 0 |
| Waves | 139761684048900 crescent | ? | 0 | 410001 | 0:2.6 1:18.85±4.95 | 0.15-0.45 | 0.01 | VelPerpendicular | 0 / 5 | 0 |
| Waves | 77923114488985 crescent | ? | 0 | ff0004 | 0:1.97 1:14.26±3.75 | 0.15-0.45 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Waves | 139761684048900 crescent | ? | 0 | 410001 | 0:2.6 1:18.85±4.95 | 0.15-0.45 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Waves | 139761684048900 crescent | ? | 0 | 410001 | 0:3.96 1:28.68±7.53 | 0.15-0.45 | 0.02 | VelPerpendicular | 0 / 0 | 0 |
| Waves | 77923114488985 crescent | ? | 0 | ff0004 | 0:2.99 1:21.68±5.7 | 0.15-0.45 | 0.02 | VelPerpendicular | 1 / 15 | 0 |
| Waves | 139761684048900 crescent | ? | 0 | 410001 | 0:3.96 1:28.68±7.53 | 0.15-0.45 | 0.02 | VelPerpendicular | 0 / 5 | 0 |

Raw dump: `structure/Abyssal_Red_Aura.txt` (every property).

Back to [[Auras]]
