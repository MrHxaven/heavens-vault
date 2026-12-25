---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - ★ Owner favourite. A magenta-black slashing M1 hit: crossing slashes around a black void, with camera shake and sound.
> - 260 emitters, 499 particles
> - Watched + read 2026-12-09

# HT-02 Crimson Void Welt

Welt • first pick · Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | ★ Owner favourite. A magenta-black slashing M1 hit: crossing slashes around a black void, with camera shake and sound. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Hit Effects > Favorite > **Crimson Void Welt** (old name `Welt`) |
| **Built from** | Model with one Part "Welt M1" (2x2x2). It holds 3 slash Parts (Slash1–3, each with Gusts and slash attachments), 3 `slash1` Parts, 16 spray Parts (7.94x6.29x11.4, set in a ring), an attachment `1` with 11 burst layers, a CameraShake RayValue, CameraData (ShakeJSON) and a Sound `Burst1`. 260 emitters. |
| **Layers** | 260 emitters, 499 particles per play (EmitCount sum) |
| **Colours** | `6f083e` `ec0076` `ff1d6c` `12081a` `060003` `020202` `0e060a` `2a000e` `8d2447` `8e0332` `8d284a` `8d2246` |
| **Evidence** | Watched (video, close camera from front, side, back and top, emitted in place, 30 fps sheets) + every property read in Studio, 2026-12-09 |

**What you see:** A tiny red ring appears at 0 s and holds for ~0.2 s. At ~0.27 s it bursts into a pink flash. Then a black void circle opens, ringed by hot pink-magenta slash swirls, with sparks spraying out. A white-pink cross-slash flashes through the middle at ~0.4 s. The magenta swirl clouds and sparks thin out until ~0.75 s and later. The tail is longer than the sheet shows.

**Video:** `batch3 other and favs.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/HT-02 Crimson Void Welt.jpg`

**How it's built** (textures previewed: `texture-sheets/fav-void-welt-tex.jpg`)
- **The windup is part of the effect.** `Images/image (57)` (an 8x8 flipbook, Brightness 150) and `PARTICE Light shine` fire at delay 0. Everything else waits 0.24–0.44 s, so the effect has its own built-in anticipation before the hit lands.
- **Timeline:**
  - 0 s: the small red windup.
  - 0.24 s: the ring of spray Parts `vfx1`–`vfx8`.
  - 0.28 s: the core burst (`orb explosion10`, `Images/1 (1)`, `Images/18`, ×25 each at speed 48–144), the `HSRSkillRing4` ring, and camera shake.
  - 0.29–0.32 s: the slashes and gusts.
  - 0.35 s: the star.
  - 0.44 s: the second `slash1` set.
- **The void is negative light.** The gust layers (Crescent, Black Linger, Meshed Linger, Thin Winds, Smooth Winds, Glow Windo, Unique) use LightEmission **-3** and Brightness 75. Their colour runs `ff1d6c` → near-black → `ec0076`. Negative LightEmission darkens what is behind, so the middle goes black with a hot pink edge.
- **Layered slashes.** Each Slash Part stacks about 10 slash flipbooks on one attachment, each with its own tint:
  - a black background (`Background slash`, `Black ambient`, `Bottom layer black`, all `020202`);
  - a dark red jagged slash (9893305384);
  - a top pink slash (125350560833478);
  - the main slash (115403448342847), whose gradient runs `8d284a` → `020202`.
  - All of them have rot 4200–4400 and RotSpeed 63 (the swing turn), are VelocityPerpendicular and locked, and live 0.15–0.3 s.
  - The three Slash Parts are rotated differently, so the slashes cross.
- **Radial spray from a ring of Parts.** 16 big invisible Parts sit in a circle around the centre, each rotated to face out. Each holds the same 6 emitters (`Sideways Spec 4`, `small ember specs`, `blades pointing upward`, `leaf2Other`, `OffCentered Spec 11`), all `dir=Back`, locked, LightEmission -3, with Acceleration -8 to -14 on X. The sparks fly outward in every direction without a Sphere shape. One `leaf2Other` uses a maple leaf texture (124618167412528): odd, but at this size it reads as a spark.
- **Camera and sound live inside the effect.** A `CameraShake` RayValue (Amplitude 1, Frequency 0.1, EmitDelay 0.28) and `CameraData.ShakeJSON` (Magnitude 2.2, Roughness 10, fade out 0.72) are both set to the 0.28 s hit. A Sound `Burst1` has an EqualizerSoundEffect. Not played on my stage.
- **Star punch.** `Star145` / `Star99` (4-point stars, size 0 → 23–32, life 0.06–0.09) give a one-frame flash at the hit.

