---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A heavy hit/impact (the "hit" half of a slash), not a swing.
> - 67 emitters, 618 particles
> - Watched + read 2026-12-09

# SL-07 Prism Burst Hit

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A heavy hit/impact (the "hit" half of a slash), not a swing. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Slashes > Full Slashes > **Prism Burst Hit** (old name `SwordHit`) |
| **Built from** | Part 9.25 cube. `Attachment4` sits 22 studs **below** (ground dust). `Attachment1` at the centre (delay 0.06) holds the wind/flash. `Attachment2` 8 studs forward (delay 0.1) holds the hit. 67 emitters: the heaviest of the nine. |
| **Layers** | 67 emitters, 618 particles per play (EmitCount sum) |
| **Colours** | `ac7552` `765138` `ff5a23` `717171` `234bff` `8652a1` `ff5a2d` `ffa555` `ff802c` `ffa455` `ff4d20` `ff7d49` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A very heavy, busy hit. A long thin pink-white streak, a white flash burst with orange flame shards, blue wind crescents, sparks and stars in several colours, then dark/teal smoke that rises for about 1 s.

**Video:** `7 SwordHit (Full).mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/7 SwordHit (Full) shot2.jpg`, `sheets/7 SwordHit (Full) shot3.jpg`, `sheets/7 SwordHit (Full) shot4.jpg`, `sheets/7 SwordHit (Full) shot5.jpg`, `sheets/7 SwordHit (Full) shot6.jpg`

**How it's built**
- **Two colours throughout.** Almost every layer is there twice: once in blue (`234bff`, `3957ff`, `4961ff`) and once in orange (`ff5a23`, `ffa455`, `ff7d49`). That is the "prism" look.
- **The slash arcs change colour over their life:** 13805841956 and 88366169080988 use a gradient blue → purple → orange → peach.
- **The timeline:**
  - 0 s: the arcs;
  - 0.06 s: grey/tinted wind crescents (6 different wind textures, all VelocityPerpendicular, growing 0 → 23 with negative RotSpeed), stars and needle sparks;
  - 0.1 s: the hit.
- **The hit:**
  - `MAINSLASHHH`: a cartoon impact splat (18227621394), size 13 → 0;
  - stars at **Brightness 555**, on 14834478801, a star that is almost black in the preview;
  - flame shards, fire flickers with LightEmission -3, dark smoke `F` and `Smoke 2`;
  - `glow`, a purple → orange → blue gradient.
- **Ground dust** at Attachment4: brown `ac7552` cartoon smoke clouds (74329932537598, 120452258684031, 105518239092629) and 55 `w` particles with gravity.

**Worth reusing**
- Duplicate every layer in two complementary colours for a split-colour hit.
- A colour gradient over a slash's lifetime (blue → orange) makes the arc change as it fades.
- Very high Brightness (555) on a dark texture makes a hot core.

**Cost:** about 620 particles per hit (EmitCount sum), the heaviest single hit here (only the multi-beat Azure X Finisher and White 5-Hit Combo emit more). Too heavy for a basic attack; fine for an ult or crit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 7 | 143 | smoke2 ×2, smoke3 ×2, w, Bottom layer black slash(3), Bottom layer black slash1 (3) |
| 0.06 | 25 | 127 | ss, WIDSNMW ×8, winds ×6, Particle_5 ×2, ParticleEmitter ×2, Wind detail 2 (3), Particle_52, Wind crescents 1 (6) ×2, Stars ×2 |
| 0.10 | 35 | 348 | hitfx, Sparkflipx2 ×3, Particle_5 ×4, F ×3, Smoke 2, Stars ×4, Fire 2 ×5, Particle_52 ×2, FLAME SHARDS ×2, MAINSLASHHH ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| smoke2 | 74329932537598 4x4/OneShot smoke | 15 | 0 | ac7552 | 0:5 1:5 | 0.5-1.5 | 35 | FacingCamera | 0 / 2 | 2 |
| smoke3 | 120452258684031 4x4/OneShot smoke | 25 | 0 | ac7552 | 0:5 1:10 | 2 | 35 | FacingCamera | 0 / 5 | 2 |
| w | 7231210720 smoke | 55 | 0 | 765138 | 0:5 1:5 | 1.5 | 1-85 | FacingCamera | 1 / 15 | 5 |
| smoke3 | 120452258684031 4x4/OneShot smoke | 25 | 0 | ac7552 | 0:5 1:10 | 2 | 1-75 | FacingCamera | 0 / 5 | 4 |
| smoke2 | 105518239092629 4x4/OneShot smoke | 7 | 0 | ac7552 | 0:5 1:5 | 0.5-1.5 | 1-75 | FacingCamera | 0 / 5 | 4 |

