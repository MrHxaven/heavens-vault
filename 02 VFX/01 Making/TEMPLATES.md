---
tags: [vfx, library]
---
# VFX templates — picked from UNSORTED OS RESOURCES.rbxl

Saved 2026-09-24. These are the effects from the user's VFX file that suit the game
(tower-defense hits, explosions, heals, portals). Each entry keeps:

- **Source** — exact path in `UNSORTED OS RESOURCES.rbxl`, so it can be copied into a game as-is.
- **Recipe** — every layer: texture id, orientation, LightEmission (LE), lifetime, size (seq min–max),
  speed, EmitCount (cnt), EmitDelay (dly), flipbook. Enough to rebuild it without the source file.

Full raw data for all 1,051 effects: `my_vfx_records.jsonl` (same folder).

## How the user's effects work (conventions)

- **Emit attributes drive everything.** Emitters carry `EmitCount` / `EmitDelay` / `EmitDuration`
  (on 5.7k / 4.6k / 1.4k of 7.4k emitters). A player script waits `EmitDelay`, calls `Emit(EmitCount)`,
  and if `EmitDuration` > 0 enables the emitter at its Rate for that long. `Rate` on emit-only layers is
  just an editor-preview value. Our `VFXPlayer` module (VFX Showcases → Ai VFX) implements exactly this.
- **Beams animate width**: `EmitDelay`, `Duration`, target `Width0`/`Width1` attributes (588 beams) —
  tween from authored width to the target over Duration.
- **Meshes tween to attribute targets**: `CFrame`, `Size`, `Transparency`, `Roation` (sic), `Duration`,
  `EmitDelay`, `TimeBeforeReset` (191 meshes, 7 effects) — tween to targets, snap back after TimeBeforeReset.
- `TimeScale_Duration` (386 emitters) — freeze-frame trick: emitter TimeScale held for that long.
- **Dark layers use negative LightEmission** (-1, -2, -5, -10) — subtracts light, gives black smoke /
  black outlines without a dark texture.
- **Orientation vocabulary**: FacingCamera for glows/flashes/sparks, **VelocityPerpendicular + tiny
  speed (0.01)** for flat rings/cracks/crescents lying on the attachment plane, **VelocityParallel** for
  streak lines/shards, FacingCameraWorldUp for upright smoke.
- Nearly half the emitters are `LockedToPart` (burst stays with the hit), impacts are usually **one
  attachment** with 5–12 layers all at `EmitDelay` 0 and 0.1–0.5 s lifetimes.
- Flipbooks are mostly **Grid4x4**; sizes use **0 → max** sequences (pop in from nothing).

---

## 1. Hit impacts — "Combat VFX Pact OS" (best fit for tower attacks)

Source: `Workspace.VFXAssets.Particles.Model.Combat VFX Pact OS.<name>` — each is one Part with one
attachment `ATM`, all layers locked, all at delay 0. Length 0.4–0.6 s.

### Normal Hit (0.4 s) — basic tower hit
| layer | tex | orient | LE | life | size | speed | cnt |
|---|---|---|---|---|---|---|---|
| Impact | 13417032203 | VelPerp | 1 | .1–.2 | 0→3.7 | 0 | 5 |
| Lines | 9208578430 | VelParallel | 0 | .3 | 0→.46 | 10–35 | 5 |
| Crescents | 16822259518 | VelPerp | 0 | .2–.4 | 0→2 | .1 | 5 |
| Squares | 1195495135 | FacingCam | 0 | .2–.4 | 0→.1 | 20–40 | 10 |
| Dots | 1084982817 | FacingCam | 0 | .2–.4 | 0→.1 | 20–40 | 10 |
| Glow | 14006332061 | FacingCam | 0 | .2–.4 | 0→2 | 0 | 1 |

### Power Hit (0.4 s) — crit / heavy hit
Normal Hit layers plus: Star 14006783533 (FacingCam, 0→6.5, cnt 1), Glow 6679618752 (LE 1, 0→10, cnt 3),
BackGround 8494150181 (1.2→3, .2 s), Squares2 1084982817, Crescents 14117827133 (Grid4x4, VelPerp, 0→3, cnt 3).

