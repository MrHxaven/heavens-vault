---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - Blood spray for blade hits: dark red, no glow.
> - 4 emitters, 36 particles
> - Watched + read 2026-12-09

# HT-10 Sword Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | Blood spray for blade hits: dark red, no glow. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Effects > **Sword Hit** |
| **Built from** | Part 1x1x1, attachment ATM rotated 0,0,135, 4 emitters, a BillboardGui label. |
| **Layers** | 4 emitters, 36 particles per play (EmitCount sum) |
| **Colours** | `861010` `310606` `980000` `3e0000` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A diagonal dark red blood streak with splatter drops along it. Dull red, not glowing. Thins out by ~0.2 s. My brightness-gated cut caught it late, so the very first frame is missing from the sheet.

**Video:** `batch2 kit close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-10 Sword Hit.jpg`

**How it's built**
- **No light.** LightEmission 0 and Brightness 1 on every layer. Colours `861010` and `980000`. It is the only kit hit that does not glow, so it reads as liquid, not energy.
- **The attachment is rotated 135° on Z**, so every VelocityParallel layer sprays along one diagonal line.
- `Main` 16924383752 (×15, speed 0–40), `Splatters` 14431663347 (4x4 flipbook), `BackGround` 14550142746 (4x4 flipbook), `BloodMiscs` 7216853129.

**Worth reusing**
- For blood or any liquid, use LightEmission 0 and Brightness 1 with a dark red, and spray along one line by rotating the attachment.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 4 | 36 | Main, Splatters, BackGround, BloodMiscs |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATM**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Main | 16924383752 spark | 15 | 0 | 0:861010 1:310606 | 0:0 0.19:1.95±0.36 1:0 | 0.4 | 0-40 | VelParallel | 0 / 1 | 20 |
| Splatters | 14431663347 4x4/OneShot flipbook | 5 | 0 | 0:861010 1:310606 | 0:0 → 1:0.75 | 0.3-0.5 | 0-30 | VelParallel | 0 / 1 | 15 |
| BackGround | 14550142746 4x4/OneShot ink | 1 | 0 | 0:861010 1:310606 | 0:2.5 → 1:4 | 0.3 | 0 | VelParallel | 0 / 1 | 0 |
| BloodMiscs | 7216853129 flame | 15 | 0 | 0:980000 1:3e0000 | 0:0 0.25:0.46±0.33 1:0 | 0.4-0.6 | 0-40 | VelParallel | 0 / 1 | 10 |

Raw dump: `structure/Sword_Hit.txt` (every property).

Back to [[Hits]]
