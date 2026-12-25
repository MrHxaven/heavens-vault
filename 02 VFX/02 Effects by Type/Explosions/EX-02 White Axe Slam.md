---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - OWNER FAVOURITE. Heavy ground slam (axe, hammer, stomp) with an upward wind blast.
> - 76 emitters, 291 particles
> - Watched + read 2026-12-09

# EX-02 White Axe Slam

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | OWNER FAVOURITE. Heavy ground slam (axe, hammer, stomp) with an upward wind blast. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Full Explosion > **White Axe Slam** (old name `AxeSlam`) |
| **Built from** | Model with a Handler part (Slam: Crack, crescent, Smoke, Attachment 18 studs up, Impact, windy; Dash: finaldash) and 4 animated mesh models (Push, Wind, Stomp, WInd2), each with Start and End geometry. 76 emitters. The pivot is rotated (0,0,90), so the meshes stand **vertical** in the world. |
| **Layers** | 76 emitters, 291 particles per play (EmitCount sum) |
| **Colours** | `000000` `ffffff` `959595` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** Black ground cracks and a small ring appear, then (about 0.13 s) white and black shards fan upward, white needles and diamond glints fly out, and a flat white disc ring slams onto the floor. Wider broken rings spread (0.33–0.6 s), white wind arcs drift high above (0.5–1.2 s), soft smoke clears, and the dark crack stays to about 2.5 s. From the side, a tall white streaky wind column rises from the slam (about 0.4 s). Pure white and black, no colour. ~2.5 s.

**Video:** `02 AxeSlam.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/02 AxeSlam shot2.jpg`, `sheets/02 AxeSlam shot3.jpg`, `sheets/02 AxeSlam shot4.jpg`, `sheets/02 AxeSlam shot5.jpg`

**How it's built**
- **Every emitter has EmitDelay 0.** In my video the cracks show ~0.1 s before the burst; that gap is probably my stage (unverified).
- **The lasting crack is 2 black emitters, life 3.** 99911247720869 (white lightning-crack lines) and 130658933079638 (cracked crater splat) are tinted `000000` with LightEmission 0, so they read as a dark scar on the ground.
- **Impact flash: very bright but negative light.** `hitFast` / `hit` (star-to-ring flipbooks 17062491705, 16125610617, 13778611432) run at Brightness **155** with LightEmission **-5**. They stay crisp, opaque white instead of blowing out.
- **Shards fly out and freeze.** `shards` ×6–11 per layer, half black and half white (120699296593251, 103102795044483, 17465313360). Speed up to 295, Drag 17, LightEmission -5 to -11, Brightness 15.
- **The "Thing" attachment, 18 studs up, is the axe coming down.**
  - 83121028619202 / 133366514440748 are tall white streaky wisps; one copy is black with LightEmission -2.
  - Life 0.19, Drag 26.7, Brightness 8–55.
  - The same pair is in `Dash > finaldash`.
- **The wind arcs are the `crescent` attachment.** The wind crescent 17299003057 (also in Boom) is used ×8 / ×11 / ×3, plus the bottom arcs 17296070186 / 74809877337145. Speed up to 165, Drag 2.6–6.3, life up to 2.3 s, so they sail outward and up.
- **Smoke: 13 white flipbooks.** LightEmission 0, speed 3–160, life up to 7.9 s. Three use a looping flipbook (Loop at 1.27–2.66 fps) so the long-lived puffs keep moving.
- **The ground rings are `Sw1` with EmitCount 0.5.** Nine flat ring textures sit in Dash and finaldash, each with EmitCount 0.5. In Forge, 0.5 may mean "sometimes"; I rounded it up to 1, so the real effect may show fewer rings (unverified).
- **The wind column is mesh tweens.** Push 0.3 s (Cubic), Wind 0.5 s, Stomp 1.7 s and WInd2 2 s, Exponential Out. They grow from the slam up to ~47 studs; seen in the side shot, `sheets/02 AxeSlam shot4.jpg`.

**Owner feedback · 2026-12-12** · “Another Top VFX I like is AxeSlam, it's a great combination of Meshes & Normal VFX” · AxeSlam • meshes and particles