**Worth reusing**
- Build the windup into the hit: a small cue at 0 s and the main burst at ~0.25–0.3 s, so the player sees the hit coming.
- Make a "void" centre with negative LightEmission (-3) and a high Brightness: the middle darkens and only the coloured rim shows.
- Cross 2–3 copies of one layered slash stack at different angles for a cross-slash, each layer with its own tint (black under, dark red, pink on top).
- For a radial spark spray, place 8 invisible Parts in a ring facing out with `dir=Back` emitters, instead of using one Sphere-shaped emitter.
- Put camera shake on the same delay as the burst so the screen jolts on the hit frame.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 2 | 4 | Images/image (57), PARTICE Light shine |
| 0.24 | 46 | 69 | Sideways Spec 4 ×14, small ember specs ×8, OffCentered Spec 11 ×8, leaf2Other ×8, blades pointing upward ×8 |
| 0.28 | 6 | 80 | Basic Blurry Spec1, Images/1 (1), Images/HSRSkillRing4, orb explosion10, Images/18, Basic Blurry Spec |
| 0.29 | 3 | 3 | Star145, Star99, Basic Spec |
| 0.30 | 1 | 2 | Images/Star-Texture |
| 0.32 | 188 | 320 | Sideways Spec 4 ×28, small ember specs ×16, blades pointing upward ×16, leaf2Other ×16, OffCentered Spec 11 ×16, Crescent ×6, Black Linger ×6, Meshed Linger ×6, Thin Winds ×6, Unique ×6 ... |
| 0.35 | 1 | 2 | Images/star |
| 0.44 | 13 | 19 | Shaded Slash 28, Small Slash 2 ×2, Grey Slash 4, Slash28 ×2, Jagged Slash ×2, Layered Slash whitegreyblack, Glowing Slash, Star99, Blurred Spec 6, Star145 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Welt M1 > Slash3 > 2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash3 > Attachment2 > Gusts**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Crescent | 129605283585453 crescent | 4 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:25.35+-4.23 | 0.19-0.64 | 0.72-1.48 | VelPerpendicular | -3 / 75 | 0 |
| Black Linger | 110685543677898 crescent | 3 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:18.69+-3.12 | 0.19-0.64 | 0.72-1.28 | VelPerpendicular | -3 / 75 | 0 |
| Meshed Linger | 104185000871508 ring | 2 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:18.69+-3.12 | 0.19-0.64 | 0.72-1.28 | VelPerpendicular | -3 / 75 | 0 |
| Thin Winds | 123392140151112 ring | 3 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:24.9+-4.15 | 0.19-1.01 | 0.72 | VelPerpendicular | -3 / 75 | 0 |
| Unique | 122687516597260 ring | 2 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:23.41+-3.9 | 0.19-0.75 | 0.72 | VelPerpendicular | -3 / 75 | 0 |
| Glow Windo | 16398621184 ring | 2 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:22.77+-3.79 | 0.19-0.64 | 0.72 | VelPerpendicular | -3 / 75 | 0 |
| Smooth Winds | 134426751278151 crescent | 4 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:19.41+-3.24 | 0.19-0.64 | 0.72-1.3 | VelPerpendicular | -3 / 75 | 0 |
| Smooth Winds | 134426751278151 crescent | 4 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:19.41+-3.24 | 0.2-0.67 | 0.72-1.27 | VelPerpendicular | -1 / 0.35 | 0 |
| Black Linger | 110685543677898 crescent | 3 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:18.69+-3.12 | 0.2-0.67 | 0.72-1.25 | VelPerpendicular | -1 / 0 | 0 |
| Unique | 122687516597260 ring | 2 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:23.41+-3.9 | 0.2-0.79 | 0.72 | VelPerpendicular | -1 / 5 | 0 |
| Glow Windo | 16398621184 ring | 2 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:22.77+-3.79 | 0.2-0.67 | 0.72 | VelPerpendicular | -1 / 0.5 | 0 |
| Meshed Linger | 104185000871508 ring | 2 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:18.69+-3.12 | 0.2-0.67 | 0.72-1.25 | VelPerpendicular | -1 / 32 | 0 |
| Crescent | 129605283585453 crescent | 4 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:25.35+-4.23 | 0.2-0.67 | 0.72-1.44 | VelPerpendicular | -1 / 22 | 0 |
| Thin Winds | 123392140151112 ring | 3 | 0.32 | 0:ff1d6c 0.31:12081a 0.4:06000 | 0:0 → 1:24.9+-4.15 | 0.2-1.07 | 0.72 | VelPerpendicular | -1 / 0 | 0 |

