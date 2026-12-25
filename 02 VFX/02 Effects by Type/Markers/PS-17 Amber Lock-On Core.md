---
tags: [vfx, effect, marker, studied]
---
> [!tldr] TL;DR
> - A looping orange-gold glowing core inside four corner brackets. A target or lock-on marker.
> - 36 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-17 Amber Lock-On Core

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Marker |
| **Use** | A looping orange-gold glowing core inside four corner brackets. A target or lock-on marker. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Amber Lock-On Core` (was `Part #3`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part (4x1x2, hidden) with an Attachment holding a `haze` attachment and many `CornerAttachment`s. 36 emitters, all looping. |
| **Layers** | 36 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `ff6c17` `ff8922` `ff710c` `ff2617` `c2710e` `c62c05` `ff631a` `ff6c0a` `ff6010` `742607` `ff9155` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A looping orange-gold glowing core inside four corner brackets. Steady. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Amber Lock-On Core switched on.jpg`):** Four white-orange corner brackets snap in around a small orange core; a steady lock-on target box.

**Video:** `videos/batch09.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0316 angles.jpg`

**How it's built**
- **The brackets are 24 `Corner` emitters** (867619398) on corner attachments, `ff9155`, life 1.25, Brightness 5.6.
- Core: `Star` ×3 (12713358795, X star), `Shine`, `innerHaze` (life 5), `Glow` (life 6), `Haze`, `Haze2` at Brightness 0.2–3.
- `EteralEffect` (4x4, dark brown-red `742607`) drifting out.
- Orange-red `c2710e`–`ff9155`.

**Worth reusing**
- A lock-on box from one corner texture repeated on four corner attachments.

ChatGPT check: labelled "aim / lock-on marker". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 36 | 0 | Star ×3, Shine, innerHaze, haze3, haze1, haze2, Glow, Haze2, Haze, EteralEffect ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star | 12713358795 star | ? | 0 | ff6c17 | 0:1.13 1:1.12 | 3 | 0.01 | VelParallel | 1 / 0.4 | 0 |
| Star | 12713358795 star | ? | 0 | ff6c17 | 0:2.53 1:2.52 | 3 | 0.03 | VelParallel | 1 / 0.4 | 0 |
| Star | 12713358795 star | ? | 0 | ff6c17 | 0:2.53 1:2.52 | 3 | 0.03 | VelParallel | 1 / 0.4 | 0 |
| Shine | 12363818754 streak | ? | 0 | ff8922 | 0:1.97 1:2.21 | 2 | 0.01 | VelPerpendicular | 1 / 0.4 | 0 |
| innerHaze | 8315453693 smoke | ? | 0 | ff710c | 0:3.31±0.76 1:4.29±1.28 | 5 | 0.01 | VelPerpendicular | 1 / 0.2 | 0 |
| EteralEffect | 12807576476 4x4/OneShot flipbook | ? | 0 | 742607 | 0:1.73±1.13 1:1.71±1.13 | 1-1.25 | 5.63-13.5 | VelParallel | 1 / 3.84 | 15 |

**Attachment > haze**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| haze3 | 8890664804 smoke | ? | 0 | ff2617 | 0:1.61 1:3.19 | 1 | 0.84 | FacingCamera | 1 / 1 | 0 |
| haze1 | 8890667599 smoke | ? | 0 | c2710e | 0:2.38 1:4.76 | 1.5 | 1.69 | FacingCamera | 1 / 1 | 0 |
| haze2 | 8890667599 smoke | ? | 0 | c62c05 | 0:2.38 1:12.08 | 1.5 | 1.69 | FacingCamera | 1 / 1 | 0 |
| Glow | 448862775 glow | ? | 0 | ff631a | 0:17.48±1.86 1:18.42±3.06 | 5.75-6 | 0.01 | FacingCamera | 0.9 / 1 | 0 |
| Haze2 | 7216855238 smoke | ? | 0 | ff6c0a | 0:4.82 → 1:4.64±0.67 | 1.5-2.75 | 0.28-1.69 | VelParallel | 1 / 3 | 0 |
| Haze | 7216854921 smoke | ? | 0 | ff6010 | 0:4.82 → 1:5.51±0.12 | 2-3.25 | 0.28-1.41 | VelParallel | 1 / 3 | 0 |

**Outline > CornerAttachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |
| Corner | 867619398 glow | ? | 0 | ff9155 | 0:0.15 1:0.15 | 1.25 | 1.88 | FacingCamera | 1 / 5.57 | 0 |

Raw dump: `structure/Amber_Lock-On_Core.txt` (every property).

Back to [[Markers]]
