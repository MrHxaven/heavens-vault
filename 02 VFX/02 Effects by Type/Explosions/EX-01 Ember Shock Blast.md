---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - OWNER FAVOURITE. Big all-round impact explosion: ground or air, any element after a recolour.
> - 126 emitters, 639 particles
> - Watched + read 2026-12-09

# EX-01 Ember Shock Blast

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | OWNER FAVOURITE. Big all-round impact explosion: ground or air, any element after a recolour. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Full Explosion > **Ember Shock Blast** (old name `Boom`) |
| **Built from** | Part 1x1x1 with 7 attachments (Wind, Kaboom and its wind / Shocks and Smokes / smoke children, Floor, Attachment, Attachment1, Attachment2). 126 emitters, no meshes. |
| **Layers** | 126 emitters, 639 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `000000` `747474` `ff8934` `ffff7f` `ff0000` `ff5d2c` `ff5622` `2c2a28` `fff1e0` `7f7673` `989898` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A white-hot spiky starburst with an orange rim (0.00–0.07 s), then a faint rainbow halo flashes over a stack of grey-and-black shock rings (0.10–0.13 s). An orange crescent arc and black-cored orange sparks sit on one side, cartoon white smoke puffs burst out and freeze, and grey rings spread flat over the floor. Most of it is gone by about 0.9 s; dark ground smoke lasts to about 1.1 s. Monochrome (white, grey, black) with **one** orange accent. ~1.1 s.

**Video:** `01 Boom.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/01 Boom shot2.jpg`, `sheets/01 Boom shot3.jpg`, `sheets/01 Boom shot5.jpg`

**How it's built**
- **Every layer fires at once (all EmitDelay 0).** The sequence comes only from lifetimes: the flash lives 0.03–0.14 s, the rings 0.1–0.8 s, the smoke 1–4.6 s.
- **The flash is three tiny, very bright layers.**
  - `ffff` 16151326058 (big starburst), ×15, life 0.03–0.08, Brightness 25.
  - `shockwave` 12911962998, FacingCamera, life 0.05, Brightness 6.
  - `shockwave` 10553903882 (black disc with a white rim, on black), tinted `ff5622`, Brightness **100**, life 0.14. This is the hot orange halo.
- **The rainbow halo is a chromatic ring tinted grey.** 87860081484419 (rainbow spiky ring) is tinted `747474`. It is the same trick as the slash study's rainbow arcs: the tint keeps the rainbow faint.
- **The shock rings are ~20 flat layers in two tones.** All are VelocityPerpendicular, speed 0, life 0.1–0.8.
  - Grey `747474` with LightEmission 1 reads as soft white.
  - Black `000000` with LightEmission 0 (two at -1) gives the dark edge.
  - Grey and black alternate, so the rings have depth on any background.
  - `Lines` 991687067 ×15, black: anime impact lines.
  - `OutsideWaves` 15238162317 (rings on black), `ff8934`, Brightness 15.
- **Smoke is cartoon puffs that burst and freeze.** Smoke1–4, Extrasmoke1/2/4 and smokeBack are white 4x4 puff flipbooks.
  - LightEmission 0, Brightness 1–1.3, so they look solid and the map shades them.
  - Speed 33–305 with Drag 9–27, so they shoot out and stop.
  - `Extrasmoke2` lives 3.2–4.6 s and is the lingering cloud.
- **The ground is its own attachment (`Floor`).**
  - About 14 flat ring layers in dark grey `4a4a4a`.
  - One darkening ring: `ffff` 14538969234, `848484`, LightEmission **-2**, Brightness 55.
  - Long white rings `Wave5` and `smooth` (life 0.7–2.5).
  - Dark smoke `SmokeFB1` 11515493609 (8x8), `262626`, ×25 + ×15, speed 60–133, races along the floor.
  - `wtrbw` / `wternert` ×30 each, `3f3f3f`.
  - `Ray` ×6, FacingCamera, Drag 24.