**Welt M1 > Slash3 > Attachment2 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Background slash 2 (3) | 138088014809745 4x4/OneShot flipbook | 1 | 0.32 | 0:2a000e 1:020202 | 0:11.86 1:11.86 | 0.3 | 0.72 | VelPerpendicular | 0 / 6 | 0 |
| Dark red jagged slash (3) | 9893305384 crescent | 1 | 0.32 | 0:8d2447 1:8e0332 | 0:17.45 1:17.45 | 0.15 | 0.72 | VelPerpendicular | 0 / 25 | 0 |
| Top layer pink slash (3) | 125350560833478 4x4/OneShot flipbook | 1 | 0.32 | 0:8d2447 1:8e0332 | 0:22.33 1:22.33 | 0.15 | 0.72 | VelPerpendicular | 0 / 25 | 0 |
| Main slash (3) | 115403448342847 4x4/OneShot flipbook | 1 | 0.32 | 0:8d284a 0.29:8d2246 0.45:5700 | 0:17.45 1:17.45 | 0.15 | 0.72 | VelPerpendicular | 0 / 11 | 0 |
| Black ambient slash 1 (3) | 135150783493688 ring | 1 | 0.32 | 020202 | 0:19.54 1:19.54 | 0.3 | 0.72 | VelPerpendicular | 0 / 25 | 0 |
| Black ambient slash 2 (3) | 77344368783840 crescent | 1 | 0.32 | 020202 | 0:18.49 1:18.49 | 0.3 | 0.72 | VelPerpendicular | 0 / 25 | 0 |
| Bottom layer black slash(3) | 115403448342847 4x4/OneShot flipbook | 1 | 0.32 | 020202 | 0:12.56 1:12.56 | 0.15 | 0.72 | VelPerpendicular | 0 / 11 | 0 |
| Bottom layer black slash1 (3) | 88366169080988 4x4/OneShot slash | 1 | 0.32 | 020202 | 0:20.24 1:20.24 | 0.15 | 0.72 | VelPerpendicular | 0 / 11 | 0 |
| Background slash 1 (3) | 138088014809745 4x4/OneShot flipbook | 1 | 0.32 | 690023 | 0:17.45 1:17.45 | 0.3 | 0.72 | VelPerpendicular | 0 / 6 | 0 |
| Inner slash detail (3) | 81209435473973 crescent | 1 | 0.32 | 0:8d2146 0.57:020202 1:630021 | 0:13.26 1:13.26 | 0.15 | 0.72 | VelPerpendicular | 0 / 15 | 0 |

**Welt M1 > Slash3 > 1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > Slash3 > 6**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash3 > 7**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash3 > slash1 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Small Slash 2 | 13580362430 4x4/OneShot flipbook | 3 | 0.32 | 6f0837 | 0:16.96+-3.58 1:16.96+-3.58 | 0.48 | 0.72 | VelPerpendicular | 0 / 30 | 0 |
| Slash28 | 99925185052573 4x4/OneShot flipbook | 1 | 0.32 | 6f0837 | 0:20.13 1:20.13 | 0.48 | 0.72 | VelPerpendicular | 0 / 3 | 0 |
| Jagged Slash | 71361063421189 4x4/OneShot flipbook | 1 | 0.32 | 6f0837 | 0:15.11 1:15.11 | 0.48 | 0.72 | VelPerpendicular | 0 / 30 | 0 |
| Layered Slash whitegreyblack | 13780268621 4x4/OneShot slash | 1 | 0.32 | 6f0837 | 0:14.97 1:14.97 | 0.48 | 0.72 | VelPerpendicular | 0 / 1 | 0 |
| Glowing Slash | 13580352351 4x4/OneShot flipbook | 1 | 0.32 | 6f0837 | 0:25.79 1:25.79 | 0.48 | 0.72 | VelPerpendicular | 1 / 20 | 0 |
| Slash28 | 99925185052573 4x4/OneShot flipbook | 1 | 0.32 | 6f0837 | 0:21.38 1:21.38 | 0.48 | 0.72 | VelPerpendicular | 0 / 10 | 0 |
| Small Slash 2 | 13580362430 4x4/OneShot flipbook | 3 | 0.32 | 6f0837 | 0:16.96+-3.58 1:16.96+-3.58 | 0.48 | 0.72 | VelPerpendicular | 0 / 30 | 0 |
| Shaded Slash 28 | 139123885500807 4x4/OneShot flipbook | 1 | 0.32 | 6f0837 | 0:20.13 1:20.13 | 0.48 | 0.72 | VelPerpendicular | 0 / 20 | 0 |
| Jagged Slash | 71361063421189 4x4/OneShot flipbook | 1 | 0.32 | 6f0837 | 0:15.11 1:15.11 | 0.48 | 0.72 | VelPerpendicular | 0 / 30 | 0 |
| Grey Slash 4 | 84127812322926 4x4/OneShot flipbook | 1 | 0.32 | 6f0837 | 0:19.25 1:19.25 | 0.48 | 0.72 | VelPerpendicular | 0 / 0.2 | 0 |

