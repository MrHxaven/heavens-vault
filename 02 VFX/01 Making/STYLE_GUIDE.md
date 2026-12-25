---
tags: [vfx, library]
---
# VFX style guide

> [!note] Historical sample
> Part F lists gaps in the September sample. Use [[Effects by Type]] and Support and surface studies to check December coverage.

Built on 2026-09-29 from the first study batch: ten effects of the reference place `UNSORTED OS RESOURCES.rbxl`. Five were watched as frozen frames and read. Five were only read.

## How to read this

- **Part A is fact.** Every line is something read from Studio or seen in a saved frame, and carries its basis tag.
- **Part B is proposal.** Every rule is a suggestion drawn from the facts. None was tested by building an effect. **A rule is only as strong as its examples:** read its strength line and its limits before using it.
- Parts C and D are recipes put together from Parts A and B. Part E lists which parameters change together. Part F lists what is not known.

| Tag | Meaning |
|---|---|
| `[WATCHED FX-xxxx <frame file>]` | Seen in that saved frame. Frames are in `frames/FX-xxxx/`. |
| `[READ FX-xxxx]` | Read from properties, attributes or script source in Studio. Not seen. |
| COMPUTED | Worked out from read values. Not measured. |
| INFERRED | A conclusion. Not a fact. |

Limits of every WATCHED fact:

- Frames are stills, frozen at a known effect time. No continuous motion was watched. Where a WATCHED fact speaks of change, it compares stills.
- Frames show colour after the place's Bloom (intensity 0.5, size 50, threshold 2) and ColorCorrection (contrast 0.1). See `ACCESS.md`.
- Sizes taken from frames are pixel estimates.
- The moving frames of FX-0004 use a straight path chosen by Claude, not a path from a game.

FX-0006 to FX-0010 have no playback study. **Their visual result is UNVERIFIED (not watched).** Facts about them are READ facts only.

### The sample

| Id | Effect | Studied type | Evidence | Breakdown |
|---|---|---|---|---|
| FX-0001 | Kaboom One | explosion | watched + read, 40 frames | [breakdowns/FX-0001-kaboom-one.md](breakdowns/FX-0001-kaboom-one.md) |
| FX-0002 | slash | slash with a built-in hit burst | watched + read, 31 frames | [breakdowns/FX-0002-slash.md](breakdowns/FX-0002-slash.md) |
| FX-0003 | SSJR aura or something | body aura, looping | watched + read, 25 frames | [breakdowns/FX-0003-ssjr-aura.md](breakdowns/FX-0003-ssjr-aura.md) |
| FX-0004 | hiken | projectile body with trails, looping | watched + read, 27 frames | [breakdowns/FX-0004-hiken.md](breakdowns/FX-0004-hiken.md) |
| FX-0005 | Power Hit | hit impact | watched + read, 33 frames | [breakdowns/FX-0005-power-hit.md](breakdowns/FX-0005-power-hit.md) |
| FX-0006 | blue beams | character limb aura built from beams, looping | read only | [breakdowns/FX-0006-blue-beams.md](breakdowns/FX-0006-blue-beams.md) |
| FX-0007 | WindBarrage | looping spinning disc with a start burst | read only | [breakdowns/FX-0007-wind-barrage.md](breakdowns/FX-0007-wind-barrage.md) |
| FX-0008 | LilacExplosion | scripted full move: charge-up into a ground burst | read only | [breakdowns/FX-0008-lilac-explosion.md](breakdowns/FX-0008-lilac-explosion.md) |
| FX-0009 | Tornado (the one with 21 emitters) | vortex column, one-shot burst | read only | [breakdowns/FX-0009-tornado.md](breakdowns/FX-0009-tornado.md) |
| FX-0010 | Portal | environmental loop: upright spinning-disc portal | read only | [breakdowns/FX-0010-portal.md](breakdowns/FX-0010-portal.md) |

The searchable record of the same ten effects is `catalog/catalog.jsonl`.

---

## Part A. Observed facts

### A1. Timing

| # | Fact | Basis | Breakdown |
|---|---|---|---|
| A-T01 | All 12 emitters of FX-0001 are Enabled false and carry only an EmitCount attribute (sum 272). EmitDelay and EmitDuration are absent, so every layer fires at t = 0. | `[READ FX-0001]` | [FX-0001] |
| A-T02 | All 11 emitters of FX-0002 are authored Enabled false with an EmitCount attribute (sum 356). 7 have EmitDelay 0, 4 (shockwave, impact, starsmoke, mainimpact) have no EmitDelay, none has EmitDuration. Everything fires at t = 0. | `[READ FX-0002]` | [FX-0002] |
| A-T03 | All 10 emitters of FX-0005 are authored Enabled=false with an EmitCount attribute (54 particles). EmitDelay is 0 on 8 layers and missing on Crescents and Crescents2. No layer has EmitDuration. Lifetimes are 0.125 to 0.4 s. | `[READ FX-0005]` | [FX-0005] |
| A-T04 | FX-0009 has no non-zero delay: 12 emitters carry EmitDelay=0; the other 9 emitters and all 48 beams have no EmitDelay attribute. The beams carry only EmitDuration=1. Lifetimes are 0.1-0.3 (Main swirl body), 0.5-0.7 (Main swirl effect), 0.3-1.6 and 0.3-1.8 (Windsfr, smoke). | `[READ FX-0009]` | [FX-0009] |
| A-T05 | Lengths of the four one-shot bursts: FX-0005 0.40 s, FX-0002 1.2 s, FX-0001 1.45 s, FX-0009 1.8 s (COMPUTED from the longest Lifetime; its beams are on for 1.0 s). | `[READ FX-0005]` `[READ FX-0002]` `[READ FX-0001]` `[READ FX-0009]` | [FX-0005] [FX-0002] [FX-0001] [FX-0009] |
| A-T06 | The layers of FX-0002 run for different lengths: 0.04 s (flash), 0.25 to 0.35 s (white rings, slash), up to 1.2 s (shockwave, spec). | `[READ FX-0002]` | [FX-0002] |
| A-T07 | In FX-0002 pure white spiky ring outlines dominate at 0.05 s and the orange is mostly hidden. By 0.10 to 0.12 s the orange crescent and the hit bar lead. After 0.45 s only dim grey residue and a few red points remain. | `[WATCHED FX-0002 t0.05_top_all.jpg, t0.10_front_all.jpg, t0.12_top_all.jpg, t0.45_front_all.jpg, t1.00_front_all.jpg]` | [FX-0002] |
| A-T08 | The first flash of FX-0002 (mainimpact) has Lifetime 0.04..0.04. It is already gone in a real-time freeze. | `[READ FX-0002]` `[WATCHED FX-0002 t0.03approx_front_all_realtime-overshoot.jpg]` | [FX-0002] |
| A-T09 | FX-0005 has no build-up: the first frame already shows a streak flash of about 5 studs with a white core. | `[WATCHED FX-0005 t0.012_front_all_slow0.2.jpg]` | [FX-0005] |
| A-T10 | In FX-0005 the flash dominates from about 0 to 0.06 s, shards, sparks and crescents at about 0.09 to 0.12 s, a blue afterglow at 0.20 to 0.30 s. The last visible shape is a very faint deep-blue four-point star at 0.30 s. Nothing is visible at 0.38 s. | `[WATCHED FX-0005 t0.06_front_all_slow0.2.jpg, t0.12_front_all_slow0.2.jpg, t0.20_front_all_slow0.2.jpg, t0.30_front_all_slow0.2.jpg, t0.38_front_all_slow0.2.jpg]` | [FX-0005] |
| A-T11 | The Impact layer of FX-0005 is the only one of its 10 layers that starts at full size and full opacity: Size (0, 4.625407, env 1.8241045) to (1, 0, 0), Transparency constant 0, Lifetime 0.125..0.225. 8 of 10 layers start at Size 0 and the 4 soft layers start at Transparency 1. | `[READ FX-0005]` | [FX-0005] |
| A-T12 | The two Flash layers of FX-0001 start at their largest Size: (0: 58.77796) (0.3361856: 4.761599) (1: 0). The pillar and the halo rings are smaller in each later still. | `[READ FX-0001]` `[WATCHED FX-0001 t0.01_front_all.jpg, t0.06_front_all.jpg, t0.10_front_all.jpg]` | [FX-0001] |
| A-T13 | In FX-0001 the pillar and halo rings fill the first 0.10 s, the arcs are strongest from 0.10 to 0.36 s with the last shards at 0.55 s, the smoke is bright at 0.20 s, faint at 0.80 s and gone at 1.10 s, and a ghost of the sigil is left at 1.36 s. | `[WATCHED FX-0001 t0.06_front_all.jpg, t0.10_front_all.jpg, t0.16_front_all.jpg, t0.36_front_all.jpg, t0.55_front_all.jpg, t0.80_front_all.jpg, t1.10_front_all.jpg, t1.36_front_all.jpg]` | [FX-0001] |
| A-T14 | The ground sigil of FX-0001 is complete at 0.01 s and is fading at 1.10 s. Its four decals have Lifetime 1.45..1.45 and Transparency (0: 0) (0.5041856: 0.01893331) (1: 1). | `[WATCHED FX-0001 t0.01_front_all.jpg, t1.10_front_all.jpg]` `[READ FX-0001]` | [FX-0001] |
| A-T15 | Kaboom Two and Three, the siblings of FX-0001, hold the same 12 emitters (sum of EmitCount 272 each) with EmitDelay 0.15 and 0.3 on every emitter. | `[READ FX-0001]` | [FX-0001] |
| A-T16 | FX-0008 is timed by its LocalScript. The release is at t = 2.25 s: task.delay(1.25) followed by task.wait(1). Lines 163 to 306 run with no yield, so every release layer starts in the same frame. The script ends at 5.0 s (L311). | `[READ FX-0008]` | [FX-0008] |
| A-T17 | During the charge of FX-0008, 96 clones of the 'trail' part are spawned one per task.wait(0.01) from t = 0.45 s. Each flies along a 3-point bezier into the Right Arm in 0.25 s (Linear, LookAt true) and is destroyed 0.5 s after spawn. | `[READ FX-0008]` | [FX-0008] |
| A-T18 | Eight emitters of FX-0008 (E1, E10, E12, E13, E16, E17, E18, E19) are played by setting Enabled true for 0.3 s (2.25 to 2.55 s). | `[READ FX-0008]` | [FX-0008] |
| A-T19 | Four effects are continuous loops as authored, with no authored start or end: FX-0003 (36 of 36 emitters Enabled = true with a Rate), FX-0004 (live emitters Enabled with Rate 15 to 250), FX-0006 (all 36 emitters, 83 beams and 6 lights Enabled=true), FX-0010 (all 18 emitters Enabled = true). | `[READ FX-0003]` `[READ FX-0004]` `[READ FX-0006]` `[READ FX-0010]` | [FX-0003] [FX-0004] [FX-0006] [FX-0010] |
| A-T20 | Particle lifetimes in the loops: FX-0003 0.7 to 1 s (front layer 0.8 to 1.1 s); FX-0004 0.35 to 0.85 s with trail Lifetime 0.45; FX-0010 hard discs 1.001 to 1.001 and Stars 3.5 to 3.6. | `[READ FX-0003]` `[READ FX-0004]` `[READ FX-0010]` | [FX-0003] [FX-0004] [FX-0010] |
| A-T21 | FX-0003, 0.25 s after switch-on, shows a dim aura around the upper body, mostly dark red. At 3.0 s the cloud is dense. | `[WATCHED FX-0003 loop-switchon0.25_front-d8_all.jpg, loop-warm3.0_front-d11_all.jpg]` | [FX-0003] |
| A-T22 | FX-0004 after switch-on: at 0.42 s the ball is hidden under a yellow flame mass; at 0.80 s the steady look is reached. | `[WATCHED FX-0004 t0.42_nowarmup_front_d22_all.jpg, t0.80_nowarmup_front_d22_all.jpg]` | [FX-0004] |
| A-T23 | FX-0003 played as a burst (Emit 1 per emitter, 36 particles) is thin and patchy, strongest at 0.33 s, nearly gone at 0.75 s, gone at 1.00 s. | `[WATCHED FX-0003 t0.33_front_all_burst.jpg, t0.75_front_all_burst.jpg, t1.00_front_all_burst.jpg]` | [FX-0003] |
| A-T24 | FX-0007 mixes a loop and a start burst: 5 of 8 emitters have no attributes and are authored Enabled. Wind (EmitCount 5, EmitDelay 0, EmitDuration 0), bigring (EmitCount 10, EmitDelay 0) and shackwave (EmitCount 20, EmitDelay 0) are also authored Enabled true with Rate 15. | `[READ FX-0007]` | [FX-0007] |
| A-T25 | Three discs of FX-0010 (CircleCenter2, CircleSmokeMain, CircleSmokeMain2) have Rotation 0 to 0, RotSpeed 360, Lifetime 1.001 to 1.001, constant Transparency 0, and Rate 3, 2 and 2. Disc TimeScale values are 1 (CircleCenter, CircleCenter2, CenterCircleOutside2Black), 0.7 (CircleCenter3) and 0.5 (CircleSmokeMain, CircleSmokeMain2). | `[READ FX-0010]` | [FX-0010] |
| A-T26 | In FX-0006 the emitters carry EmitDelay on 32 of 36 (values 0, 0.05, 0.08) and EmitDuration 3 on 5 (Embers3 and Smoke2 x4). | `[READ FX-0006]` | [FX-0006] |

### A2. Layering