- **Debris is a rock picture.** `3_groundcolor` uses 626588936 (a cartoon rock) tinted `433e3b`: ×15, speed 20–80, Drag 6, life 0.5–2. Dust `2c2a28` adds ×25 + ×15 at speed 29–180.
- **Most of the colour is on two attachments, plus 9 layers elsewhere.** (Corrected 2026-12-09 while making NEW-023: 30 layers carry colour.)
  - `Attachment1` holds most of the orange, all `ff5622`: Black Cresents (crescent flipbook), Fire1Dark ×25, GrowHit, Charm sparkles, Flare1, embers.
  - `Attachment2` holds `Crack3` 14865775446: `ff5d2c` at Brightness 100 (×4), with a black twin (×6), life 2. The cracks glow orange under black.
  - Also coloured: `Kaboom.wind` BlitzLightning5, BlossomCrack1/2 (Brightness 155) and ImpactThunder4; `Kaboom` OutsideWaves (`ff8934`), Impactt (`ffff7f`→`ff0000`) and Wave4; `Attachment` Glow (`ff5d2c`). The near-white `fff1e0` layers in Shocks and Smokes count as white.
  - To recolour it, change every non-grey ColorSequence (a script that skips greys does it in one go; see NEW-023).

**Worth reusing**
- Make an explosion monochrome (white, grey `747474`, black) and keep the element colour on few layers (Boom: 30 of 126), so a recolour is one script pass.
- Use a 3-layer flash: a starburst at Brightness 25 (life < 0.1 s), a FacingCamera flash (life 0.05 s), and a black-disc ring tinted to the element at Brightness 100 (life 0.14 s).
- Stack the shock rings as grey with LightEmission 1 alternating with black with LightEmission 0: soft white rings with dark edges that read on any map.
- Cartoon smoke: white puff flipbooks with LightEmission 0, high speed (30–300) and high Drag (10–27), plus one long-life copy (3–4.6 s) to linger.
- Give the floor its own attachment: dark grey rings, one ring with LightEmission -2 to darken the ground, and an 8x8 dark smoke racing outward.
- Glowing cracks are the crack texture at Brightness 100 in the element colour, with a black copy on top, life 2.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 126 | 639 | 2 ×2, SlashWindBig, crescant, shock ×10, LightWhiteCikrcle, shock23, shock34, BlackShock2, BlackShock24, BlackCircle ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Wind**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 17299003057 shock | 3 | 0 | ffffff | 0:0±5.84 → 1:17.51±5.84 | 0.4-1.5 | 0-15.49 | VelPerpendicular | 1 / 1 | 2.59 |
| SlashWindBig | 16009567511 shock | 2 | 0 | 0:ffffff 1:000000 | 0:0±6.3 → 1:15.29±6.3 | 0.45-0.9 | 1.05 | VelPerpendicular | 1 / 3 | 0 |