**Welt M1 > Slash3 > slash1 > Attachment > impact**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star145 | 14198353638 flare | 1 | 0.29 | 6f0837 | 0:0 1:23.43 | 0.06 | 0.72 | FacingCamera | 1 / 15 | 0 |
| Star99 | 10598374841 flare | 1 | 0.29 | 6f0837 | 0:0 1:32.33 | 0.06 | 0.72 | FacingCamera | 1 / 15 | 0 |
| Blurred Spec 6 | 11037772334 glow | 1 | 0.32 | 6f0837 | 0:27.68 1:27.68 | 0.95 | 0.72 | FacingCamera | 1 / 15 | 0 |

**Welt M1 > Slash3 > 8**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > Slash3 > 3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash3 > 4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > Slash3 > 5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:6f083e 0.5:ec0076 1:6f083e | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > 1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Images/Star-Texture | 14197929950 flare | 2 | 0.3 | 0:ff4781 0.51:ff55ff 0.65:cd3e | 0:7.96 1:10.59 | 0.43 | 0 | FacingCamera | -3 / 45 | 0 |
| Images/image (57) | 16511790647 8x8/OneShot flipbook | 2 | 0 | 0:4b0026 0.49:df3358 1:1b000e | 0:1.98 0.45:4.05 1:4.11 | 0.7 | 0.01 | FacingCamera | -3 / 150 | 0 |
| Images/star | 13366353306 flare | 2 | 0.35 | 0:3d002e 0.11:641441 0.46:df52 | 0:12.23 1:16.27 | 0.43 | 0.01 | FacingCamera | 1 / 65 | 0 |
| Basic Blurry Spec1 | 77024587778878 glow | 1 | 0.28 | 0d0007 | 0:4.68 0.5:9.31 1:9.73 | 0.33 | 0.01 | FacingCamera | -0.1 / 2 | 0 |
| Images/1 (1) | 16878181512 dot | 25 | 0.28 | 0:ff4781 0.51:ff2b5c 0.65:cd3e | 0:0.75 → 1:0.75 | 0.27-0.9 | 48.15-144.44 | FacingCamera | -10 / 15 | 12 |
| Basic Spec | 132654312582150 dot | 1 | 0.29 | 000000 | 0:4.68 0.5:9.31 1:9.73 | 0.17 | 1.73 | FacingCamera | -3 / 1 | 0 |
| Images/HSRSkillRing4 | 100035775651006 ring | 3 | 0.28 | 0:ff0000 0.38:ff0028 0.52:ff00 | 0:5.23 1:6.98 | 0.1 | 0.01 | FacingCamera | -0.1 / 25 | 0 |
| orb explosion10 | 11448304274 dot | 25 | 0.28 | 0:ff4781 0.51:ff2b5c 0.65:cd3e | 0:0.37 → 1:0.37 | 0.27-0.9 | 48.15-144.44 | VelParallel | -10 / 35 | 12 |
| PARTICE Light shine | 243660373 glow | 2 | 0 | 0:4b0026 0.49:df3358 1:1b000e | 0:1.73 0.45:3.53 1:3.59 | 0.7 | 0.01 | FacingCamera | -10 / 2 | 0 |
| Images/18 | 16879840263 streak | 25 | 0.28 | 0:ff4781 0.51:ff2b5c 0.65:cd3e | 0:0.75 → 1:0.75 | 0.27-0.9 | 48.15-144.44 | VelParallel | -5 / 45 | 12 |
| Basic Blurry Spec | 77024587778878 glow | 1 | 0.28 | ff007f | 0:4.17 0.5:8.28 1:8.66 | 0.33 | 0.01 | FacingCamera | -0.1 / 60 | 0 |

**Welt M1 > vfx8**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:9.23 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.54+-1.85 1:5.54+-1.85 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.72+-2.49 1:0 | 0.84-1.19 | 11.48 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.31:7.15 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:0.81 1:0 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:1.08 1:0 | 0.24-0.6 | 11.48 | VelParallel | -3 / 10 | 0 |

