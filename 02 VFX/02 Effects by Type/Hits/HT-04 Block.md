---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A successful block: a white shield flashes in front of the defender.
> - 5 emitters, 23 particles
> - Watched + read 2026-12-09

# HT-04 Block

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A successful block: a white shield flashes in front of the defender. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Block** |
| **Built from** | Part 1x1x1, attachment ATM, 5 emitters, a BillboardGui label. |
| **Layers** | 5 emitters, 23 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `d0d0d0` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A white shield icon grows out of a flash with a ring around it (0–0.1 s). It holds bright white to 0.23 s, then fades through grey. Small white dots float off. Gone by ~0.4 s.

**Video:** `batch2 kit close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-04 Block.jpg`

**How it's built**
- **The shield is a texture.** `Block` 7948615765 (a shield shape) grows 0 → 1.2 in 0.4 of its life. `BackGround` 12385813444 sits behind it at Brightness 10.
- `Waves` 14762708319 (a 4x4 ring flipbook) gives the ring. `Squares` (Brightness 30, LightEmission 3) gives the dots.
- All white (`ffffff`, `d0d0d0`).

**Worth reusing**
- Use an icon texture (shield, cross) as the centre of a status hit. The player reads the outcome instantly.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 5 | 23 | Glow, BackGround, Waves, Block, Squares |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 6679618752 glow | 3 | 0 | ffffff | 0:0 1:7.98 | 0.2-0.4 | 0 | FacingCamera | 1 / 1 | 0 |
| BackGround | 12385813444 burst | 1 | 0 | ffffff | 0:0 → 1:3 | 0.2-0.4 | 0 | FacingCamera | 0 / 10 | 0 |
| Waves | 14762708319 4x4/OneShot ring | 3 | 0 | ffffff | 0:0±0.5 → 1:2±0.5 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Block | 7948615765 icon | 1 | 0 | ffffff | 0:0 → 1:1.3 | 0.2-0.4 | 0 | FacingCamera | 0 / 10 | 0 |
| Squares | 9499725747 4x4/OneShot flipbook | 15 | 0 | d0d0d0 | 0:0 0.19:0.14±0.14 1:0 | 0.5 | 10-40 | FacingCamera | 3 / 30 | 20 |

Raw dump: `structure/Block.txt` (every property).

Back to [[Hits]]