| # | Fact | Basis | Breakdown |
|---|---|---|---|
| A-L01 | The white core of FX-0001 comes from the Smoke layer (35 particles, LightEmission 1, Brightness 1): solo Smoke at 0.20 s is a white-blue glow cloud about 28 studs wide. At 0.50 s the same layer is dim wisps. | `[WATCHED FX-0001 t0.20_front_solo-Smoke.jpg, t0.50_front_solo-Smoke.jpg]` `[READ FX-0001]` | [FX-0001] |
| A-L02 | The three shockwave layers of FX-0001 share one Size curve (2.084 to 19.69216, envelope 1.554955), Lifetime 0..0.65 and SpreadAngle 15,-15. They differ in texture, LightEmission (1, 0, 0) and Brightness (2, 15, 15). Shockwave #10 renders as dark slate rings. | `[READ FX-0001]` `[WATCHED FX-0001 t0.25_high_solo-Shockwave2_dark-backdrop.jpg, t0.25_high_solo-Shockwave-all3.jpg]` | [FX-0001] |
| A-L03 | The ground sigil of FX-0001 is four single particles: Ash #1 Size 17, Crack #2 Size 15, Runic #3 Size 12, Crack #12 Size 20, all VelocityPerpendicular with Speed 0.01..0.01. | `[READ FX-0001]` | [FX-0001] |
| A-L04 | Crack #12 of FX-0001 is a mostly dark painted crater with black cracks. Crack #2 has LightEmission 1 and Crack #12 has LightEmission 0. | `[WATCHED FX-0001 t0.30_top_solo-Crack2-broken-ground_light-backdrop.jpg]` `[READ FX-0001]` | [FX-0001] |
| A-L05 | On a mid-grey backdrop the dark layers of FX-0001 carry the read. On a near-black backdrop the glows carry it. | `[WATCHED FX-0001 t0.25_high_all_light-backdrop.jpg, t0.13_frontclose24_all_backdrop52.jpg]` | [FX-0001] |
| A-L06 | FX-0002 has 11 layers: 7 flat layers on the root attachment and 4 moving spark layers (spec, hitglow, shardspec, hitspec) on the attachment "hit", which is nested at Position (0,0,-13.5). 9 of the 11 layers are impact support. | `[READ FX-0002]` | [FX-0002] |
| A-L07 | slashdecor of FX-0002 renders as a near-black rough brush-stroke crescent on the same circle as the orange crescent. It is visible on the light backdrop and invisible on the dark stage. It is built with Brightness 0, LightEmission 0, Transparency 0.5375 to 1, ZOffset 1, Size 15, and shares Lifetime 0.35 and flipbook mode with mainslash. | `[WATCHED FX-0002 t0.15_top_solo-slashdecor_lightbackdrop.jpg]` `[READ FX-0002]` | [FX-0002] |
| A-L08 | In FX-0002, shockwave and wind start at Transparency 0.8, starsmoke and mainimpact at 0.96875. Only mainslash, impact and the hit layers start opaque. | `[READ FX-0002]` | [FX-0002] |
| A-L09 | From the top view of FX-0002 at 0.12 s the circle of rings, the crescent and the hit bar are easy to tell apart. | `[WATCHED FX-0002 t0.12_top_all.jpg]` | [FX-0002] |
| A-L10 | FX-0003 is one 6-emitter set on each of 6 hosts. ZOffset values are -1.75 (dark red 56,0,12), -1.7250000238418579 (pink 188,31,125), -1.7000000476837158 (violet 207,15,241) and 2 (violet front layer, Rate 0.69999998807907104). Sizes are 1.75 to 2, 1.2 to 1.6 and 0.9 to 1 from the back tone to the front tone. | `[READ FX-0003]` | [FX-0003] |
| A-L11 | In the steady loop of FX-0003 a dense hot-magenta cloud surrounds the body from above the head to about the knees, and the dummy in front of it is not covered. From behind, the cloud is again on the far side of the body and the purple threads are on the near side. | `[WATCHED FX-0003 loop-warm3.0_front-d11_all.jpg, loop-warm3.4_front-d8_all.jpg, loop-warm3.0_back-d8_all.jpg]` | [FX-0003] |
| A-L12 | On a mid-grey backdrop the aura of FX-0003 has a dark maroon to near-black wispy rim. The rim is not visible on the dark backdrop. | `[WATCHED FX-0003 loop-warm3.0_front-d8_all_LIGHT-backdrop.jpg, loop-warm3.3_front-d8_solo-B+F_maroon_LIGHT-backdrop.jpg, loop-warm3.0_front-d11_all.jpg]` | [FX-0003] |
| A-L13 | The front layer of FX-0003 is intermittent: of three solo frames one was empty, one had tiny flecks, one had clear thin curly threads. | `[WATCHED FX-0003 loop-warm3.0_front-d8_solo-D_PurpleFront_EMPTY-MOMENT.jpg, loop-warm3.45_front-d8_solo-D_PurpleFront_faint.jpg, loop-warm4.2_front-d8_solo-D_PurpleFront_tex138188219279457.jpg]` | [FX-0003] |
| A-L14 | The host of FX-0004 is itself a visible layer: a Ball Part, Size 5,5,5, Neon, Color 255,98,46, Transparency 0. The main flame layer fireflipbook1 has ZOffset 3. At 0.03 s after switch-on only the ball shows. | `[READ FX-0004]` `[WATCHED FX-0004 t0.03_nowarmup_front_d40_all.jpg]` | [FX-0004] |
| A-L15 | glow and radiance of FX-0004 are the same build at two scales: 11-keypoint Size curves ending at 11 and 20 (envelope 2), Transparency 0.245902 to 1 and 0.863388 to 1. | `[READ FX-0004]` | [FX-0004] |
| A-L16 | The tail of FX-0004 is two trails with Lifetime 0.45 and Color 255,72,0. inner spans attachments at 0,6,0 and 0,-6,0 with Transparency flat 0 and WidthScale 0.74375 to 0. outer spans 0,8,0 and 0,-8,0 with Transparency 0.612022 to 1 and WidthScale 1 to 0.24375. | `[READ FX-0004]` `[WATCHED FX-0004 steady_moving-x60_slowmo0.1_front-follow_d32_solo-inner_ball-hidden.jpg, steady_moving-x60_slowmo0.1_front-follow_d32_solo-outer_ball-hidden.jpg]` | [FX-0004] |
| A-L17 | FX-0005 contains the same 6 textures as its sibling Normal Hit (EmitCounts 10, 10, 5, 5, 1, 5) with Squares and Squares2 raised to 15, plus 4 extra layers: Star, BackGround, Glow 6679618752 and the Grid4x4 flipbook Crescents 14117827133. The longest Lifetime.Max is still 0.4. | `[READ FX-0005]` | [FX-0005] |
| A-L18 | In FX-0006 every AT0 attachment holds exactly 5 beams named Beam01. Each of the 4 limbs carries 4 sides x 5 stacked textures = 20 ribbons. Layers A, B, C and E have LightEmission 0, LightInfluence 0 and Brightness 10, 8, 6 and 8. Layer D has LightEmission 1 and Brightness 20. | `[READ FX-0006]` | [FX-0006] |
| A-L19 | Wind, Wind1 and Wind2 of FX-0006 form a column 8.731711 studs long with Width0 5, Width1 10, FaceCamera true, LightEmission 1, Brightness 0.10000000149011612 and ZOffset -2. | `[READ FX-0006]` | [FX-0006] |
| A-L20 | Each spoke of FX-0007 carries two stacked beams: 'Orange' (Width0 0.5, Brightness 5, TextureSpeed 0) and 'Bright Thing' (Width0 0.3, Brightness 15, TextureSpeed 10), both tapering to Width1 0. | `[READ FX-0007]` | [FX-0007] |
| A-L21 | Crescent and fastoutline of FX-0007 have identical settings (Rate 5, Lifetime 0.7, RotSpeed 1400..2000, the same Size sequence 0.72738 to 0.99188, ZOffset 1) except the texture and the starting Transparency (0.5 against 0). | `[READ FX-0007]` | [FX-0007] |
| A-L22 | bigring and shackwave of FX-0007 are additive (LightEmission 1) with Brightness 0.1 and 0.065, starting Transparency 0.8125 and 0.575, and EmitCount 10 and 20. They grow from Size 0 to 10.9094 and 5.41176 in Lifetime 0.25-0.35. | `[READ FX-0007]` | [FX-0007] |
| A-L23 | The three ground sprites of FX-0008 share one 10-keypoint Size curve (0 to 25.4214) and Lifetime 0.35, stacked by ZOffset: a3 black (0,0,0) LightEmission 0 at ZOffset 0, a2 coloured Brightness 15 at ZOffset 1, a1 additive with Transparency 0.74375 to 0.75625 at ZOffset 2.33816. | `[READ FX-0008]` | [FX-0008] |
| A-L24 | All 10 wind emitters of FX-0008 share one Transparency sequence [0:1, 0.0299625:0.8375 env 0.03125, 1:1] and are emitted with Emit(25) each. wind7 is wind6 x 1.6935 in both Size and Speed. | `[READ FX-0008]` | [FX-0008] |
| A-L25 | Every arc of FX-0009 carries three beams: Beam2, Beam3 and Beam5, with TextureSpeed 4 / 5 / 5, ZOffset 0.002 / 0 / 0.001 and constant Transparency 0.7 / 0.9 / 0.8. On the top ring their widths are 29 / 40 / 25. | `[READ FX-0009]` | [FX-0009] |
| A-L26 | ZOffset order of FX-0010, back to front: -4 CenterCircleOutside2Black, -3 Smoke, -1 CircleCenter3, 0 CircleCenter2 and the spark and speck layers, 0.15 CircleSmokeMain2, 1 Spark2, 1.001 CircleSmokeMain and CircleCenter, 2 Stars, EffectSpecs1/2/3 and Eletric. | `[READ FX-0010]` | [FX-0010] |
| A-L27 | Brightness in FX-0010 is 100 on CircleCenter3 (Size 12.8251), 50 on CircleCenter (Size 8.42792), 25 on EffectSpecs1 and EffectSpecs2, 0.25 on CircleSmokeMain and CircleSmokeMain2, and 0.5 on Smoke (Size 18.3216). | `[READ FX-0010]` | [FX-0010] |

### A3. Shape