**Welt M1 > slash1 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shaded Slash 28 | 139123885500807 4x4/OneShot flipbook | 1 | 0.44 | 810a40 | 0:20.13 1:20.13 | 0.66 | 1 | VelPerpendicular | 0 / 20 | 0 |
| Small Slash 2 | 13580362430 4x4/OneShot flipbook | 3 | 0.44 | 810a40 | 0:16.96+-3.58 1:16.96+-3.58 | 0.66 | 1 | VelPerpendicular | -5 / 30 | 0 |
| Grey Slash 4 | 84127812322926 4x4/OneShot flipbook | 1 | 0.44 | 810a40 | 0:19.25 1:19.25 | 0.66 | 1 | VelPerpendicular | 0 / 0.2 | 0 |
| Slash28 | 99925185052573 4x4/OneShot flipbook | 1 | 0.44 | 810a40 | 0:20.13 1:20.13 | 0.66 | 1 | VelPerpendicular | 0 / 3 | 0 |
| Jagged Slash | 71361063421189 4x4/OneShot flipbook | 2 | 0.44 | 240312 | 0:15.11 1:15.11 | 0.66 | 1 | VelPerpendicular | -3 / 35 | 0 |
| Layered Slash whitegreyblack | 13780268621 4x4/OneShot slash | 3 | 0.44 | 810a40 | 0:14.97 1:14.97 | 0.66 | 1 | VelPerpendicular | -2 / 26 | 0 |
| Glowing Slash | 13580352351 4x4/OneShot flipbook | 1 | 0.44 | 810a40 | 0:25.79 1:25.79 | 0.66 | 160 | VelPerpendicular | 1 / 20 | 0 |
| Small Slash 2 | 13580362430 4x4/OneShot flipbook | 2 | 0.44 | 1e020f | 0:16.96+-3.58 1:16.96+-3.58 | 0.66 | 1 | VelPerpendicular | -2 / 45 | 0 |
| Slash28 | 99925185052573 4x4/OneShot flipbook | 1 | 0.44 | 810a40 | 0:21.38 1:21.38 | 0.66 | 1 | VelPerpendicular | 0 / 10 | 0 |
| Jagged Slash | 71361063421189 4x4/OneShot flipbook | 1 | 0.44 | 4b0626 | 0:15.11 1:15.11 | 0.66 | 1 | VelPerpendicular | -3 / 55 | 0 |

**Welt M1 > slash1 > Attachment > impact**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star99 | 10598374841 flare | 1 | 0.44 | ff137f | 0:0 1:32.33 | 0.09 | 0 | FacingCamera | 1 / 10 | 0 |
| Blurred Spec 6 | 11037772334 glow | 1 | 0.44 | 9a0b4e | 0:27.68 1:27.68 | 1.32 | 0 | FacingCamera | 1 / 1 | 0 |
| Star145 | 14198353638 flare | 1 | 0.44 | ff137f | 0:0 1:23.43 | 0.09 | 0 | FacingCamera | 1 / 10 | 0 |

**Welt M1 > Slash1 > 1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash1 > Attachment2 > Gusts**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow Windo | 16398621184 ring | 2 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:22.77+-3.79 | 0.2-0.67 | 0.72 | VelPerpendicular | -1 / 0.5 | 0 |
| Meshed Linger | 104185000871508 ring | 2 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:18.69+-3.12 | 0.2-0.67 | 0.72-1.25 | VelPerpendicular | -1 / 32 | 0 |
| Thin Winds | 123392140151112 ring | 3 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:24.9+-4.15 | 0.2-1.07 | 0.72 | VelPerpendicular | -1 / 0 | 0 |
| Crescent | 129605283585453 crescent | 4 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:25.35+-4.23 | 0.2-0.67 | 0.72-1.44 | VelPerpendicular | -1 / 22 | 0 |
| Black Linger | 110685543677898 crescent | 3 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:18.69+-3.12 | 0.2-0.67 | 0.72-1.25 | VelPerpendicular | -1 / 0 | 0 |
| Smooth Winds | 134426751278151 crescent | 4 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:19.41+-3.24 | 0.2-0.67 | 0.72-1.27 | VelPerpendicular | -1 / 0.35 | 0 |
| Unique | 122687516597260 ring | 2 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:23.41+-3.9 | 0.2-0.79 | 0.72 | VelPerpendicular | -1 / 5 | 0 |
| Unique | 122687516597260 ring | 2 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:23.41+-3.9 | 0.19-0.75 | 0.72 | VelPerpendicular | -3 / 75 | 0 |
| Glow Windo | 16398621184 ring | 2 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:22.77+-3.79 | 0.19-0.64 | 0.72 | VelPerpendicular | -3 / 75 | 0 |
| Smooth Winds | 134426751278151 crescent | 4 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:19.41+-3.24 | 0.19-0.64 | 0.72-1.3 | VelPerpendicular | -3 / 75 | 0 |
| Crescent | 129605283585453 crescent | 4 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:25.35+-4.23 | 0.19-0.64 | 0.72-1.48 | VelPerpendicular | -3 / 75 | 0 |
| Black Linger | 110685543677898 crescent | 3 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:18.69+-3.12 | 0.19-0.64 | 0.72-1.28 | VelPerpendicular | -3 / 75 | 0 |
| Meshed Linger | 104185000871508 ring | 2 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:18.69+-3.12 | 0.19-0.64 | 0.72-1.28 | VelPerpendicular | -3 / 75 | 0 |
| Thin Winds | 123392140151112 ring | 3 | 0.32 | 0:ff0d61 0.31:09040d 0.4:00000 | 0:0 → 1:24.9+-4.15 | 0.19-1.01 | 0.72 | VelPerpendicular | -3 / 75 | 0 |

