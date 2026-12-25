---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Huge nuke: fireball, mushroom smoke, ground ring (ultimate finisher).
> - 68 emitters, 600 particles
> - Watched + read 2026-12-09

# EX-12 Mushroom Nuke Blast

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Huge nuke: fireball, mushroom smoke, ground ring (ultimate finisher). |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Nuke > **Mushroom Nuke Blast** (old name `Atomic Bomb`) |
| **Built from** | Parts EXP (Attachment, Particle, Start) and more, 68 emitters, 1 mesh model. Filmed from 220 studs. |
| **Layers** | 68 emitters, 600 particles per play (EmitCount sum) |
| **Colours** | `302f2c` `ff8741` `ff8c53` `ff8742` `ff6e34` `989898` `ff9b4a` `000000` `ec843e` `ff9946` `ff9035` `ff843d` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A dark ground ring with an orange ring (0.40–0.47 s; the 0.4 s wait is longer than any EmitDelay, so it is probably my stage, unverified). A fire cluster grows into a big fireball (0.6–1.0 s) while a white dust ring rolls over the ground (0.8–1.0 s). The fireball peaks at ~1.4–2 s with black and grey smoke billowing around it, and smoke towers remain past ~4.4 s.

**Video:** `12 Atomic Bomb.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/12 Atomic Bomb shot2.jpg`, `sheets/12 Atomic Bomb shot3.jpg`, `sheets/12 Atomic Bomb shot4.jpg`

**How it's built**
- EmitDelay steps 0, 0.03, 0.05, 0.1, 0.15 and 0.3 s build the blast in layers.
- `SparkDebris` ×80, `Rocks` ×10, `Ground1–3`, `Ripples2`, `MAIN GLOW` ×2, `Flash` (Brightness 20), many `Fire*` layers ×5–15 (Brightness 5–8) and `Smoke` / `Top` ×8–20.
- Palette: orange `ff8741` / `ff8c53` and white, with smoke `302f2c`.

**Worth reusing**
- The size comes from long lifetimes and many mid-bright fire layers (Brightness 5–8), not a brighter flash; Brightness 20 is enough for the flash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 62 | 580 | Top ×5, Specs2 ×4, Specs1 ×3, Specs, SparkDebris ×2, Rocks, Ripples2, Ground3, Ground2, Ground1 ... |
| 0.03 | 1 | 1 | Charge01 |
| 0.05 | 1 | 1 | Charge01 |
| 0.10 | 2 | 7 | Specs ×2 |
| 0.15 | 1 | 4 | Specs |
| 0.30 | 1 | 7 | Fire2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**EXP > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Top | 476778304 smoke | 10 | 0 | 302f2c | 0:30 1:30 | 6-8 | 166.97-278.29 | FacingCameraWorldUp | 0 / 1 | 10 |
| Specs2 | 8030760338 dot | 7 | 0 | ff8741 | 0:0 → 1:0 | 1.5-2 | 300.85-501.42 | FacingCamera | 0 / 8 | 22.5 |
| Specs1 | 8030760338 dot | 18 | 0 | ff8c53 | 0:0 0.34:4.63 1:0 | 4-5 | 750-1000 | FacingCamera | 0 / 8 | 22.5 |
| Specs | 8030760338 dot | 5 | 0 | ff8742 | 0:0 → 1:0 | 0.25-0.3 | 160.45-200.57 | VelParallel | 0 / 8 | 5 |
| SparkDebris | 11425255052 streak | 80 | 0 | ff6e34 | 0:4.5±3.06 1:0 | 3-4 | 90-300 | VelParallel | 1 / 5 | 3.75 |
| Rocks | 13711477548 mesh | 10 | 0 | 989898 | 0:4.45±2.76 1:0 | 1-1.25 | 371.05-463.81 | FacingCamera | 0 / 0.6 | 10 |
| Ripples2 | 14111022442 8x8/OneShot flipbook | 1 | 0 | ff9b4a | 0:80 1:80 | 0.5 | 0.04 | VelPerpendicular | 1 / 1 | 0 |
| Ground3 | 12263979438 burst | 1 | 0 | 000000 | 0:125 1:125 | 8 | 0.04 | VelPerpendicular | 0.3 / 6 | 0 |
| Ground2 | 7258803609 smoke | 5 | 0 | 000000 | 0:60 1:60 | 3 | 0.04 | VelPerpendicular | 0 / 6 | 0 |
| Ground1 | 12244619692 shape | 1 | 0 | ec843e | 0:60 1:60 | 3 | 0.04 | VelPerpendicular | 1 / 4 | 0 |
| Flash | 11425477167 flare | 3 | 0 | ff9946 | 0:0 0.19:50.7 1:0 | 0.1-0.2 | 0 | FacingCamera | 1 / 20 | 0 |
| MAIN GLOW | 8030760338 dot | 1 | 0 | ff9035 | 0:250 1:250 | 0.2 | 0.01 | FacingCamera | 1 / 1 | 0 |
| MAIN GLOW | 8030760338 dot | 1 | 0 | ff843d | 0:75 1:75 | 0.2 | 0.01 | FacingCamera | 1 / 5 | 0 |

