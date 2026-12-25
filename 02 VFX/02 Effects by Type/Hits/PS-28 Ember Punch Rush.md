---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - A fiery punch impact that blasts a line of fire, sparks and smoke forward. Heavy punch or fire dash.
> - 66 emitters, 936 particles
> - Watched + read 2026-12-10

# PS-28 Ember Punch Rush

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | A fiery punch impact that blasts a line of fire, sparks and smoke forward. Heavy punch or fire dash. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.bigslash.Ember Punch Rush` (was `Move 3`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part `Move 3` (10x1x10, Transparency 0.7) with Punch, Punch2, Shockwave1, Shockwave2 attachments and a `Punch3` Part. 66 emitters. |
| **Layers** | 66 emitters, 936 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `ff3725` `ff631a` `ff5500` `ff5f02` `ff6010` `ff8418` `ff4111` `c1461d` `ff2d11` `6d6d6d` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.5 s a long line of orange fire and sparks streaks along the ground from the hit point, with a white smoke puff where it starts. Embers fade by ~1.5 s. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Ember Punch Rush switched on.jpg`):** Long orange-red streak of fire and sparks with black flecks; from above an orange-white flash with red smears, then scattered embers.

**Video:** `videos/batch14.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0393 angles.jpg`

**How it's built**
- **The line is speed.** `Fire`/`Fire2` (12693242441) at speed **187–562** with LightEmission **2**, and a Punch3 emitter at speed 75–750 ×60. Fast and short-lived, they draw a line.
- `Circ1`–`Circ5` (15825519468…15825835111): a ring set in orange on `Punch` and in white on `Punch2`.
- `Smoke1` ×100 at speed up to 169, Brightness 0.1: white puff.
- `Particles` with LightEmission **-100**: extreme darkening specks.
- All at EmitDelay 0.

**Worth reusing**
- A directional punch: very fast fire flipbooks (speed 200–750) in one direction, a ring set at the fist.

ChatGPT check: labelled "impact / hit spark, punch". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 66 | 936 | 15 ×2, SlashE1 ×2, Circ5 ×3, Circ2 ×3, Circ3 ×3, Circ4 ×3, Circ1 ×3, Impact, Impact2, Impact3 ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Shockwave2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 9281305957 ring | 6 | 0 | ffffff | 0:0±4.04 → 1:24.26±4.04 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 20 | 0 |
| SlashE1 | 13805841956 4x4/OneShot slash | 2 | 0 | ff3725 | 0:20±12 → 1:19.2±12 | 0.1 | 0.06 | VelPerpendicular | -1 / 10 | 0 |

**Punch**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Circ5 | 15825835111 bubble | 1 | 0 | ff631a | 0:11.75 → 1:0 | 0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Circ2 | 15825614984 4x4/OneShot flipbook | 1 | 0 | ff631a | 0:11.75 → 1:0 | 0.5 | 0 | VelPerpendicular | 1 / 2 | 0 |
| Circ3 | 15825676974 4x4/OneShot flipbook | 2 | 0 | ff631a | 0:11.75 → 1:0 | 0.5 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Circ4 | 15825792654 ring | 2 | 0 | ff631a | 0:11.75 → 1:0 | 0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Circ1 | 15825519468 ring | 1 | 0 | ff631a | 0:11.75 → 1:0 | 0.5 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Impact | 15851072150 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:9.59 → 1:11.99 | 0.22-0.24 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Impact2 | 15851072150 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:14.39 → 1:17.99 | 0.22-0.24 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Impact3 | 15851093567 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:14.39 → 1:17.99 | 0.22-0.24 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Shockwave1 | 15851093567 4x4/OneShot flipbook | 3 | 0 | ff631a | 0:2.05 → 1:25.63 | 0.65 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Shockwave2 | 10529371971 ring | 1 | 0 | ff631a | 0:1.64 → 1:20.51 | 0.65 | 0 | VelPerpendicular | 1 / 0 | 0 |
| Smoke1 | 13410359900 8x8/OneShot flipbook | 100 | 0 | ffffff | 0:0 → 1:9.38 | 1-2 | 0.94-168.75 | FacingCamera | 0 / 0.1 | 10 |
| Smoke2 | 10357918337 splat | 5 | 0 | ffffff | 0:0 → 1:25.96 | 0.4-0.6 | 0 | VelPerpendicular | 0 / 0.1 | 4 |
| Fire | 12693242441 4x4/OneShot flipbook | 15 | 0 | ff5500 | 0:0 0.1:7.67±1.7 1:0 | 0.2-0.5 | 187.5 | VelParallel | 2 / 2 | 20 |
| Fire2 | 12693242441 4x4/OneShot flipbook | 15 | 0 | ff5500 | 0:0 0.12:15.13±13.41 1:0 | 0.2-0.5 | 187.5-281.25 | VelParallel | 2 / 2 | 20 |
| Shockwave1 | 10529371971 ring | 1 | 0 | ffffff | 0:0 → 1:37.5 | 0.65 | 0.07 | VelPerpendicular | 1 / 0.3 | 0 |
| Circle1 | 13712004355 4x4/OneShot flipbook | 2 | 0 | ff631a | 0:12.5 1:12.5 | 0.1 | 0.02 | FacingCamera | 1 / 5 | 0 |
| Flare1 | 10598374841 flare | 2 | 0 | ffffff | 0:25 0.7:25 1:0 | 0.1 | 0.02 | FacingCamera | 1 / 5 | 0 |