**Welt M1 > Slash1 > Attachment2 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Black ambient slash 2 (3) | 77344368783840 crescent | 1 | 0.32 | 000000 | 0:18.49 1:18.49 | 0.3 | 0.72 | VelPerpendicular | 0 / 25 | 0 |
| Background slash 1 (3) | 138088014809745 4x4/OneShot flipbook | 1 | 0.32 | 58001e | 0:17.45 1:17.45 | 0.3 | 0.72 | VelPerpendicular | 0 / 6 | 0 |
| Bottom layer black slash1 (3) | 88366169080988 4x4/OneShot slash | 1 | 0.32 | 000000 | 0:20.24 1:20.24 | 0.15 | 0.72 | VelPerpendicular | 0 / 11 | 0 |
| Bottom layer black slash(3) | 115403448342847 4x4/OneShot flipbook | 1 | 0.32 | 000000 | 0:12.56 1:12.56 | 0.15 | 0.72 | VelPerpendicular | 0 / 11 | 0 |
| Inner slash detail (3) | 81209435473973 crescent | 1 | 0.32 | 0:7f1e3f 0.57:000000 1:52001c | 0:13.26 1:13.26 | 0.15 | 0.72 | VelPerpendicular | 0 / 15 | 0 |
| Dark red jagged slash (3) | 9893305384 crescent | 1 | 0.32 | 0:802041 1:7d022c | 0:17.45 1:17.45 | 0.15 | 0.72 | VelPerpendicular | 0 / 25 | 0 |
| Top layer pink slash (3) | 125350560833478 4x4/OneShot flipbook | 1 | 0.32 | 0:802041 1:7d022c | 0:22.33 1:22.33 | 0.15 | 0.72 | VelPerpendicular | 0 / 25 | 0 |
| Main slash (3) | 115403448342847 4x4/OneShot flipbook | 1 | 0.32 | 0:802443 0.29:801f40 0.45:4600 | 0:17.45 1:17.45 | 0.15 | 0.72 | VelPerpendicular | 0 / 11 | 0 |
| Black ambient slash 1 (3) | 135150783493688 ring | 1 | 0.32 | 000000 | 0:19.54 1:19.54 | 0.3 | 0.72 | VelPerpendicular | 0 / 25 | 0 |
| Background slash 2 (3) | 138088014809745 4x4/OneShot flipbook | 1 | 0.32 | 0:190008 1:000000 | 0:11.86 1:11.86 | 0.3 | 0.72 | VelPerpendicular | 0 / 6 | 0 |

**Welt M1 > Slash1 > 8**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > Slash1 > slash1 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Slash28 | 99925185052573 4x4/OneShot flipbook | 1 | 0.32 | 300418 | 0:21.38 1:21.38 | 0.48 | 0.72 | VelPerpendicular | 0 / 10 | 0 |
| Glowing Slash | 13580352351 4x4/OneShot flipbook | 1 | 0.32 | 300418 | 0:25.79 1:25.79 | 0.48 | 0.72 | VelPerpendicular | 1 / 20 | 0 |
| Jagged Slash | 71361063421189 4x4/OneShot flipbook | 1 | 0.32 | 300418 | 0:15.11 1:15.11 | 0.48 | 0.72 | VelPerpendicular | 0 / 30 | 0 |
| Grey Slash 4 | 84127812322926 4x4/OneShot flipbook | 1 | 0.32 | 300418 | 0:19.25 1:19.25 | 0.48 | 0.72 | VelPerpendicular | 0 / 0.2 | 0 |
| Small Slash 2 | 13580362430 4x4/OneShot flipbook | 3 | 0.32 | 300418 | 0:16.96+-3.58 1:16.96+-3.58 | 0.48 | 0.72 | VelPerpendicular | 0 / 30 | 0 |
| Jagged Slash | 71361063421189 4x4/OneShot flipbook | 1 | 0.32 | 300418 | 0:15.11 1:15.11 | 0.48 | 0.72 | VelPerpendicular | 0 / 30 | 0 |
| Slash28 | 99925185052573 4x4/OneShot flipbook | 1 | 0.32 | 300418 | 0:20.13 1:20.13 | 0.48 | 0.72 | VelPerpendicular | 0 / 3 | 0 |
| Shaded Slash 28 | 139123885500807 4x4/OneShot flipbook | 1 | 0.32 | 300418 | 0:20.13 1:20.13 | 0.48 | 0.72 | VelPerpendicular | 0 / 20 | 0 |
| Layered Slash whitegreyblack | 13780268621 4x4/OneShot slash | 1 | 0.32 | 300418 | 0:14.97 1:14.97 | 0.48 | 0.72 | VelPerpendicular | 0 / 1 | 0 |
| Small Slash 2 | 13580362430 4x4/OneShot flipbook | 3 | 0.32 | 300418 | 0:16.96+-3.58 1:16.96+-3.58 | 0.48 | 0.72 | VelPerpendicular | 0 / 30 | 0 |