### Sword Hit (0.6 s) — slashing / bleed hit
| layer | tex | orient | life | size | speed | cnt |
|---|---|---|---|---|---|---|
| Main | 16924383752 | VelParallel | .4 | 0→1.95 | 0–40 | 15 |
| BloodMiscs | 7216853129 | VelParallel | .4–.6 | 0→.46 | 0–40 | 15 |
| Splatters | 14431663347 (4x4) | VelParallel | .3–.5 | 0→.75 | 0–30 | 5 |
| BackGround | 14550142746 (4x4) | VelParallel | .3 | 2.5→4 | 0 | 1 |

### Blade Crash (0.5 s) — clash / big melee
Rays 8700410994 (VelPerp, 0→4, cnt 7, zo -1) · Glow 6679618752 (LE 1, 0→7.3) · Lines 13417032203
(VelParallel, LE 3, 20–45, cnt 15) · Squares 9499725747 (4x4, LE 3, 20–60, cnt 15) · BigLines 13417032203
(VelParallel, 0→1.4, 10–60, cnt 15).

### Parry / Block / Perfect Block / Block Break (0.5 s) — shield / armour / "enemy blocked"
Shared kit: Glow 6679618752, Rays 8700410994 (VelPerp ×7), Squares 9499725747 (4x4, LE 3),
Crescents 16822259518 or 11950076234, Impact 13417032203 (VelPerp ×5).
- Parry adds Ring 13450910969 (2x2, cnt 8, 3.3→5), Impact 17317368055 (4x4), BackGround 9281305957.
- Block: Block icon 7948615765, Waves 14762708319 (4x4 VelPerp), BackGround 12385813444.
- Block Break: BreakLeft 18692179165 / BreakRight 18692072001 (speed 10, split halves), Waves 14624767785, Impact 695499847 (cnt 15).

## 2. Explosions — "Kaboom" (One / Two / Three)

Source: `Workspace.VFXAssets.Particles.Kaboom.One|Two|Three` — identical layer sets, Two/Three are the
same blast delayed 0.15 s / 0.3 s (fire all three = a chained triple explosion). One attachment
"Ground Fx", ~1.45 s. Good for mage AoE / boss slam.

| layer | tex | orient | LE | life | size | speed | cnt |
|---|---|---|---|---|---|---|---|
| Flash ×2 | 15133362227 / 14858234881 | FacingCam | 1 | .25–.35 | 0→58.8 | 0 | 1–2 |
| Shockwave (3 variants) | 16674688946, 16673227008, 16673281984 | VelPerp | 1/0 | 0–.65 | 2→19.7 | .01 | 10–25 |
| Crack ×2 | 14695248263 (LE 0, 20), 16961445081 (LE 1, 15) | VelPerp | | 1.45 | fixed | .01 | 1 |
| Ash | 14926541120 | VelPerp | 0 | 1.45 | 17 | .01 | 1 |
| Runic | 16618677089 | VelPerp | 1 | 1.45 | 12 | .01 | 1 |
| Lightning ×2 | 15463104296, 15134959070 (4x4) | VelParallel | 0 | .15–.75 | 3–5 | 45–110 | 85 |
| Smoke | 16154385929 (4x4) | FacingCam | 1 | .65–1.15 | 10 | 10–65 | 35 |

## 3. Fireworks — celebratory burst (wave cleared / summon reveal)

Source: `Workspace.VFXAssets.Particles.Fireworks` — ~25 unique layers (duplicated set), 1.7 s, delays 0 / 0.2 / 0.35.
Core: crescents 12506188119 / 12506171596 (VelPerp, lit + black pairs), shards 8114157061 & rectangleshards
13459251573 (4x4) VelParallel, smallspecs 10205180639 (cnt 100), black/orange puffs 11974778836 (4x4),
blacksmoke 10180479311 (cnt 65), glow 6679618752, flash 12287444075, bigshock 11631861942,
shockwave 11703577707 (VelPerp), Wave 12256570937 (4x4), stars 11932690139, square 1195495135.
Technique: every lit layer has a dark twin (LE 0 black crescents/smoke) for contrast.

## 4. Meteor — boss/ultimate incoming strike

