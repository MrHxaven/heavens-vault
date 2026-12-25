---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A pink orb pop.
> - 5 emitters, 25 particles
> - Watched + read 2026-12-10

# GD-53 Pink Orb Pop

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A pink orb pop. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Pink Orb Pop` (was `Part #4`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Part (4 x 4 x 4). 5 emitters. |
| **Layers** | 5 emitters, 25 particles per play (EmitCount sum) |
| **Colours** | `ff7083` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a pink orb pops; a red glow stays. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Pink Orb Pop refilm.jpg`):** Soft pink floor glow, red-pink four-point sparkles, then a red-pink orb with a swirl.

**Video:** `videos/batch42.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0317 angles.jpg`

**How it's built**
- 5 emitters at -1 to -4.

**Worth reusing**
- A pop.

ChatGPT check: the gallery called it a "projectile". A pop.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 5 | 25 | Aura, Sparkles, Smoke, Waves, Stars |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Aura | 14483718869 8x8/OneShot flipbook | 5 | 0 | ff7083 | 0:2.7 1:2.7 | 0.6 | 0 | FacingCamera | -2 / 3 | 1 |
| Sparkles | 15466332861 burst | 5 | 0 | ff7083 | 0:0 → 1:3.41 | 0.2 | 0 | FacingCamera | -4 / 15 | 1 |
| Smoke | 12865691168 8x8/OneShot flipbook | 5 | 0 | ff7083 | 0:7.79 1:0 | 0.6 | 0 | FacingCamera | -1 / 5 | 1 |
| Waves | 15696503191 lightning | 5 | 0 | ff7083 | 0:0 → 1:4.15 | 0.2 | 0 | FacingCamera | -3 / 15 | 1 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Stars | 15697025258 sparkle | 5 | 0 | ff7083 | 0:1.16 → 1:0 | 0.15 | 0.01 | VelParallel | -2 / 15 | 1 |

Raw dump: `structure/Pink_Orb_Pop.txt` (every property).

Back to [[Hits]]
