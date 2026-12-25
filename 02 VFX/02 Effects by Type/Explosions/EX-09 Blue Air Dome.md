---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Air burst for wind or water hits; mostly a dome of air.
> - 27 emitters, 365 particles
> - Watched + read 2026-12-09

# EX-09 Blue Air Dome

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Air burst for wind or water hits; mostly a dome of air. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Only Explosion > **Blue Air Dome** (old name `Blue Explosion`) |
| **Built from** | Root plus one Attachment, 27 emitters. |
| **Layers** | 27 emitters, 365 particles per play (EmitCount sum) |
| **Colours** | `0b69ff` `ffcf5e` `0c45ff` `0f6bff` `0073ff` `0f6fff` `0e42ff` `ffffff` `2e7eff` `1975ff` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A large faint white air-wave dome, with blue crescent arcs and blue specks inside and a horizontal streak line. The dome fades by about 0.4 s and the specks drift to ~1 s. Subtle on a bright map.

**Video:** `09 Blue Explosion.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/09 Blue Explosion shot3.jpg`, `sheets/09 Blue Explosion shot5.jpg`, `sheets/09 Blue Explosion shot7.jpg`

**How it's built**
- Blue `0e42ff` / `0c45ff`, gold `ffcf5e`.
- Layers with no colour cue: ParticleEmitter ×100 and `Emit50` ×40 at Brightness 0, `galaxy` (Brightness 25), `Crescents` ×15, impacts ×20.
- It shares 5 textures with the slash study.
- All EmitDelay 0.

**Worth reusing**
- An air dome built from Brightness 0 layers is shape without glow. Pair it with a few bright crescents to show the element.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 27 | 365 | ParticleEmitter ×5, Flare, Dots ×2, circlehit, low, umpact, impact6, imapct54, imapct4, imapct3 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 12329133324 burst | 2 | 0 | 0b69ff | 0:0 → 1:124.74 | 0.25-0.5 | 0 | FacingCamera | 1 / 10 | 0 |
| ParticleEmitter | 8133065785 ring | 2 | 0 | ffcf5e | 0:0 → 1:102.06 | 0.25-0.5 | 0 | FacingCamera | 0 / 0 | 0 |
| ParticleEmitter | 15424632147 streak | 100 | 0 | 0c45ff | 0:0 0.07:8.08±8.08 1:0 | 0.2-0.6 | 226.8-453.6 | VelParallel | 1 / 10 | 10 |
| ParticleEmitter | 15539803911 4x4/OneShot flipbook | 25 | 0 | ffcf5e | 0:0 → 1:124.74 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 0 | 0 |
| Flare | 13008240253 burst | 5 | 0 | 0f6bff | 0:0 → 1:118.94 | 0.25-0.38 | 0.09 | FacingCamera | 1 / 10 | 0 |
| Dots | 1084996976 dot | 20 | 0 | 0073ff | 0:0 0.04:2.62±2.62 1:0 | 1-2 | 66-150 | FacingCamera | 1 / 10 | 2 |
| Dots | 1084996976 dot | 20 | 0 | 0f6fff | 0:0 0.03:1.69±1.69 1:0 | 1-2 | 66-150 | FacingCamera | 1000 / 15 | 6 |
| circlehit | 14407956519 4x4/OneShot flipbook | 4 | 0 | 0c45ff | 0:103.13 1:103.13 | 0.4-0.7 | 0.05 | VelPerpendicular | 1 / 5 | 5 |
| low | 12159555294 glow | 1 | 0 | 0e42ff | 0:121.7 → 1:0 | 0.15-0.22 | 0 | FacingCamera | 1 / 10 | 10 |
| umpact | 15124806555 2x2/OneShot wind | 20 | 0 | 0e42ff | 0:0 → 1:75 | 0.22-0.56 | 0.01 | FacingCamera | 1 / 10 | 0 |
| impact6 | 14447680035 2x2/OneShot flipbook | 20 | 0 | 0e42ff | 0:109.02 → 1:0 | 0.15-0.22 | 0.01 | VelParallel | 1 / 10 | 0 |
| imapct54 | 14762356114 flare | 10 | 0 | 0e42ff | 0:109.02 → 1:0 | 0.15-0.22 | 0.01 | FacingCamera | 1 / 10 | 0 |
| imapct4 | 14762356114 flare | 2 | 0 | 0e42ff | 0:109.02 → 1:0 | 0.15-0.22 | 0.01 | FacingCamera | 1 / 10 | 0 |
| imapct3 | 14762356114 flare | 2 | 0 | 0e42ff | 0:109.02 → 1:0 | 0.15-0.22 | 0 | FacingCamera | 1 / 10 | 0 |
| uimpact2 | 14762356114 flare | 2 | 0 | 0e42ff | 0:109.02 → 1:0 | 0.15-0.22 | 0.01 | VelPerpendicular | 1 / 10 | 0 |
| iamcpat | 14447680035 2x2/OneShot flipbook | 20 | 0 | 0e42ff | 0:109.02 → 1:0 | 0.15-0.22 | 0.01 | VelParallel | 1 / 10 | 0 |
| Emit50 | 10180479311 smoke | 40 | 0 | ffffff | 0:12 → 1:72 | 0.4-2.1 | 60-180 | FacingCamera | 0 / 0 | 4 |
| galaxy | 15668331321 4x4/OneShot flipbook | 2 | 0 | 0c45ff | 0:48 1:189 | 0.5-1 | 0.05 | FacingCamera | 1 / 25 | 0 |
| PulseRing | 14762708319 4x4/OneShot ring | 1 | 0 | 0c45ff | 0:0 → 1:96 | 0.5 | 0.96 | FacingCamera | 1 / 1 | 0 |
| ParticleEmitter | 15750661609 4x4/OneShot flipbook | 2 | 0 | 2e7eff | 0:-82.72 → 1:82.72 | 0.1-0.78 | 116.12 | FacingCamera | 1 / 20 | 5 |
| Wind | 15556270298 4x4/OneShot flipbook | 10 | 0 | ffcf5e | 0:0±22.68 → 1:81.65±22.68 | 0.55-1 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Crescents | 13450910969 2x2/OneShot ring | 15 | 0 | 0c45ff | 0:0±22.68 → 1:81.65±22.68 | 0.25-0.9 | 0.01 | VelPerpendicular | 1 / 10 | 0 |
| Imapct | 13736993818 4x4/OneShot flipbook | 2 | 0 | 0c45ff | 0:0 → 1:120 | 0.2 | 0 | FacingCamera | 1 / 10 | 0 |
| Wind | 15011468690 4x4/OneShot flipbook | 10 | 0 | ffffff | 0:0±22.68 → 1:81.65±22.68 | 0.55-1 | 0.01 | VelPerpendicular | 1 / 5 | 0 |
| Shockwave | 15347545896 4x4/OneShot flipbook | 3 | 0 | ffcf5e | 0:0 → 1:124.74 | 0.35-0.55 | 0.02 | VelPerpendicular | 0 / 0 | 3.5 |
| Specs | 12362610761 dot | 20 | 0 | 0c45ff | 0:6.12±3.06 1:0 | 1.35-1.85 | 124.74-340.2 | VelParallel | 1 / 5 | 6 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| HRP9 | 12160798454 glow | 5 | 0 | 1975ff | 0:50 1:50 | 2 | 0 | FacingCamera | 1 / 1 | 0 |

Raw dump: `structure/Blue_Air_Dome.txt` (every property).

Back to [[Explosions]]