**EXP > Particle**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Outline | 8050136743 ring | 1 | 0 | ff9933 | 0:35.04 → 1:70.09 | 0.2 | 0.01 | VelPerpendicular | 0 / 6 | 0 |
| Crescents | 11548572707 smoke | 1 | 0 | ffffff | 0:35.92 → 1:70.95 | 0.5 | 0.07 | VelPerpendicular | 1 / 0.1 | 0 |
| Specs1 | 8030760338 dot | 10 | 0 | ffa255 | 0:0 → 1:0 | 0.5-0.75 | 154.97-387.42 | FacingCamera | 0 / 4 | 15 |
| Glow2 | 8708637750 glow | 1 | 0 | ff9e5d | 0:0 → 1:30.99 | 0.25 | 0.03 | VelPerpendicular | 1 / 2 | 0 |
| Fire | 9216425423 4x4/OneShot flipbook | 1 | 0 | ff894e | 0:63.07 1:63.07 | 0.3 | 0.06 | VelPerpendicular | 0 / 8 | 0 |

**EXP > Start**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Swirl2 | 8153562120 crescent | 2 | 0 | ffffff | 0:69.7 1:69.7 | 1-1.5 | 3.49-4.65 | VelPerpendicular | 1 / 0.01 | 0 |
| Swirl1 | 8153562120 crescent | 2 | 0 | ffffff | 0:55.18 1:55.18 | 0.5-1 | 8.13 | VelPerpendicular | 1 / 0.01 | 0 |
| Specs2 | 8030760338 dot | 5 | 0 | ff8a4f | 0:0 0.35:32.11±8.83 1:0 | 0.2-0.3 | 722.47-963.29 | FacingCamera | 0 / 4 | 25 |
| Specs1 | 8030760338 dot | 5 | 0 | ff964b | 0:0 → 1:0 | 0.25-0.3 | 200.69-240.82 | VelParallel | 0.5 / 3 | 5 |
| SparkDebris | 7483357409 streak | 7 | 0 | ff743d | 0:80.27 → 1:0 | 0.5-0.75 | 697.04-813.21 | VelParallel | 0 / 7 | 25 |
| Glow1 | 8708637750 glow | 1 | 0 | ff9a52 | 0:0 0.27:29.6 1:41.14 | 0.25 | 0 | FacingCamera | 1 / 1 | 0 |
| Charge1 | 8133065785 ring | 1 | 0 | ff953e | 0:0 → 1:80.27 | 0.15 | 0 | FacingCamera | 0 / 10 | 0 |
| Charge01 | 10529371971 ring | 1 | 0 | ffffff | 0:0 → 1:102.75 | 0.76 | 0.12 | VelPerpendicular | 1 / 0.05 | 0 |
| Charge01 | 10529371971 ring | 1 | 0 | ffffff | 0:0 → 1:154.13 | 0.76 | 0.18 | VelPerpendicular | 1 / 0.05 | 0 |

