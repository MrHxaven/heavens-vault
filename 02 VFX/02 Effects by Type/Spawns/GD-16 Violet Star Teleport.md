---
tags: [vfx, effect, spawn, studied]
---
> [!tldr] TL;DR
> - A purple star burst with beams and a trail: a teleport.
> - 34 emitters, 137 particles
> - Watched + read 2026-12-10

# GD-16 Violet Star Teleport

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Spawn |
| **Use** | A purple star burst with beams and a trail: a teleport. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Violet Star Teleport` (was `3mod`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | ModuleScript 3mod. 26 emitters, 4 beams. |
| **Layers** | 34 emitters, 137 particles per play (EmitCount sum) |
| **Colours** | `ffffff` `f8a7ff` `be6fff` `2f2323` `b1b1b1` `ff80b9` `cecece` `aca9a9` `b886ff` `ff8ee7` `d08eff` `e7e7e7` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s a small purple spike burst; a few purple specks remain. Small at 64 studs. **Switched on 12-10 (off-at-start layers that can't be emitted, beams/trails or no EmitCount, turned on; `study/refilm-enabled-2026-12-10/sheets/Violet Star Teleport switched on.jpg`):** While moving: a pink-violet swirl orb with violet sparks and a short trail. **Beam pulse 12-10 (`study/refilm-enabled-2026-12-10/videos/pulse01.mp4`):** With its 4 beams pulsed for 0.1 s: a quick violet flame flash and white-blue sparkle column, then a small pink-violet swirl orb that fades fast.

**Video:** `videos/batch23.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0131 angles.jpg`

**How it's built**
- 26 emitters, 4 beams, a trail; `Star` 4x4 Loop ×7, `DiamondSparks`, `Ring` 4x4 Loop.

**Worth reusing**
- Star Loop flipbook bits for a sparkle teleport.

ChatGPT check: the gallery called it "spawn / teleport in". Right.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 34 | 137 | Star, DiamondSparkOut ×3, Background ×2, Ring ×2, Glow ×3, GlowFast ×3, Debris, Dust, HitEff, SmokeSpread ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Aura > Aura**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star | 17229031756 4x4/Loop@30 missing | 3 | 0 | ffffff | 0:0.5±0.2 → 1:2±0.2 | 0.5 | 0.1 | FacingCamera | 0 / 4 | 0 |
| DiamondSparkOut | 17235944377 4x4/OneShot flipbook | 6 | 0 | f8a7ff | 0:2.04±0.2 → 1:1.59±0.15 | 0.8 | 0.1 | VelParallel | 0 / 3 | 0 |
| Background | 17234217232 4x4/Loop@10 flipbook | 4 | 0 | ffffff | 0:0.5±0.2 → 1:1.35±0.2 | 1 | 0 | FacingCamera | 0 / 4.5 | 4 |

**MobExplosions > Explosion > Explosion > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ring | 17229228365 4x4/Loop@10 flipbook | 1 | 0 | ffffff | 0:0 → 1:12 | 0.1 | 0.1 | VelPerpendicular | 0 / 6 | 0 |
| Ring | 17229228365 4x4/Loop@10 flipbook | 1 | 0 | ffffff | 0:0±1 → 1:12±1 | 0.2 | 0.1 | VelPerpendicular | 0 / 6 | 0 |
| WindRing | 9281305957 ring | 4 | 0 | e7e7e7 | 0:0±7 → 1:17±7 | 0.3-0.8 | 0.1 | VelPerpendicular | 1 / 1 | 0 |
| Tornado | 13594163493 crescent | 3 | 0 | e7e7e7 | 0:0±7 → 1:17±7 | 0.2-0.3 | -10-10 | VelPerpendicular | 1 / 1 | 5 |
| Crack | 17422885636 4x4/OneShot flipbook | 1 | 0 | f693ff | 0:0±1 → 1:12±1 | 0.6-0.8 | 0.1 | VelPerpendicular | 0 / 6 | 0 |

**MobExplosions > Explosion > Explosion > Center**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| DiamondSparkOut | 17235944377 4x4/OneShot flipbook | 15 | 0 | be6fff | 0:4±0.2 → 1:2.87±0.41 | 0.9-1.5 | 0.1-80 | VelParallel | 0 / 3 | 10 |
| Glow | 17229031756 4x4/Loop@30 missing | 1 | 0 | ffffff | 0:0 → 1:0 | 0.3 | 0.1 | FacingCamera | 0 / 6 | 0 |
| GlowFast | 17229031756 4x4/Loop@30 missing | 1 | 0 | ffffff | 0:0±7 → 1:17±7 | 0.1 | 0.1 | FacingCamera | 0 / 6 | 0 |
| Background | 17234217232 4x4/Loop@10 flipbook | 3 | 0 | ffffff | 0:0 → 1:4.37±1 | 0.6 | 0-50 | FacingCamera | 0 / 6 | 7 |

**MobExplosions > Explosion > Explosion**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Debris | 14903063302 2x2/Random@0 debris | 7 | 0 | 2f2323 | 0:0 → 1:0 | 0.5-1 | 30-60 | FacingCamera | 0 / 0 | 2 |
| DiamondSparkOut | 17235944377 4x4/OneShot flipbook | 15 | 0 | be6fff | 0:0 → 1:2.87±0.41 | 0.3-0.7 | 0.1-60 | VelParallel | 0 / 2.5 | 10 |
| Dust | 12823974848 4x4/Loop@1 flipbook | 8 | 0 | b1b1b1 | 0:0 → 1:7.31±2.03 | 1-1.5 | 10-70 | FacingCamera | 0 / 0 | 10 |
| HitEff | 17310341235 2x2/OneShot shape | 5 | 0 | ff80b9 | 0:1.5±0.2 → 1:3.54±1.61 | 0.2-0.5 | 10-60 | VelParallel | 0 / 7 | 10 |
| SmokeSpread | 7216851605 smoke | 5 | 0 | cecece | 0:2±2 → 1:6±2 | 0.8-1.5 | 20-70 | FacingCamera | 0 / 0 | 10 |
| SmokeSpreadLine | 7216851605 smoke | 10 | 0 | cecece | 0:2±2 → 1:8±2 | 0.5-0.8 | 10-60 | VelParallel | 0 / 0 | 10 |
| TinySpecks | 14903241353 dots | 15 | 0 | aca9a9 | 0:0 0.18:2.19±0.14 1:1.5 | 0.8-1.3 | 20-60 | FacingCamera | 0 / 0.5 | 2 |
| BackgroundCircles | 17422174011 4x4/OneShot flipbook | 5 | 0 | d08eff | 0:0±2 → 1:4±2 | 0.2-0.3 | 0-50 | FacingCamera | 0 / 2 | 7 |
| DiamondSparkOutFast | 17235944377 4x4/OneShot flipbook | 15 | 0 | be6fff | 0:0 → 1:6.31±0.41 | 0.1-0.2 | 20-150 | VelParallel | 0 / 2.5 | 10 |
| HitEffFast | 17310341235 2x2/OneShot shape | 5 | 0 | ff80b9 | 0:1.5±0.2 → 1:7.67±1.61 | 0.05-0.1 | 80-200 | VelParallel | 0 / 7 | 10 |

**MobExplosions > Explosion > Explosion > Beams > Upward**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| BeamFaint | 17311152201 texture | ? | 0 | b886ff |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 17299939569 texture | ? | 0 | ff8ee7 |  | None | None | FacingCamera | 0.3 / 1 | 0 |

**MobExplosions > Explosion > Trails > Trail2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 17311152201 texture | ? | 0 | ff8ee7 |  | 0.4 | None | FacingCamera | None / 1 | 0 |
| TrailShort | 17299939569 texture | ? | 0 | ff8ee7 |  | 0.2 | None | FacingCamera | None / 1 | 0 |
| Glow | 17229031756 4x4/Loop@30 missing | 1 | 0 | ffffff | 0:0 → 1:0 | 0.45 | 0.1 | FacingCamera | 0 / 6 | 0 |
| GlowFast | 17229031756 4x4/Loop@30 missing | 1 | 0 | ffffff | 0:0±7 → 1:17±7 | 0.1 | 0.1 | FacingCamera | 0 / 6 | 0 |

**MobExplosions > Explosion > Trails > Trail1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Trail | 17311152201 texture | ? | 0 | ff8ee7 |  | 0.4 | None | FacingCamera | None / 1 | 0 |
| TrailShort | 17299939569 texture | ? | 0 | ff8ee7 |  | 0.2 | None | FacingCamera | None / 1 | 0 |
| Glow | 17229031756 4x4/Loop@30 missing | 1 | 0 | ffffff | 0:0 → 1:0 | 0.45 | 0.1 | FacingCamera | 0 / 6 | 0 |
| GlowFast | 17229031756 4x4/Loop@30 missing | 1 | 0 | ffffff | 0:0±7 → 1:17±7 | 0.1 | 0.1 | FacingCamera | 0 / 6 | 0 |

**MobExplosions > Center > Slash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 17299939569 texture | ? | 0 | c758ff |  | None | None | FacingCamera | 0.3 / 1 | 0 |
| Beam | 17299939569 texture | ? | 0 | c758ff |  | None | None | FacingCamera | 0.3 / 1 | 0 |

Raw dump: `structure/Violet_Star_Teleport.txt` (every property).

Back to [[Spawns]]