**Worth reusing**
- A pure white-and-black slam reads as heavy with no colour at all. Black shards beside white shards, and black cracks under white rings.
- Impact flipbooks at Brightness 155 with LightEmission -5: bright but solid, with no additive wash.
- Put a short downward wisp (life 0.19, Drag 27) on an attachment high above the hit to sell the weapon coming down.
- The ground scar is a crack texture plus a crater splat, both black, life 3: the last thing to fade.
- Smoke that lives long (2–8 s) should use a looping flipbook so it keeps moving.
- For the up-blast, use vertical mesh tweens with Exponential Out, staggered by duration (0.3 / 0.5 / 1.7 / 2 s), not by delay.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 76 | 291 | ParticleEmitter ×12, 1 ×8, smoke ×3, smokkk ×4, smoke2 ×3, Stuff ×7, Thing ×4, hitFast ×4, hit ×3, shards ×6 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**AxeSlam > Effects > Handler > Slam > Crack**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 99911247720869 crack | 1 | 0 | 000000 | 0:14.76 1:14.76 | 3 | 0 | VelPerpendicular | 0 / 1 | 0 |
| ParticleEmitter | 130658933079638 crack | 1 | 0 | 000000 | 0:20.25 1:20.25 | 3 | 0 | VelPerpendicular | 0 / 1 | 0 |

**AxeSlam > Effects > Handler > Slam > crescent**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 74809877337145 shock | 3 | 0 | ffffff | 0:0±6.06 → 1:18.17±6.06 | 0.78-1.31 | 0-97.36 | VelPerpendicular | 0.35 / 1 | 4.6 |
| 1 | 17299003057 shock | 8 | 0 | ffffff | 0:0±5.51 → 1:16.52±5.51 | 1.39-2.32 | 0-70.79 | VelPerpendicular | 1 / 1 | 2.59 |
| 1 | 17299003057 shock | 3 | 0 | ffffff | 0:0±5.51 → 1:16.52±5.51 | 1.39-2.32 | 0-34.87 | VelPerpendicular | 1 / 1 | 2.59 |
| 1 | 17299003057 shock | 3 | 0 | ffffff | 0:0±7.33 → 1:21.99±7.33 | 1.39-2.32 | 0-19.46 | VelPerpendicular | 1 / 1 | 2.59 |
| 1 | 17296070186 shock | 3 | 0 | ffffff | 0:0±4.01 → 1:12.02±4.01 | 0.47-0.61 | 0-164.85 | VelPerpendicular | 1 / 1 | 6.28 |
| 1 | 17299003057 shock | 11 | 0 | ffffff | 0:0±13.58 → 1:40.75±13.58 | 0.4-1.5 | 0-36.06 | VelPerpendicular | 1 / 1 | 2.59 |
| 1 | 17299003057 shock | 3 | 0 | ffffff | 0:0±7.33 → 1:21.99±7.33 | 1.39-2.32 | 0-94.22 | VelPerpendicular | 1 / 1 | 2.59 |
| 1 | 17296070186 shock | 3 | 0 | ffffff | 0:0±7.8 → 1:23.41±7.8 | 0.47-0.61 | 0-9.74 | VelPerpendicular | 1 / 1 | 6.28 |