** **

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Smoke | 11397993418 4x4/Loop@5 flipbook | 15 | 0 | 616161 | 0:35 1:35 | 8-10 | 1-350 | FacingCamera | 1 / 1 | 5 |
| Specs2 | 8030760338 dot | 7 | 0 | ff8741 | 0:0 → 1:0 | 2-5 | 5-350 | FacingCamera | 0 / 8 | 22.5 |
| Fire2 | 11397993418 4x4/Loop@6 flipbook | 7 | 0.3 | ff8c53 | 0:22.5 1:22.5 | 2-3 | 0.01 | FacingCamera | 0 / 5 | 7 |
| Specs3 | 8030760338 dot | 5 | 0 | ff8741 | 0:0 → 1:0 | 3-5 | 0.01 | FacingCamera | 0 / 8 | 22.5 |
| Specs2 | 8030760338 dot | 7 | 0 | ff8741 | 0:0 → 1:0 | 2-5 | 5-10 | FacingCamera | 0 / 8 | 22.5 |
| Specs | 8030760338 dot | 4 | 0.15 | ff8c39 | 0:65 1:65 | 2.25-2.5 | 15 | FacingCamera | 1 / 4 | 25 |
| Specs | 8030760338 dot | 3 | 0.1 | ff8c39 | 0:45 1:45 | 2.25-2.5 | 0.01 | FacingCamera | 1 / 4 | 25 |
| Specs | 8030760338 dot | 4 | 0.1 | ff8c39 | 0:45 1:45 | 2-2.5 | 0.1 | FacingCamera | 1 / 4 | 25 |