Source: `Workspace.VFXAssets.Particles.Meteor` (Part, 13 attachments, ~11 s incl. a delayed star at 10 s).
- **Curved wind beams**: 12 beams, textures 12171850345 / 13105589524 / 13105633098 (+ 12823611043,
  12191903502 straight), width 4→25, CurveSize 23.8 / -3.9, 100 segments, TextureSpeed 1–2 — the streaks wrapping the rock.
- Impact front (delay .03–.2): Crescents 10558425570 (VelPerp, 0→36, cnt 13), Shockwaves 13875556025 / 10269759573 /
  12216496300, Circles 10269309720 — all VelPerp with speed 34–50 (rings that fly outward flat).
- Smoke 13181197865 (4x4, FacingCameraWorldUp, delay 1.7), Shards 7545397747 VelParallel, Glow 13875556025.

## 5. FireBall (looping projectile body)

Source: `Workspace.VFXAssets.Particles.FireBall` (Model, 2 attachments + "Air"/"Specs/Embers").
Continuous (enabled, rate-based) layered orb: Main Fire 11627083142 (8x8, rate 50, speed 11.7), Aura
15930472432 (4x4), bubble ring 15930825801 (4x4, LE 1), extra fire sheets 15930534868 / 15930409331 /
15930481564 (8x8), 16083872452 / 16083855593 / 16083817816 (4x4/8x8), Light 8985593494 (VelParallel, rate 240),
Embers 15841621175 (8x8), Smoke 12441202218 (8x8), Specs 10953167939, Air rings 10859315454 (VelPerp, LE 4, negative speed = sucked inward).

## 6. Healing — "Skyrim Healing" (Support class heal)

Source: `Workspace.Skyrim Healing` (Part, 1 light, looping ~3 s).
Orb: RingBG 12414215754 (8x8), LightRays 8905957078 (VelPerp, 3 s), Light 1084999891, Ring 6900421398,
Slashes 89269419999864 (4x4) + 134546616390489 (VelPerp, zo -2). Around: Specs 16543943176 (Sphere shape,
rate 25, slow drift), Cracks 10352563514. Soft, LE 1 throughout.

## 7. Portal — enemy spawn / boss entrance

Source: `Workspace.Portal` (Model, looping, ~3.6 s cycle).
Flat stack on "Effects" (all VelPerp, locked): CenterCircleOutside2Black 134871315187295 (LE 0, zo -4),
CircleCenter 139907108933554 / 137616452433379 / 124649184587590, CircleSmokeMain 70835829488056 / 91740965518228.
Around "PartEffect1": EffectSpecs1–3 127087582325428 / 111088800612397 / 114161130081399 (4x4,
FacingCameraWorldUp, Disc), Eletric 130194649909711 (4x4, Disc), Smoke 133229746174698 (8x8, Disc, zo -3),
Spcs 84026052578030 (rate 100, speed 18–55), dark sparks 15887200134 (LE -10) & 16020762555 (LE -5), Stars 18920754055.

## 8. ImpactFlash — 0.11 s screen-punch flash

Source: `Workspace.ImpactFlash` — one attachment, 12 layers of 15431912045 (VelParallel, speed ±720, life .11,
cnt 20) with some at LE -1/-2 (black streaks) + a big flash 10598374841 (FacingCam, 0→75, cnt 2).
Technique: huge ± speed with VelParallel = instant radial speed-lines; dark twins add contrast. Layer on top of any hit.

## 9. Front — heavy frontal impact / shockwave

Source: `Workspace.Front` (Part, 2 attachments "Emit"/"Emit2" + continuous "Front" sparks).
Emit: EmitFlare 10556525755 (0→26.7, cnt 30, .13–.25 s), EmitImpact2 15407092070 (4x4 VelPerp 0→40).
Emit2 (flat, VelPerp): mainimpact 14674577220 (0→156, life .04, cnt 130 — one-frame punch),
starsmoke 14674577220 (cnt 50), shockwave 14674845469 (0→50, cnt 15), EmitOrangeWind 15269685466 (0→40).
Sparks 8030734851 (VelParallel, Disc, 80–200).

## 10. hiken — flame fist / fire projectile with trail