**AxeSlam > Effects > Handler > Slam > Smoke**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| smoke | 83337784980211 4x4/OneShot smoke | 11 | 0 | ffffff | 0:0 → 1:6.91 | 0.3-0.76 | 36.72-151.14 | FacingCamera | 0 / 1 | 5.31 |
| smokkk | 96092264894202 smoke | 5 | 0 | ffffff | 0:0 → 1:7.49 | 2.19-5.25 | 8.57-50.33 | FacingCamera | 0 / 1 | 2.97 |
| smoke2 | 16867447521 4x4/OneShot smoke | 22 | 0 | ffffff | 0:0 → 1:13.82 | 0.46-0.76 | 36.72-160.74 | FacingCamera | 0 / 1 | 5.31 |
| Stuff | 138231890129613 4x4/OneShot smoke | 5 | 0 | ffffff | 0:0±0.71 → 1:12.15±0.71 | 1.33-2.5 | 9.84-98.42 | FacingCamera | 0 / 1 | 12.38 |
| smoke2 | 16867344972 4x4/OneShot smoke | 5 | 0 | ffffff | 0:0 → 1:13.82 | 0.46-0.76 | 36.72-116.79 | FacingCamera | 0 / 1 | 5.31 |
| smokkk | 106361267446501 8x8/OneShot smoke | 4 | 0 | ffffff | 0:0 → 1:9.2 | 2.19-7.87 | 6.08-72.99 | FacingCamera | 0 / 1 | 2.29 |
| smoke | 93383785948325 4x4/Loop@2.66 smoke | 4 | 0 | ffffff | 0:0 → 1:9.44 | 0.94-2.26 | 25.08-90.11 | FacingCamera | 0 / 1 | 5.31 |
| smoke2 | 16867387523 4x4/OneShot smoke | 5 | 0 | ffffff | 0:0 → 1:13.82 | 0.46-0.76 | 36.72-121.38 | FacingCamera | 0 / 1 | 5.31 |
| smokkk | 90487487959394 4x4/OneShot spark | 6 | 0 | ffffff | 0:0 → 1:5.71 | 0.67 | 11.43-58.32 | FacingCamera | 0 / 1 | 1.5 |
| smoke | 83337784980211 4x4/Loop@1.27 smoke | 11 | 0 | ffffff | 0:0 → 1:9.44 | 1.97-4.72 | 12-49.37 | FacingCamera | 0 / 1 | 2.54 |
| smokkk | 83337784980211 4x4/Loop@1.67 smoke | 11 | 0 | ffffff | 0:0 → 1:13.82 | 1.49-3.58 | 3.46-112.74 | FacingCamera | 0 / 1 | 4.35 |
| Stuff | 117501948203370 4x4/OneShot smoke | 3 | 0 | ffffff | 0:0±0.95 → 1:16.17±0.95 | 1.78-3.33 | 22.96-65.61 | FacingCamera | 0 / 1 | 9.3 |
| Stuff | 138231890129613 4x4/OneShot smoke | 2 | 0 | ffffff | 0:0±0.71 → 1:12.15±0.71 | 3.15-5.9 | 22.96-65.61 | FacingCamera | 0 / 1 | 5.25 |

**AxeSlam > Effects > Handler > Slam > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Thing | 83121028619202 wind | 1 | 0 | 000000 | 0:0 0.17:7.79 0.63:6.04 1:0 | 0.19 | 3.21 | VelParallel | -2 / 8 | 26.7 |
| Thing | 133366514440748 4x4/OneShot spark | 1 | 0 | ffffff | 0:0 0.17:9.62 0.63:7.46 1:0 | 0.19 | 3.96 | VelParallel | 0 / 55 | 26.7 |

**AxeSlam > Effects > Handler > Slam > Impact**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| hitFast | 17062491705 4x4/OneShot flare | 2 | 0 | ffffff | 0:6.22 → 1:31.12 | 0.26-0.43 | 0 | VelPerpendicular | -5 / 155 | 0 |
| hit | 16125610617 4x4/OneShot flare | 2 | 0 | ffffff | 0:3.86 → 1:19.32 | 1.18-1.97 | 0 | VelPerpendicular | -5 / 155 | 0 |
| shards | 120699296593251 4x4/OneShot spark | 6 | 0 | 000000 | 0:0 → 1:0 | 0.46-0.69 | 32.15-78.59 | VelParallel | 0 / 15 | 6.5 |
| shards | 103102795044483 wind | 11 | 0 | 000000 | 0:0 → 1:0 | 0.17-0.34 | 59.05-295.24 | VelParallel | -5 / 15 | 16.89 |
| impact | 16892359595 spark | 1.35 | 0 | ffffff | 0:0±11.42 → 1:34.26±11.42 | 0.29-0.39 | 20.76 | VelPerpendicular | 1 / 1 | 11.1 |
| hitFast | 16125610617 4x4/OneShot flare | 2 | 0 | ffffff | 0:6.22 → 1:31.12 | 0.26-0.43 | 0 | VelPerpendicular | -5 / 155 | 0 |
| shards | 103102795044483 wind | 11 | 0 | 000000 | 0:0 → 1:0 | 0.34-0.51 | 25.31-131.21 | VelParallel | 0 / 0 | 16.89 |
| shards | 17465313360 4x4/OneShot spark | 6 | 0 | ffffff | 0:0 → 1:0 | 0.46-0.69 | 42.87-222.21 | VelParallel | -11 / 15 | 16.89 |
| impact | 97025002432183 shock | 3 | 0 | ffffff | 0:0±1.21 → 1:18.15±1.21 | 0.52-0.77 | 10.72-107.17 | VelPerpendicular | 1 / 1 | 6.5 |
| hitFast | 128868464010942 wind | 4 | 0 | ffffff | 0:0 0.28:3.76 1:0 | 0.13-0.43 | 142.98-154.36 | VelParallel | -3 / 15 | 11.68 |
| impact | 82967009803771 shock | 1 | 0 | 000000 | 0:0±2.29 → 1:38.89±2.29 | 0.34-0.51 | 0.01 | VelPerpendicular | 0 / 1 | 11.1 |
| shards | 103102795044483 wind | 11 | 0 | ffffff | 0:0 → 1:0 | 0.34-0.68 | 25.31-131.21 | VelParallel | -5 / 15 | 16.89 |
| hitFast | 13778611432 4x4/OneShot flare | 5 | 0 | ffffff | 0:8.13 → 1:40.67 | 0.43 | 0.03 | VelPerpendicular | -5 / 25 | 0 |
| hit | 10439119562 spark | 4 | 0 | ffffff | 0:0 0.28:3.55 1:0 | 0.51-0.85 | 29.45-45.31 | VelParallel | 0 / 15 | 2.54 |
| hit | 13778611432 4x4/OneShot flare | 2 | 0 | ffffff | 0:4.59 → 1:22.96 | 1.01 | 0.01 | VelPerpendicular | -5 / 25 | 0 |
| impact | 75353285142738 shock | 2 | 0 | ffffff | 0:0±1.17 → 1:19.96±1.17 | 0.29-0.39 | 10.34 | VelPerpendicular | 1 / 1 | 11.1 |
| shards | 103102795044483 wind | 11 | 0 | ffffff | 0:0 → 1:0 | 0.17-0.34 | 59.05-295.24 | VelParallel | -5 / 15 | 16.89 |

