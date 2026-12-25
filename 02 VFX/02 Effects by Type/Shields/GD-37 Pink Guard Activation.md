---
tags: [vfx, effect, shield, studied]
---
> [!tldr] TL;DR
> - A pink guard-activation ring at a rig's hand. Owner: "wouldn't really recommend but it looks cool."
> - 9 emitters, 9 particles
> - Watched + read 2026-12-10

# GD-37 Pink Guard Activation

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Shield |
| **Use** | A pink guard-activation ring at a rig's hand. Owner: "wouldn't really recommend but it looks cool." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.RhoAias.Pink Guard Activation` (was `Activation`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model Activation. 9 emitters, 1 meshes. |
| **Layers** | 9 emitters, 9 particles per play (EmitCount sum) |
| **Colours** | `ff14fb` `ff0c6d` `ff46be` `ff712a` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Refilmed 12-10 in VFX Obsidian. All 9 layers start **Enabled**, so it was played as the loop it is (nothing emitted): a big magenta guard shield in front of the rig's hand: broken glowing ring arcs round a bright four-point star, with rays and sparks shooting out, about 12 studs across, looping. From the side it is a thin flat disc facing forward. (The first film missed it: the camera aimed at the model's pivot, 80 studs from the rig.)

**Video:** `videos/batch58.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0199 angles.jpg`

**How it's built**
- 9 emitters; `GuardBoom1` at -1, `Charge1/2/3`.

**Worth reusing**
- A small guard ring.

ChatGPT check: the gallery called it an "aura". It is a guard flash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 9 | 9 | Ray1, Spike, Charge1, Charge3, Charge2, GuardBoom1, Glow, MainGlare1, MainGlare2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Part > Activation**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ray1 | 8905957078 streak | 1 | 0 | 0:ff14fb 0.4:ff14fb 1:ff0c6d | 0:0±3 → 1:5±3 | 0.5 | 0 | VelPerpendicular | 1 / 25 | 1 |
| Spike | 12363818754 streak | 1 | 0 | 0:ff14fb 0.4:ff14fb 1:ff0c6d | 0:0 → 1:1 | 0.54-1 | 5-15 | VelParallel | 1 / 5 | 0 |
| Charge1 | 15011464541 8x8/OneShot flipbook | 1 | 0 | 0:ff14fb 0.4:ff14fb 1:ff0c6d | 0:5±5 1:5±5 | 0.5 | 0 | VelPerpendicular | 1 / 15 | 1 |
| Charge3 | 15041986621 4x4/OneShot flipbook | 1 | 0 | 0:ff14fb 0.4:ff14fb 1:ff0c6d | 0:5 1:5 | 0.3-0.4 | 0 | VelPerpendicular | 1 / 15 | 0 |
| Charge2 | 15041986460 4x4/OneShot flipbook | 1 | 0 | 0:ff14fb 0.4:ff14fb 1:ff0c6d | 0:5 1:5 | 0.3-0.4 | 0 | VelPerpendicular | 1 / 15 | 0 |
| GuardBoom1 | 16877839414 4x4/OneShot flipbook | 1 | 0 | ff46be | 0:0 → 1:15 | 2 | 0 | VelPerpendicular | -1 / 50 | 0 |
| Glow | 14480839965 4x4/OneShot flipbook | 1 | 0 | 0:ff14fb 0.4:ff14fb 1:ff0c6d | 0:0 → 1:13 | 1 | 0 | VelPerpendicular | 1 / 5 | 0 |
| MainGlare1 | 111998844257055 4x4/OneShot flipbook | 1 | 0 | ff712a | 0:0 → 1:15 | 1 | 0 | VelPerpendicular | 0.5 / 5 | 0 |
| MainGlare2 | 14590086212 sparkle | 1 | 0 | ff712a | 0:3 1:3 | 1 | 0 | VelPerpendicular | 0 / 25 | 0 |

Raw dump: `structure/Pink_Guard_Activation.txt` (every property).

Back to [[Shields]]