**Attachment1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ss | 10859315454 wind | 7 | 0.06 | ff5a23 | 0:0 0.33:8.99 1:15.65 | 0.2-1 | 0 | VelPerpendicular | 1 / 7 | 0 |
| WIDSNMW | 10859315454 wind | 1 | 0.06 | 717171 | 0:0 0.24:11.78 1:22.89 | 0.2-0.86 | 0 | VelPerpendicular | 1 / 7 | 0 |
| winds | 15008670938 wind | 1 | 0.06 | 717171 | 0:0 0.33:8.99 1:15.65 | 0.2-1 | 0 | VelPerpendicular | 0.5 / 2 | 0 |
| WIDSNMW | 131734519886520 wind | 1 | 0.06 | 717171 | 0:0 0.24:11.78 1:22.89 | 0.2-0.86 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Bottom layer black slash(3) | 13805841956 4x4/OneShot slash | 8 | 0 | 0:234bff 0.37:8652a1 0.69:ff5a | 0:10 1:10 | 0.28 | 0 | VelPerpendicular | 0 / 15 | 0 |
| Particle_5 | 11133563100 dot | 15 | 0.06 | 234bff | 0:0 → 1:0 | 0.2-1.2 | 1-65 | FacingCamera | 0.5 / 5 | 3 |
| winds | 15124806555 2x2/OneShot wind | 1 | 0.06 | ff802c | 0:0 0.29:11.96 1:19.9 | 0.2-1 | 0 | VelPerpendicular | 0.5 / 7 | 0 |
| ParticleEmitter | 15431912045 spark | 25 | 0.06 | 234bff | 0:0 0.12:3.5 1:0 | 0.3-0.6 | 55-200 | VelParallel | 1 / 15 | 20 |
| WIDSNMW | 15008670938 wind | 1 | 0.06 | 717171 | 0:0 0.24:11.78 1:22.89 | 0.2-0.86 | 0 | VelPerpendicular | 1 / 2 | 0 |
| Wind detail 2 (3) | 131734519886520 wind | 3 | 0.06 | ffa455 | 0:0 0.33:8.99 1:15.65 | 0.2-1 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Bottom layer black slash1 (3) | 88366169080988 4x4/OneShot slash | 8 | 0 | 0:234bff 0.37:8652a1 0.69:ff5a | 0:12 1:12 | 0.28 | 0 | VelPerpendicular | 0 / 7 | 0 |
| Particle_52 | 11133563100 dot | 15 | 0.06 | ffa455 | 0:0 → 1:0 | 0.2-1.2 | 1-65 | FacingCamera | 0.5 / 5 | 3 |
| WIDSNMW | 15021706755 wind | 1 | 0.06 | 717171 | 0:0 0.24:11.78 1:22.89 | 0.2-0.86 | 0 | VelPerpendicular | 1 / 2 | 0 |
| winds | 15124806555 2x2/OneShot wind | 1 | 0.06 | 234bff | 0:0 0.29:11.96 1:19.9 | 0.2-1 | 0 | VelPerpendicular | 0.5 / 7 | 0 |
| WIDSNMW | 15021706755 wind | 1 | 0.06 | 717171 | 0:0 0.24:11.78 1:22.89 | 0.2-0.86 | 0 | VelPerpendicular | 1 / 7 | 0 |
| Wind crescents 1 (6) | 133406139219651 wind | 2 | 0.06 | 717171 | 0:0 0.33:8.99 1:15.65 | 0.2-1 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Stars | 10556525755 star | 2 | 0.06 | 234bff | 0:0 → 1:7 | 0.2-0.5 | 1-60 | FacingCamera | 1 / 25 | 1 |
| Particle_5 | 11133563100 dot | 15 | 0.06 | ff5a23 | 0:0 → 1:0 | 0.2-1.2 | 1-65 | FacingCamera | 0.5 / 5 | 3 |
| WIDSNMW | 15008670938 wind | 1 | 0.06 | 717171 | 0:0 0.24:11.78 1:22.89 | 0.2-0.86 | 0 | VelPerpendicular | 1 / 2 | 0 |
| winds | 15021706755 wind | 1 | 0.06 | 717171 | 0:0 0.33:8.99 1:15.65 | 0.2-1 | 0 | VelPerpendicular | 0.5 / 2 | 0 |
| WIDSNMW | 133406139219651 wind | 1 | 0.06 | 717171 | 0:0 0.24:11.78 1:22.89 | 0.2-0.86 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Stars | 10556525755 star | 2 | 0.06 | ff5a23 | 0:0 → 1:7 | 0.2-0.5 | 1-60 | FacingCamera | 1 / 25 | 1 |
| Wind crescents 1 (6) | 133406139219651 wind | 2 | 0.06 | 717171 | 0:0 0.33:8.99 1:15.65 | 0.2-1 | 0 | VelPerpendicular | 1 / 1 | 0 |
| winds | 15008670938 wind | 1 | 0.06 | 717171 | 0:0 0.33:8.99 1:15.65 | 0.2-1 | 0 | VelPerpendicular | 0.5 / 2 | 0 |
| winds | 15021706755 wind | 1 | 0.06 | 234bff | 0:0 0.33:8.99 1:15.65 | 0.2-1 | 0 | VelPerpendicular | 0.5 / 7 | 0 |
| ParticleEmitter | 15431912045 spark | 25 | 0.06 | ff4d20 | 0:0 0.12:3.5 1:0 | 0.3-0.6 | 55-200 | VelParallel | 1 / 15 | 20 |
| WIDSNMW | 133406139219651 wind | 1 | 0.06 | 717171 | 0:0 0.24:11.78 1:22.89 | 0.2-0.86 | 0 | VelPerpendicular | 1 / 1 | 0 |

