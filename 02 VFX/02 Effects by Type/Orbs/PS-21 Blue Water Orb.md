---
tags: [vfx, effect, orb, studied]
---
> [!tldr] TL;DR
> - A big blue water/energy orb with cross spikes, rings and a floor splash. A water ultimate or a charged ball.
> - 60 emitters, 34 particles
> - Watched + read 2026-12-10

# PS-21 Blue Water Orb

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Orb |
| **Use** | A big blue water/energy orb with cross spikes, rings and a floor splash. A water ultimate or a charged ball. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Blue Water Orb` (was `Water bal`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Model with a Folder: 2 dummies (`Dum`), 4 slanted bars (`Part b`), a floor Part (21x20), a `Ball`, a big hidden Part (21x10x19). 60 emitters and 8 Beams. |
| **Layers** | 60 emitters, 34 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `1486ff` `2667ff` `147aff` `267dff` `2c6fff` `b9cfff` `5f92ff` `c5d7ff` `9985ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A blue glowing orb with a swirling ring and a cross of four spikes, faint floor dots around it. Loops for the whole film. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Water Orb refilm.jpg`):** Small blue-white swirling orb held between four little rig parts; from above a blue diamond glow. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Blue Water Orb switched on.jpg`):** Blue water orb with a bright cyan core, blue spikes flaring up and a ring with four cross arms; much stronger than before.

**Video:** `videos/batch11.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0334 angles.jpg`

**How it's built**
- **The four spikes are the slanted `Part b` bars** (12.8 long, tilted 20°) with `dots` and `Bubs` on them.
- `Ball` attachment: `White`, `Impact`, `Slash`, `Outline`, `Rainbow`, `Flat`, `Blue`, `Lightning` and more, mostly 4x4 flipbooks in `2667ff`.
- Each `Dum` has an `Aura` on each limb and Beams (`Lightling` white→blue, 3 `Beam`s) on the torso: the orb is tied to the dummies.
- Floor: `Smoke` 8x8, `Circle`, `Wave` on the floor Part.

**Worth reusing**
- Slanted bar Parts with dots on them give a cross of spikes around an orb.

ChatGPT check: labelled "projectile / water". Close: a water orb, but it stays in place here.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 59 | 4 | Lightling ×4, Aura ×20, Beam ×12, dots ×5, Circle, Circle2, Wave, ParticleEmitter ×3, White, Impact ... |
| 0.30 | 1 | 30 | Smoke |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Folder > Dum > Torso**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightling | 6578829503 beam | ? | 0 | 0:ffffff 1:1486ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Beam | 12191903502 smoke | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 5697446711 ghost | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 12111991408 beam | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Lightling | 6578829503 beam | ? | 0 | 0:ffffff 1:1486ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Beam | 12191903502 smoke | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 5697446711 ghost | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 12111991408 beam | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Lightling | 6578829503 beam | ? | 0 | 0:ffffff 1:1486ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Beam | 12191903502 smoke | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 5697446711 ghost | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 12111991408 beam | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Lightling | 6578829503 beam | ? | 0 | 0:ffffff 1:1486ff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 12111991408 beam | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 5697446711 ghost | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Beam | 12191903502 smoke | ? | 0 | 147aff |  | None | None | FacingCamera | 1 / 1 | 0 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |

**Folder > Dum > Left Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |

**Folder > Dum > Right Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |

**Folder > Dum > Left Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |

**Folder > Dum > Right Leg**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |
| Aura | 15983860523 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:1 1:1 | 0.4-0.8 | 4 | FacingCamera | 1 / 1 | 7 |

**Folder > Part b**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| dots | 8084996370 spark | ? | 0 | 2667ff | 0:0 0.28:0.42±0.42 1:0 | 0.3-0.7 | 5 | FacingCamera | 1 / 1 | 0 |
| dots | 8084996370 spark | ? | 0 | 2667ff | 0:0 0.28:0.42±0.42 1:0 | 0.3-0.7 | 5 | FacingCamera | 1 / 1 | 0 |
| dots | 8084996370 spark | ? | 0 | 2667ff | 0:0 0.28:0.42±0.42 1:0 | 0.3-0.7 | 5 | FacingCamera | 1 / 1 | 0 |
| dots | 8084996370 spark | ? | 0 | 2667ff | 0:0 0.28:0.42±0.42 1:0 | 0.3-0.7 | 5 | FacingCamera | 1 / 1 | 0 |

