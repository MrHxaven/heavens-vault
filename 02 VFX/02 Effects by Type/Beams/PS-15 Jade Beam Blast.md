---
tags: [vfx, effect, beam, studied]
---
> [!tldr] TL;DR
> - A teal-green energy beam/blast with rings spinning at the muzzle and sparks. Owner note: "good beam".
> - 21 emitters, 187 particles
> - Watched + read 2026-12-10

# PS-15 Jade Beam Blast

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Beam |
| **Use** | A teal-green energy beam/blast with rings spinning at the muzzle and sparks. Owner note: "good beam". |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Model.Jade Beam Blast` (was `Blast`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | UnionOperation (11x2x2, hidden) with Tip, Tail, Tip1, Tip1E attachments, a VFX1 Part and a muzzle Attachment. 21 emitters and 3 Beams. |
| **Layers** | 21 emitters, 187 particles per play (EmitCount sum) |
| **Colours** | `58ff90` `53ff9b` `47ff9d` `47ffc8` `49ffe1` `ffffff` `66ffd9` `3d9bff` `39ff78` `49ffd8` `4677ff` `50ff6a` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A horizontal teal-green beam with rings spinning at the muzzle and sparks. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Jade Beam Blast refilm.jpg`):** Thin teal beam with a spiky teal-white tip flaring; held.

**Video:** `videos/batch08.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0297 angles.jpg`

**How it's built**
- **Beams:** `Beam90` and `Beam` (14633984190) Tip→Tip1 and Tip→Tail, `Glow` (6901411089) Tail→Tip, LightEmission 1, CurveSize 1.
- **Muzzle:** `Crescents` at RotSpeed 1000–1500 (fast spin), `Shards` ×27, `ballsa2` (a size curve that pulses on and off), and `thingy outwards` rings that grow and fade in 0.3 s.
- **Along the beam:** `Spec1/2`, `SpecFire`, `Fire` 4x4 flipbooks travelling Right with Squash, and `Spec` with a white→cyan→blue→green colour and LightEmission -1.
- Green-teal `39ff78`–`66ffd9`.

**Worth reusing**
- A beam = 2–3 Beams + a fast-spinning crescent ring at the muzzle + squashed flipbooks flowing along the beam.

ChatGPT check: labelled "wind-up flash / lock-on". Wrong: a beam.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 21 | 187 | Beam90, Beam, Spec1, Spec2, SpecFire, Spec, Fire, Spec4, Spec3, Glow ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Tip**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam90 | 14633984190 smoke | ? | 0 | 58ff90 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 14633984190 smoke | ? | 0 | 53ff9b |  | None | None | FacingCamera | 0 / 1 | 0 |
| Spec1 | 13763005781 4x4/OneShot flipbook | ? | 0 | 47ff9d | 0:0 → 1:1±0.1 | 0.25-0.8 | 10-20 | VelParallel | 0 / 5 | 4.25 |
| Spec2 | 13763005781 4x4/OneShot flipbook | ? | 0 | 47ffc8 | 0:0 → 1:1±0.1 | 0.25-0.8 | 10-20 | VelParallel | 0 / 5 | 4.25 |
| SpecFire | 15719984396 4x4/OneShot flipbook | ? | 0 | 49ffe1 | 0:0.25±0.1 → 1:0.25±0.1 | 0.25-0.8 | 10-20 | VelParallel | 0 / 25 | 4.25 |
| Spec | 15658580283 dot | 25 | 0 | 0:ffffff 0.04:66ffd9 0.15:3d9b | 0:0.25±0.1 → 1:0±0 | 0.5-2 | 15-80 | FacingCamera | -1 / 8 | 20 |
| Fire | 15734513138 4x4/OneShot flipbook | ? | 0 | 49ffd8 | 0:2±0.1 → 1:2±0.1 | 0.25-0.8 | 15-50 | VelParallel | 0 / 5 | 2.75 |
| Spec4 | 15658580283 dot | 25 | 0 | 4677ff | 0:0.25±0.1 → 1:0±0 | 0.5-2 | 15-80 | FacingCamera | -1 / 8 | 20 |
| Spec3 | 15658580283 dot | 25 | 0 | 50ff6a | 0:0.25±0.1 → 1:0±0 | 0.5-2 | 15-80 | FacingCamera | -1 / 8 | 20 |
| Glow | 6901411089 beam | ? | 0 | 15ff50 |  | None | None | FacingCamera | 1 / 1 | 0 |

**Tail**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sparks1 | 7845168136 streak | 2 | 0 | 79ffeb | 0:0 0.39:0.87±0.56 1:0 | 0.5 | 6 | VelParallel | 0 / 5 | 0 |

**VFX1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning2 | 11492870634 4x4/OneShot flipbook | 1 | 0 | 4fffad | 0:1.35 1:1.35 | 0.4-0.6 | 0 | VelPerpendicular | 0 / 5 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Crescents | 8618373035 crescent | ? | 0 | 5affe4 | 0:0 → 1:1.86±0.45 | 0.22-0.32 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Shards | 10439119562 streak | 27 | 0 | 46ff9c | 0:0 0.25:0.85±0.45 1:0 | 0.5-0.7 | 9.6 | VelParallel | 1 / 5 | 4 |
| Shards2 | 10439119562 streak | 27 | 0 | 46ff9c | 0:0 0.25:0.85±0.45 1:0 | 0.5-0.7 | 9.6 | VelParallel | 1 / 5 | 4 |
| Specs | 9997556038 dot | 20 | 0 | 46ff9c | 0:0 0.25:0.6±0.26 1:0 | 0.6-1 | 6.54-10.87 | FacingCamera | 0.5 / 5 | 3 |
| ballsa2 | 11583750711 dot | 15 | 0 | 46ff9c | 0:0 → 1:0 | 0.85-1 | 1.78-7.11 | FacingCamera | 1 / 5 | 2 |
| thingy | 11703577707 ring | 5 | 0 | 45ffca | 0:0 → 1:3.94±0.81 | 0.2-0.5 | -0.04-0.04 | VelPerpendicular | 1 / 2 | 0 |
| thingy outwards | 11631861942 burst | 3 | 0 | 63ffed | 0:0 1:5.07 | 0.3 | 0.01-0.05 | FacingCamera | 1 / 5 | 0 |
| thingy outwards2 | 11583743575 burst | 10 | 0 | 43ffa7 | 0:0 1:3.34 | 0.3 | 0.01-0.05 | FacingCamera | 1 / 5 | 0 |
| thingy outwards3 | 11583750711 dot | 2 | 0 | 55ffc1 | 0:0 1:2.78 | 0.3 | 0.01-0.05 | FacingCamera | 1 / 3 | 0 |

Raw dump: `structure/Jade_Beam_Blast.txt` (every property).

Back to [[Beams]]