**Welt M1 > Slash1 > slash1 > Attachment > impact**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star145 | 14198353638 flare | 1 | 0.32 | 300418 | 0:0 1:23.43 | 0.06 | 0.72 | FacingCamera | 1 / 15 | 0 |
| Star99 | 10598374841 flare | 1 | 0.32 | 300418 | 0:0 1:32.33 | 0.06 | 0.72 | FacingCamera | 1 / 15 | 0 |
| Blurred Spec 6 | 11037772334 glow | 1 | 0.32 | 300418 | 0:27.68 1:27.68 | 0.95 | 0.72 | FacingCamera | 1 / 2 | 0 |

**Welt M1 > Slash1 > 7**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash1 > 4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > Slash1 > 3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash1 > 2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash1 > 6**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.31:7.15 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:9.23 1:0 | 0.4-0.63 | 24.02 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |

**Welt M1 > Slash1 > 5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| leaf2Other | 124618167412528 icon | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:0.81 1:0 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.54+-1.85 1:5.54+-1.85 | 0.32-0.8 | 9.37 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:0 0.3:1.08 1:0 | 0.32-0.8 | 9.37 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.32 | 0:30041b 0.5:a90054 1:30041b | 0:5.72+-2.49 1:0 | 1.11-1.58 | 9.37 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > Slash2 > Attachment2 > Gusts**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Meshed Linger | 104185000871508 ring | 2 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:18.69+-3.12 | 0.19-0.64 | 0-0.56 | VelPerpendicular | -3 / 75 | 0 |
| Thin Winds | 123392140151112 ring | 3 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:24.9+-4.15 | 0.19-1.01 | 0 | VelPerpendicular | -3 / 75 | 0 |
| Unique | 122687516597260 ring | 2 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:23.41+-3.9 | 0.19-0.75 | 0 | VelPerpendicular | -3 / 75 | 0 |
| Glow Windo | 16398621184 ring | 2 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:22.77+-3.79 | 0.19-0.64 | 0 | VelPerpendicular | -3 / 75 | 0 |
| Smooth Winds | 134426751278151 crescent | 4 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:19.41+-3.24 | 0.19-0.64 | 0-0.58 | VelPerpendicular | -3 / 75 | 0 |
| Crescent | 129605283585453 crescent | 4 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:25.35+-4.23 | 0.19-0.64 | 0-0.76 | VelPerpendicular | -3 / 75 | 0 |
| Black Linger | 110685543677898 crescent | 3 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:18.69+-3.12 | 0.19-0.64 | 0-0.56 | VelPerpendicular | -3 / 75 | 0 |
| Crescent | 129605283585453 crescent | 4 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:25.35+-4.23 | 0.2-0.67 | 0-0.72 | VelPerpendicular | -1 / 22 | 0 |
| Thin Winds | 123392140151112 ring | 3 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:24.9+-4.15 | 0.2-1.07 | 0 | VelPerpendicular | -1 / 0 | 0 |
| Black Linger | 110685543677898 crescent | 3 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:18.69+-3.12 | 0.2-0.67 | 0-0.53 | VelPerpendicular | -1 / 0 | 0 |
| Smooth Winds | 134426751278151 crescent | 4 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:19.41+-3.24 | 0.2-0.67 | 0-0.55 | VelPerpendicular | -1 / 0.35 | 0 |
| Unique | 122687516597260 ring | 2 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:23.41+-3.9 | 0.2-0.79 | 0 | VelPerpendicular | -1 / 5 | 0 |
| Glow Windo | 16398621184 ring | 2 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:22.77+-3.79 | 0.2-0.67 | 0 | VelPerpendicular | -1 / 0.5 | 0 |
| Meshed Linger | 104185000871508 ring | 2 | 0.32 | 0:ff3078 0.31:1b0d28 0.4:19000 | 0:0 → 1:18.69+-3.12 | 0.2-0.67 | 0-0.53 | VelPerpendicular | -1 / 32 | 0 |

