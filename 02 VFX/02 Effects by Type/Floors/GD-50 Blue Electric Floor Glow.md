---
tags: [vfx, effect, floor, studied]
---
> [!tldr] TL;DR
> - A blue glow. Owner: "this is a portal, floor."
> - 6 emitters, 0 particles
> - Watched + read 2026-12-10

# GD-50 Blue Electric Floor Glow

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Floor |
| **Use** | A blue glow. Owner: "this is a portal, floor." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Blue Electric Floor Glow` (was `Electric Thingys`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Electric Thingys. 6 emitters. |
| **Layers** | 6 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `4e95d1` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A soft blue glow stays from 0 s to ~1.6 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Electric Floor Glow refilm.jpg`):** Only a soft blue floor glow plus a few tiny sparks; very faint even with the loops on.

**Video:** `videos/batch40.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0261 angles.jpg`

**How it's built**
- 6 emitters, a PointLight.

**Worth reusing**
- A floor glow.

ChatGPT check: the gallery called it a "piercing line". Owner: a floor portal.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 6 | 0 | ParticleEmitter ×5, Base |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Blue > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 14793176090 8x8/OneShot flipbook | 0 | 0 | 4e95d1 | 0:4.5 1:4.5 | 2 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Base | 14836842440 4x4/OneShot flipbook | 0 | 0 | 4e95d1 | 0:10 1:10 | 1.25 | 0 | VelPerpendicular | 1 / 5 | 0 |
| ParticleEmitter | 12772486145 flare | 0 | 0 | 4e95d1 | 0:1 1:10 | 2 | 0 | VelPerpendicular | 1 / 5 | 0 |
| ParticleEmitter | 16430855742 4x4/OneShot flipbook | 0 | 0 | 4e95d1 | 0:1.25 1:4.19 | 1.25-1.5 | 0 | VelPerpendicular | 1 / 5 | 0 |
| ParticleEmitter | 14793182993 8x8/OneShot flipbook | 0 | 0 | 4e95d1 | 0:4 1:4 | 2 | 0 | VelPerpendicular | 1 / 5 | 0 |
| ParticleEmitter | 10821483529 dot | 0 | 0 | 4e95d1 | 0:0 0.25:1.13±0.69 1:0 | 1.25-1.75 | 20-40 | FacingCamera | 1 / 5 | 5 |

Raw dump: `structure/Blue_Electric_Floor_Glow.txt` (every property).

Back to [[Floors]]