**Kaboom**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| crescant | 87863217895728 shock | 2 | 0 | 747474 | 0:0±1.79 → 1:14.3±1.79 | 0.32-0.63 | 0 | VelPerpendicular | 0 / 1 | 0.32 |
| shock | 95143770508905 shock | 1 | 0 | ffffff | 0:0±1.43 → 1:12.9±1.43 | 0.14-0.2 | 0.21 | VelPerpendicular | 0 / 1 | 4.41 |
| LightWhiteCikrcle | 79288998225061 shock | 1 | 0 | 747474 | 0:0±1.56 → 1:12.49±1.56 | 0.29-0.57 | 0 | VelPerpendicular | 1 / 1 | 0.35 |
| shock23 | 79288998225061 shock | 2 | 0 | 000000 | 0:0.56 → 1:10.35 | 0.18-0.37 | 0 | VelPerpendicular | 0 / 1 | 0.54 |
| shock34 | 96348650479271 shock | 2 | 0 | 747474 | 0:0 → 1:19.47 | 0.25-0.5 | 0 | VelPerpendicular | 1 / 1 | 0.4 |
| BlackShock2 | 112778373890022 4x4/OneShot shock | 1.4 | 0 | 000000 | 0:0±7.56 → 1:16.2±7.56 | 0.27-0.51 | 0 | VelPerpendicular | 0 / 1 | 0 |
| BlackShock24 | 93580735690607 shock | 2 | 0 | 000000 | 0:0.6 0.11:6.4±1.16 1:10.94 | 0.25-0.5 | 0 | VelPerpendicular | 0 / 1 | 0.4 |
| BlackCircle | 73689027436697 shock | 1 | 0 | 747474 | 0:0 → 1:14.05 | 0.25-0.5 | 0 | VelPerpendicular | -1 / 1 | 0.4 |
| LightWhite | 120577367644471 shock | 2 | 0 | 747474 | 0:0 → 1:14.05 | 0.35-0.69 | 0 | VelPerpendicular | 1 / 1 | 0.29 |
| shockwave | 12911962998 shock | 1 | 0 | ffffff | 0:0 → 1:35.67 | 0.05 | 0 | FacingCamera | 0 / 6 | 0 |
| thinCreshant | 87863217895728 shock | 2 | 0 | 747474 | 0:0±1.56 → 1:12.49±1.56 | 0.29-0.57 | 0 | VelPerpendicular | 0 / 1 | 0.35 |
| BlackShock | 97999563577458 shock | 2 | 0 | 000000 | 0:0±7.56 → 1:16.2±7.56 | 0.25 | 0 | VelPerpendicular | 0 / 0.3 | 0 |
| shock67456 | 79288998225061 shock | 1 | 0 | 747474 | 0:0±1.79 → 1:14.3±1.79 | 0.21-0.42 | 0 | VelPerpendicular | 1 / 1 | 0.48 |
| shock123 | 112778373890022 4x4/OneShot shock | 1 | 0 | 747474 | 0:0 → 1:16.09 | 0.18-0.37 | 0 | VelPerpendicular | -1 / 1 | 0.54 |
| shock | 114592278634521 4x4/OneShot smoke | 2 | 0 | 747474 | 0:0 → 1:24.78 | 0.15-0.3 | 0 | VelPerpendicular | 1 / 1 | 0.66 |
| shock | 79011503859879 4x4/OneShot shock | 1 | 0 | ffffff | 0:0 → 1:24.78 | 0.37-0.74 | 0 | VelPerpendicular | 0 / 1 | 0.59 |
| shock | 70395408679231 shock | 2 | 0 | ffffff | 0:0 → 1:24.78 | 0.35-0.71 | 0 | VelPerpendicular | 1 / 1 | 0.28 |
| Lines | 991687067 shock | 15 | 0 | 000000 | 0:44.71 → 1:0 | 0.2-1 | 0.04 | VelPerpendicular | 0.9 / 1 | 0 |
| OutsideWaves | 15238162317 4x4/OneShot shock | 5 | 0 | ff8934 | 0:1.33 → 1:14.76 | 0.5 | 0.02 | VelPerpendicular | 1 / 15 | 0 |
| Impactt | 13401553066 shock | 3 | 0 | 0:ffff7f 1:ff0000 | 0:0 → 1:17.64 | 0.2-0.8 | 2.24-3.73 | VelPerpendicular | 1 / 5 | 5 |
| Smoke4 | 139474473857712 4x4/OneShot smoke | 3 | 0 | ffffff | 0:0 0.46:3.98±3.21 1:8.78 | 0.33-0.61 | 36.41-62.42 | VelParallel | 0 / 1 | 11.56 |
| shock | 91317851614358 4x4/OneShot shock | 2 | 0 | 000000 | 0:1.16 → 1:21.22 | 0.1-0.2 | 0 | VelPerpendicular | 0 / 1 | 1 |
| shock | 87860081484419 shock | 1 | 0 | 747474 | 0:0 → 1:24.78 | 0.14-0.27 | 0 | VelPerpendicular | 1 / 1 | 0.73 |
| shock | 74406026456360 shock | 2 | 0 | 747474 | 0:0 → 1:24.78 | 0.14-0.77 | 0 | VelPerpendicular | 1 / 1 | 0.73 |
| shock | 70929015970253 4x4/OneShot shock | 2 | 0 | 000000 | 0:1.21 → 1:22.2 | 0.14-0.27 | 0 | VelPerpendicular | 0 / 15 | 0.73 |
| shock | 124692159307028 4x4/OneShot shock | 2 | 0 | 000000 | 0:1 0.11:10.73±1.94 1:18.34 | 0.14-0.27 | 0 | VelPerpendicular | 0 / 15 | 0.73 |
| dd | 16867344972 4x4/OneShot smoke | 5 | 0 | ffffff | 0:0 → 1:6.61 | 0.46-0.76 | 17.56-55.86 | FacingCamera | 0 / 1.3 | 5.31 |
| Extrasmoke4 | 138231890129613 4x4/OneShot smoke | 5 | 0 | ffffff | 0:0±0.34 → 1:5.81±0.34 | 1.33-2.5 | 75 | FacingCamera | 0 / 1.3 | 12.38 |
| Extrasmoke2 | 138231890129613 4x4/OneShot smoke | 2 | 0 | ffffff | 0:0±0.34 → 1:5.81±0.34 | 3.15-4.6 | 10.98-31.38 | FacingCamera | 0 / 1.3 | 5.25 |
| Extrasmoke1 | 117501948203370 4x4/OneShot smoke | 3 | 0 | ffffff | 0:0±0.77 → 1:13.07±0.77 | 1.78-3.33 | 76 | FacingCamera | 0 / 1.3 | 9.3 |
| Smoke1 | 138231890129613 4x4/OneShot smoke | 2 | 0 | ffffff | 0:0±0.44 → 1:7.46±0.44 | 0.99-1.86 | 33.43-105.19 | VelParallel | 0 / 1 | 16.64 |
| Smoke3 | 101430476623997 4x4/OneShot smoke | 3 | 0 | ffffff | 0:0±0.61 → 1:10.45±0.61 | 0.62-1.16 | 75.34-150.69 | VelParallel | 0 / 1 | 26.8 |
| Smoke2 | 125716684677906 4x4/OneShot smoke | 6 | 0 | ffffff | 0:0 0.46:1.69±1.36 1:3.73 | 0.11-0.17 | 67.53-165.07 | VelParallel | 0 / 1 | 26.86 |
| shock | 92949373282527 wind | 1 | 0 | ffffff | 0:0 → 1:24.78 | 0.19-0.38 | 0 | VelPerpendicular | 1 / 1 | 0.53 |
| Wave4 [11] | 13917045341 4x4/OneShot flipbook | 11 | 0 | ff5622 | 0:0±4.8 → 1:21.77±4.8 | 0.3-1 | 0.01 | VelPerpendicular | 1 / 0.06 | 0 |
| ff | 16867387523 4x4/OneShot smoke | 5 | 0 | ffffff | 0:0 → 1:6.61 | 0.46-0.76 | 17.56-58.05 | FacingCamera | 0 / 1.3 | 5.31 |

