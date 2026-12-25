---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Ice impact or ice explosion: a meteor or ice spell landing, a freeze burst on an enemy. The library's first proper ice effect.
> - 26 emitters, 114 particles
> - Watched + read 2026-12-10

# EX-13 Frost Star Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Ice impact or ice explosion: a meteor or ice spell landing, a freeze burst on an enemy. The library's first proper ice effect. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile.Meteor > IceExplosion (Projectile > **Frost Star Burst** (old name `Meteor folder)`) |
| **Built from** | Part 46.2x1x51 (Transparency 1) with 2 attachments: `Attachment` (the burst, 23 emitters) and `Lines` (44 studs below, turned 90°, 1 emitter), plus 2 emitters on the Part itself. 26 emitters, no beams, no meshes. Nothing starts Enabled. |
| **Layers** | 26 emitters, 114 particles per play (EmitCount sum) |
| **Colours** | `6a9eff` `000000` `ffffff` `75b8ff` `5cb3ff` `546eff` `4e8cff` `5d80ff` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-10 |

**What you see:** A huge white spiky starburst flashes for about 0.1 s and hides everything (front, side, top alike: it faces the camera). Thin dark vertical streaks show under it for one frame. Then cyan-white curling flame tongues burst out and upward (0.15–0.35 s), with cyan spikes. They fade by ~0.5 s, leaving a cloud of small blue and white four-point sparkles that drift down slowly and a faint blue smoke haze. The sparkles linger to ~1.5 s, a last few to ~2 s. Blue, cyan and white only. Reads as a sharp "freeze pop" rather than a fiery blast: no rings on the floor, no debris. From above it looks the same as from the front (all camera-facing).

**Video:** `videos/ice01.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/IceExplosion 4 views.jpg`

**How it's built**
- **Every layer fires at once (EmitDelay 0 or none).** The order comes from lifetimes: flash 0.05–0.11 s, spikes 0.1–0.38 s, flame tongues 0.25–0.52 s, smoke and sparkles 0.65–3.5 s.
- **The flash is two huge, extremely bright single particles.**
  - `ParticleEmitter` 16892282672 (12-point star), ×1, size 0→132, life 0.05, **Brightness 555**, LightEmission 0.
  - `ParticleEmitter` 15153511168 (white disc), ×10, size ~50 shrinking, life 0.08, **Brightness 477**, FacingCamera-perpendicular, ZOffset 1.1.
  - `Impact46` 16997072742 (spiky splash), size 0→108, life 0.07, Brightness 15.
- **Spikes shoot out on VelocityParallel.** `Shorter impact 2` 14379744080 (forked streak, 4x4 with 6 frames drawn), `75b8ff`, ×10, speed 326–704, Drag 15, life 0.1–0.2, **LightEmission -1**, Brightness 35. Negative LightEmission keeps the bright cyan solid on a pale sky.
- **The cyan "flames" are fire flipbooks recoloured ice.** `Fire17` 16846920844 and `Fire18` 16846986401 (swirl wisps), tinted `75b8ff`, ×3 each, speed 78–241, Drag 8–9.5, LightEmission 0, Brightness 15–25. This is the trick that makes it read as frost: fire shapes, ice colour, high drag so they stop and curl.
- **Two impact flipbooks.** `Impact4822` 16997086012 (sparkle bursts) `4e8cff`, ×1, size 0→78, life 0.2–0.38; `Downward Impact` 13997926164 on the `Lines` attachment, `6a9eff`, LightEmission **-15**, Brightness 55, life 0.08–0.11.
- **Black streaks for contrast.** `BlackLine` 16997139142 (jagged zigzags) in `000000`, speed 477–600, Drag 200, Brightness 10000, VelocityParallel; EmitCount 0 (only fires if switched on). The one-frame dark vertical streaks.
- **Shock rings are soft and faint.** `0011` 17006200673 (broken crescent swirls) and `Fading Shockwave` 127341143600263 (dotted ring), white, ×2, size → ~95, life 0.7–1.55, Transparency 0.86–0.93, FacingCamera-perpendicular. Two `ParticleEmitter` 15269685466 (thin broken ring) ×5 and ×3, Transparency 0.83→1, TimeScale 0.9. `Impact276` 12937922388 (soft radial burst) ×2, size → 164. `Impact145` 18765326355 (wispy ring) life 1.5–3.5. All very see-through: they add a halo but are barely visible.
- **Smoke is light-blue cartoon puffs, see-through.** Five "Stylized Smoke" layers (16867483883, 16867548275, 16867371255), tinted `5cb3ff` / `6a9eff` / white, ×3–4, speed 59–200, Drag 6–8.5, life 1.25–2.6, Transparency 0.74→1, Brightness 0.09–0.3. `Basic` 14050526759 white puffs ×5. Blue smoke, not grey: matches N-012 (never yellow smoke).
- **The sparkles are what lingers.** `Star` 17062451640 (four-point sparkle) `546eff` ×13, speed 48–151, Drag 4, gravity -13.65, Brightness 15, life 1–2. `Spec1` 16878181512 / `Spec24` 16879802703 dots `546eff` ×10 each, speed 100–205, Drag 6, gravity -5/-15. `Snowfall` 16511071584 (8x8 tiny bits) `75b8ff` ×13, speed 110–376, Drag 12, gravity -66.65, LockedToPart. Falling sparkles are the "ice dust" read.
- **Colour set:** `75b8ff`, `6a9eff`, `5cb3ff`, `4e8cff`, `546eff`, `5d80ff`, white, black. No purple.

