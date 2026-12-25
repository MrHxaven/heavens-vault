---
tags: [vfx, effect, shield, studied]
---
> [!tldr] TL;DR
> - Shield or protection buff held on a unit for as long as the shield lasts (the Medieval King's ult shield on allies; also passives, traits, gear procs, bosses).
> - 13 emitters, 114 particles
> - Watched + read 2026-12-10

# SH-01 Azure Guard Bubble

Deep study · Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Shield |
| **Use** | Shield or protection buff held on a unit for as long as the shield lasts (the Medieval King's ult shield on allies; also passives, traits, gear procs, bosses). |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Shields > **Azure Guard Bubble** (old name `ShieldAura (the match place ReplicatedStorage.Assets.VFX.Effects)`) |
| **Built from** | Part 3.16 studs cube (invisible holder) with 2 attachments: `ATT` 1.55 studs below the root (2 ring emitters) and `ATT2` at the root (11 emitters). 13 emitters, no beams, no meshes. Everything starts Enabled; 12 of 13 are LockedToPart. |
| **Layers** | 13 emitters, 114 particles per play (EmitCount sum) |
| **Colours** | `00aaff` `8b83ff` `00ffff` `0055ff` `ffffff` `55aaff` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-10 |

**What you see:** A see-through blue bubble about the size of the dummy's torso, centred on the chest, with a bright teal rim, a faint rainbow sheen across it and a darker blue halo just outside. In its middle a glowing white-cyan heater-shield icon sits on a bright four-point star flare. Thin pale-blue rings keep drifting up from waist height and spread out, like ripples rising through the bubble (every ~1 s). From the side, cyan wisps curl round the bubble's edge and small blue sparks spray out and stop quickly. From above it reads as a ring with the glow in the middle, so the dome look is camera-facing. It holds steady: no pulse or flicker, just slow motion inside it. Blue, cyan, teal and white only; it covers the torso and leaves head and legs clear.

**Video:** `videos/shield01.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/ShieldAura timeline.jpg`

**How it's built**
- **The bubble is two flat half-ring particles, not a mesh.** `sPIN` ×2, 17574830346 (soft half ring, bright edge), size 2.25, one `00ffff` at ZOffset -5 and one `00aaff` turned 180° at ZOffset 5. Together they draw the full rim; the front one sits in front of the body and the back one behind. Rate 2, life 1, Transparency 1→0.71→0.67→1, so two always overlap and it never blinks.
- **The shield icon.** `ParticleEmitter` 17086063752 (heater shield), `8b83ff`, size 0.75, Brightness 5, LightEmission 1, rate 1.5, life 1, Transparency in 0→0.19 and out 0.7→1. Overlapping lives keep it steady. Light-purple tint, but it renders near white because of the brightness and LightEmission.
- **The core flare.** `STAR` 10598374841 (thin 4-point star) `00aaff`, size 1, Brightness 5, rate 9, life 0.45–0.65; `Glow` 8708637750 `0055ff` grows 0→2.5, very faint (0.87), ZOffset 5. These make the light behind the icon.
- **The rainbow sheen.** `RainbowFlareFX` 12105193694 (chromatic ring), white, size 1.25→2.13, rate 5, life 0.6, Transparency peaks 0.23, spins ±150. That is the oily rainbow film on the bubble.
- **Rising rings.** On `ATT` (1.55 studs down): `Heal Ring` 10269309720 (thin ring) and `Heal Ring` 17251207796 (4x4 broken swirl rings), both `00aaff`, **VelocityPerpendicular** (lie flat), speed 1.25 upward, size 0→2.1/2.3→0 over 3 s, rate 1.1, TimeScale 0.9, LightInfluence 1, **Brightness 0**. They rise about 3.4 studs through the bubble and swell then shrink. Brightness 0 with LightInfluence 1 keeps them pale, lit only by the scene.
- **Curling wisps.** Unnamed `ParticleEmitter` 14471362207 (8x8 swirl arcs), `00aaff`, size 3±1.25→0, Brightness 15, rate 1, life 3, random rotation ±1000. The cyan strokes that wrap round the edge.
- **Faint pulse.** `thingy outwards` 11631861942 (radial spikes) `00ffff`, 0→2.5, Transparency ≥0.86, rate 10, TimeScale 0.8. `Brume` 13365068138 (faint smoke flipbook) `00aaff`, Brightness 25, rate 5, life 0.5–1. Both barely visible: soft haze inside.
- **Sparks.** `Specs1` 10205180639 (dot) `55aaff`, rate 50, speed 0–6.25, Drag 4, VelocityParallel with Squash, spread 460 (all round). `WaterStars` 14960943986 (4-point star) `0055ff`, rate 15, speed 0–12.5, Drag 10, **LightEmission -5**, Brightness 20, not locked, so the only layer that trails behind a moving unit.
- **Colour set:** `00aaff`, `00ffff`, `0055ff`, `55aaff`, `8b83ff` (icon), white.

**Take from it**
- A held shield can be all particles: two half-ring dome particles (front and back ZOffset) + a centre icon + a rainbow ring flare + flat rings rising through it. Overlapping lifetimes (rate × life ≥ 1.5) keep every layer steady with no blinking.
- A shield icon texture in the middle makes "shield" read instantly at small size.
- LockedToPart on everything means it moves with the unit with no lag.

**Watch out**
- Its size is fixed in studs (bubble about 2.25, rings to 2.3), not scaled to the unit: on big or small units it will not fit.
- The dome only looks like a dome from the side; from above it is a flat ring (camera-facing).
- The EmitCount / EmitDelay attributes are left over and unused by ShieldService; do not emit it, it is a loop.
- 13 layers on every shielded ally at once (the King's ult shields all other allies) is a lot of particles: rate 50 Specs1 + 15 WaterStars each.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 11 | 79 | Heal Ring ×2, ParticleEmitter ×2, thingy outwards, Glow, sPIN ×2, Specs1, STAR, WaterStars |
| 0.80 | 2 | 35 | RainbowFlareFX, Brume |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**ATT**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Heal Ring | 10269309720 ring | 0 | 0 | 00aaff | 0:0 → 1:0 | 3 | 1.25 | VelPerpendicular | 1 / 0 | 0 |
| Heal Ring | 17251207796 4x4/OneShot ring | 0 | 0 | 00aaff | 0:0 → 1:0 | 3 | 1.25 | VelPerpendicular | 1 / 0 | 0 |

**ATT2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 17086063752 icon | ? | 0 | 8b83ff | 0:0.75 1:0.75 | 1 | 0 | FacingCamera | 1 / 5 | 0 |
| thingy outwards | 11631861942 burst | 3 | 0 | 00ffff | 0:0 1:2.5 | 1 | 0-0.01 | FacingCamera | 0 / 5 | 0 |
| ParticleEmitter | 14471362207 8x8/OneShot swirl | 0 | 0 | 00aaff | 0:3±1.25 1:0 | 3 | 0 | FacingCamera | 0 / 15 | 1 |
| Glow | 8708637750 glow | 0 | 0 | 0055ff | 0:0 1:2.5 | 1 | 0 | FacingCamera | 0 / 4 | 0 |
| RainbowFlareFX | 12105193694 ring | 5 | 0.8 | ffffff | 0:1.25 1:2.13 | 0.6 | 0.03 | FacingCamera | 0 / 1 | 0 |
| sPIN | 17574830346 ring | 0 | 0 | 00ffff | 0:2.25 1:2.25 | 1 | 0 | FacingCamera | 0 / 4 | 0 |
| sPIN | 17574830346 ring | 0 | 0 | 00aaff | 0:2.25 1:2.25 | 1 | 0 | FacingCamera | 0 / 4 | 0 |
| Specs1 | 10205180639 dot | 0 | 0 | 55aaff | 0:0 0.52:0.27±0.16 1:0 | 0.55-0.95 | 0-6.25 | VelParallel | 1 / 3 | 4 |
| STAR | 10598374841 flare | 0 | 0 | 00aaff | 0:1 1:1 | 0.45-0.65 | 0 | FacingCamera | 1 / 5 | 0 |
| Brume | 13365068138 8x8/OneShot smoke | 30 | 0.8 | 00aaff | 0:2.5 1:2.5 | 0.5-1 | 0 | FacingCamera | 1 / 25 | 8 |
| WaterStars | 14960943986 flare | 76 | 0 | 0055ff | 0:0.2±0.2 → 1:0 | 0.4-2 | 0-12.5 | FacingCamera | -5 / 20 | 10 |

Raw dump: `structure/Azure_Guard_Bubble.txt` (every property).

Back to [[Shields]]