**Welt M1 > Slash2 > Attachment2 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Bottom layer black slash(3) | 115403448342847 4x4/OneShot flipbook | 1 | 0.32 | 0c0c0c | 0:12.56 1:12.56 | 0.15 | 0 | VelPerpendicular | 0 / 11 | 0 |
| Inner slash detail (3) | 81209435473973 crescent | 1 | 0.32 | 0:9c254d 0.57:0c0c0c 1:750028 | 0:13.26 1:13.26 | 0.15 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Dark red jagged slash (3) | 9893305384 crescent | 1 | 0.32 | 0:9c284f 1:a00338 | 0:17.45 1:17.45 | 0.15 | 0 | VelPerpendicular | 0 / 25 | 0 |
| Top layer pink slash (3) | 125350560833478 4x4/OneShot flipbook | 1 | 0.32 | 0:9c284f 1:a00338 | 0:22.33 1:22.33 | 0.15 | 0 | VelPerpendicular | 0 / 25 | 0 |
| Main slash (3) | 115403448342847 4x4/OneShot flipbook | 1 | 0.32 | 0:9b2c52 0.29:9c264e 0.45:6900 | 0:17.45 1:17.45 | 0.15 | 0 | VelPerpendicular | 0 / 11 | 0 |
| Black ambient slash 1 (3) | 135150783493688 ring | 1 | 0.32 | 0c0c0c | 0:19.54 1:19.54 | 0.3 | 0 | VelPerpendicular | 0 / 25 | 0 |
| Background slash 1 (3) | 138088014809745 4x4/OneShot flipbook | 1 | 0.32 | 7b002a | 0:17.45 1:17.45 | 0.3 | 0 | VelPerpendicular | 0 / 6 | 0 |
| Black ambient slash 2 (3) | 77344368783840 crescent | 1 | 0.32 | 0c0c0c | 0:18.49 1:18.49 | 0.3 | 0 | VelPerpendicular | 0 / 25 | 0 |
| Background slash 2 (3) | 138088014809745 4x4/OneShot flipbook | 1 | 0.32 | 0:3c0014 1:0c0c0c | 0:11.86 1:11.86 | 0.3 | 0 | VelPerpendicular | 0 / 6 | 0 |
| Bottom layer black slash1 (3) | 88366169080988 4x4/OneShot slash | 1 | 0.32 | 0c0c0c | 0:20.24 1:20.24 | 0.15 | 0 | VelPerpendicular | 0 / 11 | 0 |

**Welt M1 > vfx1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.31:7.15 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:0.81 1:0 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.54+-1.85 1:5.54+-1.85 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:1.08 1:0 | 0.24-0.6 | 11.48 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:9.23 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.72+-2.49 1:0 | 0.84-1.19 | 11.48 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > vfx4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:9.23 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.72+-2.49 1:0 | 0.84-1.19 | 11.48 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.54+-1.85 1:5.54+-1.85 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:0.81 1:0 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:1.08 1:0 | 0.24-0.6 | 11.48 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.31:7.15 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |

**Welt M1 > vfx2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.31:7.15 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:0.81 1:0 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:1.08 1:0 | 0.24-0.6 | 11.48 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.72+-2.49 1:0 | 0.84-1.19 | 11.48 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.54+-1.85 1:5.54+-1.85 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:9.23 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |

**Welt M1 > vfx5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| small ember specs | 88848729824097 dots | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.54+-1.85 1:5.54+-1.85 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:0.81 1:0 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:1.08 1:0 | 0.24-0.6 | 11.48 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.72+-2.49 1:0 | 0.84-1.19 | 11.48 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > vfx6**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sideways Spec 4 | 6897736795 streak | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:9.23 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.72+-2.49 1:0 | 0.84-1.19 | 11.48 | FacingCamera | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:1.08 1:0 | 0.24-0.6 | 11.48 | VelParallel | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:0.81 1:0 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.54+-1.85 1:5.54+-1.85 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.31:7.15 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |

**Welt M1 > vfx3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| blades pointing upward | 12364065238 icon | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:1.08 1:0 | 0.24-0.6 | 11.48 | VelParallel | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.72+-2.49 1:0 | 0.84-1.19 | 11.48 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:9.23 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.31:7.15 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| small ember specs | 88848729824097 dots | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.54+-1.85 1:5.54+-1.85 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:0.81 1:0 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |

**Welt M1 > vfx7**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| small ember specs | 88848729824097 dots | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.54+-1.85 1:5.54+-1.85 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| leaf2Other | 124618167412528 icon | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:0.81 1:0 | 0.24-0.6 | 11.48 | FacingCamera | -3 / 10 | 0 |
| OffCentered Spec 11 | 15419189769 dot | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:5.72+-2.49 1:0 | 0.84-1.19 | 11.48 | FacingCamera | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 1 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:9.23 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |
| blades pointing upward | 12364065238 icon | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.3:1.08 1:0 | 0.24-0.6 | 11.48 | VelParallel | -3 / 10 | 0 |
| Sideways Spec 4 | 6897736795 streak | 2 | 0.24 | 0:67083a 0.5:e40072 1:67083a | 0:0 0.31:7.15 1:0 | 0.3-0.48 | 30.91 | VelParallel | -3 / 10 | 0 |

Raw dump: `structure/Crimson_Void_Welt.txt` (every property).

Back to [[Hits]]
