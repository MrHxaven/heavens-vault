---
tags: [vfx, effect, charge, studied]
---
> [!tldr] TL;DR
> - A small grey-lavender spiky charge: rings and shards pulling in.
> - 16 emitters, 77 particles
> - Watched + read 2026-12-10

# PS-58 Pale Spike Charge

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Charge |
| **Use** | A small grey-lavender spiky charge: rings and shards pulling in. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Pale Spike Charge` (was `charging`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part charging (13.27 x 3.32 x 6.64). 16 emitters. |
| **Layers** | 16 emitters, 77 particles per play (EmitCount sum) |
| **Colours** | `7595ff` `aa8eff` `8b6d93` `5a6293` `ffffff` `785b84` `5f6186` `896e96` `8243ff` `6666ff` `9782ff` `6179ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A small grey spiky star at ~0.35 s, then small bits around a grey ball to ~1.4 s. Small at 40 studs. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Pale Spike Charge refilm.jpg`):** White ball wrapped in a looping violet-white spike ring and sparkles.

**Video:** `videos/batch13.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0361 angles.jpg`

**How it's built**
- `ring`, `spikey` shrinking to 0 (LightEmission 2), `shards` ×2 30 each at LightEmission 2–3, `in` at -0.3, `swirl` 4x4, `abberation`.

**Worth reusing**
- Shrinking-to-0 rings for a charge that pulls inward.

ChatGPT check: the gallery called it a "charge-up". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 16 | 77 | ring, spikey, shards ×2, in, swirl ×2, abberation, wider swirl, specs, spoecs, glowinner ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ring | 18123363238 sphere | 1 | 0 | 7595ff | 0:5.38 1:0 | 0.3 | 0 | FacingCamera | 2 / 5 | 0 |
| spikey | 18142640160 ring | 1 | 0 | aa8eff | 0:8.25 1:0 | 0.3 | 0 | FacingCamera | 2 / 5 | 0 |
| shards | 18142677144 streak | 30 | 0 | 8b6d93 | 0:7.5 1:0 | 0.34-0.5 | 0 | FacingCamera | 2 / 5 | 0 |
| shards | 18142677144 streak | 30 | 0 | 5a6293 | 0:7.5 1:0 | 0.34-0.5 | 0 | FacingCamera | 3 / 5 | 0 |
| in | 13621316962 burst | 1 | 0 | ffffff | 0:10 0.13:7.56 1:0 | 0.34-0.55 | 0 | FacingCamera | -0.3 / 1 | 0 |
| swirl | 13612525166 4x4/OneShot flipbook | ? | 0 | 785b84 | 0:2.81±2.81 1:3±2.69 | 0.25-0.45 | 5 | VelPerpendicular | 3 / 5 | 0 |
| abberation | 18142820698 ring | 1 | 0 | ffffff | 0:0 → 1:10 | 0.3-0.5 | 0 | FacingCamera | 0 / 1 | 0 |
| swirl | 15311971152 ring | 5 | 0 | 5f6186 | 0:5.31 0.51:2.81±1.37 1:0 | 0.25-0.44 | 5 | VelPerpendicular | 1 / 3 | 0 |
| wider swirl | 15311971152 ring | 5 | 0 | 896e96 | 0:7.63 0.49:4.63±1.37 1:0 | 0.25-0.44 | 5 | VelPerpendicular | 1 / 9 | 0 |
| specs | 18140700861 dot | ? | 0 | 8243ff | 0:0 0.11:1.19±1.19 1:0 | 0.45-0.9 | 22.3-45.4 | FacingCamera | 3 / 4 | 6.5 |
| spoecs | 18140700861 dot | ? | 0 | 6666ff | 0:0 0.11:1.19±1.19 1:0 | 0.45-0.9 | 22.3-45.4 | FacingCamera | 3 / 4 | 6.5 |
| glowinner | 18123356919 glow | 1 | 0 | 9782ff | 0:0 → 1:6 | 0.1 | 0 | FacingCamera | 0 / 2 | 0 |
| glowoutinner | 18123356919 glow | 1 | 0 | 6179ff | 0:0 → 1:5 | 0.1 | 0 | FacingCamera | 0 / 5 | 0 |
| glowring | 18142960195 ring | 1 | 0 | 653eff | 0:0 → 1:7 | 0.2 | 0 | FacingCamera | 0 / 3 | 0 |
| wisp | 18143001801 4x4/OneShot flipbook | ? | 0 | 92beff | 0:0 0.1:1±0.5 1:0 | 0.25-0.7 | 37.5-55 | VelParallel | 2 / 4 | 8.7 |
| wisps | 18143001801 4x4/OneShot flipbook | ? | 0 | ba92ff | 0:0 0.1:1±0.5 1:0 | 0.25-0.7 | 37.5-55 | VelParallel | 2 / 4 | 8.7 |

Raw dump: `structure/Pale_Spike_Charge.txt` (every property).

Back to [[Charges]]