**Kaboom > wind**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| wind | 74406026456360 shock | 3 | 0 | ffffff | 0:0±1.55 → 1:15.46±1.55 | 0.07-0.11 | 2.53 | VelPerpendicular | 1 / 1 | 16.59 |
| wind | 95752524558827 4x4/OneShot wind | 3 | 0 | ffffff | 0:0±1.65 → 1:16.5±1.65 | 0.11-0.31 | 1.77 | VelPerpendicular | 1 / 1 | 10.88 |
| wind | 94660750010418 wind | 3 | 0 | ffffff | 0:3.77±0.75 → 1:11.31±0.75 | 0.06-0.29 | 0 | VelPerpendicular | 1 / 0.3 | 0 |
| Dust | 9146886834 8x8/OneShot dust | 25 | 0 | ffffff | 0:0 → 1:4.05±0.97 | 0.57-0.98 | 2.4-31.63 | FacingCamera | 1 / 0.7 | 3.88 |
| windSpecs | 18684145757 wind | 2 | 0 | ffffff | 0:0 → 1:15.61 | 0.52-0.77 | 0.08 | VelPerpendicular | 1 / 1 | 0 |
| wind | 95143770508905 shock | 3 | 0 | ffffff | 0:0±1.6 → 1:14.41±1.6 | 0.12-0.18 | 0.53 | VelPerpendicular | 1 / 1 | 9.95 |
| wind | 85563186076856 wind | 3 | 0 | ffffff | 0:5.17 → 1:15.52 | 0.02-0.04 | 0.01 | VelPerpendicular | 1 / 0.3 | 0 |
| BlitzLightning5 [5] | 15556496824 4x4/OneShot flipbook | 15 | 0 | ff5d2c | 0:10.22 → 1:27.26 | 0.1 | 0 | VelPerpendicular | 1 / 8 | 0 |
| wind | 111453160791180 wind | 3 | 0 | ffffff | 0:0±2.65 → 1:21.17±2.65 | 0.06-0.24 | 0.69 | VelPerpendicular | 1 / 1 | 0 |
| BlossomCrack1 [1] | 16125610617 4x4/OneShot flare | 2 | 0 | ff5622 | 0:5.19 → 1:25.93 | 0.1 | 0 | VelPerpendicular | 0 / 155 | 0 |
| BlossomCrack2 [2] | 17062491705 4x4/OneShot flare | 2 | 0 | ff5622 | 0:5.14 → 1:25.7 | 0.1 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Dust2 | 11799607237 8x8/OneShot dust | 25 | 0 | ffffff | 0:0 → 1:4.05±0.97 | 0.57-0.98 | 2.4-31.63 | FacingCamera | 0 / 2 | 3.88 |
| windOuiterline | 123630005106717 wind | 1 | 0 | ffffff | 0:0 → 1:14.68 | 0.32-2.55 | 0.07 | VelPerpendicular | 1 / 1 | 0 |
| shock2 | 13051695094 shock | 8 | 0 | ffffff | 0:0 1:23.11 | 0.1-0.2 | 0 | VelPerpendicular | 1 / 3 | 24 |
| ImpactThunder4 [4] | 16879949189 4x4/OneShot flipbook | 2 | 0 | ff5622 | 0:13.01 0.14:19.35 1:26.01 | 0.1 | 0 | VelPerpendicular | 1 / 20 | 0 |