Source: `Workspace.VFXAssets.Particles.hiken` (Part, 5 attachments, 2 Trails).
Trails outer 10311814822 / inner 10272644797 (.45 s). fireflipbook1 10248712647 (4x4 VelParallel, rate 250),
fire 296874871, glow 10247047209 & radiance 10269759573 (VelPerp), shards 10423008793 (VelParallel 55–75),
orba 8662188503. All mid LightEmission (0.45–0.7) — keeps fire colourful instead of blown out.

---

## How the effects are triggered — from the scripts (read 2026-09-24)

### The emit contract (`saythrt's Mega Pack … EmitScript.EmitVFXv2`)
For everything under the effect's root:
- **ParticleEmitter**: wait `EmitDelay` → `Enabled = true`, `Emit(EmitCount)`, then `Enabled = false` after `EmitDuration`.
  (So an EmitDuration of 0 = pure burst; >0 = burst + stream at `Rate` for that long.)
- **Beam / Trail**: wait `EmitDelay` → `Enabled = true` for `EmitDuration`.
- **Sound**: wait its `Delay` attribute → `Play()`.
Every move kit re-implements a slice of this: `Emit(v:GetAttribute("EmitCount"))` inside a
`GetDescendants()` loop (Skill FireBall `Emit` module, Dissect `EmitCount`, sword `EMIT/EMITALL`,
Szl `EmitAllParticles`, LightningBlast, Water Orb Manager). `EmitAllParticles` in Szl adds `or 1`.

### How full moves are sequenced (LightningBlast, LilacExplosion, Szl, Suiryu, sword.handler)
- **Prefab parts in ReplicatedStorage.Assets**, `:Clone()`d into Workspace at a CFrame off the
  HumanoidRootPart, emitted, then cleaned up with `Debris:AddItem`.
- **Timeline** = nested `task.delay` / `task.spawn` blocks, or **animation markers**
  (`track:GetMarkerReachedSignal("slash1")` etc. — Suiryu, sword.handler) so VFX sync to the animation.
  LightningBlast freezes the anim on a `"ready"` marker (`AdjustSpeed(0)`) while charging.
- **Continuous layers** (charge auras, arm fire, ground circles) are toggled with `.Enabled` on/off
  rather than emitted.
- **Mesh shockwaves / wind**: SpecialMesh or MeshPart + Decal; tween `Mesh.Scale` (or Size) up while
  tweening the Decal's `Transparency` → 1, often with an Orientation spin (e.g. 360° over 0.35–1.5 s).
- **Beams**: grow in by tweening `Width0/Width1` from 0 to authored (Szl Arrow, 1.3 s Cubic Out);
  die by tweening `Width0/Width1` → 0 (0.25–0.75 s Sine), sometimes also `CurveSize`, `Brightness`,
  `TextureSpeed` (sword.handler).
- **Particle size scaling at runtime**: `multNumberSequence(v.Size, k)` rebuilds the Size keypoints ×k
  to grow/shrink an emitter's particles (LightningBlast charge).
- **Impact frame**: a `ColorCorrectionEffect` in Lighting — Saturation -1, Brightness -1, Contrast 6
  for ~0.05–0.1 s (LightningBlast), or Contrast -50 / Saturation -1 for 0.23 s (Szl), then removed.
- **Camera shake**: `CameraShaker` module — `camshake:Shake(Presets.Explosion)`,
  `:ShakeOnce(amp, freq, fadeIn, fadeOut)`, `:StartShake(...)` sustained. Simpler alternative:
  `InGameCameraEffects.CameraEffectsModule` — `CameraShake(plr, intensity, moves, subject, gap)` via
  Humanoid.CameraOffset tweens, `CameraFOV(fov, time)` FOV punches.
- **Flipbook on a Decal**: RenderStepped loop swapping `Decal.Texture` through a preloaded list of 30
  frames (LightningBlast tornado) — `ContentProvider:PreloadAsync` first.
- **Lightning**: `LightningBolt.new(att0, att1, parts)` with MaxRadius, CurveSize0/1, PulseLength,
  PulseSpeed, Thickness, Color, ContractFrom — spawned in loops between random attachments.
