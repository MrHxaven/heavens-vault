---
tags: [vfx, effect, heal, studied]
---
> [!tldr] TL;DR
> - A quick green burst with leaf shards and sparkles. Owner note: "Good for nature/healing".
> - 15 emitters, 138 particles
> - Watched + read 2026-12-10

# PS-04 Green Leaf Swirl

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Heal |
| **Use** | A quick green burst with leaf shards and sparkles. Owner note: "Good for nature/healing". |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Textures.TESTING AREA.Green Leaf Swirl` (was `black star was here`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part (4x1x2, visible) with one Attachment, 15 emitters. |
| **Layers** | 15 emitters, 138 particles per play (EmitCount sum) |
| **Colours** | `4aff65` `ffffff` `85ff8f` `32ab42` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A quick green swirl burst with sparkles, ~0.4 s.

**Video:** `videos/batch02.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0222 angles.jpg`

**How it's built**
- One attachment, all `4aff65` green plus white copies, LightEmission 1.
- 2x2 burst flipbook (15124806555) at Brightness 40, ×20.
- Leaf/petal flipbook (14010433967, dark green `32ab42`, speed 20–200) for the leaf spray.
- Crescents and a spiky 4-point star layer, short lives 0.22–0.55.
- Speed ranges that go negative (`-101`–`200`) make some particles fly in and some out.

**Worth reusing**
- A heal pop: bright burst flipbook + leaf flipbook spray + white twin layers, all under 0.5 s.

ChatGPT check: labelled "ground slam / shockwave". Wrong: a small green swirl pop.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 15 | 138 | ParticleEmitter ×15 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15124806555 2x2/OneShot wind | 20 | 0 | 4aff65 | 0:-30±10 → 1:10±10 | 0.22-0.47 | 0 | VelPerpendicular | 1 / 40 | 0 |
| ParticleEmitter | 15098067965 crescent | 10 | 0 | 4aff65 | 0:-30±10 → 1:20±10 | 0.3-0.46 | 0 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 14762356114 flare | 5 | 0 | 4aff65 | 0:3.55 1:0 | 0.3-0.45 | -101-200 | FacingCamera | 1 / 8 | 20 |
| ParticleEmitter | 14762356114 flare | 5 | 0 | 4aff65 | 0:3.55 1:0 | 0.3-0.45 | -101-200 | FacingCamera | 1 / 8 | 20 |
| ParticleEmitter | 12159555294 glow | 5 | 0 | 4aff65 | 0:-20 → 1:20 | 0.22-0.47 | 0 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 15124806555 2x2/OneShot wind | 20 | 0 | ffffff | 0:-30±10 → 1:10±10 | 0.22-0.47 | 0 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 14986440374 4x4/OneShot flipbook | 7 | 0 | 4aff65 | 0:-30±10 → 1:10±10 | 0.22-0.55 | 0 | VelPerpendicular | 0.5 / 10 | 0 |
| ParticleEmitter | 14986440374 4x4/OneShot flipbook | 5 | 0 | ffffff | 0:-30±10 → 1:10±10 | 0.22-0.55 | 0 | VelPerpendicular | 1 / 10 | 0 |
| ParticleEmitter | 12159555294 glow | 5 | 0 | 4aff65 | 0:-20 → 1:20 | 0.22-0.47 | 0 | FacingCamera | 1 / 8 | 0 |
| ParticleEmitter | 14762356114 flare | 5 | 0 | 4aff65 | 0:2.4±2.4 → 1:0 | 0.3-1.45 | -101-220 | FacingCamera | 1 / 8 | 20 |
| ParticleEmitter | 15020647902 ring | 20 | 0 | 85ff8f | 0:-30±10 → 1:10±10 | 0.22-0.47 | 0 | VelPerpendicular | 1 / 40 | 0 |
| ParticleEmitter | 12425798505 ring | 3 | 0 | ffffff | 0:-30±10 → 1:10±10 | 0.22-0.99 | 0 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 14010433967 4x4/OneShot flipbook | 20 | 0 | 32ab42 | 0:0.77 1:0 | 0.22-0.45 | 20-200 | FacingCamera | 1 / 8 | 20 |
| ParticleEmitter | 12425798505 ring | 3 | 0 | ffffff | 0:-30±10 → 1:10±10 | 0.22-1.55 | 0 | VelPerpendicular | 1 / 8 | 0 |
| ParticleEmitter | 15269685466 ring | 5 | 0 | 4aff65 | 0:-30±10 → 1:10±10 | 0.22-0.47 | 0 | VelPerpendicular | 1 / 8 | 0 |

Raw dump: `structure/Green_Leaf_Swirl.txt` (every property).

Back to [[Heals]]
