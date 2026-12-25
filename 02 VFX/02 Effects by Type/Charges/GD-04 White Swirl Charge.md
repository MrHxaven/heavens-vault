---
tags: [vfx, effect, charge, studied]
---
> [!tldr] TL;DR
> - White and black curved slashes swirling in a ring. Owner: "could be used as floor as well."
> - 8 emitters, 40 particles
> - Watched + read 2026-12-10

# GD-04 White Swirl Charge

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Charge |
| **Use** | White and black curved slashes swirling in a ring. Owner: "could be used as floor as well." |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).White Swirl Charge` (was `Charge`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Charge (1 x 1 x 1). 8 emitters. |
| **Layers** | 8 emitters, 40 particles per play (EmitCount sum) |
| **Colours** | `ffffff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s white curved slashes swirl in a ring; at ~0.7 s it darkens to grey and black strokes. Gone by ~1.0 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/White Swirl Charge refilm.jpg`):** White ink swirl rings with black strokes spinning flat on the floor; from above a white-black spiral disc.

**Video:** `videos/batch17.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0055 angles.jpg`

**How it's built**
- 8 emitters: `Wave` 4x4 ×2 20 → 25, `Slashes` ×6 (two at LightEmission 0) life 0.65–0.85.

**Worth reusing**
- White strokes going grey as they fade for a wind or speed ring.

ChatGPT check: the gallery called it a "tornado / vortex". A swirl ring.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 8 | 40 | Wave ×2, Slashes ×6 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wave | 74065736503260 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:19.99±9.5 1:25±8.92 | 0.65-0.85 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Wave | 74065736503260 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:19.99±9.5 1:25±8.92 | 0.65-0.85 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Slashes | 80752307928140 crescent | 5 | 0 | ffffff | 0:1.43±2.86 → 1:25±8.92 | 0.65-0.85 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Slashes | 80752307928140 crescent | 5 | 0 | ffffff | 0:1.43±2.86 → 1:25±8.92 | 0.65-0.85 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Slashes | 80752307928140 crescent | 5 | 0 | ffffff | 0:1.43±2.86 → 1:48.13±8.92 | 0.65-0.85 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Slashes | 80752307928140 crescent | 5 | 0 | ffffff | 0:1.43±2.86 → 1:48.13±8.92 | 0.65-0.85 | 0.01 | VelPerpendicular | 1 / 15 | 0 |
| Slashes | 125259987605745 crescent | 5 | 0 | ffffff | 0:1.43±2.86 → 1:48.13±8.92 | 0.65-0.85 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Slashes | 125259987605745 crescent | 5 | 0 | ffffff | 0:1.43±2.86 → 1:48.13±8.92 | 0.65-0.85 | 0.01 | VelPerpendicular | 1 / 15 | 0 |

Raw dump: `structure/White_Swirl_Charge.txt` (every property).

Back to [[Charges]]