**AxeSlam > Effects > Handler > Slam > windy**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 18397658030 shock | 1.35 | 0 | ffffff | 0:1.1 → 1:14.64 | 0.14 | 0 | FacingCamera | 0.4 / 10 | 0 |
| Stuff | 125716684677906 4x4/OneShot smoke | 6 | 0 | ffffff | 0:0 0.46:3.02±2.44 1:6.67 | 0.37-0.56 | 36.09-88.21 | VelParallel | 0 / 1 | 8.02 |
| wind | 18684145757 wind | 2 | 0 | ffffff | 0:0 → 1:25.11 | 0.52-0.77 | 0.12 | VelPerpendicular | 1 / 1 | 0 |
| Stuff | 138231890129613 4x4/OneShot smoke | 2 | 0 | ffffff | 0:0±0.79 → 1:13.36±0.79 | 2.06-3.87 | 28.77-90.53 | VelParallel | 0 / 1 | 8 |
| wind | 18652132265 wind | 6 | 0 | ffffff | 0:0±1.1 → 1:18.7±1.1 | 0.79-3.54 | 0.08 | VelPerpendicular | 1 / 1 | 0 |
| Stuff | 101430476623997 4x4/OneShot smoke | 3 | 0 | ffffff | 0:0±1.1 → 1:18.7±1.1 | 2.06-3.87 | 40.26-80.53 | VelParallel | 0 / 1 | 8 |
| wind | 123630005106717 wind | 1 | 0 | ffffff | 0:0 → 1:23.6 | 0.32-2.55 | 0.11 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 18397737060 shock | 6 | 0 | ffffff | 0:7.77 1:21.44 | 0.4-2 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Stuff | 139474473857712 4x4/OneShot smoke | 3 | 0 | ffffff | 0:0 0.46:7.13±5.75 1:15.72 | 1.1-2.06 | 19.46-33.36 | VelParallel | 0 / 1 | 3.45 |
| wind | 88836910549343 shock | 1 | 0 | ffffff | 0:0 → 1:30.33 | 0.26-0.77 | 0.2 | VelPerpendicular | 1 / 1 | 0 |