**Kaboom > wind > Shocks and Smokes**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Dust | 14683477626 4x4/OneShot smoke | 25 | 0 | 2c2a28 | 0:2.66 1:2.66 | 0.1-0.52 | 29.27-72.55 | FacingCamera | 0.2 / 0 | 5.86 |
| Wind | 14214139606 glow | 10 | 0 | 0:fff1e0 0.48:7f7673 1:fff1e0 | 0:0 → 1:25.91±14.15 | 0.07-0.12 | 0 | VelPerpendicular | 1 / 5.45 | 0 |
| Dust | 14683477626 4x4/OneShot smoke | 15 | 0 | 2c2a28 | 0:4.83 1:4.83 | 0.1-0.52 | 29.27-179.82 | FacingCamera | 0 / 1 | 26.35 |
| Wind | 10039693328 wind | 4 | 0 | fff1e0 | 0:0 → 1:25.84 | 0.07-0.09 | 0 | VelPerpendicular | 1 / 5.45 | 0 |
| BeautifulDetails | 15239406796 4x4/OneShot shock | 1 | 0 | fff1e0 | 0:0 → 1:20.77 | 0.94 | 0 | VelPerpendicular | 0.35 / 3.18 | 0 |
| BeautifulDetails | 138613107575577 4x4/OneShot shock | 1 | 0 | fff1e0 | 0:0 → 1:15.27±2.41 | 0.41-0.61 | 0 | VelPerpendicular | 0.35 / 3.18 | 0 |

**Kaboom > wind > smoke**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 8527116276 smoke | 10 | 0 | 989898 | 0:0.73±0.34 → 1:5.29±1.52 | 0.5-1 | 6.44-32.19 | FacingCamera | 0 / 1 | 4 |
| 3_groundcolor | 626588936 rock | 15 | 0 | 433e3b | 0:0 0.04:0.17±0.17 1:0 | 0.5-2 | 19.75-80.08 | FacingCamera | 0 / 1 | 6 |
| 3 | 8048608283 shock | 3 | 0 | 303030 | 0:0 → 1:25.69±2.88 | 0.1-0.5 | 0.04 | VelPerpendicular | 1 / 1 | 0 |
| 2xx | 10149702982 wind | 2 | 0 | 474747 | 0:0 → 1:13.58 | 0.1-0.25 | 0 | VelPerpendicular | 1 / 15 | 0 |
| 14 | 1084987899 smoke | 14 | 0 | 787878 | 0:0.58±0.27 1:5.81±0.93 | 0.6-0.9 | 41.85-51.5 | FacingCamera | 0 / 1 | 7 |
| smoke | 84251750889260 wind | 3 | 0 | ffffff | 0:0±1.41 → 1:14.05±1.41 | 0.22 | 0.01 | VelPerpendicular | 1 / 1 | 4.15 |
| smoke | 102567538643487 shock | 3 | 0 | ffffff | 0:0±1.87 → 1:18.71±1.87 | 0.24 | 0.01 | VelPerpendicular | 1 / 1 | 3.78 |
| smoke | 74149687949243 4x4/OneShot smoke | 3 | 0 | ffffff | 0:0±0.75 → 1:9.71±0.75 | 0.08-0.54 | 0-225.62 | FacingCamera | 1 / 1 | 19.33 |
| smoke | 91230378159183 4x4/OneShot wind | 3 | 0 | ffffff | 0:0±1.87 → 1:18.71±1.87 | 0.24 | 0.01 | VelPerpendicular | 1 / 1 | 3.78 |