**  > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Top | 476778304 smoke | 8 | 0 | 302f2c | 0:20 1:20 | 4-8 | 450-650 | FacingCameraWorldUp | 0 / 1 | 10 |
| Top | 476778304 smoke | 12 | 0 | 302f2c | 0:20 1:20 | 4-8 | 350-500 | FacingCameraWorldUp | 0 / 1 | 10 |
| Specs3 | 8030760338 dot | 15 | 0 | ff8741 | 0:0 → 1:0 | 2-3.5 | 750-1250 | FacingCamera | 0 / 8 | 22.5 |
| Smoke1 | 11397993418 4x4/Loop@4 flipbook | 20 | 0 | 585858 | 0:60 1:60 | 8-10 | 1-600 | FacingCamera | 0 / 5 | 5 |
| Fire20 | 11397993418 4x4/Loop@1 flipbook | 8 | 0 | ff8c53 | 0:15 1:15 | 2-3 | 2-150 | FacingCamera | 0 / 5 | 5 |
| S1 | 11397993418 4x4/Loop@1 flipbook | 5 | 0 | 1f1f1f | 0:22.5 1:22.5 | 3-4 | 2-200 | FacingCamera | 0 / 3 | 4 |
| S2 | 11397993418 4x4/Loop@1 flipbook | 15 | 0 | 1a1a1a | 0:25 1:25 | 3-4 | 2-275 | FacingCamera | 0 / 4 | 5 |
| Fire2 | 11397993418 4x4/Loop@5 flipbook | 5 | 0 | ff8c53 | 0:20 1:20 | 1.75-2.75 | 2-150 | FacingCamera | 0 / 5 | 4 |
| Fire1 | 10395250849 shape | 8 | 0 | ff8b55 | 0:15 1:15 | 0.55-0.65 | 5-200 | FacingCamera | 0 / 5 | 4 |
| Fire001 | 11397993418 4x4/Loop@6 flipbook | 15 | 0 | ff8b55 | 0:20 1:20 | 1-2 | 200-300 | FacingCamera | 0 / 5 | 6 |
| SB2 | 10395250849 shape | 10 | 0 | 191919 | 0:15 1:15 | 1-2 | 200-350 | FacingCamera | 0 / 5 | 6 |
| Fire00 | 10395250849 shape | 10 | 0 | ff8b55 | 0:13 1:13 | 0.55-0.6 | 75-100 | FacingCamera | 0 / 5 | 5 |
| Fire001 | 10395250849 shape | 15 | 0 | ff8b55 | 0:15 1:15 | 1-2 | 200-350 | FacingCamera | 0 / 5 | 6 |
| Fire0 | 10395250849 shape | 8 | 0 | ff8b55 | 0:15 1:15 | 0.55-0.65 | 5-200 | FacingCamera | 0 / 5 | 4 |
| SB1 | 10395250849 shape | 5 | 0 | 191919 | 0:15 1:15 | 0.55-0.65 | 5-300 | FacingCamera | 0 / 5 | 4 |
| Specs4 | 8030760338 dot | 25 | 0 | ff8741 | 0:0 → 1:0 | 3-5 | 500-1250 | FacingCamera | 0 / 8 | 22.5 |
| Smoke2 | 14332684462 4x4/OneShot missing | 15 | 0 | 434343 | 0:60 1:60 | 8-10 | 1-600 | FacingCamera | 0 / 3 | 5 |
| Fire002 | 14332684462 4x4/OneShot missing | 8 | 0 | 0:ff8d54 0.08:ff8d54 0.18:342b | 0:20 1:20 | 2-3 | 225-300 | FacingCamera | 0 / 6 | 7 |
| MAIN GLOW | 8030760338 dot | 4 | 0 | ff8533 | 0:800 1:800 | 6 | 0.01 | VelPerpendicular | 1 / 0.01 | 0 |
| Fire3 | 10395250849 shape | 10 | 0 | ff8c53 | 0:17.5 1:17.5 | 1.5-2 | 200-250 | FacingCamera | 0 / 5 | 7 |
| Top | 476778304 smoke | 10 | 0 | 302f2c | 0:30 1:30 | 4-8 | 166.97-278.29 | FacingCameraWorldUp | 0 / 1 | 10 |
| Fire2 | 11397993418 4x4/Loop@6 flipbook | 15 | 0 | ff8c53 | 0:22.5 1:22.5 | 1.5-2.5 | 200-300 | FacingCamera | 0 / 5 | 7 |
| S3 | 11397993418 4x4/Loop@1 flipbook | 15 | 0 | 181818 | 0:22.5 1:22.5 | 4-5 | 200-300 | FacingCamera | 0 / 4.5 | 7 |
| SB3 | 10395250849 shape | 8 | 0 | 181818 | 0:17.5 1:17.5 | 2-3 | 225-275 | FacingCamera | 0 / 5 | 7 |
| Smokey | 11397993418 4x4/Loop@3 flipbook | 25 | 0 | 262626 | 0:17.5 1:17.5 | 2-2.5 | 300 | FacingCamera | 0 / 3.5 | 6 |
| MAIN GLOW | 8030760338 dot | 4 | 0 | ff8533 | 0:800 1:800 | 5 | 0.01 | FacingCamera | 1 / 0.01 | 0 |
| Fire0 | 14332684462 4x4/OneShot missing | 8 | 0 | 0:ff8d54 0.08:ff8d54 0.18:342b | 0:20 1:20 | 2-3 | 175-275 | FacingCamera | 0 / 6 | 7 |
| Embers | 10205180639 dot | 20 | 0 | ff4c2c | 0:0 0.17:6.09±0.66 1:0 | 2-3 | 300-750 | VelParallel | 0 / 10 | 12 |
| Charge01 | 10529371971 ring | 1 | 0.03 | ffffff | 0:0 → 1:116.76 | 0.65 | 0.13 | VelPerpendicular | 1 / 0.01 | 0 |
| Fire0 | 10395250849 shape | 8 | 0 | ff8b55 | 0:20 1:20 | 0.55-0.65 | 5-200 | FacingCamera | 0 / 5 | 4 |
| Top | 476778304 smoke | 5 | 0 | 302f2c | 0:20 1:20 | 4-8 | 1-20 | FacingCameraWorldUp | 0 / 1 | 0 |
| Smokey | 11397993418 4x4/Loop@3 flipbook | 25 | 0 | 262626 | 0:15 1:15 | 2.5-3 | 350 | FacingCamera | 0 / 3.5 | 6 |
| Charge01 | 10529371971 ring | 1 | 0.05 | ffffff | 0:0 → 1:140.11 | 0.65 | 0.16 | VelPerpendicular | 1 / 0.01 | 0 |

Raw dump: `structure/Mushroom_Nuke_Blast.txt` (every property).

Back to [[Explosions]]
