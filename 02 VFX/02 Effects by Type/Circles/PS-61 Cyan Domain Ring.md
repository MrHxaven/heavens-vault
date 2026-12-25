---
tags: [vfx, effect, circle, studied]
---
> [!tldr] TL;DR
> - A floating cyan ring with a glowing floor disc and beams. Owner: "not really that good, but it has a cool concept."
> - 9 emitters, 20 particles
> - Watched + read 2026-12-10

# PS-61 Cyan Domain Ring

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Circle |
| **Use** | A floating cyan ring with a glowing floor disc and beams. Owner: "not really that good, but it has a cool concept." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Cyan Domain Ring` (was `simpledomain`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model simpledomain. 5 emitters, 4 beams. |
| **Layers** | 9 emitters, 20 particles per play (EmitCount sum) |
| **Colours** | `55aaff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A white glow on the floor at 0 s; at ~0.4 s a cyan ring forms above it with splashes; it stays as a floating cyan ring with a bright core to ~1.6 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Cyan Domain Ring refilm.jpg`):** Faint white floor disc, then white-cyan electric sparks crackling around a ring; from above a thin cyan ring with sparks.

**Video:** `videos/batch15.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0386 angles.jpg`

**How it's built**
- 5 emitters, **4 beams** (`Beam2`, 9075898484), PointLight.
- `Galaxy` 8x8 4.5 → 25, `Base` 28 → 40, `Spin` 8x8, `Power?` 20 at 140–200 speed.

**Worth reusing**
- Concept: a ring hovering above a floor disc as a domain.

ChatGPT check: the gallery called it a "projectile". Wrong: a domain ring.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 20 | Beam2 ×4, Galaxy, Base, VolumeThing, Spin, Power? |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**CircleThing**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam2 | 9075898484 sparkle | ? | 0 | 55aaff |  | None | None | FacingCamera | 0.7 / 1 | 0 |
| Beam2 | 9075898484 sparkle | ? | 0 | 55aaff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam2 | 9075898484 sparkle | ? | 0 | 55aaff |  | None | None | FacingCamera | 0.7 / 1 | 0 |

**CircleThing > Beam2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam2 | 9075898484 sparkle | ? | 0 | 55aaff |  | None | None | FacingCamera | 0.7 / 1 | 0 |

**CircleThing > FloorThing > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Galaxy | 14793176090 8x8/OneShot flipbook | 0 | 0 | 55aaff | 0:4.5 1:25.14 | 2 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Base | 14836842440 4x4/OneShot flipbook | 0 | 0 | 55aaff | 0:27.79 1:39.58 | 1.25 | 0 | VelPerpendicular | 0 / 5 | 0 |
| VolumeThing | 16707222347 4x4/OneShot flipbook | 0 | 0 | 55aaff | 0:1.25 1:23.5 | 1.25-1.5 | 0 | VelPerpendicular | 0 / 5 | 0 |
| Spin | 14793182993 8x8/OneShot flipbook | 0 | 0 | 55aaff | 0:4 1:13.85 | 2 | 0 | VelPerpendicular | 1 / 5 | 0 |

**Part > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Power? | 15484052560 4x4/OneShot flipbook | 20 | 0 | 55aaff | 0:-2±5 → 1:4±5 | 0.3-0.8 | 140-200 | FacingCamera | 0 / 50 | 20 |

Raw dump: `structure/Cyan_Domain_Ring.txt` (every property).

Back to [[Circles]]