**AxeSlam > Effects > Handler > Dash > finaldash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 93908841822778 shock | 0.5 | 0 | ffffff | 0:0±3.15 → 1:26.28±3.15 | 0.41-0.69 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 116387802988546 shock | 0.5 | 0 | ffffff | 0:0±5.26 → 1:19.74±5.26 | 0.62-1.16 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 115692375305535 shock | 0.5 | 0 | ffffff | 0:0±3.16 → 1:26.32±3.16 | 0.65-0.83 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| Sw1 | 130735466535625 shock | 0.5 | 0 | ffffff | 0:0±5.56 → 1:20.86±5.56 | 0.62-1.16 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 114656597667803 wind | 0.5 | 0 | ffffff | 0:0±4.86 → 1:18.22±4.86 | 0.55-1.33 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 115692375305535 shock | 0.5 | 0 | ffffff | 0:0±1.95 → 1:16.29±1.95 | 0.21-0.27 | 0 | VelPerpendicular | 0 / 1 | 0 |
| Sw1 | 81574759803255 shock | 0.5 | 0 | ffffff | 0:0±4.63 → 1:17.35±4.63 | 0.4-0.74 | 0 | VelPerpendicular | -3 / 15 | 0 |
| ParticleEmitter | 17309629279 shock | 0.5 | 0 | 000000 | 0:0±3.16 → 1:26.32±3.16 | 0.89-1.14 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Sw1 | 126294351777027 shock | 0.5 | 0 | ffffff | 0:0±5.26 → 1:19.74±5.26 | 0.62-1.16 | 0 | VelPerpendicular | 1 / 1 | 0 |

**AxeSlam > Effects > Handler > Dash > finaldash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| s | 110251224697940 smoke | 9 | 0 | 959595 | 0:0 → 1:4.8 | 0.34-0.51 | 14.18-89.71 | FacingCamera | 0 / 1 | 8.86 |
| s | 98684647031074 4x4/Loop@0.61 smoke | 6 | 0 | ffffff | 0:0 → 1:9.97 | 0.34-0.51 | 6.06-29.53 | FacingCamera | 0 / 1 | 1.58 |
| Thing | 133366514440748 4x4/OneShot spark | 1 | 0 | ffffff | 0:0 0.17:9.62 0.63:7.46 1:0 | 0.19 | 3.96 | VelParallel | 0 / 8 | 26.7 |
| Thing | 83121028619202 wind | 1 | 0 | 000000 | 0:0 0.17:7.79 0.63:6.04 1:0 | 0.19 | 3.21 | VelParallel | -2 / 8 | 26.7 |

**AxeSlam > Effects > Handler > Dash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Sw1 | 81574759803255 shock | 0.5 | 0 | ffffff | 0:0±2.37 → 1:8.9±2.37 | 0.29-0.54 | 0 | VelPerpendicular | -3 / 15 | 0 |
| ParticleEmitter | 115692375305535 shock | 0.5 | 0 | ffffff | 0:0±1 → 1:8.36±1 | 0.15-0.2 | 0 | VelPerpendicular | 0 / 1 | 0 |
| ParticleEmitter | 115692375305535 shock | 0.5 | 0 | ffffff | 0:0±1.62 → 1:13.51±1.62 | 0.47-0.61 | 0 | VelPerpendicular | 0 / 0.5 | 0 |
| Sw1 | 114656597667803 wind | 0.5 | 0 | ffffff | 0:0±2.49 → 1:9.35±2.49 | 0.4-0.97 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 93908841822778 shock | 0.5 | 0 | ffffff | 0:0±1.62 → 1:13.48±1.62 | 0.3-0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 116387802988546 shock | 0.5 | 0 | ffffff | 0:0±2.7 → 1:10.13±2.7 | 0.46-0.85 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ParticleEmitter | 17309629279 shock | 0.5 | 0 | 000000 | 0:0±1.62 → 1:13.51±1.62 | 0.65-0.83 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Sw1 | 130735466535625 shock | 0.5 | 0 | ffffff | 0:0±2.85 → 1:10.71±2.85 | 0.46-0.85 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Sw1 | 126294351777027 shock | 0.5 | 0 | ffffff | 0:0±2.7 → 1:10.13±2.7 | 0.46-0.85 | 0 | VelPerpendicular | 1 / 1 | 0 |

**AxeSlam > Effects > Handler > Dash > Attachment > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| s | 110251224697940 smoke | 9 | 0 | 959595 | 0:0 → 1:3.28 | 0.2-0.3 | 16.4-45.93 | FacingCamera | 0 / 1 | 15 |
| s | 98684647031074 4x4/Loop@1.03 smoke | 6 | 0 | ffffff | 0:0 → 1:6.81 | 0.2-0.3 | 7.01-34.16 | FacingCamera | 0 / 1 | 2.68 |

Raw dump: `structure/White_Axe_Slam.txt` (every property).

Back to [[Explosions]]
