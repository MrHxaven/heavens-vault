---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Large blue-white blast: tilted white rings, blue sparks, black specks and smoke over a wide floor ring. A hit for a big ability.
> - 22 emitters, 435 particles
> - Watched + read 2026-12-10

# PS-29 Blue Ring Detonation

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Large blue-white blast: tilted white rings, blue sparks, black specks and smoke over a wide floor ring. A hit for a big ability. |
| **In Studio** | UNSORTED OS RESOURCES > `ReplicatedStorage.vfx archive (ones that i probably wont use anymore).Blue Ring Detonation` (was `Impact`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Impact (60.29 x 2.46 x 60.07). 22 emitters. |
| **Layers** | 22 emitters, 435 particles per play (EmitCount sum) |
| **Colours** | `1115ff` `000000` `ffffff` `2c7dff` `555555` `0019ff` `0022ff` `0800ff` `0011ff` `0741ff` `0f27ff` `0324ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.6 s two white rings cross at angles over a dark dome, blue streaks fly out and black specks scatter up. Grey smoke drifts low after. Top view shows blue sparks around a ring. Gone by ~1.2 s, smoke fading to ~2.4 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Blue Ring Detonation refilm.jpg`):** Huge white-blue blast over a floor plate, grey wind rings and smoke rolling outward, black debris; from above stacked grey and white rings around a blue speckled core.

**Video:** `videos/batch01.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0062 angles.jpg`

**How it's built**
- **Main flare in three copies** (`Main`, `Main 2` ×3, `Main 3`) all use 7384570849 in deep blue `0011ff`–`0f27ff`, size 35–43 shrinking to 0, life 0.1–0.5: the core blinks rather than grows.
- **Black specks with LightEmission -10** (`Specs`, 90 of them, speed up to 625) darken what they cross, so the blast reads on light floors.
- **WindWave** grows 46 → 114 in 0.5 s from white to black; `Shockwave` ×2 grows to 69 in grey `555555`.
- `Black1` (15 black chunks, speed 355–675) and `Debris` (50 blue bits) give the outward spray. `Smoke2` (life 1–4) is the slow tail.

**Worth reusing**
- One flare texture stacked three times with different speeds and sizes gives a flickering core without a flipbook.
- A -10 LightEmission speck layer to keep a blue blast readable on bright maps.

ChatGPT check: the gallery called it a "projectile". Wrong: it is a stationary explosion.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 22 | 435 | Sparks, Specs, WindWave, Flare, Black1, Shockwave ×2, Main 2 ×2, Main, Main 3, Debris ×2 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sparks | 7681399417 streak | 25 | 0 | 1115ff | 0:4.05±2.02 → 1:0 | 0.25-1 | 0-400 | VelParallel | 1 / 50 | 5 |
| Specs | 7481145065 glow | 90 | 0 | 000000 | 0:0.93±0.93 → 1:0 | 0.25-1.25 | 0-625.43 | VelParallel | -10 / 1 | 5 |
| WindWave | 9710639706 ring | 3 | 0 | 0:ffffff 1:000000 | 0:45.75 0.4:91.5 1:114.38 | 0.05-0.5 | 0.02 | FacingCamera | 1 / 4.5 | 0 |
| Flare | 10556525755 star | 15 | 0 | 2c7dff | 0:0 → 1:0 | 0.13-0.25 | 0.03 | FacingCamera | 1 / 15 | 0 |
| Black1 | 6763809313 streak | 15 | 0 | 000000 | 0:0 0.12:4.55±4.55 1:0 | 0.45-0.85 | 355.36-675.18 | VelParallel | 0 / 1 | 8 |
| Shockwave | 10696685605 crescent | 8 | 0 | 555555 | 0:0 1:69.35 | 0.2-0.5 | 4.62 | VelPerpendicular | 1 / 100 | 0 |
| Main 2 | 7384570849 shape | 10 | 0 | 0:0019ff 0.3:0022ff 0.55:0800f | 0:35.54 0.62:14.66 1:0 | 0.1-0.3 | 0-469.61 | FacingCamera | 1 / 30 | 5 |
| Main | 7384570849 shape | 15 | 0 | 0:0011ff 0.48:0741ff 1:0011ff | 0:38.7 1:0 | 0.1-0.5 | 240.72 | FacingCamera | 1 / 20 | 8 |
| Main 3 | 7384570849 shape | 20 | 0 | 0f27ff | 0:43.26 1:0 | 0.1-0.5 | 106.61-269.05 | FacingCamera | 1 / 3 | 2 |
| Debris | 8261931399 smoke | 50 | 0 | 0:0324ff 0.44:0c10ff 1:1500ff | 0:0 → 1:0 | 0.6-1 | 96.69-268.56 | VelParallel | 1 / 100 | 1.75 |
| Star 1 | 10556591596 flare | 1 | 0 | 4671ff | 0:0 → 1:4.36 | 0.3 | 0.01 | FacingCamera | 1 / 1 | 0 |
| Smoke2 | 10446047726 smoke | 3 | 0 | ffffff | 0:17.61 1:17.61 | 1-4 | 40-150 | FacingCamera | -0.35 / 1 | 3 |
| Smoke | 10446047726 smoke | 5 | 0 | ffffff | 0:24.88 1:24.88 | 1-4 | 213.22-355.36 | FacingCamera | -0.35 / 1 | 5.5 |
| Circles | 7704340267 dot | 6 | 0 | 0f27ff | 0:0 → 1:0 | 0.5-1.5 | 177.68-266.52 | FacingCamera | 1 / 10 | 2.5 |
| Shock | 6863041721 crescent | 50 | 0 | 000000 | 0:0 → 1:62.44±9.43 | 0.45-2 | 0.19 | VelPerpendicular | 0 / 1 | 2 |
| Shockwave | 10696685605 crescent | 8 | 0 | 555555 | 0:0 1:69.35 | 0.5-1 | 4.62 | VelPerpendicular | 1 / 100 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Circles | 7704340267 dot | 6 | 0 | 0f27ff | 0:0 → 1:0 | 0.3-0.6 | 47.78-71.67 | FacingCamera | 1 / 10 | 2.5 |
| Debris | 9860671127 debris | 45 | 0 | 1d130e | 0:0 0.05:0.77±0.77 1:0 | 0.2-2.5 | 76.61-340.48 | FacingCamera | 0 / 11 | 7.5 |
| Main 2 | 7384570849 shape | 15 | 0 | 0:0019ff 0.3:0022ff 0.55:0800f | 0:4.88±0.5 0.22:2.47±1 1:0 | 0.4-0.8 | 0-10 | FacingCamera | 1 / 25 | 0 |
| Main 1 | 7384570849 shape | 15 | 0 | 0:0019ff 0.3:0022ff 0.55:0800f | 0:4.88±0.5 0.22:2.47±1 1:0 | 0.4-0.8 | 0-10 | FacingCamera | 1 / 25 | 0 |

**Attachment1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 10696685605 crescent | 15 | 0 | 0:ffffff 1:000000 | 0:17.82 0.3:30.29 1:35.63 | 0.4-1 | 0.1 | VelPerpendicular | 0 / 1 | 11 |
| WindBig | 10696685605 crescent | 15 | 0 | 0:ffffff 1:000000 | 0:25.12 0.3:42.71 1:50.25 | 0.4-1 | 0.13 | VelPerpendicular | 0 / 1 | 11 |

Raw dump: `structure/Blue_Ring_Detonation.txt` (every property).

Back to [[Explosions]]