**Kaboom > wind > smoke > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| smokeBack | 79034116104407 4x4/OneShot smoke | 3 | 0 | ffffff | 0:1.06 → 1:5.28 | 0.15-0.44 | 22.46-249.51 | FacingCamera | 1 / 0.5 | 11.38 |
| smokeBack | 109202189790588 smoke | 3 | 0 | ffffff | 0:0 → 1:3.75±1.41 | 0.04-0.09 | 67.74-285.57 | FacingCamera | 1 / 0.5 | 18.39 |
| smokeBack | 93675353995344 smoke | 3 | 0 | ffffff | 0:0 → 1:4.77±1.79 | 0.09-0.13 | 38.23-305.88 | FacingCamera | 1 / 0.5 | 16.09 |

**Floor > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ffff | 7482625748 shock | 3 | 0 | 4a4a4a | 0:0 → 1:14.54±11.05 | 0.13-0.57 | 0.19 | VelPerpendicular | 1 / 5 | 0 |
| xSW3 | 17440856011 shock | 2.7 | 0 | ffffff | 0:0±4.99 → 1:19.95±4.99 | 0.43-0.6 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ffff | 11890031845 shock | 2 | 0 | 4a4a4a | 0:0 → 1:10.51 | 0.7-0.88 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ffff | 14329762802 4x4/OneShot shock | 3 | 0 | 4a4a4a | 0:0 → 1:9.63 | 0.34 | 0 | VelPerpendicular | 1 / 15 | 0 |
| ffff | 6707322206 shock | 2 | 0 | 4a4a4a | 0:0 → 1:17.52 | 0.44 | 0 | VelPerpendicular | 1 / 1 | 0 |
| ffff | 11945608100 shock | 5 | 0 | 4a4a4a | 0:0 → 1:12.78 | 0.26-1.05 | 15.96-39.91 | VelPerpendicular | 1 / 1 | 17.09 |
| ffff | 14538969234 shock | 2 | 0 | 4a4a4a | 0:0±1.81 → 1:18.1±1.81 | 0.38-0.75 | 0.01 | VelPerpendicular | 1 / 2 | 0 |
| ffff | 14538969234 shock | 2 | 0 | 848484 | 0:0±1.34 → 1:13.38±1.34 | 0.38-0.75 | 0.01 | VelPerpendicular | -2 / 55 | 0 |
| ffff | 11837711777 shock | 4 | 0 | 4a4a4a | 0:4.7 → 1:13.39±3.83 | 0.44 | 1.09 | VelPerpendicular | 0 / 10 | 0 |
| ffff | 14882713197 4x4/OneShot shock | 2 | 0 | 4a4a4a | 0:0±5.54 → 1:22.15±5.54 | 0.6-0.9 | 0 | VelPerpendicular | 1 / 2 | 0 |
| ffff | 7387058218 shock | 6 | 0 | 4a4a4a | 0:0±4.97 → 1:17.41±4.97 | 0.44 | 1.42-2.83 | VelPerpendicular | 0 / 1 | 0 |
| Wave5 | 14406786713 shock | 4 | 0 | ffffff | 0:0 → 1:21.41±9.04 | 0.7-1.8 | 0 | VelPerpendicular | 1 / 0.1 | 3 |
| smooth | 14902601560 shock | 2 | 0 | 0:ffffff 0.2:cbcbcb 0.58:e0e0e | 0:0 → 1:17.84±2.76 | 1.18-2.47 | 0.01 | VelPerpendicular | 1 / 0.1 | 0 |
| ffff | 14538969234 shock | 2 | 0 | 4a4a4a | 0:0±1.67 → 1:16.73±1.67 | 0.38-0.75 | 0.01 | VelPerpendicular | 0 / 0 | 0 |

