---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A blue glitchy outline aura on a body: edge glow and digital bits along every limb.
> - 46 emitters, 0 particles
> - Watched + read 2026-12-10

# PS-18 Blue Glitch Aura

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A blue glitchy outline aura on a body: edge glow and digital bits along every limb. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Blue Glitch Aura` (was `Rig`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | R6 rig with 5 invisible Parts (one per limb, slightly larger than the limb) carrying the effect, and a PointLight (`6c98ff`). 46 emitters, all looping. |
| **Layers** | 46 emitters, 0 particles per play (EmitCount sum) |
| **Colours** | `3877ff` `417aff` `4778ff` `6eadff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A blue outline aura on a dummy: edge glow along the limbs, looping.

**Video:** `videos/batch09.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0324 angles.jpg`

**How it's built**
- **Shell Parts.** Each limb has a transparent Part around it; emitters on it spawn over its surface, so the aura hugs the limb.
- Glitch flipbooks (15633825633 8x8 Loop, 15636242789, 15842445110, 15854855835…), `the little balls` (13366474252), `fluids` (8x8 splat) in `3877ff`–`6eadff`.
- LightEmission 0, Brightness 5: solid blue, not additive.
- Speed 0–2.

**Worth reusing**
- An outline aura: invisible shell Parts around each limb + surface emission.

ChatGPT check: labelled "aura / transformation". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 46 | 0 | glitch ×8, the little balls ×4, glitch3 ×2, glitch2 ×4, the glitches ×7, fluid2 ×4, fluids ×4, the glitche2, the glitche3 ×2, glitch4 ×3 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Right Arm**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| glitch | 13271935089 square | ? | 0 | 3877ff | 0:0 0.47:0.19 1:0.06 | 1 | 0-1 | FacingCamera | 0 / 5 | 2 |

**Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| the little balls | 13366474252 dot | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-1.5 | FacingCamera | 0 / 5 | 2 |
| glitch3 | 15842445110 4x4/OneShot ring | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch2 | 15854855835 8x8/OneShot flipbook | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| the glitches | 15633825633 8x8/Loop@1 crescent | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.19 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| fluid2 | 16115533654 blob | ? | 0 | 6eadff | 0:1.31 0.44:1.25 1:0.44 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| fluids | 16115385213 8x8/OneShot flipbook | ? | 0 | 6eadff | 0:0.25 0.44:0.25 1:0.25 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| the glitche2 | 15636242789 4x4/OneShot ring | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.19 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| the glitche3 | 16115552350 4x4/OneShot star | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.25 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch4 | 15842452170 4x4/OneShot ring | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch5 | 7216853129 4x4/OneShot flame | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| the little balls | 13366474252 dot | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-1.5 | FacingCamera | 0 / 5 | 2 |
| the glitches | 15636242789 4x4/OneShot ring | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.19 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| gltich5 | 15842445110 4x4/OneShot ring | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch4 | 16088148985 streak | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| gltich3 | 16101350348 4x4/OneShot bracket | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch | 13271935089 square | ? | 0 | 3877ff | 0:0 0.47:0.19 1:0.06 | 1 | 0-1 | FacingCamera | 0 / 5 | 2 |
| the glitches | 15633825633 8x8/Loop@1 crescent | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.19 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch2 | 15854855835 8x8/OneShot flipbook | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| fluids | 16115385213 8x8/OneShot flipbook | ? | 0 | 6eadff | 0:0.25 0.44:0.25 1:0.25 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| fluid2 | 16115533654 blob | ? | 0 | 6eadff | 0:1.13 0.45:1.13 1:0.44 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| the glitche3 | 16115552350 4x4/OneShot star | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.25 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch5 | 7216853129 4x4/OneShot flame | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| the little balls | 13366474252 dot | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-1.5 | FacingCamera | 0 / 5 | 2 |
| the glitches | 15636242789 4x4/OneShot ring | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.19 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch | 15842445110 4x4/OneShot ring | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch5 | 13366474252 dot | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch4 | 15854879479 8x8/OneShot flipbook | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch3 | 15636161475 4x4/OneShot ring | ? | 0 | 3877ff | 0:0 0.47:0.19 1:0.06 | 1 | 0-1 | FacingCamera | 0 / 5 | 2 |
| the glitches | 15633825633 8x8/Loop@1 crescent | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.19 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch2 | 15854855835 8x8/OneShot flipbook | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| fluids | 16115385213 8x8/OneShot flipbook | ? | 0 | 6eadff | 0:0.25 0.44:0.25 1:0.25 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| glitch | 13271935089 square | ? | 0 | 3877ff | 0:0 0.47:0.19 1:0.06 | 1 | 0-1 | FacingCamera | 0 / 5 | 2 |
| fluid2 | 16115533654 blob | ? | 0 | 6eadff | 0:1.19 0.45:1.19 1:0.56 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| glitch5 | 7216853129 4x4/OneShot flame | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch | 13366474252 dot | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| the glitches | 15636242789 4x4/OneShot ring | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.19 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| the little balls | 15842445110 4x4/OneShot ring | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 1 | FacingCamera | 0 / 5 | 2 |
| glitch | 16110120056 4x4/Loop@1 flipbook | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch | 16101350348 4x4/OneShot bracket | ? | 0 | 417aff | 0:0 0.47:0.02±0.01 1:0 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch | 13271935089 square | ? | 0 | 3877ff | 0:0 0.47:0.19 1:0.06 | 1 | 0-1 | FacingCamera | 0 / 5 | 2 |
| the glitches | 15633825633 8x8/Loop@1 crescent | ? | 0 | 4778ff | 0:0 0.47:0.25±0.01 1:0.19 | 0.6 | 0-2 | FacingCamera | 0 / 5 | 2 |
| glitch2 | 15854855835 8x8/OneShot flipbook | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |
| fluids | 16115385213 8x8/OneShot flipbook | ? | 0 | 6eadff | 0:0.25 0.44:0.25 1:0.25 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| fluid2 | 16115533654 blob | ? | 0 | 6eadff | 0:0.87 0.44:0.87 1:0.44 | 1 | 0 | FacingCamera | 0 / 1 | 0 |
| glitch5 | 7216853129 4x4/OneShot flame | ? | 0 | 3877ff | 0:0 0.47:0.19±0.01 1:0.06 | 1 | 0-2 | FacingCamera | 0 / 5 | 2 |

Raw dump: `structure/Blue_Glitch_Aura.txt` (every property).

Back to [[Auras]]