- **Bezier streaks**: a trail part flown along a random-midpoint quadratic/cubic bezier into a target
  (`BezierCurve.Play(part, {start, mid, goal}, false, {Duration = .15–.25, LookAt = true})`) — 100 per
  charge, 0.05 s apart (LightningBlast, LilacExplosion, Be Ef Ex `threepointlerp`).
- **Afterimages** (sword.handler): clone the rig, strip clothes, set parts black Plastic at 0.8
  transparency, tween to 1 over 1 s. Orbiting clones = afterimages welded to the target with a rotating
  `Weld.C0`.
- **Eruption ring** (LilacExplosion): 120 cone parts placed on a circle, tweened up + stretched, then
  down + thinned, destroyed after 1 s.

### Reusable systems in the file
| Module | What it does | Call |
|---|---|---|
| `Workspace.CraterEffects` (+Styles, Presets) | Ground-raycast rock effects: Crater, Orbit, Path, Rounded Path, Closed Path, Wall Break, Expanding Crater, Expanding Orbit | `CraterEffects.new("Crater", cframe, {PartCount, Radius, Range, Angle, BlockSize={a,b}, AnimationSpeed, HoldTime})`; parts copy the ground's material/colour; parent = `workspace.DebrisFolder` |
| `Workspace.GroundRocks` | Rocks sprout in a ring, pop up with BodyVelocity, shrink away | `GroundRocks:Play({Pivot, Lifetime, Amount, Radius={10,15}, Size, Velocity={20,40}})` |
| `Workspace.RockModule` | Ring of rocks flat round a point, sink after Duration | `RockModule(originCF, {Radius, Size, PartCount, Duration})` |
| `Workspace.RockScript` | `RockSpawn1/2` (ring, tilted ring) and `RockFlying` (physics chunks) | many positional args |
| `Workspace.DebrisModule` | Physics debris burst with extra gravity, shrinks at 2/3 life | `DebrisModule(originPart, {Amount, Size, Velocity, SpreadFactor, FallSpeed, Duration})` |
| `Workspace.TrailLibrary` | `InwardTrail.Init(part, {Radius, Interval, CurveOffset, Lifetime, Duration, Projectile})` — trails curving into a point (charge-up); `SpiralTrail.Init(part, {Radius, Duration, Position})` — trail spiralling to a target | |
| `InGameCameraEffects.CameraEffectsModule` | CameraOffset shake + FOV tween | see above |
| `FullMoveAssets.*.Modules` | CameraShaker, LightningBolt (+Sparks/Explosion), BezierCurve, PartCache, Maid, RockModule, MuchachoHitbox | |

### Small helper scripts (saythrt's Mega Pack + misc)
- **Chromatic**: every Heartbeat, rotate the hue of all emitter/beam/trail ColorSequences (keeps S/V).
- **SpinScript**: infinite Orientation tween on a part/model/attachment (config values: SpinTrajectory,
  SpinDuration, easing, AttachmentMode).
- **Shake**: jitter an attachment's Position randomly every Stepped (amplitude, agility).
- **Movement / Bobbing**: attachment Position tween, Sine, reversing, infinite (floating motes).
- **Water Orb Manager**: spin 1.5°/frame + emit the Explosion attachment every 2.5 s (looping showcase).
- **Chromatic's Spinners**: attachment orbits on a circle driven by a Sound's PlaybackLoudness (audio-reactive).
- **HexCreation**: disable all, wait 5 s, burst `EXP`, then enable `MainBox` (build-up → reveal).
- **Strength Difference** (ModuleScript) is not logic — it's a saved list of camera CFrame+FOV
  keyframes (a cutscene camera path, exported with UniversalSynSaveInstance).
- **Shiro's CodePreset** is a snippet cheat-sheet (tweens, beziers, emit loops), not a runnable script.

### Other move kits worth mining later (not detailed here)
`FullMoveAssets` — LightningBlast, LilacExplosion, Suiryu Bullet, Skill FireBall (has PartCache, Bezier,
CameraShaker, RockModule), Yinlin / Changli particle sets, Szl Arrow & MythicSlash.
Workspace modules: `CraterEffects` (+Presets/Styles), `RockModule`, `GroundRocks`, `TrailLibrary`
(InwardTrail / SpiralTrail), `InGameCameraEffects`, `DebrisModule`.