**Floor**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Idk2 | 13824053049 shock | 2 | 0 | ffffff | 0:0 → 1:28.36 | 0.25 | 0 | FacingCamera | 0 / 0 | 0 |
| Glow2 | 13824053049 shock | 2 | 0 | ffffff | 0:6.06 1:15.47 | 0.19-0.34 | 0 | VelPerpendicular | 0.5 / 1 | 0 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 25 | 0 | 262626 | 0:0±2.03 → 1:10.15±2.03 | 0.25-0.93 | 70.84-132.96 | VelPerpendicular | 1 / 1 | 12.88 |
| SmokeFB1 | 11515493609 8x8/OneShot dust | 15 | 0 | 262626 | 0:0 → 1:5.8 | 0.5-1.12 | 60.17-108.31 | VelPerpendicular | 1 / 1 | 8.05 |
| Ray | 14945509165 4x4/OneShot smoke | 6 | 0 | ffffff | 0:0 → 1:13.53 | 0.93-2.73 | 80.96-105.87 | FacingCamera | 0 / 1 | 24.16 |
| Idk1 | 1084991215 glow | 2 | 0 | ffffff | 0:0 → 1:16.6 | 0.17 | 0 | FacingCamera | 1 / 1 | 0 |
| Floor5 | 13820538679 shock | 3 | 0 | ffffff | 0:6.06 1:15.47 | 0.25-0.5 | 0.12 | VelPerpendicular | 0.5 / 1 | 0 |
| Smoke1 | 4770542473 smoke | 28 | 0 | ffffff | 0:0 → 1:5.88 | 0.31-0.5 | 105.6-135.39 | FacingCamera | 1 / 1 | 9.66 |
| ShockWave | 15602659755 shock | 5 | 0 | ffffff | 0:0 → 1:27.07 | 0.12-0.5 | 4.14 | VelPerpendicular | 1 / 4 | 6.76 |
| Wind12 | 17052342455 shock | 5 | 0 | 0:2d2d2d 1:000000 | 0:0±2.32 → 1:27.07±2.32 | 0.31-1.86 | 1.25-18.68 | VelPerpendicular | 1 / 5 | 4.83 |
| wtrbw | 15820980502 4x4/OneShot smoke | 30 | 0 | 3f3f3f | 0:0±1.51 → 1:7.54±1.51 | 0.19-1.24 | 56.05-90.3 | VelPerpendicular | 1 / 1 | 8.05 |
| wternert | 15820980502 4x4/OneShot smoke | 30 | 0 | 3f3f3f | 0:4.83 1:4.83 | 0.06-1.55 | 0.02-163.48 | FacingCamera | 1 / 1 | 24.16 |

**Attachment2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Crack3 | 14865775446 glow | 4 | 0 | ff5d2c | 0:9.87 1:9.87 | 2 | 0 | VelPerpendicular | 1 / 100 | 0 |
| Crack3 | 14865775446 glow | 6 | 0 | 000000 | 0:24.09 1:24.09 | 2 | 0 | VelPerpendicular | 0 / 1 | 0 |