| # | Fact | Basis | Breakdown |
|---|---|---|---|
| A-S01 | Flash #6 of FX-0001 (texture 15133362227) renders as a vertical tapered light pillar, not a round flash. Its Size starts at 58.77796 and its Squash ramps 0 to 16.99205. | `[WATCHED FX-0001 t0.06_front_solo-Flash1-pillar.jpg]` `[READ FX-0001]` | [FX-0001] |
| A-S02 | Flash #7 of FX-0001 (texture 14858234881, EmitCount 2, Transparency 1 to 0) renders as two large dim halo rings, about 50 and 55 studs wide at 0.06 s and about 27 studs at 0.10 s. | `[WATCHED FX-0001 t0.06_front_solo-Flash2-halo-rings.jpg, t0.10_front_all.jpg]` `[READ FX-0001]` | [FX-0001] |
| A-S03 | At 0.16 s FX-0001 is a round burst of arcs from a blown-out white core. At 0.25 s a ground shockwave ring shows. | `[WATCHED FX-0001 t0.16_front_all.jpg, t0.16_front_all_floating12.5_backdrop52.jpg, t0.25_front_all.jpg]` | [FX-0001] |
| A-S04 | The shockwave rings of FX-0001 appear as a stack of rings at mixed sizes and tilts. | `[WATCHED FX-0001 t0.25_high_solo-Shockwave-all3.jpg]` | [FX-0001] |
| A-S05 | Ash of FX-0001 shows as a black star-shaped scorch about 29 studs wide on a light backdrop. | `[WATCHED FX-0001 t0.30_top_solo-Ash_light-backdrop.jpg]` | [FX-0001] |
| A-S06 | From high and top views of FX-0001 the core glow and most arcs are not visible inside the ring footprint. The footprint itself reads clearly. Cause not verified. | `[WATCHED FX-0001 t0.10_high_all.jpg, t0.20_high_all.jpg, t0.25_top_all.jpg]` | [FX-0001] |
| A-S07 | The orange crescent of FX-0002 is on the right side at 0.05 s, covers the right and bottom (about 150 degrees, thickest at the bottom) at 0.15 s, and is on the left and lower-left at 0.28 s. | `[WATCHED FX-0002 t0.05_top_solo-mainslash.jpg, t0.15_top_solo-mainslash.jpg, t0.28_top_solo-mainslash.jpg]` | [FX-0002] |
| A-S08 | FX-0002 is flat: from the side the slash is a thin orange line and the rings lie in tilted near-horizontal planes. | `[WATCHED FX-0002 t0.12_side_all.jpg]` | [FX-0002] |
| A-S09 | hitglow and hitspec of FX-0002 show as a straight bar with pointed or forked tips. The bar sits at the bottom of the top view, on the crescent's circle. | `[WATCHED FX-0002 t0.06_high_solo-hitglow.jpg, t0.10_high_solo-hitspec.jpg, t0.12_top_all.jpg]` | [FX-0002] |
| A-S10 | The first flash of FX-0002 shows as a very large soft pale ray burst with no hard edge. | `[WATCHED FX-0002 t0.015_front_solo-mainimpact.jpg, t0.02_front_all.jpg]` | [FX-0002] |
| A-S11 | The white rings of FX-0002 are smaller at 0.05 s than the grey rings at 0.25 s. | `[WATCHED FX-0002 t0.05_top_all.jpg, t0.25_top_all.jpg]` | [FX-0002] |
| A-S12 | fireflipbook1 of FX-0004 looks like a dense clump of small curled flame licks, yellow in the middle and orange at the edge, about 9 to 10 studs across. | `[WATCHED FX-0004 steady_warm2_front_d22_solo-fireflipbook1_ball-hidden.jpg]` | [FX-0004] |
| A-S13 | shards of FX-0004 shows about 15 thin needle streaks pointing outward, out to about 10 studs. | `[WATCHED FX-0004 steady_warm2_front_d22_solo-shards_ball-hidden.jpg]` | [FX-0004] |
| A-S14 | The halo of FX-0004 looks the same from the front, high and side views. | `[WATCHED FX-0004 steady_warm2_front_d22_solo-glow_ball-hidden.jpg, steady_t0.20_warm3_high_d30_all.jpg, steady_t0.00_warm3_side_d22_all_sky-behind-upper-half.jpg]` | [FX-0004] |
| A-S15 | Moved at 60 studs/s, FX-0004 keeps its body intact and shows a tapered tail about 27 studs long that ends in a needle point. At 25 studs/s the tail is about 11 studs. | `[WATCHED FX-0004 steady_moving-x60_slowmo0.1_front-follow_d32_all_trails.jpg, steady_moving-x25_slowmo0.1_front-follow_d24_all_trails.jpg]` | [FX-0004] |
| A-S16 | A straight vertical seam is visible through the ball centre of FX-0004 where both trails begin, clearer at low speed and on the lighter backdrop. The trail attachments sit on the plane through the ball centre (X and Z are 0). | `[WATCHED FX-0004 steady_moving-x25_slowmo0.1_front-follow_d24_all_trails.jpg, steady_moving-x60_slowmo0.1_front-follow_d32_all_trails_LIGHT-backdrop150.jpg]` `[READ FX-0004]` | [FX-0004] |
| A-S17 | At 0.12 s FX-0005 is white leaf-shaped shards crossing at the core, a tilted blue ring about 5 studs wide, and small squares and dots. It reads the same from the high view. | `[WATCHED FX-0005 t0.12_front_all_slow0.2.jpg, t0.12_high_all_slow0.2.jpg]` | [FX-0005] |
| A-S18 | Layer names of FX-0005 do not describe the shapes: BackGround is two thin dim concentric ring outlines, Crescents2 is thin full ring outlines, Lines is leaf-shaped shards 1 to 1.5 studs long, Squares2 shows round dots. | `[WATCHED FX-0005 t0.09_front_solo-BackGround_slow0.2.jpg, t0.08_front_solo-Crescents2_slow0.2.jpg, t0.10_front_solo-Lines_slow0.2.jpg, t0.10_front_solo-Squares2_slow0.2.jpg]` | [FX-0005] |
| A-S19 | In FX-0006, 80 of 83 beams have both endpoints on the same limb, with lengths 3.999966 to 3.999969 studs on a limb 2 studs tall. Layer A Transparency is 1 at 0 and 1 from 0.6319328 onward. All 80 have FaceCamera false. The 4 AT0/AT1 pairs per limb sit at +X, -X, +Z, -Z. | `[READ FX-0006]` | [FX-0006] |
| A-S20 | FX-0007 has 8 rim attachments, one every 45 degrees, at radius 1.6048 studs in one horizontal plane, with 16 beams from the centre to the rim. Both beam sets are fully transparent at the hub (up to 0.08479 on 'Orange', 0.28554 on 'Bright Thing'), fully opaque at 0.44264 and fully transparent at the rim. | `[READ FX-0007]` | [FX-0007] |
| A-S21 | FX-0007 has 8 trails between each rim attachment and an inner attachment at radius 1.4174 (gap 0.1875 studs). 4 on the cardinal points are Enabled, 4 on the diagonals are disabled. Lifetime 0.3, no texture. | `[READ FX-0007]` | [FX-0007] |
| A-S22 | In FX-0008, 120 Eruption:Cone clones are placed on a circle of radius 19.5 around the HumanoidRootPart at absolute world Y = -3, tilted at random -50..50 degrees on X and Z. Hosts are 40 studs, CircularTrail attachments are at 20 and 23, and the Lilac mesh ends at 40 studs wide. | `[READ FX-0008]` | [FX-0008] |
| A-S23 | In FX-0009, 48 curved beams link 16 attachments into 4 closed rings of 4 quarter arcs, stacked on one vertical axis at local heights about 1.8 / 7.5 / 15.3 / 26.0 with radii 8.4 / 11.65 / 16.15 / 11.65. Beam widths grow with height (4, 11, 11, 25-40). All have FaceCamera false and Segments 100. | `[READ FX-0009]` | [FX-0009] |
| A-S24 | The Windsfr size sequence of FX-0009 runs 0:0, 0.1:10.5539, 0.3:25.9346, 0.5:35.7525, 1:50 with envelope 20 on every keypoint. The ground version runs 0 to 150. | `[READ FX-0009]` | [FX-0009] |
| A-S25 | The host of FX-0010 is one thin plate with Transparency 1, 17.0416 x 0.183826 x 16.4985, standing upright (UpVector (0,0,1)). Every emitter uses EmissionDirection Top. Six flat discs on one centre attachment have sizes 18.3216, 14.6573, 14.6573, 12.8251, 9.52721 and 8.42792. | `[READ FX-0010]` | [FX-0010] |
| A-S26 | A ParticleEmitter's Size is half the width it draws: a flat (VelocityPerpendicular) particle of Size 4 with the Leaf Circle texture (12402912430, which fills its square to the edge) is as wide as an 8-stud bar, its rim just inside a 4-stud marker ring. So a layer meant to end on a circle of radius r needs Size r. The unit kit's floor layers were first sized as full widths and drew twice the hit circle (fixed 2026-10-03). This may also explain the open points below about FX-0004's glow and FX-0005's streaks looking bigger than their Size (not checked). | `[WATCHED frames/a-unit/diag_particle-size-test_flat-Size4_top22_r4red_r2cyan_bar8.jpg]` `[WATCHED frames/a-unit/review/cast1_top52_markers_1of3_time-unknown.jpg, review-fix/fixed_ult_t0.40_top52_markers_frozen.jpg]` | — |
| A-S27 | A particle already emitted follows its emitter's current `Transparency`: setting the emitter's Transparency to 0.8 made a live 60-second particle faint (seen 0.5 s later), with no new emit. So a group stopped early can fade its live particles out over a few frames (step the emitters' Transparency toward 1, then clear) instead of being cut in one frame. Used by the unit client's `fadeOutGroup` (2026-10-03). | `[WATCHED frames/a-unit/polish/diag_fade-test_A_live-particle_emitter-transparency0.jpg, diag_fade-test_B_same-particle_emitter-transparency0.8.jpg]` | — |
| A-S28 | Particles centred inside an opaque part are hidden by it: a hit burst at a 0.457-scale target's root (inside the torso) showed only a sliver of its flash, and loop particles rising from the feet travel up inside the legs. A ZOffset of about 0.7-1.3 draws them in front of the body. Used by the unit kit (2026-10-05). | `[WATCHED frames/a unit/a-unit.05_*_v1-hidden-in-body.jpg, diag_desperation_embers_rate10_close6_grey.jpg; fixed: a-unit.04_*.jpg]` | — |
| A-S29 | Brightness above 1 on a dark saturated colour clips: burgundy 9B2240 at Brightness 2.5-3 drew pink. At Brightness about 1.3 with LightEmission 0-0.2 it stays burgundy-red. (A limit on R-17 for dark hues.) | `[WATCHED frames/a unit/ult_boom+Bankrupt_t0.7_*_v1-pink.jpg vs ult_boom+Bankrupt_t0.7_*.jpg]` | — |
| A-S30 | ZV Glitter (16511093402) draws as pin-prick dust even at Size 0.4 from 6 studs, so it does not read at tower-defense camera distances; Unique Star Shine (79356349931220) does. | `[WATCHED frames/a unit/diag_glitter_frost_size0.4_close6_grey.jpg]` | — |
| A-S31 | Ring textures do not all fill their square: the owner gold ring (75148678260461) draws its ring at about 0.86 x Size, ZV Rotating Shimmer Ripple (12656891465, OneShot) at about 0.43 x Size, ZV BeamFaded (5320396458) fills about 45% of a beam's width. Measure against a marker ring before using A-S26's Size = radius. | `[WATCHED frames/a unit/ult_boom+HighRoller_t0.4_*.jpg, reveal_TableRing_*_v1-size12.jpg, celebrity_*_v1-narrow.jpg]` | — |
| A-S32 | A MeshPart from Studio's Import 3D can carry a PivotOffset (the unit cards: 90 degrees about X). PivotTo then turns the mesh by that offset (a flat card flew on its edge); set PivotOffset to identity when the part's own CFrame is the wanted pose. | `[WATCHED frames/a unit/ult_card_*_v1-pivot-upright.jpg; fixed: ult_card_x0.6_orbit-r6-40sps_moving_top20_grass.jpg]` | — |

### A4. Colour and light

| # | Fact | Basis | Breakdown |
|---|---|---|---|
| A-C01 | No layer of FX-0001 uses negative LightEmission. Ash is black through Brightness 0 at LightEmission 0, with Color 124,152,255. Six layers have LightEmission 1 (#2, #3, #6, #7, #8, #9). | `[READ FX-0001]` `[WATCHED FX-0001 t0.30_top_solo-Ash_light-backdrop.jpg]` | [FX-0001] |
| A-C02 | The authored colours of FX-0001 are 143,225,255 / 75,132,255 / 120,161,255 / 111,145,255 / 124,152,255, one constant colour per layer. | `[READ FX-0001]` | [FX-0001] |
| A-C03 | The lit layers of FX-0002 are 255,65,1 / 255,43,5 / 255,69,12 / 255,40,2. The support layers are 255,255,255. On the light backdrop the orange and the black stay readable and the grey layers become weak. | `[READ FX-0002]` `[WATCHED FX-0002 t0.15_top_all_lightbackdrop.jpg]` | [FX-0002] |
| A-C04 | All 36 emitters of FX-0003 have LightEmission 0, LightInfluence 0, constant Size and constant Color. Only 3 colours exist: 56,0,12 / 188,31,125 / 207,15,241, with Brightness 10 / 6 / 2.5. | `[READ FX-0003]` | [FX-0003] |
| A-C05 | The colour 56,0,12 at Brightness 10 in FX-0003 shows as dull deep red on the dark backdrop and as dark maroon to near-black on the light backdrop. | `[WATCHED FX-0003 loop-warm3.3_front-d8_solo-B+F_maroon_LIGHT-backdrop.jpg, loop-warm3.0_front-d8_solo-B_MaroonMid_tex81382144347269.jpg]` | [FX-0003] |
| A-C06 | Every colour keypoint of the 6 emitters and 2 trails of FX-0004 has R 255, B 0 and G between 8 and 93. No yellow or white is authored. LightEmission is 0.45 to 0.7 and Brightness 4.375 to 10. On screen the core is saturated yellow and does not go white. | `[READ FX-0004]` `[WATCHED FX-0004 steady_t0.00_warm3_front_d22_all.jpg]` | [FX-0004] |
| A-C07 | Against bright sky the halo of FX-0004 washes to a pale pink-orange haze while the core stays solid. | `[WATCHED FX-0004 steady_t0.00_warm3_side_d22_all_sky-behind-upper-half.jpg]` | [FX-0004] |
| A-C08 | Every layer of FX-0005 has a constant blue colour (two identical keys), from 53,96,253 (BackGround) to 129,142,255 (Lines). LightInfluence is 0 on all. Only Impact and Glow (6679618752) have LightEmission 1. The other 8 have LightEmission 0 with Brightness 4 to 10. | `[READ FX-0005]` | [FX-0005] |
| A-C09 | In FX-0005 the shards and sparks appear white and the crescents appear saturated blue, although no layer has a white colour. The effect still separates on the grey backdrop. | `[WATCHED FX-0005 t0.10_front_solo-Lines_slow0.2.jpg, t0.08_front_solo-Crescents_slow0.2.jpg, t0.12_front_all_slow0.2_light-backdrop.jpg]` | [FX-0005] |
| A-C10 | Every colour sequence of FX-0006 is a single constant colour: blue (41,80,255) on 64 ribbons, violet (130,67,255) on 16 ribbons, column (89,161,255), white (255,255,255) on Exploding and Particles. All 36 emitters have LightEmission 1. 6 PointLights (47,113,255) are children of body parts. | `[READ FX-0006]` | [FX-0006] |
| A-C11 | Every Color keypoint of FX-0007 is white (255,255,255), except grey (108,108,108) on Wind and (93,93,93) to (255,255,255) on the 'Orange' beams. Beams and dots have LightEmission 0. | `[READ FX-0007]` | [FX-0007] |
| A-C12 | Two emitters of FX-0008 use negative LightEmission with Brightness 50: e5 at -50 and Emit at -15, both on texture rbxassetid://16009841559. Colour sequences run from birth to death, for example (92,122,255) to (255,114,114). | `[READ FX-0008]` | [FX-0008] |
| A-C13 | Every emitter Color sequence of FX-0009 is constant and grey or white: 76,76,76 (Main swirl), 111,111,111 (pole Windsfr), 108,108,108 and 255,255,255 (ground Windsfr), 181,181,181 (smoke). All emitters have LightEmission 1 except smoke1 (0.5). The beams have LightEmission 0 and Color 255,255,255. smoke2's Transparency never goes below 0.981. | `[READ FX-0009]` | [FX-0009] |
| A-C14 | In FX-0010 every colour keypoint has blue at 255. Spark1 has LightEmission -10 and Spark2 has LightEmission -5. CenterCircleOutside2Black has LightEmission 0 and Color (8,0,255). LightInfluence is 0 on all 18. | `[READ FX-0010]` | [FX-0010] |
| A-C15 | The sample holds 0 sounds in all ten effects. Lights exist only in FX-0006 (6 PointLights). | `[READ FX-0001]` to `[READ FX-0010]` | all ten |

### A5. Texture

| # | Fact | Basis | Breakdown |
|---|---|---|---|
| A-X01 | Every effect of the sample uses flipbook layers. FX-0001: 3 Grid4x4 of 12 textures. FX-0002: Grid4x4 on mainslash, slashdecor and impact. FX-0003: Grid4x4 OneShot on all 36. FX-0004: 1 (fireflipbook1). FX-0005: 1 (Crescents). FX-0006: 21 of 36 emitters (2x2 and 4x4, OneShot). FX-0007: 2 (Slash, Wind). FX-0008: 9 (eight 4x4, one 8x8, all OneShot). FX-0009: Grid4x4 and Grid8x8 layers. FX-0010: 6 (one Grid8x8, four Grid4x4, one Grid2x2). | `[READ FX-0001]` to `[READ FX-0010]` | all ten |
| A-X02 | mainslash of FX-0002 is one particle that plays a Grid4x4 OneShot flipbook over Lifetime 0.35..0.35, texture rbxassetid://17203346735. | `[READ FX-0002]` | [FX-0002] |
| A-X03 | FX-0003 uses 5 flipbook sheets. Sheet 81382144347269 is used in two tones: dark red (family B) and pink (family E). | `[READ FX-0003]` `[WATCHED FX-0003 loop-warm3.0_front-d8_solo-B_MaroonMid_tex81382144347269.jpg, loop-warm3.0_front-d8_solo-E_Pink_tex81382144347269.jpg]` | [FX-0003] |
| A-X04 | The cloud of FX-0003 is soft and grainy with a ragged edge. The three tones are ordered but not hard-stepped. | `[WATCHED FX-0003 loop-warm3.0_front-d8_all_LIGHT-backdrop.jpg]` | [FX-0003] |
| A-X05 | The white rings of FX-0002 are hand-drawn outlines with sharp spikes. | `[WATCHED FX-0002 t0.05_top_all.jpg]` | [FX-0002] |
| A-X06 | Texture rbxassetid://14674845469 is used in two effects: shockwave of FX-0002 and shackwave of FX-0007. Texture rbxassetid://17006200673 is used in two effects: Wind of FX-0007 and Windsfr of FX-0009. | `[READ FX-0002]` `[READ FX-0007]` `[READ FX-0009]` | [FX-0002] [FX-0007] [FX-0009] |
| A-X07 | No texture of FX-0006, FX-0007, FX-0008, FX-0009 or FX-0010 was seen. Catalogue names exist for some ids and are hints only. | `[READ FX-0006]` to `[READ FX-0010]` | [FX-0006] [FX-0007] [FX-0008] [FX-0009] [FX-0010] |
| A-X08 | Emitter a2 of FX-0008 uses FlipbookLayout Grid4x4 on rbxassetid://13782885260, while `zonito_catalogue.tsv` lists that id with grid 1. Unresolved. | `[READ FX-0008]` | [FX-0008] |

### A6. Motion

| # | Fact | Basis | Breakdown |
|---|---|---|---|
| A-M01 | Flat layers are pinned with Orientation VelocityPerpendicular and a very small Speed that is never 0: FX-0001 seven layers at Speed 0.01; FX-0002 seven layers at 0.001 with EmissionDirection Top; FX-0007 six layers at 0.00066125 to 0.01; FX-0008 a3 and a2 at 0.00194872, a1 at 0.00493906; FX-0009 twelve pole layers at 0.0971944 / 0.000394685 / 0.000414419; FX-0010 six discs at 0.000147614 to 0.0140103. | `[READ FX-0001]` `[READ FX-0002]` `[READ FX-0007]` `[READ FX-0008]` `[READ FX-0009]` `[READ FX-0010]` | [FX-0001] [FX-0002] [FX-0007] [FX-0008] [FX-0009] [FX-0010] |
| A-M02 | The same pinned build with a full spread puts sprites in random planes: glow and radiance of FX-0004 (Speed 0.001, SpreadAngle 360,-360); Impact, Crescents and Crescents2 of FX-0005 (Speed 0.001 or 0.1, SpreadAngle 360); mainimpact of FX-0002 (SpreadAngle (360,360)). | `[READ FX-0004]` `[READ FX-0005]` `[READ FX-0002]` | [FX-0004] [FX-0005] [FX-0002] |
| A-M03 | The crescents of FX-0005 sit at random tilts. | `[WATCHED FX-0005 t0.08_front_solo-Crescents_slow0.2.jpg]` | [FX-0005] |
| A-M04 | Moving layers pair a high Speed with a high Drag. FX-0001: Lightning Speed up to 110 with Drag 10, Smoke up to 65 with Drag 3.65. FX-0002: hitglow and hitspec Speed 0..125 with Drag 6. FX-0004: shards 55 to 75 with Drag 10, orba 35 to 55 with Drag 8. FX-0005: Squares 25..45 and Squares2 25..50 with Drag 20, Lines 10..35 with Drag 15. FX-0006: sparks 20 to 25 against Drag 20. FX-0009: smoke Speed 100 with Drag 8. FX-0010: Spcs1 and Spcs2 18.3216 to 54.9647 with Drag 5. | `[READ FX-0001]` `[READ FX-0002]` `[READ FX-0004]` `[READ FX-0005]` `[READ FX-0006]` `[READ FX-0009]` `[READ FX-0010]` | [FX-0001] [FX-0002] [FX-0004] [FX-0005] [FX-0006] [FX-0009] [FX-0010] |
| A-M05 | The spark cloud of FX-0005 is about 4 studs across at 0.10 s and about 6 studs at 0.20 s. | `[WATCHED FX-0005 t0.10_front_solo-Squares+Squares2_slow0.2.jpg, t0.20_front_all_slow0.2.jpg]` | [FX-0005] |
| A-M06 | The arcs of FX-0001 are about 22 studs wide at 0.16 s and about 35 at 0.36 s. | `[WATCHED FX-0001 t0.16_front_all.jpg, t0.36_front_all.jpg]` | [FX-0001] |
| A-M07 | Acceleration is 0,0,0 on every layer of FX-0001 and no layer of FX-0002 has Acceleration. FX-0005 has Acceleration 0,-20,0 on Squares and Squares2. FX-0010 has world-space Acceleration (0, 54.9647, 0) on Spcs1, Spcs2 and Spcs3. | `[READ FX-0001]` `[READ FX-0002]` `[READ FX-0005]` `[READ FX-0010]` | [FX-0001] [FX-0002] [FX-0005] [FX-0010] |
| A-M08 | Five emitters of FX-0004 are LockedToPart = true (fire, fireflipbook1, shards, glow, radiance). orba is LockedToPart = false with VelocityInheritance 0. After the body moved 30 studs, the orba dots were left at the start point. | `[READ FX-0004]` `[WATCHED FX-0004 t0.50_front_d50_all_moved-x60_FROZEN-trails-already-faded.jpg]` | [FX-0004] |
| A-M09 | LockedToPart is true on all 36 emitters of FX-0003 and on all 36 of FX-0006. In FX-0007 Crescent, fastoutline, Slash and Wind are locked and bigring and shackwave are not. In FX-0010 the six discs are locked and Spcs1 and Spcs2 are not. | `[READ FX-0003]` `[READ FX-0006]` `[READ FX-0007]` `[READ FX-0010]` | [FX-0003] [FX-0006] [FX-0007] [FX-0010] |
| A-M10 | 30 of the 36 emitters of FX-0003 have Speed 0.0099999997764825821 and 6 have Speed 1. Acceleration and Drag are 0. | `[READ FX-0003]` | [FX-0003] |
| A-M11 | Spin is carried by RotSpeed on pinned sprites. FX-0007: 1400..2000 (Crescent, fastoutline), 1000 (Wind), -300 (Slash), -250..-100 (bigring). FX-0009: all 12 pole emitters fully negative (-500..-100 or -1000..-250); the ground Windsfr layers use -350..350 and -60..60. FX-0010: constant 180 or 360. | `[READ FX-0007]` `[READ FX-0009]` `[READ FX-0010]` | [FX-0007] [FX-0009] [FX-0010] |
| A-M12 | Beam textures scroll. FX-0006: TextureSpeed 1.2000000476837158 (layer A) and 1.5 (B to E), TextureLength 0.75, 1 and 2. FX-0007: 10 on 'Bright Thing', 0 on 'Orange'. FX-0009: 4 or 5. Nothing in FX-0009 is moved by a script or tween. | `[READ FX-0006]` `[READ FX-0007]` `[READ FX-0009]` | [FX-0006] [FX-0007] [FX-0009] |
| A-M13 | FX-0004 holds 2 trails and no script that moves it. Its still frame shows no tail; the frame of the clone moved at 60 studs/s shows one. FX-0007 holds 8 trails, and no script inside the effect moves its host. | `[READ FX-0004]` `[WATCHED FX-0004 steady_t0.00_warm3_front_d22_all.jpg, steady_moving-x60_slowmo0.1_front-follow_d32_all_trails.jpg]` `[READ FX-0007]` | [FX-0004] [FX-0007] |
| A-M14 | Three layers of FX-0004 (fireflipbook1, shards, orba) have Transparency constant 0 and Size peaks at 0.0935583, 0.101227 and 0.0996932 of life. | `[READ FX-0004]` | [FX-0004] |
| A-M15 | Squares, Squares2, Lines and Impact of FX-0005 keep Transparency 0 and end by Size going to 0. Star, both Glows, BackGround and the crescents use Transparency curves. | `[READ FX-0005]` | [FX-0005] |
| A-M16 | Stars and dots of FX-0007 keep Transparency 0 for their whole life and shrink from Size 0.3 / 0.12344 to 0 at time 0.31989. | `[READ FX-0007]` | [FX-0007] |
| A-M17 | The transparency curve is the same on all 36 emitters of FX-0003: (0, 1) (0.15336659550666809, 0.48124998807907104) (0.5, 0) (0.85162097215652466, 0.48124998807907104) (1, 1). Three steady frames have the same mass and different outlines. | `[READ FX-0003]` `[WATCHED FX-0003 loop-warm3.0_front-d11_all.jpg, loop-warm3.4_front-d8_all.jpg, loop-warm4.1_front-d8_all.jpg]` | [FX-0003] |
| A-M18 | Dots2 of FX-0006 has a Size sequence of 11 keypoints that alternate between 0 and 0.25. Flare3 has three Size peaks (1.045898, 2.252197, 0.9023436) that return to 0 between them. Both have constant Transparency 0. | `[READ FX-0006]` | [FX-0006] |
| A-M19 | The 4 smoke emitters of FX-0009 use Speed 100, Drag 8, SpreadAngle 0,360, EmissionDirection Front and EmitCount=30. | `[READ FX-0009]` | [FX-0009] |
| A-M20 | hitglow and hitspec of FX-0002 emit both ways along one axis: EmissionDirection Left, ShapeInOut InAndOut, SpreadAngle (5,5), VelocityParallel. | `[READ FX-0002]` | [FX-0002] |

### A7. Structure and conventions

| # | Fact | Basis | Breakdown |
|---|---|---|---|
| A-K01 | Five effects are particles only, with no beam, trail, VFX mesh, light, sound or script: FX-0001 (12 emitters, 1 attachment), FX-0002 (11 emitters, 2 attachments), FX-0003 (36 emitters on an R6 rig), FX-0005 (10 emitters, 1 attachment), FX-0010 (18 emitters, 1 attachment). FX-0004 is 6 emitters plus 2 trails. | `[READ FX-0001]` `[READ FX-0002]` `[READ FX-0003]` `[READ FX-0004]` `[READ FX-0005]` `[READ FX-0010]` | [FX-0001] [FX-0002] [FX-0003] [FX-0004] [FX-0005] [FX-0010] |
| A-K02 | Beams exist in three effects: FX-0006 (83), FX-0007 (16), FX-0009 (48). VFX meshes exist only in FX-0008 (4 MeshParts + 1 SpecialMesh FileMesh). | `[READ FX-0006]` `[READ FX-0007]` `[READ FX-0008]` `[READ FX-0009]` | [FX-0006] [FX-0007] [FX-0008] [FX-0009] |
| A-K03 | Only FX-0008 holds VFX code: a 338-line LocalScript and 4 ModuleScripts. The only script of FX-0006 is the stock R6 Animate script with no VFX code. No script in the place references FX-0001 ('Kaboom'), FX-0004 ("hiken"), FX-0007 ('WindBarrage') or FX-0010 ('Portal'). | `[READ FX-0008]` `[READ FX-0006]` `[READ FX-0001]` `[READ FX-0004]` `[READ FX-0007]` `[READ FX-0010]` | [FX-0008] [FX-0006] [FX-0001] [FX-0004] [FX-0007] [FX-0010] |
| A-K04 | EmitVFXv2 (78 lines, in `ReplicatedStorage["saythrt's Mega Pack"]`) plays the attribute convention: line 29 is `v:Emit(v:GetAttribute("EmitCount"))`; for emitters it sets Enabled, schedules the disable after EmitDuration and calls Emit (lines 17-32); it enables each Beam after EmitDelay and disables it after EmitDuration (lines 36-47). One replay cycle is 2 s (line 9 waits 1 s, line 75 waits 1 s). | `[READ FX-0009]` `[READ FX-0004]` `[READ FX-0003]` | [FX-0009] [FX-0004] [FX-0003] |
| A-K05 | The script of FX-0008 ignores the emit attributes on 29 of 31 emitters. Only Star1 and Star2 are emitted from their EmitCount attribute (value 1). All other bursts are hardcoded: Emit(2) on a1/a2/a3, Emit(10) on Emit and Flash, Emit(25) on the 10 wind emitters. Eight emitters carry EmitCount=5000 that is never read. | `[READ FX-0008]` | [FX-0008] |
| A-K06 | Enabled layers also carry emit attributes in five effects: FX-0003 (EmitCount = 1 on all 36), FX-0004 (orba: Enabled, Rate 150, EmitCount 15), FX-0006 (EmitCount on 28 emitters, 12 of them 0), FX-0007 (Wind, bigring, shackwave), FX-0010 (EmitCount 12 on 4 layers, EmitCount 0 on the six discs and Stars). | `[READ FX-0003]` `[READ FX-0004]` `[READ FX-0006]` `[READ FX-0007]` `[READ FX-0010]` | [FX-0003] [FX-0004] [FX-0006] [FX-0007] [FX-0010] |
| A-K07 | All 83 beams of FX-0006 carry the attributes EmitDelay 0, Duration 0, Width0 0 and Width1 0. | `[READ FX-0006]` | [FX-0006] |
| A-K08 | Emitters are parented directly to Parts, not to attachments, in four effects: FX-0003 (30 of 36, on 5 limb Parts, Shape Box, ShapeStyle Volume), FX-0009 (12, on the pole 'Linglang', 0.1 x 21 x 0.1), FX-0010 (12, on the host plate), FX-0007 (Stars and dots). Emitters of FX-0006 are parented to body parts or head attachments. | `[READ FX-0003]` `[READ FX-0009]` `[READ FX-0010]` `[READ FX-0007]` `[READ FX-0006]` | [FX-0003] [FX-0009] [FX-0010] [FX-0007] [FX-0006] |
| A-K09 | The host ball of FX-0001 (Ball 25,25,25, Neon, Transparency 0.8) shows as a blue dome over the sigil when left as authored. The hosts of FX-0005 (1x1x1) and FX-0010 have Transparency 1. | `[WATCHED FX-0001 t0.10_front_all_hostball-visible.jpg]` `[READ FX-0001]` `[READ FX-0005]` `[READ FX-0010]` | [FX-0001] [FX-0005] [FX-0010] |
| A-K10 | The host of FX-0010 is Anchored = false with CanCollide, CanTouch, CanQuery and CastShadow all true and 0 joints. | `[READ FX-0010]` | [FX-0010] |
| A-K11 | The frames of FX-0005 include the library's name label (a BillboardGui with a TextLabel), which is not part of the effect. | `[WATCHED FX-0005 t0.12_front_all_slow0.2.jpg]` `[READ FX-0005]` | [FX-0005] |
| A-K12 | Names and builds disagree in three effects. "blue beams" (FX-0006) is a character aura: no beam links a caster to a target. 'WindBarrage' (FX-0007) holds one wheel and no code that spawns copies. In 'LilacExplosion' (FX-0008) the explosion is the 0.35 s release stage of a 5.0 s scripted move, and the READ colours are blue to salmon red and light blue to lilac pink. | `[READ FX-0006]` `[READ FX-0007]` `[READ FX-0008]` | [FX-0006] [FX-0007] [FX-0008] |
| A-K13 | Before this study the auto inventory typed FX-0007 as 'projectile' and FX-0009 as 'environmental'. The builds show no travel in FX-0007 and no continuous layer in FX-0009. Its dark_layers count of 0 for FX-0001 and FX-0002 misses the layers that are dark through Brightness 0. Its mesh count of 1 for FX-0003 and FX-0006 is the rig's head. The old auto values of the ten rows are kept in `catalog/catalog.jsonl`, field `autoInventoryBefore`. | `[READ FX-0007]` `[READ FX-0009]` `[READ FX-0001]` `[READ FX-0002]` `[READ FX-0003]` `[READ FX-0006]` | [FX-0007] [FX-0009] [FX-0001] [FX-0002] [FX-0003] [FX-0006] |
| A-K14 | Path text is not unique. Two Models share the path Workspace.Tornado (FX-0009 is the one with 21 emitters; both have 48 beams). 12 children of Particles are named "Model" (FX-0005). | `[READ FX-0009]` `[READ FX-0005]` | [FX-0009] [FX-0005] |
| A-K15 | FX-0008 depends on ReplicatedStorage.Assets and ReplicatedStorage.Modules, which do not exist in the reference place. Its cleanup is partial: several clones are never destroyed. | `[READ FX-0008]` | [FX-0008] |
| A-K16 | Size sequences store the final keypoint twice in five effects (audit re-read 2026-09-29): FX-0005 (Crescents, Crescents2, Glow 14006332061), FX-0006 (Specs x8, ParticleEmitter 13686383219 x4), FX-0007 (Crescent, fastoutline, bigring), FX-0009 (10 Windsfr, 2 Main swirl effect, 2 Windparawindow), FX-0010 (CircleCenter2, CenterCircleOutside2Black). FX-0001, FX-0002, FX-0003, FX-0004 and FX-0008 hold none. | `[READ FX-0005]` `[READ FX-0006]` `[READ FX-0007]` `[READ FX-0009]` `[READ FX-0010]` `[READ FX-0001]` `[READ FX-0002]` `[READ FX-0003]` `[READ FX-0004]` `[READ FX-0008]` | [FX-0005] [FX-0006] [FX-0007] [FX-0009] [FX-0010] |
| A-K17 | Studio stores 32-bit floats: 0.45 reads back as 0.449999988. Values rounded to 2 to 4 decimals in older records hid real values: Speed 0.000394685 was recorded as 0 (FX-0009), Lifetime 1.001 as 1 (FX-0010), ZOffset -1.7250000238418579 as -1.7 (FX-0003). | `[READ FX-0004]` `[READ FX-0009]` `[READ FX-0010]` `[READ FX-0003]` | [FX-0004] [FX-0009] [FX-0010] [FX-0003] |
| A-K18 | Roles guessed from properties were wrong in the watched effects. FX-0001: Flash #6 was guessed as a hit flash and is a light pillar; Flash #7 was guessed as a core and is two halo rings. FX-0002: starsmoke was guessed as haze and is a small white star glint. FX-0005: BackGround was guessed as a body of colour and is two thin ring outlines. | `[WATCHED FX-0001 t0.06_front_solo-Flash1-pillar.jpg, t0.06_front_solo-Flash2-halo-rings.jpg]` `[WATCHED FX-0002 t0.12_front_solo-starsmoke.jpg]` `[WATCHED FX-0005 t0.09_front_solo-BackGround_slow0.2.jpg]` | [FX-0001] [FX-0002] [FX-0005] |

---

## Part B. Proposed design rules

Every rule in this part is **PROPOSED**. None was tested by building an effect.

- **Strength** counts the effects that support a rule: "1 example", "2 to 3 examples" or "4+ examples". The line also says how many of them were watched. An example that was only read supports how something is built, not how it looks.
- **Limits** name counter-examples in the sample, open points, and clashes with the owner's standing rules in `PREFERENCES.md`.
- The table at the end of this part shows where each of the 60 rule candidates of the ten studies went.

### Timing

**R-01. Order the read by lifetime, not by delay.**
- Rule: in a one-shot burst, emit every layer at t = 0. Create the reading order (flash first, main shape second, residue last) with Lifetime, Size curves and opacity.
- Applies to: one-shot bursts without a charge-up (explosion, slash, impact, one-shot vortex).
- Examples:
  - FX-0002: READ no delay on any layer; lifetimes 0.04 s, 0.25 to 0.35 s and up to 1.2 s. WATCHED white first, orange second, grey last (A-T06, A-T07).
  - FX-0001: READ no delay attribute at all. WATCHED pillar and halo first, arcs next, sigil last (A-T01, A-T13).
  - FX-0005: READ EmitDelay 0 or missing. WATCHED flash, then shards, then afterglow (A-T03, A-T10).
  - FX-0009: READ no non-zero delay; Lifetime 0.1-0.3, 0.5-0.7, 0.3-1.8 (A-T04). Not watched.
- Strength: 4+ examples (3 watched, 1 read only).
- Limits: the result has no anticipation phase. The sample uses other means where a wait is wanted: a script in FX-0008 (A-T16), one EmitDelay for a whole chained copy in Kaboom Two and Three (A-T15), staggered EmitDelay 0 / 0.05 / 0.08 in FX-0006 (A-T26).

**R-02. Start a flash at full size on the first frame.**
- Rule: a flash layer starts at its largest Size with no fade-in and collapses fast. Other layers start from Size 0 or Transparency 1.
- Applies to: contact flashes and instant bursts.
- Examples:
  - FX-0005: READ Impact starts at Size 4.625407 with Transparency 0 (A-T11). WATCHED the first frame shows only the flash (A-T09).
  - FX-0001: READ Flash Size (0: 58.77796) (0.3361856: 4.761599) (1: 0). WATCHED pillar and halo rings smaller in each later still (A-T12).
  - FX-0002: READ mainimpact Size 156 collapsing to 0 in 0.04 s. WATCHED `t0.015_front_solo-mainimpact.jpg` (A-S10).
  - FX-0008: READ GroundCircle.Flash Size starts at 20 and falls to 2.82 with Transparency 0 constant, Lifetime 0.125..0.175. Not watched.
- Strength: 4+ examples (3 watched, 1 read only).
- Limits: Flash #7 of FX-0001 fades in (Transparency 1 to 0) while it shrinks, so "no fade-in" holds for the main flash only. In FX-0001 the first 0.10 s was WATCHED as a gather, not as a contact flash.

**R-03. Build a frame flash from many near-invisible oversized sprites.**
- Rule: make a 2 to 3 frame flash from many oversized sprites in random planes, each almost transparent. Tune count and Transparency as one pair.
- Applies to: impact flashes in stylized effects.
- Examples:
  - FX-0002: READ mainimpact EmitCount 130, Transparency 0.96875, Size 156, Lifetime 0.04, SpreadAngle (360,360). WATCHED a soft ray burst with no hard edge (A-S10).
- Strength: 1 example (watched).
- Limits: 130 sprites of Size 156 is heavy overdraw (INFERRED). The flash is gone in a real-time freeze (A-T08).

**R-04. Charge inward, release in one frame.**
- Rule: in a charge-up move, make the charge layers move inward or stay continuous, switch them off at or just before the release, and start every release layer in the same frame.
- Applies to: full moves and charged area bursts.
- Examples:
  - FX-0008: READ 96 inward bezier streaks from 0.45 s; ground ring and aura disabled at 1.25 s; arm Flame and Dots disabled at 2.25 s in the block (L163-306) that fires every burst layer (A-T16, A-T17). Not watched.
- Strength: 1 example (read only).
- Limits: not watched. The hit frame of the animation is unknown.

**R-05. Make a heavier variant with more layers and higher counts, not more time.**
- Rule: keep the length of the base effect. Add layers and raise debris counts.
- Applies to: families of hit effects (normal, heavy, critical).
- Examples:
  - FX-0005: READ it keeps Normal Hit's 6 layers, raises Squares and Squares2 from 10 to 15, adds 4 layers, and the longest Lifetime.Max is still 0.4 (A-L17).
- Strength: 1 example (watched; the sibling Normal Hit was read, not watched).
- Limits: none seen in the sample.

**R-06. Loop a soft layer with a OneShot flipbook and a symmetric fade.**
- Rule: build a seamless looping layer from a OneShot flipbook, a symmetric Transparency curve (invisible, opaque at half life, invisible), constant Size and Color, and overlapping lifetimes.
- Applies to: continuous flipbook loops (auras, smoke, idle flames).
- Examples:
  - FX-0003: READ the same curve and OneShot Grid4x4 on all 36 emitters, Lifetime 0.7 to 1.1 s. WATCHED three steady frames with the same mass and different outlines (A-M17).
- Strength: 1 example (watched as stills).
- Limits: the motion itself was not watched.

**R-07. Loop a hard-edged spinning disc without a fade.**
- Rule: use Rotation 0, RotSpeed x Lifetime equal to a whole number of turns, a Lifetime a hair over the cycle (1.001) and a whole-number Rate, so each new copy spawns at the angle the old copy has reached.
- Applies to: looping portals, magic circles and other persistent flat spinning layers.
- Examples:
  - FX-0010: READ CircleCenter2, CircleSmokeMain and CircleSmokeMain2 use Rotation 0, RotSpeed 360, Lifetime 1.001, Transparency constant 0, Rate 3 / 2 / 2 (A-T25). Not watched.
- Strength: 1 example (read only).
- Limits: the seamless result is INFERRED, not watched.

**R-08. Offset spin speeds with TimeScale.**
- Rule: give stacked spinning layers different real spin speeds by changing TimeScale, not RotSpeed, so spin and respawn stay in step.
- Applies to: looping layered disc effects.
- Examples:
  - FX-0010: READ discs share RotSpeed 360 and use TimeScale 1, 0.7 and 0.5 (A-T25). COMPUTED real speeds 360, 252 and 180 degrees per second. Not watched.
- Strength: 1 example (read only).
- Limits: the computed speeds assume TimeScale scales the whole simulation. Not watched.

### Layering and contrast

**R-09. Put a dark twin under a bright shape.**
- Rule: pair each bright shape with a dark or solid twin of the same shape and timing, so the effect reads on light and on dark backgrounds.
- Applies to: stylized and anime effects with glowing marks, slashes, auras and ground rings.
- Examples:
  - FX-0001: READ Crack #2 (LightEmission 1) with Crack #12 (LightEmission 0) and Ash; Shockwave #9 with #10 and #11. WATCHED dark layers carry the read on grey, glows on near-black (A-L02, A-L04, A-L05).
  - FX-0002: READ slashdecor shares Lifetime and flipbook mode with mainslash. WATCHED orange and black stay readable on the light backdrop (A-L07, A-C03).
  - FX-0003: READ dark red families at the back. WATCHED rim visible on grey only (A-L10, A-L12).
  - FX-0008: READ a3 black under a2 under a1, one Size curve and Lifetime (A-L23). Not watched.
- Strength: 4+ examples (3 watched, 1 read only).
- Limits: a dark layer is invisible on a dark background (A-L07, A-L12). FX-0004 and FX-0005 have no dark layer: FX-0005 still separates on grey (A-C09), and the halo of FX-0004 washes out against bright sky (A-C07). The draw order of the twin in FX-0002 was not determined.

**R-10. Make the dark layer with Brightness 0 or a dark colour at LightEmission 0.**
- Rule: for a black silhouette use Brightness 0 at LightEmission 0. For a dark rim use a dark Color at LightEmission 0. Check it on a light backdrop.
- Applies to: scorch marks, dark underlays, dark rims.
- Examples:
  - FX-0001: READ Ash Brightness 0, LightEmission 0, Color 124,152,255. WATCHED black (A-C01, A-S05).
  - FX-0002: READ slashdecor Brightness 0, LightEmission 0. WATCHED near-black (A-L07).
  - FX-0003: READ Color 56,0,12, Brightness 10, LightEmission 0, ZOffset -1.75. WATCHED dark maroon to near-black on grey (A-C05).
- Strength: 2 to 3 examples (3 watched).
- Limits: negative LightEmission is a third method in the sample (FX-0008: -50 and -15; FX-0010: -10 and -5), but how it looks is UNVERIFIED. A dark texture also renders dark whatever the Color is (FX-0001 Crack #12 and Shockwave #10, WATCHED).

**R-11. Keep support layers faint and build presence by stacking.**
- Rule: rings, wind, haze and atmosphere layers stay faint (high starting Transparency, or very low Brightness) and get their presence from many overlapping copies. Count and Transparency are one pair.
- Applies to: support layers of bursts, wind and dust styles, aura backing layers.
- Examples:
  - FX-0002: READ shockwave and wind start at Transparency 0.8, starsmoke and mainimpact at 0.96875 (A-L08). WATCHED the main shapes stay easy to tell apart (A-L09).
  - FX-0007: READ bigring Brightness 0.1, Transparency 0.8125, EmitCount 10; shackwave Brightness 0.065, Transparency 0.575, EmitCount 20 (A-L22). Not watched.
  - FX-0008: READ no wind particle is more opaque than Transparency 0.8375; 10 emitters x 25 particles (A-L24). Not watched.
  - FX-0009: READ LightEmission 1 on 20 of 21 emitters, start Transparency 0.83125 to 1, sizes to 50 and 150 studs (A-C13, A-S24). Not watched.
  - FX-0006: READ Wind beams Brightness 0.1 and ZOffset -2; Smoke2 Brightness 0.1 with minimum Transparency 0.85 (A-L19). Not watched.
- Strength: 4+ examples (1 watched, 4 read only).
- Limits: the ring layers of FX-0001 use Brightness 2, 15 and 15 (A-L02), so they do not follow the low-Brightness half of this rule. Large additive sprites at high counts cost fill rate (INFERRED in FX-0009).

**R-12. Keep only one core shape and one accent fully bright.**
- Rule: limit the fully bright, opaque elements to one core shape and one hit accent, so the silhouette stays readable at the peak.
- Applies to: stylized slash and impact effects with many rings and streaks.
- Examples:
  - FX-0002: READ only mainslash, impact and the hit layers start opaque (A-L08). WATCHED circle, crescent and hit bar are easy to tell apart (A-L09).
- Strength: 1 example (watched).
- Limits: at 0.05 s the white rings hide most of the orange (A-T07).

**R-13. Pair a soft sprite with an outline sprite.**
- Rule: pair a half-transparent soft sprite with a fully opaque outline sprite on the same motion settings, so shape and edge read as one form.
- Applies to: stylised spinning or slashing sprite cores.
- Examples:
  - FX-0007: READ Crescent (Transparency 0:0.5) and fastoutline (Transparency 0:0) are identical in Rate, Lifetime, Size, RotSpeed and ZOffset (A-L21). Not watched.
- Strength: 1 example (read only).
- Limits: not watched. Both textures were not seen.

**R-14. Set draw order with ZOffset, in small steps.**
- Rule: order overlapping layers with ZOffset only: largest and darkest at the back, smallest and brightest at the front. Small steps are enough.
- Applies to: layered auras, ground stacks, disc stacks, stacked beams.
- Examples:
  - FX-0003: READ steps of 0.025 with sizes 1.75 to 2 / 1.2 to 1.6 / 0.9 to 1 (A-L10). WATCHED dark rim outside, pink mass, violet near the limbs (`loop-warm3.0_front-d8_all_LIGHT-backdrop.jpg`).
  - FX-0008: READ ZOffset 0 / 1 / 2.33816 on a3 / a2 / a1 (A-L23). Not watched.
  - FX-0009: READ ZOffset 0.002 / 0 / 0.001 on the three beams of one arc (A-L25). Not watched.
  - FX-0010: READ ZOffset from -4 to 2 across 18 layers (A-L26). Not watched.
- Strength: 4+ examples (1 watched, 3 read only).
- Limits: in FX-0002, ZOffset 1 on slashdecor did not visibly put it in front of the orange (`t0.15_top_all_lightbackdrop.jpg`); draw order was not determined.

**R-15. Put the mass of an aura behind the character.**
- Rule: give the mass layers of an aura a negative ZOffset so they sit behind the character. Keep anything drawn in front sparse and line-like.
- Applies to: body auras and other character-attached continuous effects.
- Examples:
  - FX-0003: READ 30 of 36 emitters at ZOffset -1.7 to -1.75, 6 at ZOffset 2 with Rate 0.69999998807907104 and a thread texture. WATCHED body uncovered from the front and from behind (A-L10, A-L11).
  - FX-0006: READ the column beams have ZOffset -2 (A-L19). Not watched.
- Strength: 2 to 3 examples (1 watched, 1 read only).
- Limits: the front layer of FX-0003 is intermittent (A-L13).

**R-16. Stack several textures on one beam path with different scroll.**
- Rule: put 2 to 5 textures on the same attachment pair and give them different TextureSpeed, TextureLength or width, so the ribbon does not read as one sliding image.
- Applies to: beam-based loops and ribbons.
- Examples:
  - FX-0006: READ 5 textures per AT0, TextureSpeed 1.2 and 1.5, TextureLength 0.75, 1 and 2 (A-L18, A-M12). Not watched.
  - FX-0009: READ 3 textures per arc, TextureSpeed 4 / 5 / 5, widths 29 / 40 / 25, ZOffset steps of 0.001 (A-L25). Not watched.
  - FX-0007: READ 2 beams per spoke, TextureSpeed 0 and 10, Width0 0.5 and 0.3 (A-L20). Not watched.
- Strength: 2 to 3 examples (0 watched, 3 read only).
- Limits: visual result UNVERIFIED in all three.

### Colour and light

**R-17. To keep a strong hue, do not make the body additive.**
- Rule: build the coloured body from layers with LightEmission 0 (or 0.45 to 0.7 for fire) and Brightness above 1. Keep LightEmission 1 for the flash, the halo or one hot core layer.
- Applies to: effects that must keep a saturated hue.
- Examples:
  - FX-0005: READ 8 layers at LightEmission 0 with Brightness 4 to 10; only Impact and Glow (6679618752) additive (A-C08). WATCHED saturated blue arcs (A-S17).
  - FX-0004: READ LightEmission 0.45 to 0.7, Brightness 4.375 to 10. WATCHED a saturated yellow core that does not go white (A-C06).
  - FX-0003: READ LightEmission 0 on all 36 (A-C04). WATCHED saturated colour with nothing blown out (`loop-warm3.0_front-d11_all.jpg`).
  - FX-0006: READ 64 ribbons at LightEmission 0 with Brightness 6, 8, 10; 16 ribbons at LightEmission 1, Brightness 20 (A-L18). Not watched.
  - FX-0007: READ beams and dots at LightEmission 0 with Brightness 5 and 15; rings additive (LightEmission 1) at Brightness 0.1 and 0.065 (A-C11, A-L22). Not watched.
- Strength: 4+ examples (3 watched, 2 read only).
- Limits: the sample also holds additive builds. FX-0001 has six additive layers and a core that was WATCHED blown out to white (A-C01, A-S03). FX-0009 (20 of 21 emitters), FX-0008 and FX-0010 use LightEmission 1 widely; their look is UNVERIFIED. The result depends on the place's Bloom.

**R-18. Get a white-hot core by stacking additive sprites.**
- Rule: stack many low-Brightness additive sprites at one point instead of adding a core layer. The same layer becomes the haze as it spreads and fades.
- Applies to: energy and magic explosions.
- Examples:
  - FX-0001: READ Smoke EmitCount 35, LightEmission 1, Brightness 1, Size 10, Transparency 0 to 1. WATCHED a white cloud at 0.20 s and dim wisps at 0.50 s (A-L01).
- Strength: 1 example (watched).
- Limits: it clashes with R-17 where the hue must stay: the core goes white.

**R-19. Give each layer one constant colour and build the palette across layers.**
- Rule: keep one hue family. Give each layer a constant colour and order the tones dark to light between layers.
- Applies to: monochrome and narrow-palette stylized effects.
- Examples:
  - FX-0005: READ 10 constant colours from 53,96,253 to 129,142,255 (A-C08). WATCHED white core with saturated blue arcs (A-S17).
  - FX-0003: READ 3 constant colours, one sheet reused in two tones (A-C04, A-X03). WATCHED three ordered tones (A-X04).
  - FX-0001: READ one constant colour per layer (A-C02). WATCHED a blue-white burst with no warm colour (`t0.16_front_all.jpg`).
  - FX-0006: READ every colour sequence is a single constant colour (A-C10). Not watched.
  - FX-0009: READ every emitter Color sequence is constant (A-C13). Not watched.
- Strength: 4+ examples (3 watched, 2 read only).
- Limits: three effects use colour that changes over life: FX-0004 (keypoints with G 8 to 93, WATCHED), FX-0008 (blue at birth to salmon red at death) and FX-0010 (dark-bright-dark ramps).

**R-20. Let Brightness fall from the core outward.**
- Rule: put the highest Brightness and opacity on the small inner layers. Make the larger outer copy fainter.
- Applies to: glowing bodies with a halo (orbs, projectiles, portals).
- Examples:
  - FX-0010: READ Brightness 100 at Size 12.8251 and 50 at Size 8.42792, against 0.25 at Size 18.3216 and 14.6573 (A-L27). Not watched.
  - FX-0004: READ glow (Size to 11) starts at Transparency 0.245902, radiance (Size to 20) at 0.863388 (A-L15). WATCHED the same halo from three views (A-S14).
- Strength: 2 to 3 examples (1 watched, 1 read only).
- Limits: how FX-0010 reads is UNVERIFIED.

**R-21. In additive grey layers, use the grey level as the intensity dial.**
- Rule: set how strong each additive layer is with the grey level of its Color.
- Applies to: soft wind, air and dust styles with additive particles. Not proposed for hard-edged styles or styles with dark layers.
- Examples:
  - FX-0009: READ Color 76 / 108 / 111 / 181 / 255 by layer at LightEmission 1 (A-C13). Not watched.
- Strength: 1 example (read only).
- Limits: not watched.

### Shape and placement

**R-22. Pin a flat sprite with VelocityPerpendicular and a tiny Speed.**
- Rule: for a sprite that lies flat in a chosen plane and does not travel, use Orientation VelocityPerpendicular, a Speed between about 0.0001 and 0.1 along the plane's normal, and SpreadAngle 0,0. Never use Speed 0.
- Applies to: ground rings, sigils, slashes, discs, swirl sprites.
- Examples:
  - FX-0002: READ 7 layers with EmissionDirection Top and Speed 0.001. WATCHED edge-on from the side (A-M01, A-S08).
  - FX-0001: READ 7 flat layers at Speed 0.01. WATCHED the ground sigil (A-M01, A-T14).
  - FX-0007, FX-0008, FX-0009, FX-0010: READ the same build (A-M01). Not watched.
- Strength: 4+ examples (2 watched, 4 read only).
- Limits: that Speed 0 breaks the orientation is INFERRED and was not tested. READ (audit re-read 2026-09-29): all 57 VelocityPerpendicular emitters of the ten effects have a Speed above 0 (two that older records gave as 0 were 0.000394685 and 0.000414419). The only emitter with Speed 0..0 is E1 of FX-0008, which is FacingCamera. SpreadAngle is not 0,0 on every pinned layer: FX-0001 shockwaves 15,-15; FX-0002 support rings (25,25); FX-0007 (5,-5) to (20,20); FX-0009 9,9 to 16,16. Those layers are tilted copies, not one flat plane (WATCHED in FX-0001 and FX-0002 only, A-S04, A-S08).

**R-23. Use random planes when a point effect is seen from any side.**
- Rule: give pinned sprites a full-sphere SpreadAngle so rings, flash quads and glow discs lie in random planes. Add a larger, fainter copy for an outer halo.
- Applies to: point impacts and glow shells around round bodies. Not for surface or ground hits.
- Examples:
  - FX-0005: READ Impact, Crescents, Crescents2 (A-M02). WATCHED crescents at random tilts; the high view reads the same as the front view (A-M03, A-S17).
  - FX-0004: READ glow and radiance (A-M02, A-L15). WATCHED the same halo from front, high and side (A-S14).
  - FX-0002: READ mainimpact SpreadAngle (360,360) (A-M02). WATCHED a soft ray burst (A-S10).
- Strength: 2 to 3 examples (3 watched).
- Limits: FX-0001 reads worse from high and top views: core glow and most arcs are not visible there, cause not verified (A-S06).

**R-24. Build a ground mark from single-particle decals.**
- Rule: use decals with EmitCount 1, constant Size, VelocityPerpendicular, Speed 0.01 and SpreadAngle 0,0. They appear at full size on the first frame, hold for about half their life, then fade. Make them the longest-lived layers.
- Applies to: explosions, ground impacts, area bursts.
- Examples:
  - FX-0001: READ four decals at Lifetime 1.45 with the Transparency keypoint (0.5041856: 0.01893331). WATCHED complete at 0.01 s, the last thing left at 1.10 s (A-L03, A-T14).
- Strength: 1 example (watched).
- Limits: the ground sprites of FX-0008 grow (Size 0 to 25.4214) and last 0.35 s (A-L23); not watched.

**R-25. Grow a shockwave by Size, not by travel.**
- Rule: pin the ring (R-22) and let the Size curve grow it. Put several ring sizes on screen at once, either with a Lifetime range that starts near 0 plus a small SpreadAngle, or with a Size envelope.
- Applies to: shockwave and ring layers.
- Examples:
  - FX-0001: READ Size 2.084 to 19.69216, Speed 0.01, Lifetime 0..0.65, SpreadAngle 15,-15. WATCHED rings at mixed sizes and tilts (A-L02, A-S04).
  - FX-0002: READ flat ring layers at Speed 0.001. WATCHED larger rings in the later frame (A-S11).
  - FX-0005: READ Crescents and Crescents2 at Speed 0.001 or 0.1 grow ease-out while fading. WATCHED as crescent arcs in `t0.08_front_solo-Crescents_slow0.2.jpg`; their growth was not compared between stills.
  - FX-0007: READ bigring grows from Size 0 to 10.9094 with envelope 2.90917 at near-zero Speed (A-L22). Not watched.
- Strength: 4+ examples for growth by Size (2 watched for growth, 1 watched for shape only, 1 read only). 1 example for each way of mixing sizes (Lifetime from 0: FX-0001; Size envelope: FX-0007).
- Limits: with a Lifetime that starts at 0, very low counts can leave almost no ring (INFERRED in FX-0001).

**R-26. Give a flat effect volume with camera-facing layers.**
- Rule: pair flat layers with camera-facing layers (smoke behind, sparks and specks in front).
- Applies to: planar effects seen from many angles.
- Examples:
  - FX-0010: READ Smoke is FacingCamera, Size 18.3216, ZOffset -3; Spark1, Spark2, Spcs1, Spcs2, Spcs3 and Stars are FacingCamera. Not watched.
  - FX-0001: READ flat ground layers with two FacingCamera Flash layers. WATCHED pillar and halo rings over the flat sigil (A-S01, A-S02).
- Strength: 2 to 3 examples (1 watched, 1 read only).
- Limits: FX-0002 has no such layer and is a thin line from the side (A-S08). The volume effect in FX-0010 is INFERRED.

**R-27. Share one radius between the parts of an effect.**
- Rule: size and place the parts against one shared radius.
- Applies to: caster-centred area bursts; slashes with a hit point.
- Examples:
  - FX-0008: READ 40-stud hosts, cone ring radius 19.5, CircularTrail attachments at 20 and 23, Lilac mesh ends at 40 studs wide (A-S22). Not watched.
  - FX-0002: READ hit offset 13.5 studs. WATCHED the hit bar sits on the crescent's circle (A-S09).
- Strength: 2 to 3 examples (1 watched, 1 read only).
- Limits: none seen in the sample.

**R-28. Draw a slash sweep inside a flipbook on one still sprite.**
- Rule: use ONE stationary flat sprite (EmitCount 1, constant Size and Transparency, R-22 pinning) that plays a OneShot flipbook of the sweep. Lifetime sets the sweep speed.
- Applies to: slashes in hand-drawn or anime flipbook style.
- Examples:
  - FX-0002: READ mainslash (A-X02). WATCHED a crescent whose position travels around the circle (A-S07).
- Strength: 1 example (watched).
- Limits: a much longer Lifetime holds each frame longer and can look choppy (INFERRED).

**R-29. Put the hit reaction on a nested attachment.**
- Rule: put the hit layers on their own attachment, nested under the slash origin and offset to the contact point, so one rotation of the root aims both.
- Applies to: melee slashes with a built-in hit burst.
- Examples:
  - FX-0002: READ "hit" is a child of "Attachment" at (0,0,-13.5) and holds the 4 moving spark layers (A-L06). WATCHED hit bar on the circle (A-S09).
- Strength: 1 example (watched).
- Limits: none seen in the sample.

**R-30. Build a ground dust ring as a flat radial burst.**
- Rule: use SpreadAngle (0, 360), a very high Speed against a high Drag, and a Size that grows while the particle slows.
- Applies to: the base of vortex effects, impacts and landings.
- Examples:
  - FX-0009: READ smoke1 to smoke4 (A-M19). COMPUTED travel about 18 studs. Not watched.
- Strength: 1 example (read only).
- Limits: not watched.

**R-31. Hide beam ends with the Transparency sequence.**
- Rule: make a beam fully transparent at its start and well before its end, so both ends are hidden. Where several beams share one start point, hide the first part of each and align the opaque peak.
- Applies to: limb ribbons, hub-and-spoke beams.
- Examples:
  - FX-0006: READ layer A Transparency is 1 at 0 and 1 from 0.6319328 onward; the beam runs about 4 studs on a 2-stud limb (A-S19). Not watched.
  - FX-0007: READ Transparency is 1 up to 0.08479 and 0.28554; both sets peak at 0.44264 (A-S20). Not watched.
- Strength: 2 to 3 examples (0 watched, 2 read only).
- Limits: visual result UNVERIFIED.

**R-32. Give fixed-plane beams four sides.**
- Rule: when beams use FaceCamera false, place one ribbon on each of the four sides of the host.
- Applies to: character-attached beam ribbons.
- Examples:
  - FX-0006: READ 4 AT0/AT1 pairs per limb at +X, -X, +Z, -Z, all FaceCamera false (A-S19). Not watched.
- Strength: 1 example (read only).
- Limits: the ribbon planes were not verified visually.

**R-33. Build a rotating body from closed beam rings.**
- Rule: close curved beams into rings (4 quarter arcs, FaceCamera false) and let TextureSpeed carry the rotation. No part moves.
- Applies to: vortex columns and ring-shaped auras built from beams.
- Examples:
  - FX-0009: READ 48 beams in 4 closed rings, TextureSpeed 4 and 5, no script or tween (A-S23, A-M12). Not watched.
- Strength: 1 example (read only).
- Limits: not watched. A beam texture that does not tile along its length will show a seam at each joint (INFERRED).

**R-34. Build a tail from two trails.**
- Rule: use two trails with the same Lifetime: a narrower opaque one that tapers to zero width, inside a wider and mostly transparent one that ends by transparency.
- Applies to: projectile trails in anime or stylized style.
- Examples:
  - FX-0004: READ inner and outer (A-L16). WATCHED solo frames of both and the tapered tail (A-S15).
- Strength: 1 example (watched).
- Limits: a straight seam shows where both trails begin at the ball centre (A-S16).

### Motion

**R-35. Shoot and brake: high Speed with high Drag.**
- Rule: keep sparks, debris and specks inside a bounded radius with a high launch Speed against a high Drag (3.65 to 20 in the sample), not with a low Speed.
- Applies to: spark, debris, dust and speck layers.
- Examples:
  - FX-0004: READ shards and orba (A-M04). WATCHED streaks out to about 10 studs (A-S13).
  - FX-0005: READ Squares, Squares2, Lines (A-M04). WATCHED a spark cloud of about 4 and 6 studs (A-M05).
  - FX-0001: READ Lightning and Smoke (A-M04). WATCHED arcs about 22 and 35 studs wide (A-M06).
  - FX-0002: READ hit layers with Drag 6 and no Acceleration (A-M04, A-M07). WATCHED a bounded cloud of small round spark dots at 0.20 s (`t0.20_high_solo-spec.jpg`).
  - FX-0006, FX-0009, FX-0010: READ (A-M04). Not watched.
- Strength: 4+ examples (4 watched, 3 read only).
- Limits: reach figures are COMPUTED. Two drag models are in use in the studies and differ by about 1.44 times; neither was measured.

**R-36. Hard shapes shrink, soft shapes fade.**
- Rule: end a hard graphic shape by shrinking it to Size 0 with Transparency held at 0. End a soft glow by fading it.
- Applies to: clean anime and cel-like effects.
- Examples:
  - FX-0005: READ A-M15. WATCHED crisp white shards at 0.12 s and needle-thin lines at 0.20 s (`t0.12_front_all_slow0.2.jpg`, `t0.20_front_all_slow0.2.jpg`).
  - FX-0004: READ A-M14; glow and radiance fade (A-L15). WATCHED crisp flame licks and streaks (A-S12, A-S13).
  - FX-0007: READ Stars and dots (A-M16). Not watched.
  - FX-0008: READ GroundCircle.Flash, Star1 and Star2 keep Transparency 0 constant. Star2 Size ends at 0.0624996 and Flash Size falls from 20 to 2.82. Star1 Size is constant 2, so it does not shrink. Not watched.
- Strength: 4+ examples (2 watched, 2 read only; the FX-0008 example supports the rule on 2 of its 3 layers).
- Limits: the ground decals of FX-0001 are crisp shapes that end by fading (A-T14). A flipbook layer with flat Transparency needs a sheet that ends empty, or a Size that ends at 0 (INFERRED).

**R-37. Carry spin in RotSpeed on pinned sprites.**
- Rule: put rotation in the sprites (R-22 pinning, high RotSpeed, LockedToPart). Use one sign of RotSpeed when the layer shows a spin direction and both signs when it shows turbulence.
- Applies to: looping flat vortex, disc and wheel effects.
- Examples:
  - FX-0007: READ RotSpeed up to 2000 on locked pinned sprites; no script rotates the host (A-M11, A-M09). Not watched.
  - FX-0009: READ all 12 pole emitters negative; ground layers both signs (A-M11). Not watched.
  - FX-0010: READ constant RotSpeed 180 or 360 (A-M11). Not watched.
- Strength: 2 to 3 examples (0 watched, 3 read only).
- Limits: which sign gives which visible direction was not seen.

**R-38. Lock the body, leave one layer unlocked.**
- Rule: on a body that moves, set LockedToPart true on the body layers. Leave one small layer unlocked (VelocityInheritance 0) to mark the path or the start point.
- Applies to: projectiles, moving auras, carried discs.
- Examples:
  - FX-0004: READ 5 locked, orba unlocked. WATCHED body unchanged 30 studs away, orba dots left at the start (A-M08).
  - FX-0007: READ 4 hub sprites locked; rings and sparkles unlocked (A-M09). Not watched.
  - FX-0010: READ discs locked, specks unlocked (A-M09). Not watched.
- Strength: 2 to 3 examples (1 watched, 2 read only).
- Limits: the path in the FX-0004 frames was chosen by Claude.

**R-39. Make specks rise with world-space Acceleration.**
- Rule: add an upward world-space Acceleration to unlocked specks for a rising drift that stays "up" however the effect is rotated.
- Applies to: ambient speck and spark layers on looping magical effects.
- Examples:
  - FX-0010: READ Spcs1, Spcs2, Spcs3 with Acceleration (0, 54.9647, 0) and LockedToPart = false (A-M07). Not watched.
- Strength: 1 example (read only).
- Limits: not watched. Lift figures are COMPUTED.

**R-40. Host worn layers on the body part itself.**
- Rule: for an effect that follows a body, parent emitters and lights to each animated body part (or an attachment on it) with LockedToPart true. With Shape Box / Volume and near-zero Speed the limb is the spawn volume.
- Applies to: body auras and other worn effects.
- Examples:
  - FX-0003: READ 30 emitters as direct children of 5 limb Parts, Box / Volume, LockedToPart true, Speed 0.0099999997764825821 (A-K08, A-M10). WATCHED on a standing dummy (A-L11).
  - FX-0006: READ all 36 emitters LockedToPart true on body parts or head attachments; 6 PointLights on body parts (A-M09, A-C10). Not watched.
- Strength: 2 to 3 examples (1 watched, 1 read only).
- Limits: neither was watched on a moving character. **Clash with owner rule P-001** (`PREFERENCES.md`), which asks for emitters on Attachments: the owner decides which applies to new work.

### Conventions

**R-41. Make the emit attributes match the real playback.**
- Rule: before reusing a library effect with the owner's emit contract or Forge, check that EmitCount, EmitDelay and EmitDuration say what the effect really does, and record whether it is a loop or a burst.
- Applies to: every effect taken from the reference place.
- Examples:
  - FX-0003: READ Enabled = true and EmitCount = 1 on all 36. WATCHED the burst is patchy while the loop is dense (A-T23, A-L11).
  - FX-0008: READ the script ignores the attributes on 29 of 31 emitters (A-K05). Not watched.
  - FX-0006: READ beam attributes Width0 0, Width1 0, Duration 0; 12 emitters with EmitCount 0 (A-K07, A-K06). Not watched.
  - FX-0004: READ orba is Enabled with Rate 150 and carries EmitCount 15 (A-K06). WATCHED the burst of 15 shows 15 tiny dots within about 6 studs, and the forced continuous stream shows an ember wake along and past the tail (`t0.20_speed0.25_front_d22_solo-orba-burst15_ball-hidden.jpg`, `steady_moving-x60_slowmo0.1_front-follow_d32_all_trails_orba-FORCED-continuous-as-authored-Enabled.jpg`).
  - FX-0007, FX-0010: READ enabled layers that also carry EmitCount (A-K06). Not watched.
- Strength: 4+ examples (2 watched, 4 read only).
- Limits: which playback the owner uses for FX-0003 is not known.

**R-42. Separate loop layers from accent layers by convention.**
- Rule: loop layers carry no emit attributes and are authored Enabled. Accent layers carry EmitCount and EmitDelay and are authored disabled.
- Applies to: looping effects with a start burst.
- Examples:
  - FX-0007: READ 5 emitters without attributes are Enabled; Wind, bigring and shackwave carry EmitCount with EmitDelay 0 (A-T24). Not watched.
- Strength: 1 example (read only).
- Limits: **counter-evidence in the same effect:** its 3 burst layers are authored Enabled true with Rate 15, so the "authored disabled" half is not what this effect does. **Clash with owner rule P-001**, which asks for the emit attributes on every emitter.

### Where each rule candidate went

| Study | Candidate 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| FX-0001 | R-24 | R-09 | R-10 | R-25 | R-02 | R-18 |
| FX-0002 | R-28 | R-09, R-10 | R-01 | R-03, R-02 | R-29 | R-12, R-11 |
| FX-0003 | R-15 | R-40 | R-06 | R-10, R-09 | R-14, R-19 | R-41 |
| FX-0004 | R-38 | R-34 | R-23, R-20 | R-35 | R-36 | R-17 |
| FX-0005 | R-02, R-01 | R-05 | R-36 | R-35 | R-19, R-17 | R-23 |
| FX-0006 | R-31 | R-16 | R-17 | R-32 | R-11, R-15 | R-40 |
| FX-0007 | R-13 | R-11, R-25 | R-37 | R-31 | R-42 | R-36 |
| FX-0008 | R-04 | R-09, R-14 | R-11, Part E1 | R-27 | R-02, R-36 | R-41 |
| FX-0009 | R-33 | R-16 | R-22, R-37 | R-30, R-35 | R-11, R-21 | R-01 |
| FX-0010 | R-07 | R-22, R-14 | R-08 | R-20 | R-26 | R-35, R-39 |

Count: 42 rules. 12 have 4+ examples, 11 have 2 to 3 examples, 19 have 1 example.

---

## Part C. Type recipes

Each recipe rests on the effects named in it. With one example per type, "usual" means "in this example". Timing marked WATCHED comes from frozen frames.

### C1. Explosion (ground area burst)

Example: FX-0001 (watched). Related: the release stage of FX-0008 (read only).

- Type-defining features (READ): every layer is a one-shot burst fired at the same instant from one point; a radial launch in all directions with high Speed and high Drag; flat rings on the ground that grow by Size while pinned; a flash that is largest on its first frame and gone within 0.35 s; a ground mark that outlives the burst; Acceleration 0,0,0.
- Phases (WATCHED, A-T13, A-T14):

| Phase | Time | What shows |
|---|---|---|
| Gather (no delayed layer exists) | 0 to 0.10 s | pillar thinning, halo rings smaller in each still |
| Main | 0.06 to 0.36 s | white core about 0.06 to 0.20 s, arcs strongest 0.10 to 0.36 s, shockwave rings seen 0.20 to 0.55 s |
| Follow-through | 0.36 to 1.45 s | last shards at 0.55 s, smoke gone at 1.10 s, sigil holds to 0.731 s (COMPUTED) and is gone at 1.45 s |

- Layer roles: ground mark (4 decals), flash (pillar and halo rings), radial sparks (2 layers), core that turns into haze (1 layer), shockwave rings (3 layers: one additive, two solid).
- Rules that apply: R-01, R-02, R-09, R-10, R-18, R-24, R-25, R-35.

### C2. Slash (with a built-in hit burst)

Example: FX-0002 (watched).

- Type-defining features (READ, WATCHED): one flat sprite that plays a OneShot flipbook of a crescent sweep; constant Size and fixed Rotation on it, so the sweep is in the artwork; a hit point offset in front of the origin on a nested attachment; a line burst at the hit point, both ways along one axis; everything fires at t = 0; flat in one plane.
- Phases (WATCHED; all layers start at 0 s, no anticipation):

| Phase | Time | What shows |
|---|---|---|
| Flash | 0 to 0.04 s | oversized soft ray burst |
| Main | 0.05 to about 0.30 s | white rings peak near 0.05 s and are gone by 0.18 s; hit bar peaks about 0.10 s; crescent peaks about 0.15 s |
| Follow-through | 0.30 to 1.2 s | sparks to 0.70 s, grey residue to about 1.0 s |

- Layer roles: sweep sprite, dark twin of the sweep, spiky impact rings, faint support rings and arcs, centre glint, frame flash, and a hit group on the nested attachment (two-way line burst, sparks, shards).
- Rules that apply: R-01, R-02, R-03, R-09, R-11, R-12, R-22, R-27, R-28, R-29, R-35.
- Without the crescent layer the build is an impact: 9 of its 11 layers are impact support (A-L06).

### C3. Hit impact (single-point burst)

Example: FX-0005 (watched). The hit group of FX-0002 is a second, partial example.

- Type-defining features (READ): all layers fire at t = 0; burst only; lifetimes 0.125 to 0.4 s and a 0.40 s total; a flash that starts at maximum size and full opacity and collapses; radial full-sphere debris with high Speed and very high Drag; expanding ring layers with ease-out growth and a fade; everything on one attachment at the contact point on an invisible holder; nothing that persists.
- Phases (WATCHED, A-T10):

| Phase | Time | What shows |
|---|---|---|
| Contact flash | 0 to 0.06 s | needle-thin streak flash with a white centre |
| Main | 0.09 to 0.12 s | shards, squares and dots, crescent arcs, thin rings |
| Follow-through | 0.20 to 0.38 s | blue afterglow, faint four-point star at 0.30 s, nothing at 0.38 s |

- Layer roles: contact flash, radial debris in two shapes, shards, expanding rings (one of them a flipbook), star, soft glow (2 layers), background rings.
- Rules that apply: R-01, R-02, R-05, R-17, R-19, R-23, R-25, R-35, R-36.

### C4. Aura

Two builds are in the sample.

**C4a. Body aura from particles.** Example: FX-0003 (watched).

- Type-defining features (READ, WATCHED): emitters on every visible body part of a rig; all layers continuous; LockedToPart true; the limb is the spawn volume (Box, Volume, emitter parented to the Part); near-zero Speed, zero Acceleration and Drag; negative ZOffset on the mass layers; short overlapping lifetimes with fade-in and fade-out.
- Phases: no authored start or end. WATCHED dim at 0.25 s after switch-on and dense at 3.0 s (A-T21). COMPUTED fill time about 1.0 to 1.1 s.
- Layer roles, per body part: dark outer rim (largest, furthest back), mid mass, inner tone (smallest, nearest the body), sparse front threads, sparse drifting layer.
- Rules that apply: R-06, R-10, R-14, R-15, R-17, R-19, R-40, R-41.

**C4b. Character limb aura from beams.** Example: FX-0006 (read only). **UNVERIFIED VISUALLY.**

- Type-defining features (READ): layers hosted on a character's body parts; both ends of every limb beam on the same limb; everything authored enabled (beams scroll by TextureSpeed, emitters run from Rate); LockedToPart true on all 36 emitters; attachments and lights are children of the animated parts; a background column from the ground to above the head.
- Phases (READ): continuous loop as authored, no anticipation and no end. COMPUTED: played as a burst by the emit contract it would last 4.2 s.
- Layer roles (INFERRED from names and properties, not watched): 4 sides x 5 stacked ribbons per limb with one additive core layer, a background column (3 beams at Brightness 0.1), specks, embers, needle sparks, blinking dots, eye flares, haze, 6 PointLights.
- Rules that apply: R-11, R-16, R-17, R-31, R-32, R-40, R-41.

### C5. Projectile body with trails

Example: FX-0004 (watched; the path was a straight line chosen by Claude).

- Type-defining features (READ): one movable host Part that carries every layer; two Trails on attachment pairs that straddle the body; body layers LockedToPart = true; one unlocked emitter with VelocityInheritance 0; all live layers continuous; emission in all directions, so the body has no facing; no impact, ground or shockwave layers and no timeline script.
- Phases: no authored start or end. WATCHED in the tool frames: only the ball at 0.03 s, ball hidden under flames at 0.42 s, steady look at 0.80 s (A-L14, A-T22). Trail Lifetime 0.45 (READ).
- Layer roles: solid core (the Neon ball), main flame body (flipbook), sparks, unlocked embers, glow shell in two scales, twin trail, one dormant layer.
- Rules that apply: R-17, R-20, R-23, R-34, R-35, R-36, R-38.
- Open point: the confidence that it is a thrown projectile is medium. No script moves it, and a swung, hand-attached fire aura fits the same build.

### C6. Spinning disc (wheel) with a start burst

Example: FX-0007 (read only). **UNVERIFIED VISUALLY.**

- Type-defining features (READ): a centre plus 8 rim attachments every 45 degrees with beams from centre to rim; rim trails between two radii, which draw only when the host rotates or travels; flat pinned sprites with high RotSpeed stacked on the hub; continuous core layers with one-shot rings at t = 0; one flat anchored disc with Transparency 1 as the only host; LockedToPart true on the four hub sprites.
- Phases (COMPUTED): no anticipation; three bursts at t = 0 finish by 0.50 s; the loop is open-ended; after shutdown the last fade reaches Transparency 1 at 0.7 s and the last particle expires at 0.9 s.
- Layer roles (INFERRED from names and properties, not watched): spokes (2 stacked beams each), rim trails, hub sprites (soft + outline twin, flipbook slash), start burst (2 ring layers and a wind swirl), sparkles in two sizes.
- Rules that apply: R-11, R-13, R-16, R-22, R-25, R-31, R-36, R-37, R-38, R-42.
- Open point: the use (ground aura, thrown disc, or one of many copies) cannot be read.

### C7. Scripted full move (charge-up into a caster-centred ground burst)

Example: FX-0008 (read only). **UNVERIFIED VISUALLY.**

- Type-defining features (READ): a two-stage script; inward motion during the charge against outward motion at the release; continuous charge layers switched off at or before the release; a release built from instant-on layers; everything placed relative to the caster with a shared radius of about 20 studs; a character lock (WalkSpeed 0) and an animation for the length of the move.
- Phases (READ from the script; dissipation COMPUTED):

| Phase | Time | What runs |
|---|---|---|
| Charge-up | 0 to 2.25 s | arm fire, ground ring and aura (off at 1.25 s), 96 inward streaks from 0.45 s |
| Release | 2.25 s, lasting 0.35 s | Emit bursts, a 0.3 s Enabled window on 8 emitters, 4 meshes that grow while fading, 120 cones on a circle |
| Dissipation | to about 3.40 s | wind and embers |
| End of script | 5.0 s | WalkSpeed back to 16 |

- Layer roles (INFERRED from names, properties and the script, not watched): charge (arm fire, inward streaks, ground ring, aura); release (ground sprite stack, flash, dark contrast layers, 8 burst layers, 10 wind layers, grow-and-fade meshes, cone ring, counter-rotating trail rings, surround wind, embers).
- Rules that apply: R-02, R-04, R-09, R-11, R-14, R-27, R-36, R-41.
- It has no sound, light, beam or camera shake (A-K02, A-C15).

### C8. Vortex column (one-shot)

Example: FX-0009 (read only). **UNVERIFIED VISUALLY.**

- Type-defining features (READ): closed rings of curved beams around one vertical axis with the texture scrolling along the ring; several rings at different heights, radii and widths; flat sprites spawned along a tall thin pole, all spinning one way; a flat radial ground burst at the base; FaceCamera false; LockedToPart on every firing emitter; one-shot trigger with a 1 s beam window.
- Phases (COMPUTED): everything at t = 0; core pulse 0 to 0.3 s; opening swirl 0 to 0.7 s; beams cut at 1.0 s; last particle dies at 1.8 s.
- Layer roles (INFERRED from names and properties, not watched): beam rings (4 rings x 3 textures), axis discs, core pulse, opening swirl, ground discs, ground dust ring (4 smoke layers), 2 dormant layers.
- Rules that apply: R-01, R-11, R-16, R-21, R-22, R-30, R-33, R-35, R-37.
- Open point: a sustained tornado needs an outside re-trigger. The second `Workspace.Tornado` was not studied.

### C9. Portal (environmental loop)

Example: FX-0010 (read only). **UNVERIFIED VISUALLY.**

- Type-defining features (READ): a persistent loop with no delays, script or cleanup; one flat plane (a thin upright host plate with all emission along its normal); a stack of concentric flat discs on one centre attachment; seamless spin on the hard discs; depth order by ZOffset; particles leaving the face along the normal.
- Phases (READ, COMPUTED): continuous; spawn-in to steady state about 3.6 s; tail after disabling about 3.6 s. Disc respawn cycles 1.0 s, 1.43 s and 2.0 s.
- Layer roles (INFERRED from names and properties, not watched): backing disc, smoke halo behind, glow disc, detail discs, flipbook accents, stars, sparks (negative LightEmission), specks with upward drift.
- Rules that apply: R-07, R-08, R-14, R-20, R-22, R-26, R-35, R-37, R-38, R-39.
- Open point: the build cannot tell a summon portal from a decorative one. There is no opening or closing phase.

### Types in the inventory with no studied example

beam, trail, charge-up (on its own), mesh. See Part F.

---

## Part D. Style recipes

Only styles that were WATCHED are described. Build values are READ. Example ids are given for each.

### D0. What the five watched effects share

All five carry the style tags "anime" and "stylized" (FX-0001 to FX-0005).

| Trait | What was seen or read | Examples |
|---|---|---|
| Palette | Each effect stays in one hue family: cool blue; orange-red with white, grey and black; magenta with violet and dark red; warm only; one blue hue. | FX-0001, FX-0002, FX-0003, FX-0004, FX-0005 |
| Texture | Hand-drawn or hand-painted sprites and flipbooks. | FX-0001, FX-0002, FX-0004, FX-0005; grainy flipbook smoke in FX-0003 |
| Shape | Hard graphic shapes against soft glow. | FX-0001, FX-0002, FX-0004, FX-0005. FX-0003 is soft cloud only. |
| Contrast | High in four. Strong hue contrast and moderate value contrast in FX-0003. | FX-0001, FX-0002, FX-0004, FX-0005; FX-0003 |
| Scene lighting | LightInfluence 0 (READ). | FX-0002, FX-0003, FX-0005 |

### D1. Arcane lightning strike

Tags: magical, arcane, electric, hand-painted textures, high contrast, cool blue palette. Example: FX-0001.

| Trait | Recipe |
|---|---|
| Shape language | Circles and radial lines: one vertical tapered pillar, concentric halo rings, a flat round ground sigil with a glyph ring, jagged cracks, curled hook-shaped arcs, thin wiggly streaks. |
| Palette | White core, pale cyan-white pillar, pale teal halo rings, saturated azure lightning, periwinkle and blue-grey smoke, black and dark slate ground marks. No warm colours. READ: 143,225,255 / 75,132,255 / 120,161,255 / 111,145,255 / 124,152,255. |
| Brightness | Peak at about 0.06 to 0.16 s with the centre blown out to white about 12 studs wide. Halo rings and late smoke dim. |
| Contrast | White and azure glows directly over black scorch and dark cracks. |
| Texture | Crisp glyph ring, painted broken-ground plates, streaky swirl rings, a fuzzy spiked ring, soft wispy smoke, lightning as curled brush-like arcs. |
| Timing | 1.45 s. See C1. |
| Density | Dense in the centre for the first 0.3 s, sparse after 0.5 s. 272 particles per play, 170 of them lightning. |
| Built with | Additive and solid twins (R-09), Brightness 0 black (R-10), stacked additive smoke as core (R-18), Brightness 15 on LightEmission 0 layers. |

### D2. Hand-drawn 2D impact frame

Tags: hand-drawn flipbook, 2D impact frame, comic, fire / ember colour, flat horizontal, high contrast. Example: FX-0002.

| Trait | Recipe |
|---|---|
| Shape language | Flat circular shapes in one horizontal plane: a crescent arc, thin ring outlines with sharp spikes, thin concentric arcs, radial streaks. One straight bar with forked tips at the hit point. |
| Palette | Orange-red with yellow hot centres; pure white and mid grey; a near-black backing stroke. No blue, green or purple. READ: 255,65,1 / 255,43,5 / 255,69,12 / 255,40,2 / 255,255,255. |
| Brightness | Very bright peaks with bloom: white rings at 0.05 s, yellow hit bar at 0.10 s. Everything after 0.45 s is dim. |
| Contrast | Pure white and saturated orange against dark, plus a black stroke under the orange. |
| Texture | Inked spikes, brush-stroke marks in the dark crescent, fine streak lines inside the orange crescent. |
| Timing | 1.2 s, white first, colour second, grey last. See C2. |
| Density | Medium at the peak, sparse after 0.30 s. 356 particles per play, but one crescent and one hit bar. |
| Built with | Sweep inside a flipbook (R-28), dark twin (R-09), faint white support layers at LightEmission 0 (R-11), frame flash (R-03), lit layers at LightEmission 1 to 2 with Brightness 5. |

### D3. Dark-energy flipbook smoke aura

Tags: magical, dark-energy, body aura, looping, flipbook smoke. Example: FX-0003.

| Trait | Recipe |
|---|---|
| Shape language | Soft cloud mass with a ragged, flame-licked edge; a rounded halo that follows the body outline; thin curly threads as the only linear shape. No rings, spikes or stars. |
| Palette | Hot magenta and pink (dominant), violet, dark red to maroon and near-black (rim). No white, yellow or blue. READ: 188,31,125 / 207,15,241 / 56,0,12. |
| Brightness | Medium-high saturated colour with mild bloom on the pink. No white-hot core. |
| Contrast | Strong hue contrast, moderate value contrast. The dark rim outlines the aura on light backgrounds. |
| Texture | Grainy, speckled smoke and flame flipbooks (4x4) with soft edges. Particles cover what is behind them. |
| Timing | Loop. Particle life 0.7 to 1 s, opaque at half life. |
| Density | Dense: COMPUTED about 500 particles per second, about 426 alive. |
| Built with | LightEmission 0 with Brightness 10 / 6 / 2.5 (R-17), three tones by ZOffset and size (R-14), mass behind the body (R-15), symmetric fade (R-06). |

### D4. Cartoon (cel-like) fire

Tags: cartoon fire, cel-like, high saturation, warm-only palette, spiky starburst, comet tail, no smoke. Example: FX-0004.

| Trait | Recipe |
|---|---|
| Shape language | Round core with a spiky radial starburst; small curled flame licks on the core edge; thin straight needle sparks; a flat-headed ribbon tail tapering to a sharp point. |
| Palette | Warm only. On screen: saturated yellow core, orange middle, red-orange halo, dark red outer rays. READ: every keypoint R 255, G 8 to 93, B 0. No white, no smoke, no dark layer. |
| Brightness | Very bright core with bloom. The centre is saturated yellow, not white. |
| Contrast | High on a dark background, lower against bright sky. |
| Texture | Hand-painted, cel-like flame shapes with crisp edges for core and tail; soft blurred rays for the halo. |
| Timing | Loop. Lifetimes 0.35 to 0.85 s, trail 0.45 s. |
| Density | Dense core, medium halo, sparse sparks (about 15 visible), sparse ember dots. |
| Built with | Mid LightEmission 0.45 to 0.7 with Brightness 4.375 to 10 (R-17), flat Transparency with shrink-to-end (R-36), shoot and brake (R-35), glow in two scales (R-20, R-23), twin trail (R-34). |

### D5. Clean monochrome energy

Tags: energy, magical, clean, monochrome blue, sharp shapes, glow. Example: FX-0005.

| Trait | Recipe |
|---|---|
| Shape language | Sharp and thin: needle streaks crossing at a point, a four-point star, leaf-shaped shards, small squares and dots, crescent arcs, thin ring outlines. No smoke. |
| Palette | One hue family: white core, light blue to saturated royal blue. READ: 53,96,253 to 129,142,255, constant per layer. White comes from brightness and overlap, not from a white colour. |
| Brightness | Very bright at the start (white centre from 0.01 to about 0.12 s), dim deep blue by 0.30 s. |
| Contrast | Pure white shapes and saturated blue on dark. Still separates on grey and against bright sky. |
| Texture | Clean, flat sprites with crisp edges, plus soft glow sprites. No noise. |
| Timing | 0.40 s. See C3. |
| Density | Medium-low: about 30 small sparks, about 5 shards, a handful of streaks, arcs and rings, one star. 54 particles per play. |
| Built with | Over-bright non-additive colour (R-17), dark-to-light layer order (R-19), hard shapes shrink and soft shapes fade (R-36), random planes (R-23). |

### Styles not yet verified

These come from effects that were not watched. Their tags are inferred from properties. Do not describe them as seen.

| Inferred style tags | Effect |
|---|---|
| saturated blue energy, stacked scrolling ribbons, additive hot core, white-hot highlights, violet accent, faint atmosphere column, over-bright unlit | FX-0006 |
| neutral white/grey palette, alpha-blended core with Brightness multipliers, faint additive rings, soft + outline twin, stylised flipbook slashes, tapered spokes, hollow hub | FX-0007 |
| overbright additive, blue-to-red lifetime gradient, flipbook sprites, dark contrast layers, very faint wind, neon meshes, stylised anime energy | FX-0008 |
| monochrome, faint additive stacking, oversized soft sprites, layered texture ribbons, no hue | FX-0009 |
| blue-violet, additive glow, bright core with dim rim, layered disc stack, flipbook accents, dense specks | FX-0010 |

---

## Part E. Changing an effect safely

Source: the Parameters table of each breakdown. **The risks are INFERRED. None of these changes was tested.** Never change a library original: work on a clone (owner rule P-003).

`tools/vfx_controls.lua` applies the grouped changes E1, E2, E3 and E5 to every layer at once. READ from the file: it leaves any Speed of 0.05 or less unscaled, and it does not change part sizes, textures, orientation or ZOffset. Two differences from the breakdowns are open: five breakdowns put ZOffset in the size set (E1) and the tool does not change it; the tool's header lists beam texture length under Scale, while the FX-0006 breakdown lists TextureLength (TextureMode Stretch) under "leave".

### E1. Size (one factor k)

| | What | Examples |
|---|---|---|
| Change together | Every Size keypoint value and its envelope, on every layer | all ten |
| | Every real Speed (not the pinning speeds) | FX-0001, FX-0002, FX-0003, FX-0004, FX-0005, FX-0006, FX-0007, FX-0008, FX-0009, FX-0010 |
| | Acceleration | FX-0004, FX-0005, FX-0006, FX-0008, FX-0009, FX-0010 |
| | Attachment offsets (hit point, trail pairs, rim and ring positions) | FX-0002, FX-0004, FX-0006, FX-0007, FX-0008, FX-0009 |
| | Beam Width0 / Width1 and CurveSize0 / CurveSize1 | FX-0006, FX-0007, FX-0009 |
| | ZOffset | FX-0002, FX-0003, FX-0004, FX-0006, FX-0007 |
| | The host part, when it is a visible layer or a spawn volume | FX-0004, FX-0006, FX-0007, FX-0009, FX-0010 |
| | Light Range; trail MinLength | FX-0006; FX-0004, FX-0007 |
| | Radii, offsets and tween goals written in a script | FX-0008 |
| Leave alone | Drag, Lifetime, Rate, SpreadAngle, Transparency, RotSpeed, TimeScale, TextureSpeed | FX-0001, FX-0002, FX-0004, FX-0005, FX-0006, FX-0009, FX-0010 |
| | The pinning speeds (0.001, 0.01 and similar) | FX-0001, FX-0002, FX-0004, FX-0005 |
| Risk | Size alone bunches large sprites in the centre or leaves debris that barely leaves it. Speed alone sends small particles past the rings. | FX-0001, FX-0002, FX-0005 |
| Can change alone | The size of one glow layer, if all its keypoints take one factor and the larger copy stays larger | FX-0004 |

`Model:ScaleTo` is named for the models FX-0007, FX-0009 and FX-0010. Whether it scales every layer was not tested.

### E2. Timing (one factor t, t above 1 = longer)

| | What | Examples |
|---|---|---|
| Multiply by t | Every Lifetime | FX-0001 to FX-0009 |
| | EmitDelay, EmitDuration, beam on-time, trail Lifetime, cleanup delay, script waits | FX-0001, FX-0004, FX-0006, FX-0007, FX-0008, FX-0009 |
| Divide by t | Speed, Drag and RotSpeed of moving and spinning layers | FX-0001, FX-0002, FX-0004, FX-0005, FX-0007, FX-0009 |
| | Beam TextureSpeed | FX-0006, FX-0007, FX-0009 |
| | In loops: Rate, so Rate x Lifetime stays the same | FX-0003, FX-0004, FX-0007 |
| Divide by t squared | Acceleration | FX-0004, FX-0005 |
| Other way | Set the same TimeScale (1/t) on every emitter. Beams still need their own change (FX-0009). | FX-0001, FX-0005, FX-0009, FX-0010 |
| Follows by itself | A OneShot flipbook stretches to the new Lifetime | FX-0003, FX-0004, FX-0007 |
| Risk | Lifetime alone changes reach, density and turn. A 0.04 s flash can fall under one frame. A hit much longer than about 0.6 s stops reading as a hit. | FX-0001, FX-0002, FX-0005 |
| Never alone | Lifetime, RotSpeed or Rate of the seamless discs. Use TimeScale. | FX-0010 |

### E3. Colour

| | What | Examples |
|---|---|---|
| Change together | All layers in one pass, keeping each layer's own tone (dark-to-light order, small hue differences) | FX-0001, FX-0002, FX-0003, FX-0004, FX-0005, FX-0006 |
| | Host part colour, trail colour, light colour, mesh and decal colour | FX-0001, FX-0004, FX-0006, FX-0008 |
| | Color with Brightness: Brightness multiplies the colour, so pale colours turn white sooner | FX-0003, FX-0005, FX-0006, FX-0007, FX-0009 |
| Can change alone | The tint of white support layers; the colour of one constant-colour layer | FX-0002, FX-0007, FX-0009, FX-0010 |
| No effect | Color on a Brightness 0 layer. A dark texture stays dark. | FX-0001, FX-0002 |
| Risk | Dark hues look weak on additive layers. Layers with negative LightEmission may not recolour as written. Texture pixels may carry their own colour. | FX-0001, FX-0002; FX-0008, FX-0010; FX-0004 |

### E4. Direction

| | What | Examples |
|---|---|---|
| Can change alone | Rotate or move the attachment, the host or the model. Nested attachments follow. | FX-0001, FX-0002, FX-0007, FX-0010 |
| Change together | Per-sprite Rotation on a sweep and on its dark twin. The hit offset does not turn with it. | FX-0002 |
| | For a surface hit instead of an all-round burst: SpreadAngle on debris and rings, plus the attachment's Orientation | FX-0005 |
| | Spin direction: the sign of RotSpeed with the sign of beam TextureSpeed | FX-0009 |
| | Trail attachment pairs stay symmetric and perpendicular to travel | FX-0004 |
| Never alone | The flat set: VelocityPerpendicular + pinning Speed + EmissionDirection + SpreadAngle 0,0 | FX-0001, FX-0002, FX-0005 |
| | The line-burst set: EmissionDirection Left + InAndOut + SpreadAngle (5,5) + Rotation 90 | FX-0002 |
| | A single attachment inside a plane (do not rotate 'Fx' by itself) | FX-0007 |
| Watch for | World-space Acceleration stays "up" when the effect turns. An absolute world Y in a script (Y = -3) does not follow the floor. | FX-0010; FX-0008 |

### E5. Intensity

| | What | Examples |
|---|---|---|
| Can change alone | EmitCount or Rate of a multi-particle layer | FX-0001, FX-0002, FX-0004, FX-0005, FX-0006, FX-0009, FX-0010 |
| | Brightness of one layer | FX-0001, FX-0004, FX-0005, FX-0006, FX-0008, FX-0010 |
| | The middle Transparency keypoint of a layer, on every copy of that layer (the first and last keypoints stay as authored) | FX-0001, FX-0003, FX-0005, FX-0009 |
| Change together | Count and starting Transparency of a faint stacked layer | FX-0002, FX-0005, FX-0007, FX-0009 |
| | In loops: Rate with Lifetime, if the number alive must stay the same | FX-0003, FX-0007 |
| | Layers that work as a pair or set keep their proportion (two lightning layers, three shockwave layers, core beam and its glow, inner and outer trail) | FX-0001, FX-0006, FX-0004 |
| Leave alone | EmitCount 1 on single-sprite layers (decals, sweep, dark twin). Copies without random rotation overlap exactly. | FX-0001, FX-0002, FX-0005 |
| Risk | The look depends on the target place's Bloom. | FX-0005, FX-0006, FX-0010 |

### E6. Sets that are structural

| Set | Examples |
|---|---|
| LockedToPart and VelocityInheritance flags define the type. Leave as authored. | FX-0003, FX-0004, FX-0006, FX-0007 |
| ZOffset order changes as a set, keeping the order. | FX-0003, FX-0005, FX-0010 |
| Textures: FlipbookLayout must match the new sheet. A single image on a Grid4x4 layer shows one sixteenth of the picture. Preview before use. | FX-0001, FX-0003, FX-0004, FX-0005, FX-0007, FX-0008, FX-0009, FX-0010 |
| A flipbook layer with flat Transparency needs a sheet that ends empty. | FX-0001, FX-0004, FX-0010 |
| Host part on a clone: hide it, anchor it, switch off collision flags. | FX-0001, FX-0002, FX-0004, FX-0010 |
| Burst layers that are authored Enabled: set Enabled false before emitting. | FX-0007 |
| Beam attributes Width0 0, Width1 0, Duration 0: a burst player would shrink the beams to nothing. | FX-0006 |
| Scripted kit: counts and times are in the script, not in the attributes. Do not rename what the script indexes. | FX-0008 |

---

## Part F. What is not known yet

### Not in the sample

| Kind | Missing |
|---|---|
| Types | True beam attack. True trail effect. Charge-up on its own. Mesh-based slash or shockwave. Weapon aura. A second scripted full move. The inventory holds 18 beam, 14 trail, 13 charge-up and 37 mesh rows, all unstudied, and 183 rows of unknown type. |
| Themes | Water. Holy, healing, buff. Shadow. Ice. Poison. Earth. The sample holds lightning and arcane blue, fire (twice), magenta dark energy, blue energy, wind (unwatched), blue-violet portal (unwatched). |
| Styles | Realistic. Sci-fi. Any style with sound or camera shake. All five watched effects are tagged anime and stylized. |
| Second examples | Every type recipe in Part C rests on one studied effect, except the aura (two builds, one watched). |

Candidates for the next batch are listed in `STUDY_PROGRESS.md`.

### Not watched

- FX-0006, FX-0007, FX-0008, FX-0009 and FX-0010 were not watched. Their look, their textures and the look of their negative LightEmission layers are UNVERIFIED.
- The folder `frames/FX-0006/` holds 3 frame files (`loop_front-d13_authored_all.jpg`, `t0.03_front_contract_all.jpg`, `t0.12_front-far_contract_all.jpg`) but no playback study exists for them. They were not described and not used in this guide.
- Kaboom Two and Three and the sibling Normal Hit were read, not watched.
- The second `Workspace.Tornado` (25 emitters) was not studied.

### What the tools cannot observe

- **Continuous motion.** Playback is a set of stills. Easing, flicker, flipbook playback and spin direction were not seen in motion.
- **Sound.** Claude cannot hear. None of the ten effects holds a sound.
- **Scripted moves in play.** The timeline of FX-0008 was read from its script. It needs a character, an animation and Play mode.
- **Real paths.** Moving frames use a straight line chosen by Claude.
- **Effects on a moving character.** Both auras were read or watched on a standing rig.
- **The game's lighting.** Frames show the reference place's Bloom and ColorCorrection. Another place will show the same values differently.
- **Texture pictures**, unless rendered in Studio and captured. Catalogue names are hints.
- **Cost.** Particle counts are COMPUTED. Frame rate and overdraw were not measured.

### Open points inside the studied effects

- FX-0001: why the core and arcs are not visible from high and top views.
- FX-0002: the draw order of the dark twin against the orange crescent.
- FX-0003: which playback the owner uses (loop or Emit), and the exact fill time after switch-on.
- FX-0004: the glow solo frame shows about 16 to 19 studs where about 11 was expected; the outer trail head width is 16 studs COMPUTED and about 13 from pixels.
- FX-0005: Impact streaks were WATCHED at about 7 to 8.5 studs while the READ Size is at most 6.45; BackGround was WATCHED at about 2.9 studs where the Size curve gives about 2.0.
- FX-0007: whether the 4 disabled trails were turned off on purpose; how fast the host spins.
- FX-0009: which sign of RotSpeed and TextureSpeed gives which visible direction.
- Drag: two models of reach are in use (Speed / Drag, and a half-life model that gives about 1.44 times more). Neither was measured.

### Not tested

- No rule of Part B was tested by building an effect.
- No change of Part E was tried on a clone.
- The auto inventory's type rules were not checked against watched effects beyond these ten. For the ten, see A-K13.

[FX-0001]: breakdowns/FX-0001-kaboom-one.md
[FX-0002]: breakdowns/FX-0002-slash.md
[FX-0003]: breakdowns/FX-0003-ssjr-aura.md
[FX-0004]: breakdowns/FX-0004-hiken.md
[FX-0005]: breakdowns/FX-0005-power-hit.md
[FX-0006]: breakdowns/FX-0006-blue-beams.md
[FX-0007]: breakdowns/FX-0007-wind-barrage.md
[FX-0008]: breakdowns/FX-0008-lilac-explosion.md
[FX-0009]: breakdowns/FX-0009-tornado.md
[FX-0010]: breakdowns/FX-0010-portal.md

## Facts learned building NEW-022 Sky Slash (2026-12-09, watched)
- Flat layers (Orientation VelocityPerpendicular) with **Speed 0 do not render** when played with Emit in a playtest. Use **Speed 0.1**, as the owner's Navy Ink and Azure X arcs do.
- On a Part, a **Disc** shape with Outward sends particles along the part's up axis, not round the disc. A **Cylinder, Surface, Outward** shape on a flat part sent them out flat, though mostly to one side.