**Attachment2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| hitfx | 10825260637 spark | 7 | 0.1 | ff5a23 | 0:0 0.4:3.88±1.08 1:0 | 0.2-0.4 | 1-95 | VelParallel | 0 / 15 | 0 |
| Sparkflipx2 | 13997926164 4x4/OneShot flame | 2 | 0.1 | ff7d49 | 0:3.77±2.11 1:3.78±2.11 | 0.4-1.2 | 1-155 | VelParallel | -2 / 12 | 6.76 |
| Particle_5 | 10556525755 star | 20 | 0.1 | 234bff | 0:0 → 1:0 | 0.2-1.2 | 1-155 | FacingCamera | 1 / 15 | 5 |
| F | 11871320339 4x4/OneShot smoke | 5 | 0.1 | 260300 | 0:5.6 1:5.6 | 0.3-0.6 | 1-155 | VelParallel | 0 / 5 | 6 |
| Smoke 2 | 16172858603 4x4/OneShot smoke | 15 | 0.1 | 000000 | 0:0±1.69 → 1:6.77±1.69 | 1-2 | 1-135 | FacingCamera | 0 / 2 | 7 |
| Stars | 13711999895 star | 5 | 0.1 | ff300c | 0:0 → 1:0.19 | 0.2-0.3 | 1-120 | VelParallel | 0 / 25 | 1 |
| Fire 2 | 11846119288 4x4/OneShot flame | 9 | 0.1 | ff5f29 | 0:1 1:1 | 0.2-0.5 | 1-75 | FacingCamera | 0 / 15 | 2 |
| Particle_52 | 11133563100 dot | 20 | 0.1 | ffa455 | 0:0 → 1:0 | 0.2-1.2 | 1-155 | FacingCamera | 0.5 / 5 | 5 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 4 | 0.1 | ff5f29 | 0:3.5 1:3.5 | 1-2 | 1-155 | VelParallel | 0.45 / 7 | 7 |
| Stars | 14834478801 star | 10 | 0.1 | ff8d67 | 0:0 → 1:0.19 | 0.2-0.3 | 1-120 | VelParallel | 0 / 555 | 1 |
| MAINSLASHHH | 18227621394 impact | 5 | 0.1 | ff8c39 | 0:13.22 1:0 | 0.18-0.31 | -15-15 | VelParallel | 1 / 3 | 2 |
| glow | 12160798454 glow | 6 | 0.1 | 0:c73aff 0.46:ff8f10 1:2647ff | 0:15 1:15 | 0.2 | 0 | VelParallel | 1 / 5 | 0 |
| SmokyThing | 11783806829 8x8/OneShot smoke | 15 | 0.1 | 5a1e1e | 0:6.38±1.91 1:4.12±0.13 | 0.6-0.85 | 1-155 | FacingCamera | -0.5 / 6 | 10 |
| Fire 2 | 11846119288 4x4/OneShot flame | 9 | 0.1 | 6c220b | 0:1 1:1 | 0.2-0.5 | 1-75 | FacingCamera | 0 / 15 | 2 |
| Particle_5 | 11133563100 dot | 20 | 0.1 | 234bff | 0:0 → 1:0 | 0.2-1.2 | 1-155 | FacingCamera | 0.5 / 5 | 5 |
| s2 | 12907658987 spark | 15 | 0.1 | ff5a23 | 0:0 0.15:2.12±2.12 1:0 | 0.2-0.3 | 1-125 | VelParallel | 0.5 / 6 | 1 |
| Sparkflipx2 | 18226771810 4x4/OneShot flame | 2 | 0.1 | ff7d49 | 0:10 1:3.78±2.11 | 0.2 | 1-55 | VelParallel | -2 / 15 | 0 |
| F | 11871320339 4x4/OneShot smoke | 5 | 0.1 | 260300 | 0:5.6 1:5.6 | 0.3-0.6 | 1-155 | VelParallel | 0 / 5 | 6 |
| SparkFlip | 18227138407 4x4/OneShot spark | 4 | 0.1 | 4961ff | 0:0.22±6.63 1:0.23±6.63 | 0.2-0.6 | 11-89.55 | VelParallel | 1 / 15 | 4 |
| W | 12893271073 4x4/OneShot ink | 10 | 0.1 | 3957ff | 0:0 0.33:10 0.58:10 1:10 | 0.2-1 | 1-105 | VelParallel | 0 / 10 | 2 |
| Fire 2 | 130504698717208 4x4/OneShot smoke | 9 | 0.1 | 2d120d | 0:0 → 1:4.63 | 0.2-0.5 | 1-75 | FacingCamera | 0 / 2 | 2 |
| Fire 2 | 11846119288 4x4/OneShot flame | 9 | 0.1 | 3957ff | 0:1 1:1 | 0.2-0.5 | 1-75 | FacingCamera | -3 / 15 | 2 |
| s | 12907658987 spark | 15 | 0.1 | ffa455 | 0:0 0.15:2.12±2.12 1:0 | 0.2-0.3 | 1-125 | VelParallel | 0.5 / 6 | 1 |
| Sparkflipx2 | 13997926164 4x4/OneShot flame | 2 | 0.1 | 4961ff | 0:3.77±2.11 1:3.78±2.11 | 0.4-1.2 | 1-155 | VelParallel | -2 / 12 | 6.76 |
| Particle_5 | 10556525755 star | 20 | 0.1 | ff5a23 | 0:0 → 1:0 | 0.2-1.2 | 1-155 | FacingCamera | 1 / 15 | 5 |
| s | 12907658987 spark | 15 | 0.1 | 234bff | 0:0 0.15:2.12±2.12 1:0 | 0.2-0.3 | 1-125 | VelParallel | 0.5 / 6 | 1 |
| SparkFlip | 18227138407 4x4/OneShot spark | 4 | 0.1 | ff5230 | 0:0.22±6.63 1:0.23±6.63 | 0.2-0.6 | 11-89.55 | VelParallel | 1 / 15 | 4 |
| F | 14068629763 4x4/OneShot ink | 5 | 0.1 | 260300 | 0:5.6 1:5.6 | 0.3-0.6 | 1-155 | VelParallel | 0 / 2 | 6 |
| Fire 2 | 11846119288 4x4/OneShot flame | 9 | 0.1 | ff5f29 | 0:1 1:1 | 0.2-0.5 | 1-75 | FacingCamera | -3 / 15 | 2 |
| Stars | 14834478801 star | 10 | 0.1 | 234bff | 0:0 → 1:0.19 | 0.2-0.3 | 1-120 | VelParallel | 0 / 555 | 1 |
| Smoke | 16172858603 4x4/OneShot smoke | 15 | 0.1 | 000000 | 0:0±1.69 → 1:6.77±1.69 | 1-2 | 1-135 | FacingCamera | 0 / 2 | 7 |
| Particle_52 | 10556525755 star | 20 | 0.1 | ffa455 | 0:0 → 1:0 | 0.2-1.2 | 1-155 | FacingCamera | 1 / 15 | 5 |
| Stars | 13711999895 star | 5 | 0.1 | 234bff | 0:0 → 1:0.19 | 0.2-0.3 | 1-120 | VelParallel | 0 / 25 | 1 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 2 | 0.1 | 3957ff | 0:3.5 1:3.5 | 1-2 | 1-155 | VelParallel | 0.45 / 7 | 7 |
| Particle_5 | 11133563100 dot | 20 | 0.1 | ff5a23 | 0:0 → 1:0 | 0.2-1.2 | 1-155 | FacingCamera | 0.5 / 5 | 5 |

Raw dump: `structure/Prism_Burst_Hit.txt` (every property).

## Video













Back to [[Slashes]]