**Attachment1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Black Cresents | 17085222506 4x4/OneShot wind | 3 | 0 | ff5622 | 0:0±3.72 → 1:21.41±3.72 | 0.8-1.8 | 0 | VelPerpendicular | 1 / 1 | 2 |
| Fire1Dark | 16867514432 4x4/OneShot fire | 25 | 0 | ff5622 | 0:0±1.67 → 1:5.02±1.67 | 0.11-0.22 | 8.39-58.72 | FacingCamera | 1 / 2 | 3.65 |
| GrowHit | 18303512091 4x4/OneShot shock | 2 | 0 | ff5622 | 0:0 → 1:15.89 | 0.1 | 0.01 | FacingCamera | 1 / 10 | 0 |
| GrowHit2 | 18303512091 4x4/OneShot shock | 2 | 0 | ff5622 | 0:0 → 1:13.05 | 0.1 | 0.01 | VelPerpendicular | 1 / 10 | 0 |
| ffff | 16151326058 flare | 15 | 0 | ff5622 | 0:0 0.65:15.1±5.89 1:0 | 0.03-0.08 | 0.03 | VelPerpendicular | 1 / 25 | 0 |
| Charm | 9556807995 shock | 1 | 0 | ff5622 | 0:2.25 → 1:13.5 | 0.12 | 0.06 | FacingCamera | 0 / 5 | 0 |
| Charm | 13405983440 shock | 1 | 0 | ff5622 | 0:2.72 → 1:16.34 | 0.15 | 0.08 | FacingCamera | 0 / 5 | 0 |
| Charm | 13795988483 4x4/OneShot shock | 1 | 0 | ff5622 | 0:2.48 → 1:14.85 | 0.15 | 0.08 | FacingCamera | 0 / 5 | 0 |
| Charm | 13353259637 2x2/OneShot flare | 1 | 0 | ff5622 | 0:15.31 → 1:5.1 | 0.07 | 0.21 | FacingCamera | 0 / 5 | 0 |
| Charm | 11794599322 4x4/OneShot spark | 3 | 0 | ff5622 | 0:1.86 → 1:11.16 | 0.12 | 0.06 | FacingCamera | 0 / 5 | 0 |
| Flare1 | 13711999895 flare | 6 | 0 | ff5622 | 0:21.23±3.54 → 1:21.23±3.54 | 0.11-0.33 | 0 | FacingCamera | 1 / 2 | 0 |
| Charm | 12718516710 2x2/OneShot shock | 1 | 0 | ff5622 | 0:8.43 → 1:21.09 | 0.12 | 0.08 | FacingCamera | 1 / 5 | 0 |
| ember | 15304302923 4x4/OneShot shock | 1 | 0 | ff5622 | 0:0±0.9 → 1:15.37±0.9 | 0.1 | 0 | VelPerpendicular | 1 / 4 | 5.9 |
| Wave3x | 14406786713 shock | 1 | 0 | ffffff | 0:0 → 1:22.57±2.76 | 1-2 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Black Cresents | 17085222506 4x4/OneShot wind | 1 | 0 | ff5622 | 0:0±4.09 → 1:23.53±4.09 | 0.4 | 0 | VelPerpendicular | 1 / 1 | 2 |
| ffff | 13712004045 glow | 4 | 0 | ff5622 | 0:14.27±0.57 → 1:14.27±0.57 | 0.07 | 0 | FacingCamera | 1 / 5 | 0 |
| shockwave | 10553903882 glow | 1 | 0 | ff5622 | 0:0 → 1:29 | 0.14 | 0.01 | FacingCamera | 1 / 100 | 0 |
| ember | 92158933214414 4x4/OneShot shock | 1 | 0 | ff5622 | 0:0±0.9 → 1:15.37±0.9 | 0.1 | 0 | VelPerpendicular | 1 / 25 | 3.14 |

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 | 11037291253 glow | 6 | 0 | 3a3a3a | 0:0 → 1:9.94±1.56 | 0.15-0.75 | -0.41-0.41 | VelPerpendicular | 1 / 0.5 | 0 |
| Wind3 | 14329791140 4x4/OneShot wind | 6 | 0 | ffffff | 0:0±2.62 → 1:13.08±2.62 | 0.55-1.6 | 0.78-3.66 | VelPerpendicular | 1 / 1 | 6 |
| Wind2 | 17214779777 wind | 5 | 0 | 0:9c9c9c 0.4:3f3f3f 1:000000 | 0:0±2.62 → 1:13.08±2.62 | 1.2 | 0.01 | VelPerpendicular | 1 / 1 | 0 |
| Wind1 | 10859315454 wind | 5 | 0 | ffffff | 0:0±2.62 → 1:13.08±2.62 | 0.55-1.5 | 0.78-3.66 | VelPerpendicular | 1 / 1 | 6 |
| x2 | 12444217105 shock | 2 | 0 | 000000 | 0:0.44 → 1:13.31±2.73 | 0.2-0.5 | 0.02 | VelPerpendicular | -0.25 / 1 | 2 |
| 2 | 10859315454 wind | 2 | 0 | ffffff | 0:0.11±0.21 → 1:16.28±4.56 | 0.1-0.8 | 0.01-2.58 | VelPerpendicular | 1 / 1 | 2 |
| 2x | 8904012224 shock | 2 | 0 | 303030 | 0:0 → 1:15.78±6.8 | 0.5 | 0.03 | VelPerpendicular | 1 / 1 | 0 |
| 5xx | 12404181199 shock | 5 | 0 | 707070 | 0:0 → 1:9.3±1.46 | 0.4-1.2 | 0.02-1.29 | VelPerpendicular | 1 / 0.5 | 0 |
| Glow | 6679618752 glow | 1 | 0 | ff5d2c | 0:14.73 1:14.73 | 0.29-0.45 | 0 | FacingCamera | 1 / 5 | 0 |

Raw dump: `structure/Ember_Shock_Blast.txt` (every property).

Back to [[Explosions]]