**Punch2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Particles | 10205180639 dot | ? | 0 | ffffff | 0:0 0.32:4.75±2.27 1:0 | 0.3-0.5 | 0-126.56 | FacingCamera | -100 / 5 | 5 |
| Ring | 13841187088 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:12.13 1:21.09 | 0.25 | 0.04 | VelPerpendicular | 0 / 3 | 5 |
| center ring (1) | 7083340510 ring | 1 | 0 | ffffff | 0:0 → 1:11.08 | 0.4 | 0.04 | VelPerpendicular | 1 / 5.63 | 0 |
| Circ1 | 15825519468 ring | 1 | 0 | ffffff | 0:0 → 1:22.52 | 0.25 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Circ2 | 15825614984 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:0 → 1:22.3 | 0.25 | 0 | VelPerpendicular | 1 / 2 | 0 |
| Circ3 | 15825676974 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:24.77 | 0.25 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Circ4 | 15825792654 ring | 2 | 0 | ffffff | 0:0 → 1:29.73 | 0.25 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Circ5 | 15825835111 bubble | 1 | 0 | ffffff | 0:0 → 1:17.63 | 0.25 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Smoke | 13810617229 2x2/OneShot flipbook | 3 | 0 | ffffff | 0:4.75 → 1:21.09 | 0.35 | 0.04 | VelPerpendicular | 0 / 3 | 5 |
| Flare1 | 10598374841 flare | 2 | 0 | ffffff | 0:10 0.7:10 1:0 | 0.3 | 0.01 | FacingCamera | 0 / 5 | 0 |
| Flare1 | 7216849325 star | 5 | 0 | ffffff | 0:70.06 0.7:71.42 1:0 | 0.07 | 0.09 | FacingCamera | 1 / 5 | 0 |

**Punch3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 15540697602 4x4/OneShot flipbook | 60 | 0 | ff631a | 0:0 → 1:5.63±1.88 | 1-2 | 75-750 | VelParallel | 1 / 2 | 20 |
| whirl | 13084191700 4x4/OneShot flipbook | 10 | 0 | ff6010 | 0:9.49±3.8 → 1:9.49±3.8 | 0.5-1 | 0-600 | VelPerpendicular | -5 / 8 | 10 |
| Flame s | 13145063652 4x4/OneShot flipbook | 20 | 0 | ff8418 | 0:0 0.2:6 1:3 | 0.5-1 | 0-400 | VelParallel | -2 / 1 | 5 |
| Flame s | 11794599322 4x4/OneShot spark | 20 | 0 | ff8418 | 0:0 0.2:6 1:3 | 0.5-1 | 0-400 | VelParallel | -2 / 1 | 5 |
| Flame s | 14496415643 4x4/OneShot flipbook | 30 | 0 | ff8418 | 0:0 0.2:6 1:3 | 0.5-1 | 0-400 | VelParallel | -2 / 5 | 5 |
| Flame s | 12104767407 ring | 30 | 0 | ff8418 | 0:0 0.2:6 1:3 | 0.5-1 | 0-400 | VelPerpendicular | -2 / 5 | 5 |
| Flame s | 13773336783 4x4/OneShot flipbook | 20 | 0 | ff4111 | 0:0 0.2:6 1:3 | 0.5-1 | 0-400 | VelParallel | -2 / 10 | 5 |