**Take from it**
- Ice = a white starburst flash, then fire-shaped wisps recoloured cyan with high drag, then slow falling blue sparkles. No floor rings needed.
- Negative LightEmission (-1, -15) on bright cyan keeps it readable on light maps.

**Watch out**
- Two layers have EmitCount 0 and do nothing in a normal emit.
- The flash (Brightness 555 and 477, 132 studs) whites out the whole screen up close; scale it down for small hits.
- Very see-through rings and smoke vanish on pale backgrounds.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 26 | 114 | Downward Impact, BlackLine, 0011, ParticleEmitter ×4, Snowfall, Stylized Smoke53 fading 2, Stylized Smoke61 fading, Fading Shockwave, Spec1, Impact4822 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Lines**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Downward Impact | 13997926164 4x4/OneShot flame | 1 | 0 | 6a9eff | 0:0 → 1:82.76±24 | 0.08-0.11 | 7.43 | VelParallel | -15 / 55 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BlackLine | 16997139142 4x4/OneShot flipbook | 0 | 0 | 000000 | 0:0 → 1:20.84±6.23 | 0.09-0.15 | 476.74-600.1 | VelParallel | 0 / 10000 | 200 |
| Flickering impact | 15343221274 4x4/OneShot flipbook | 0 | 0 | 5d80ff | 0:0 → 1:34.64±15.66 | 0.09-0.14 | 394.32-788.65 | VelParallel | -4 / 25 | 2 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 0011 | 17006200673 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:93.72 | 0.7-1.55 | 0.02 | VelPerpendicular | 0.5 / 0.25 | 0 |
| ParticleEmitter | 15269685466 ring | 5 | 0 | ffffff | 0:0 → 1:98.51 | 0.9-2.5 | 0.01 | VelPerpendicular | 1 / 1 | 0 |
| Snowfall | 16511071584 8x8/Loop@1 flipbook | 13 | 0 | 75b8ff | 0:0 → 1:19.52±9.56 | 0.45-1.75 | 110.34-375.86 | FacingCamera | 1 / 25 | 12 |
| Stylized Smoke53 fading 2 | 16867483883 4x4/OneShot flipbook | 3 | 0 | 5cb3ff | 0:6.41 1:34.13 | 1.25-2.35 | 59.18-182.08 | FacingCamera | 1 / 0.3 | 7 |
| Stylized Smoke61 fading | 16867548275 4x4/OneShot flipbook | 3 | 0 | 6a9eff | 0:6.41 1:34.13 | 1.25-2.15 | 59.18-182.08 | FacingCamera | 1 / 0.3 | 7.75 |
| Fading Shockwave | 127341143600263 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:96.84 | 0.7-1.55 | 0.02 | VelPerpendicular | 0.5 / 0.25 | 0 |
| Spec1 | 16878181512 dot | 10 | 0 | 546eff | 0:0 0.23:2.42±2.42 1:0 | 0.65-2 | 119.54-205.31 | FacingCamera | 0 / 23 | 6 |
| Impact4822 | 16997086012 4x4/OneShot flipbook | 1 | 0 | 4e8cff | 0:0 → 1:77.97 | 0.2-0.38 | 0.01 | VelParallel | 1 / 15 | 0 |
| Fire17 | 16846920844 4x4/OneShot flipbook | 3 | 0 | 75b8ff | 0:8.5 1:45.26 | 0.25-0.52 | 78.47-241.43 | FacingCamera | 0 / 15 | 8 |
| Basic | 14050526759 2x2/OneShot smoke | 5 | 0 | ffffff | 0:0 → 1:23.37 | 1.3-2.4 | 72.08-144.15 | FacingCamera | 1 / 1 | 7 |
| Impact276 | 12937922388 burst | 2 | 0 | ffffff | 0:0 → 1:164.09 | 1-2 | 0.03 | FacingCamera | 0.6 / 1 | 7 |
| ParticleEmitter | 16892282672 star | 1 | 0 | ffffff | 0:0 1:132.28 | 0.05 | 0.01 | FacingCamera | 0 / 555 | 0 |
| Fire18 | 16846986401 4x4/OneShot flipbook | 3 | 0 | 75b8ff | 0:8.5 1:45.26 | 0.25-0.52 | 78.47-241.43 | FacingCamera | 0 / 25 | 9.5 |
| Stylized Smoke45 Fading | 16867548275 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0 → 1:28.01 | 1.25-2.56 | 70-200 | FacingCamera | 0.5 / 0.3 | 6 |
| Stylized Smoke45 Fading | 16867371255 4x4/OneShot flipbook | 4 | 0 | ffffff | 0:0 → 1:40.38 | 1.25-2.5 | 85.38-170.75 | FacingCamera | 1 / 0.09 | 8.5 |
| Impact145 | 18765326355 ring | 1 | 0 | ffffff | 0:0 → 1:83.27 | 1.5-3.5 | 0 | VelPerpendicular | 0.45 / 1 | 0 |
| Shorter impact 2 | 14379744080 4x4/OneShot flipbook | 10 | 0 | 75b8ff | 0:0 → 1:50.8±3.3 | 0.1-0.2 | 325.62-704.05 | VelParallel | -1 / 35 | 15 |
| Impact46 | 16997072742 burst | 1 | 0 | ffffff | 0:0 1:107.9 | 0.07 | 0.01 | FacingCamera | 1 / 15 | 0 |
| ParticleEmitter | 15153511168 orb | 10 | 0 | ffffff | 0:50.23 → 1:0 | 0.08 | 0 | VelPerpendicular | 0 / 477 | 0 |
| Stylized Smoke45 Fading | 16867371255 4x4/OneShot flipbook | 4 | 0 | 6a9eff | 0:0 → 1:30.3 | 1.25-2.5 | 64.07-128.14 | FacingCamera | 1 / 0.15 | 8.5 |
| Star | 17062451640 star | 13 | 0 | 546eff | 0:0 0.18:3.26±3.26 1:0 | 1-2 | 48.25-150.79 | FacingCamera | 1 / 15 | 4 |
| Spec24 | 16879802703 dot | 10 | 0 | 546eff | 0:0 0.2:7.21±2.79 1:0 | 0.65-2 | 100-200 | FacingCamera | 0 / 23 | 6 |
| ParticleEmitter | 15269685466 ring | 3 | 0 | ffffff | 0:0 → 1:72.2 | 0.9-3 | 0.01 | VelPerpendicular | 1 / 1 | 0 |

Raw dump: `structure/Frost_Star_Burst.txt` (every property).

Back to [[Explosions]]