**Folder > Floor blue\ > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Smoke | 13312500311 8x8/OneShot flipbook | 30 | 0.3 | 2667ff | 0:0±2.27 → 1:15.9±2.27 | 2 | 16.52-91.76 | FacingCamera | 1 / 1 | 9.5 |
| Circle | 16454617188 4x4/OneShot flipbook | ? | 0 | 267dff | 0:0 → 1:15.86 | 1 | 0 | VelPerpendicular | 0.6 / 1 | 0 |
| Circle2 | 13992057187 8x8/OneShot ring | ? | 0 | 267dff | 0:0 → 1:19.03 | 0.6 | 0 | VelPerpendicular | 0.6 / 1 | 0 |
| Wave | 16431278516 4x4/OneShot flipbook | 1 | 0 | 2667ff | 0:6.07 0.4:9.25 1:12.44 | 0.8-1.1 | 6.93-12.1 | VelPerpendicular | 1 / 15 | 2.5 |
| ParticleEmitter | 13172482223 burst | ? | 0 | ffffff | 0:0 → 1:13.93 | 0.4 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 11865187518 8x8/OneShot flipbook | ? | 0 | 267dff | 0:4.97 0.43:8.19 1:10 | 1.5 | 0 | VelPerpendicular | 1 / 1 | 0 |

**Folder > Ball > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| White | 13712004045 glow | ? | 0 | 0:2c6fff 0.48:b9cfff 0.74:5f92 | 0:1 1:1 | 0.7 | 0 | FacingCamera | 0.49 / 1 | 0 |
| Impact | 11895782540 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:0 → 1:14.95 | 0.5 | 0 | FacingCamera | 1 / 2 | 0 |
| Slash | 15011468690 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:0 0.4:4.43 1:5 | 0.5 | 0 | VelParallel | 1 / 1 | 0 |
| Outline | 14005262616 ring | ? | 0 | 2667ff | 0:0.75 1:0.75 | 0.6 | 0 | FacingCamera | 1 / 1 | 0 |
| Rainbow | 15020647902 ring | ? | 0 | 9985ff | 0:0 0.4:13.42 1:14.7 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Flat | 13780268621 4x4/OneShot slash | ? | 0 | 2667ff | 0:0 0.46:8.37 1:12.48 | 0.6 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Blue | 14057043166 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:0 1:10 | 1 | 0 | FacingCamera | 1 / 1 | 0 |
| Impact22 | 8133065785 ring | ? | 0 | 2667ff | 0:27 1:0 | 0.5 | 0 | FacingCamera | 1 / 1 | 0 |
| Smoke | 10890181552 smoke | ? | 0 | 2667ff | 0:0 1:8.48 | 1 | 0.01 | FacingCamera | 0 / 1 | 0 |
| Lightning | 15841721060 4x4/OneShot flipbook | 3 | 0 | 2667ff | 0:0 0.47:6 1:6.31 | 0.25-0.55 | 0 | FacingCamera | 1 / 5 | 0 |
| Slash22 | 16431278516 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:0 0.4:4.43 1:5 | 0.5 | 0 | VelParallel | 1 / 1 | 0 |
| ParticleEmitter | 15581096217 4x4/OneShot flipbook | ? | 0 | 2667ff | 0:0 1:2.28 | 1 | 0 | FacingCamera | 1 / 1 | 0 |

**Folder > Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Bubs | 9295449811 4x4/OneShot unknown | ? | 0 | 2667ff | 0:0 → 1:1 | 0.8 | 7.03 | FacingCamera | 1 / 1 | 1 |
| dots | 8084996370 spark | ? | 0 | 2667ff | 0:0 → 1:1 | 0.6 | 7.03 | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Blue_Water_Orb.txt` (every property).

Back to [[Orbs]]
