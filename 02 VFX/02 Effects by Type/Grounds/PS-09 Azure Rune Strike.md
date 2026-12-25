---
tags: [vfx, effect, ground, studied]
---
> [!tldr] TL;DR
> - A blue ground strike: a light pillar (seen once), a rune circle and cracks on the floor, rings and blue lightning. Same kit as Azure Rune Burst, later delay.
> - 12 emitters, 272 particles
> - Watched + read 2026-12-10

# PS-09 Azure Rune Strike

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Ground |
| **Use** | A blue ground strike: a light pillar (seen once), a rune circle and cracks on the floor, rings and blue lightning. Same kit as Azure Rune Burst, later delay. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Particles.Kaboom.Azure Rune Strike` (was `Three`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Part `Three` (25 studs, Transparency 0.8, shows as a blue dome) with a `Ground Fx` attachment of 12 layers. |
| **Layers** | 12 emitters, 272 particles per play (EmitCount sum) |
| **Colours** | `7c98ff` `4b84ff` `8fe1ff` `78a1ff` `6f91ff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.4 s a thin white-blue pillar shoots up, with a bright ground ring splash. Then a rune circle and cracks on the floor with blue lightning bits. Fades by ~1.5 s. The blue dome is the Part itself (Transparency 0.8), not an effect.

**Video:** `videos/batch05.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0281 angles.jpg`

**How it's built**
- **Identical to Azure Rune Burst except `EmitDelay` 0.3 (Two has 0.15).** The pillar showed in this film and not in Two's. Since the layers are the same, the pillar is most likely the fast `Lightning` streaks (speed 45–110, ×85) caught lined up, not a separate layer. **Unverified**.
- Floor marks: `Crack` (16961445081), `Runic` rune circle (16618677089), `Ash` (14926541120), dark crater (14695248263), all life 1.45, flat.
- `Shockwave` ×3 rings with life 0–0.65, `Smoke` 4x4 at speed 10–65, `Flash` ×2.
- All light blue `6f91ff`–`8fe1ff`.
- The same kit is already studied as Kaboom **One** (FX-0001, `catalog`).

**Worth reusing**
- A rune strike: flat rune + crack + ash decals (life ~1.5) under a fast flash and rings.
- Hide the 25-stud Part (Transparency 1) before use.

ChatGPT check: labelled "wind-up flash / lock-on". Wrong: a ground strike.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.30 | 12 | 272 | Ash, Crack ×2, Runic, Lightning ×2, Flash ×2, Smoke, Shockwave ×3 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Ground Fx**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Ash | 14926541120 burst | 1 | 0.3 | 7c98ff | 0:17 1:17 | 1.45 | 0.01 | VelPerpendicular | 0 / 0 | 0 |
| Crack | 16961445081 crack | 1 | 0.3 | 7c98ff | 0:15 1:15 | 1.45 | 0.01 | VelPerpendicular | 1 / 6 | 0 |
| Runic | 16618677089 rune | 1 | 0.3 | 7c98ff | 0:12 1:12 | 1.45 | 0.01 | VelPerpendicular | 1 / 6 | 0 |
| Lightning | 15463104296 4x4/OneShot flipbook | 85 | 0.3 | 4b84ff | 0:0 0.26:2.59 1:3 | 0.15-0.75 | 45-110 | VelParallel | 0 / 15 | 10 |
| Lightning | 15134959070 4x4/OneShot flipbook | 85 | 0.3 | 4b84ff | 0:5 1:5 | 0.15-0.75 | 45-85 | VelParallel | 0 / 15 | 10 |
| Flash | 15133362227 star | 1 | 0.3 | 8fe1ff | 0:58.78 0.34:4.76 1:0 | 0.35 | 0.01 | FacingCamera | 1 / 5 | 0 |
| Flash | 14858234881 ring | 2 | 0.3 | 8fe1ff | 0:58.78 0.34:4.76 1:0 | 0.25-0.35 | 0.01 | FacingCamera | 1 / 5 | 0 |
| Smoke | 16154385929 4x4/OneShot flipbook | 35 | 0.3 | 78a1ff | 0:10 1:10 | 0.65-1.15 | 10-65 | FacingCamera | 1 / 1 | 3.65 |
| Shockwave | 16674688946 ring | 10 | 0.3 | 6f91ff | 0:2.08 1:19.69±1.55 | 0-0.65 | 0.01 | VelPerpendicular | 1 / 2 | 0 |
| Shockwave | 16673227008 ring | 25 | 0.3 | 6f91ff | 0:2.08 1:19.69±1.55 | 0-0.65 | 0.01 | VelPerpendicular | 0 / 15 | 0 |
| Shockwave | 16673281984 ring | 25 | 0.3 | 6f91ff | 0:2.08 1:19.69±1.55 | 0-0.65 | 0.01 | VelPerpendicular | 0 / 15 | 0 |
| Crack | 14695248263 crack | 1 | 0.3 | 7c98ff | 0:20 1:20 | 1.45 | 0.01 | VelPerpendicular | 0 / 6 | 0 |

Raw dump: `structure/Azure_Rune_Strike.txt` (every property).

Back to [[Grounds]]
