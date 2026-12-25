---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - Red and black sparks crackling around both fists of a rig. Owner note: "Arms are kinda broken in this one … more recommended used as an aura."
> - 18 emitters, 240 particles
> - Watched + read 2026-12-10

# PS-30 Red Black Flash Hands

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | Red and black sparks crackling around both fists of a rig. Owner note: "Arms are kinda broken in this one … more recommended used as an aura." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.1:WORKSHOP.Red Black Flash Hands` (was `black flash`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Model black flash. 18 emitters, 8 meshes. |
| **Layers** | 18 emitters, 240 particles per play (EmitCount sum) |
| **Colours** | `ff2020` `090000` `120000` `060e1b` `03080f` `ff5a5a` `000000` `ff1919` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Small red sparks and black flakes burst at both hands at ~0.35 s and fade by ~0.7 s. Tiny at rig scale; the dark layers are hard to see on the black stage. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Red Black Flash Hands refilm.jpg`):** Red sparks with black ink bursts at both hands of the rig; quick.

**Video:** `videos/batch01.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0075 angles.jpg`

**How it's built**
- A rig (`black flash` Model, 16 parts) with 8 SpecialMeshes; the emitters sit on the two hands, nine layers each.
- `wow1`–`wow5` use two 4x4 flipbooks (11846119288, 17265921755) at 0.03–0.44 studs in near-black reds (`090000`, `120000`) and bright red `ff2020`. Mixing near-black and red in one burst is what reads as "black flash".
- `Shard.1` sends 75 tiny red shards; `glints` are stretched red lines (1.99 × 0.5).

**Worth reusing**
- The black-plus-red mix of one flipbook for a dark power hit at hand scale.

ChatGPT check: the gallery called it an "impact / hit spark". Half right: it is a hand burst; the owner prefers it as an aura.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 18 | 240 | wow3 ×2, wow2 ×2, wow1 ×2, wow4 ×2, wow5 ×2, glints ×2, ParticleEmitter ×4, Shard.1 ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Left Arm > LeftGripAttachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| wow3 | 11846119288 4x4/OneShot flame | 7 | 0 | ff2020 | 0:0.03±0.04 → 1:0.3±0.59 | 0.2-0.7 | 2.5-5 | FacingCamera | 0 / 10 | 8 |
| wow2 | 11846119288 4x4/OneShot flame | 7 | 0 | 0:090000 1:120000 | 0:0.23±0.24 → 1:0.57±0.72 | 0.2-0.7 | 2.5-8 | FacingCamera | 0 / 10 | 8 |
| wow1 | 11846119288 4x4/OneShot flame | 7 | 0 | 0:060e1b 1:03080f | 0:0 → 1:0.14±0.27 | 0.2-0.7 | 4-18 | VelParallel | 0 / 10 | 8 |
| wow4 | 17265921755 4x4/OneShot flipbook | 7 | 0 | 0:090000 1:120000 | 0:0.04±0.07 → 1:0.51±0.72 | 0.2-0.6 | 3.5-10.5 | FacingCamera | 0 / 10 | 8 |
| wow5 | 17265921755 4x4/Random@1 flipbook | 7 | 0 | ff5a5a | 0:0 → 1:0.35±0.69 | 0.15-0.3 | 2.5-8 | FacingCamera | 0 / 10 | 8 |
| glints | 8030734851 streak | 6 | 0 | ff2020 | 0:1.99±0.5 → 1:0 | 0.1-0.5 | 5-10.5 | VelParallel | 0 / 10 | 5 |
| ParticleEmitter | 16092142723 4x4/OneShot flipbook | 2 | 0 | 000000 | 0:0 0.27:0.78±0.07 1:1.07 | 0.3-0.6 | 4-12 | VelParallel | 0 / 0 | 8 |
| ParticleEmitter | 16092142723 4x4/OneShot flipbook | 2 | 0 | ff1919 | 0:0 0.27:0.72±0.07 1:1 | 0.3-0.6 | 4-12 | VelParallel | 0 / 12 | 8 |
| Shard.1 | 15274046273 glow | 75 | 0 | ff1919 | 0:0 0.25:0.04±0.06 1:0 | 0.05-0.95 | 6-14 | FacingCamera | 0 / 10 | 5 |

**Right Arm > RightGripAttachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| glints | 8030734851 streak | 6 | 0 | ff2020 | 0:1.99±0.5 → 1:0 | 0.1-0.5 | 5-10.5 | VelParallel | 0 / 10 | 5 |
| wow1 | 11846119288 4x4/OneShot flame | 7 | 0 | 0:060e1b 1:03080f | 0:0 → 1:0.14±0.27 | 0.2-0.7 | 4-18 | VelParallel | 0 / 10 | 8 |
| wow2 | 11846119288 4x4/OneShot flame | 7 | 0 | 0:090000 1:120000 | 0:0.23±0.24 → 1:0.57±0.72 | 0.2-0.7 | 2.5-8 | FacingCamera | 0 / 10 | 8 |
| wow3 | 11846119288 4x4/OneShot flame | 7 | 0 | ff2020 | 0:0.03±0.04 → 1:0.3±0.59 | 0.2-0.7 | 2.5-5 | FacingCamera | 0 / 10 | 8 |
| wow4 | 17265921755 4x4/OneShot flipbook | 7 | 0 | 0:090000 1:120000 | 0:0.04±0.07 → 1:0.51±0.72 | 0.2-0.6 | 3.5-10.5 | FacingCamera | 0 / 10 | 8 |
| wow5 | 17265921755 4x4/Random@1 flipbook | 7 | 0 | ff5a5a | 0:0 → 1:0.35±0.69 | 0.15-0.3 | 2.5-8 | FacingCamera | 0 / 10 | 8 |
| ParticleEmitter | 16092142723 4x4/OneShot flipbook | 2 | 0 | ff1919 | 0:0 0.27:0.72±0.07 1:1 | 0.3-0.6 | 4-12 | VelParallel | 0 / 12 | 8 |
| ParticleEmitter | 16092142723 4x4/OneShot flipbook | 2 | 0 | 000000 | 0:0 0.27:0.78±0.07 1:1.07 | 0.3-0.6 | 4-12 | VelParallel | 0 / 0 | 8 |
| Shard.1 | 15274046273 glow | 75 | 0 | ff1919 | 0:0 0.25:0.04±0.06 1:0 | 0.05-0.95 | 6-14 | FacingCamera | 0 / 10 | 5 |

Raw dump: `structure/Red_Black_Flash_Hands.txt` (every property).

Back to [[Auras]]
