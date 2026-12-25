---
tags: [vfx, effect, lightning, studied]
---
> [!tldr] TL;DR
> - A purple lightning bolt hits the ground with a splash of purple sparks.
> - 12 emitters, 428 particles
> - Watched + read 2026-12-10

# PS-11 Violet Bolt Strike

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Lightning |
| **Use** | A purple lightning bolt hits the ground with a splash of purple sparks. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Violet Bolt Strike` (was `Lightning`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Model with a flat Part (17.5x17.5, Transparency 1), one attachment (9 layers), 3 layers on the Part and a PointLight (`aa55ff`, 5). 12 emitters. |
| **Layers** | 12 emitters, 428 particles per play (EmitCount sum) |
| **Colours** | `aa55ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A purple lightning bolt from above with a purple ground splash, ~0.4 s. The top-angle row filmed the horizon instead of the top view; the top view is **unverified**.

**Video:** `videos/batch05.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0284 angles.jpg`

**How it's built**
- Everything is `aa55ff`, LightEmission 1.
- **Lightning flipbook 13771935078** (4x4 horizontal bolts) at many speeds: 0.1 (in place), 250–500, 1–900 and 45–500 ×200. The fast ones become the bolt streaks.
- `Shards` ×4 at speed 15–350, life 0.1–0.2.
- Two `uinnershockwave` rings (life 0.5–0.7).
- `Workspace.VFXAssets.Particles.Lightning #2` (FX-0285) is an exact copy (same dump line for line); it is noted in `duplicates/` and named **Violet Bolt Strike Copy**.

**Worth reusing**
- One lightning flipbook at four speed bands makes a strike with depth.

ChatGPT check: labelled "chain / lightning arc" for "charge-up / debuff". Partly right: it is lightning, but a ground strike, not a chain.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 12 | 428 | Lightning ×6, Shards ×4, uinnershockwave ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Lightning > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning | 13771935078 4x4/OneShot flipbook | 2 | 0 | aa55ff | 0:55 1:55 | 0.08-0.43 | 0.1 | VelParallel | 1 / 8 | 0 |
| Shards | 13711999895 star | 30 | 0 | aa55ff | 0:10 0.49:10 1:0 | 0.1-0.2 | 15-350 | VelParallel | 1 / 1 | 10 |
| Shards | 13711999895 star | 30 | 0 | aa55ff | 0:10 0.49:10 1:0 | 0.1-0.2 | 15-350 | VelParallel | 1 / 1 | 10 |
| Shards | 13711999895 star | 30 | 0 | aa55ff | 0:10 0.49:10 1:0 | 0.1-0.2 | 15-350 | VelParallel | 1 / 1 | 10 |
| Shards | 13711999895 star | 30 | 0 | aa55ff | 0:10 0.49:10 1:0 | 0.1-0.2 | 15-350 | VelParallel | 1 / 1 | 10 |
| Lightning | 13771935078 4x4/OneShot flipbook | 15 | 0 | aa55ff | 0:15 1:15 | 0.1-0.4 | 250-500 | VelParallel | 1 / 8 | 13 |
| uinnershockwave | 14511819742 burst | 7 | 0 | aa55ff | 0:0 → 1:45 | 0.5-0.7 | 0.01 | VelPerpendicular | 1 / 1 | 0 |
| uinnershockwave | 12844593455 4x4/OneShot flipbook | 7 | 0 | aa55ff | 0:0 → 1:45 | 0.5-0.7 | 0.01 | VelPerpendicular | 1 / 1 | 0 |
| Lightning | 13771935078 4x4/OneShot flipbook | 55 | 0 | aa55ff | 0:0 → 1:15 | 0.1-0.4 | 1-900 | VelParallel | 1 / 8 | 25 |

**Lightning**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning | 13771935078 4x4/OneShot flipbook | 7 | 0 | aa55ff | 0:25 1:25 | 0.08-0.43 | 0.1 | VelParallel | 1 / 1 | 0 |
| Lightning | 13771935078 4x4/OneShot flipbook | 200 | 0 | aa55ff | 0:2.81±2.81 1:0 | 0.1-0.4 | 45-500 | VelParallel | 1 / 8 | 13 |
| Lightning | 15166322867 4x4/OneShot flipbook | 15 | 0 | aa55ff | 0:15 1:15 | 0.1-0.2 | 0.1 | VelPerpendicular | 1 / 2 | 0 |

Raw dump: `structure/Violet_Bolt_Strike.txt` (every property).

Back to [[Lightnings]]
