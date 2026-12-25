---
tags: [vfx, effect, aura, studied]
---
> [!tldr] TL;DR
> - A looping orange fire orb: a glowing core with a spinning ring and slashes. Works as a buff, charge or heal-over-time marker in a fire colour.
> - 8 emitters, 4 particles
> - Watched + read 2026-12-10

# PS-02 Ember Ring Orb

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Aura |
| **Use** | A looping orange fire orb: a glowing core with a spinning ring and slashes. Works as a buff, charge or heal-over-time marker in a fire colour. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.Ember Ring Orb` (was `Skyrim Healing`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part (1.5 stud) with an `Orb` attachment (6 layers), 2 root layers and a PointLight (`ff9a1e`, Brightness 50). 8 emitters, all looping. |
| **Layers** | 8 emitters, 4 particles per play (EmitCount sum) |
| **Colours** | `ff8e4c` `ff5015` `ff6d3c` `ff561d` `ff5825` `ff612c` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A bright orange glowing orb with a ring around it and small slashes spinning in it. It loops. The PointLight paints a strong yellow-orange pool on the floor. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Ember Ring Orb refilm.jpg`):** Large soft orange glow square behind; small white-orange orb with a thin spinning ring forms in the middle.

**Video:** `videos/batch01.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0209 angles.jpg`

**How it's built**
- **Six loop layers at one point:** `LightRays` (soft rays, life 3), `Light` (rays texture 1084999891), `Ring` (crackly ring 6900421398), `RingBG` (8x8 ring flipbook), two `Slashes` (crescent + 4x4 crescent flipbook, VelocityPerpendicular).
- All orange-red (`ff5015`–`ff8e4c`), LightEmission 1.
- Root: `Specs` (Brightness 25, slow drift) and `Cracks` (web/crack texture 10352563514, life 2).
- **The PointLight does most of the glow.** Brightness 50 lights the floor and nearby parts.

**Worth reusing**
- A looping orb = rays + ring + spinning crescents on one attachment, plus a strong PointLight for the floor glow.

ChatGPT check: labelled "heal / light-holy". The look is fire-orange, not holy; it can only be a heal if recoloured.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 8 | 4 | LightRays, Light, Ring, RingBG, Slashes ×2, Specs, Cracks |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Orb**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| LightRays | 8905957078 streak | 2 | 0 | ff8e4c | 0:0 → 1:5.06±0.7 | 3 | 0.01 | VelPerpendicular | 1 / 1 | 1 |
| Light | 1084999891 rays | ? | 0 | ff8e4c | 0:3±2 1:2±2 | 1-2 | 0 | FacingCamera | 1 / 3 | 0 |
| Ring | 6900421398 ring | ? | 0 | ff5015 | 0:1.25 1:1.25 | 1 | 0 | FacingCamera | 1 / 5 | 0 |
| RingBG | 12414215754 8x8/OneShot flipbook | ? | 0 | ff5015 | 0:2 1:2 | 1 | 0 | FacingCamera | 1 / 3 | 0 |
| Slashes | 134546616390489 crescent | ? | 0 | ff6d3c | 0:2±0.5 1:2.5 | 0.5-2 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Slashes | 89269419999864 4x4/OneShot flipbook | ? | 0 | ff561d | 0:2±0.5 1:2.5 | 0.5-2 | 0 | VelPerpendicular | 1 / 5 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Specs | 16543943176 dot | 1 | 0 | ff5825 | 0:0.75±0.5 → 1:0 | 1.5-3 | 0.25-0.5 | FacingCamera | 1 / 25 | 0 |
| Cracks | 10352563514 crack | 1 | 0 | ff612c | 0:0 1:3±1 1:1±0.5 | 2 | 0 | FacingCamera | 1 / 2 | 0 |

Raw dump: `structure/Ember_Ring_Orb.txt` (every property).

Back to [[Auras]]