**Punch3 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13700216973 ring | 8 | 0 | ff631a | 0:12 1:29.99±13.63 | 0.18-0.46 | 6.34-117.35 | VelPerpendicular | 1 / 1 | 3.46 |
| ParticleEmitter | 14789777643 4x4/OneShot wind | 15 | 0 | ff631a | 0:0 → 1:27.19±2.28 | 0.38-0.99 | 4.4-81.49 | VelPerpendicular | 1 / 1 | 3.46 |
| ParticleEmitter | 13700216973 ring | 8 | 0 | ff631a | 0:12 1:29.99±13.63 | 0.18-0.46 | 6.34-117.35 | VelPerpendicular | 1 / 1 | 3.46 |
| ParticleEmitter | 13700216973 ring | 8 | 0 | ff631a | 0:12 1:29.99±13.63 | 0.18-0.46 | 6.34-117.35 | VelPerpendicular | 1 / 1 | 3.46 |
| Whirl | 14776719669 8x8/OneShot flipbook | 1 | 0 | ff631a | 0:18.75 1:18.75 | 0.5 | 0.38 | VelPerpendicular | 0.4 / 1 | 0 |
| Circle1 | 13712004355 4x4/OneShot flipbook | 2 | 0 | ff631a | 0:18.75 1:18.75 | 0.15 | 0.04 | VelPerpendicular | 1 / 3 | 0 |
| Flare1 | 10598374841 flare | 2 | 0 | ff631a | 0:37.5 0.7:37.5 1:0 | 0.15 | 0.04 | VelPerpendicular | 1 / 3 | 0 |
| Fire | 12693242441 4x4/OneShot flipbook | 15 | 0 | ff631a | 0:0 0.1:15.35±3.4 1:0 | 0.15-0.45 | 375 | VelParallel | 2 / 2 | 20 |
| Fire2 | 12693242441 4x4/OneShot flipbook | 15 | 0 | ff631a | 0:0 0.12:30.27±26.83 1:0 | 0.1-0.3 | 375-562.5 | VelParallel | 2 / 2 | 20 |
| Crescent5 | 10316078099 ring | 10 | 0 | ff631a | 0:0±3.75 → 1:18.75±3.75 | 0.3-0.8 | 3.75-468.75 | VelPerpendicular | 0.3 / 3 | 10 |
| Crescent4 | 14939747257 crescent | 10 | 0 | ff631a | 0:0 → 1:14.43±3.51 | 0.3-0.8 | 0.94-46.88 | VelPerpendicular | 0.3 / 3 | 2 |
| Crescent3 | 10316078099 ring | 10 | 0 | ff631a | 0:0 → 1:14.43±3.51 | 0.3-0.8 | 0.94-46.88 | VelPerpendicular | 0.3 / 3 | 2 |
| Crescent2 | 14939747257 crescent | 30 | 0 | ff631a | 0:0 → 1:27.65±8.7 | 0.3-0.8 | 0.94-1.88 | VelPerpendicular | 0.3 / 3 | 2 |
| Circ1 | 15825519468 ring | 1 | 0 | ffffff | 0:0 → 1:30.03 | 0.5 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| Circ2 | 15825614984 4x4/OneShot flipbook | 1 | 0 | ffffff | 0:0 → 1:29.73 | 0.5 | 0 | VelPerpendicular | 1 / 2 | 0 |
| Circ3 | 15825676974 4x4/OneShot flipbook | 2 | 0 | ffffff | 0:0 → 1:33.03 | 0.5 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Circ4 | 15825792654 ring | 2 | 0 | ffffff | 0:0 → 1:39.64 | 0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Circ5 | 15825835111 bubble | 1 | 0 | ffffff | 0:0 → 1:23.5 | 0.5 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Circ6 | 15825519468 ring | 5 | 0 | ffffff | 0:0 → 1:30.03 | 0.7-1.5 | 0-250 | VelPerpendicular | 0.5 / 1 | 10 |
| firepink | 12693242441 4x4/OneShot flipbook | 15 | 0 | ff5f02 | 0:0 0.1:14.12±5 1:0 | 0.22-0.65 | 160 | VelParallel | -2 / 5 | 20 |

**Shockwave1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 9281305957 ring | 6 | 0 | ffffff | 0:0±2.7 → 1:16.17±2.7 | 0.25-0.6 | 0 | VelPerpendicular | 1 / 20 | 0 |
| SlashE1 | 13805841956 4x4/OneShot slash | 2 | 0 | ff3725 | 0:15±9 → 1:14.4±9 | 0.1 | 0.04 | VelPerpendicular | -1 / 10 | 0 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ToonLightning_Contrast | 13771592635 4x4/OneShot flipbook | 1 | 0 | c1461d | 0:20 1:20 | 1 | 500 | VelParallel | -1 / 100 | 16 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dots | 9781687320 dot | 100 | 0 | ff2d11 | 0:0 → 1:0 | 0.5-2 | 0-400 | VelParallel | 1 / 25 | 5.5 |
| Fire | 13209151224 4x4/OneShot flipbook | 100 | 0 | 0:ff2d11 1:ff5500 | 0:1.53±1.02 → 1:0 | 1-2 | 0-400 | FacingCamera | 1 / 5 | 5.5 |
| Sparks1 | 7994629137 streak | 25 | 0 | ff5500 | 0:0 0.13:3.84 1:0 | 0.45-1 | 0-400 | VelParallel | 0.3 / 20 | 5.5 |
| Embers | 9781687320 dot | 100 | 0 | ff2d11 | 0:0 0.5:0.49±0.07 0.9:0 1:0 | 0.5-2 | 0-400 | VelParallel | 1 / 25 | 5.5 |
| Smoke2 | 14770932744 2x2/OneShot flipbook | 20 | 0 | ffffff | 0:5±1.57 1:9.12±0.88 | 0.8-1.2 | 5-50 | FacingCamera | 1 / 1 | 3 |
| Smoke1 | 13410359900 8x8/OneShot flipbook | 50 | 0 | 6d6d6d | 0:0 → 1:10 | 1-2 | 1-90 | FacingCamera | 0.1 / 3 | 5 |

Raw dump: `structure/Ember_Punch_Rush.txt` (every property).

Back to [[Hits]]
