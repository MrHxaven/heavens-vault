---
tags: [vfx, effect, hit, studied]
---
> [!tldr] TL;DR
> - White wind crescents ringing a clash point. Owner: "It's good, but wouldn't really recommend."
> - 33 emitters, 154 particles
> - Watched + read 2026-12-10

# GD-14 White Clash Rings

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Hit |
| **Use** | White wind crescents ringing a clash point. Owner: "It's good, but wouldn't really recommend." |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.White Clash Rings` (was `Clash`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Part Clash (1 x 1 x 1). 33 emitters. |
| **Layers** | 33 emitters, 154 particles per play (EmitCount sum) |
| **Colours** | `717171` `ffffff` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** Filmed at 15 studs: at the start bright white crescents ring the point in all directions; at ~0.6 s only small white specks remain. Gone by ~1.2 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/White Clash Rings refilm.jpg`):** Huge white flash with white swirling rings and light rays; from above a white cross flare then a big white sphere.

**Video:** `videos/batch47.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0123 angles.jpg`

**How it's built**
- 33 emitters, all grey `717171`: `Wind crescent` ×6, `winds` ×8, `ss`, `Wind detail`, sizes 1.7 → 10 in 0.2 s.

**Worth reusing**
- A fast-growing crescent cluster for a weapon clash.

ChatGPT check: the gallery called it a "magic circle". It is a clash hit.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 32 | 151 | Wind crescents 1 (6) ×6, Wind detail 2 (3) ×2, ss ×2, winds ×8, ParticleEmitterw ×2, impact2, rayo, FlameWisps ×2, ParticleEmitter ×4, Shockwave2 ×2 ... |
| 3.00 | 1 | 3 | sa |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind crescents 1 (6) | 133406139219651 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Wind crescents 1 (6) | 133406139219651 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Wind crescents 1 (6) | 88845681403526 ring | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Wind detail 2 (3) | 131734519886520 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 15 | 0 |
| ss | 10859315454 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 7 | 0 |
| winds | 15008670938 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 2 | 0 |
| winds | 15021706755 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 2 | 0 |
| winds | 15021706755 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 2 | 0 |
| winds | 15008670938 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 2 | 0 |
| ParticleEmitterw | 18919350112 4x4/OneShot flipbook | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 3 | 5 |
| impact2 | 14734416823 sphere | 1 | 0 | ffffff | 0:0 1:8.77 | 0.2 | 0 | FacingCamera | 0 / 5 | 0 |
| sa | 14590086212 sparkle | 3 | 3 | ffffff | 0:31.24 0.19:0 1:0 | 0.8 | 0 | FacingCamera | 0 / 2 | 0 |
| rayo | 15823517398 8x8/OneShot flipbook | 2 | 0 | ffffff | 0:25 1:25 | 0.2-0.4 | 0.02 | VelParallel | 0 / 15 | 0 |
| FlameWisps | 8099980096 streak | 50 | 0 | ffffff | 0:1 1:1 | 1 | 15 | FacingCamera | 1 / 10 | 0 |
| FlameWisps | 8099980096 streak | 50 | 0 | ffffff | 0:1 1:1 | 1 | 15 | FacingCamera | 1 / 10 | 0 |
| ParticleEmitter | 18707464177 4x4/OneShot flipbook | 7 | 0 | ffffff | 0:0 0.25:13.08 1:22.03 | 0.2-0.6 | 0 | VelPerpendicular | 0 / 8 | 0 |
| Shockwave2 | 15315925771 burst | 5 | 0 | ffffff | 0:0 0.22:16.37 1:29 | 0.2 | 0.01 | VelPerpendicular | 0 / 3 | 0 |
| Shockwave1 | 15314587909 burst | 5 | 0 | ffffff | 0:0 0.22:16.37 1:29 | 0.2 | 0.01 | VelPerpendicular | 0 / 3 | 0 |
| ParticleEmitter | 15667561065 4x4/OneShot flipbook | 7 | 0 | ffffff | 0:0 0.3:9.56 1:19.89 | 0.2-0.6 | 0 | VelPerpendicular | -3 / 8 | 0 |

**FloorAT**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ss | 10859315454 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 7 | 0 |
| winds | 15008670938 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 2 | 0 |
| winds | 15021706755 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 2 | 0 |
| winds | 15021706755 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 2 | 0 |
| winds | 15008670938 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 2 | 0 |
| Wind crescents 1 (6) | 133406139219651 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Wind crescents 1 (6) | 88845681403526 ring | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 5 | 0 |
| Wind crescents 1 (6) | 133406139219651 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 1 | 0 |
| Wind detail 2 (3) | 131734519886520 wind | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 1 / 15 | 0 |
| ParticleEmitter | 18707464177 4x4/OneShot flipbook | 7 | 0 | ffffff | 0:0 0.25:13.08 1:22.03 | 0.2-0.6 | 0 | VelPerpendicular | 0 / 15 | 0 |
| ParticleEmitterw | 18919350112 4x4/OneShot flipbook | 0 | 0 | 717171 | 0:1.74 → 1:19.01 | 0.2-0.4 | 0 | VelPerpendicular | 0 / 3 | 5 |
| Shockwave1 | 15314587909 burst | 5 | 0 | ffffff | 0:0 0.22:16.37 1:29 | 0.2 | 0.01 | VelPerpendicular | 0 / 5 | 0 |
| Shockwave2 | 15315925771 burst | 5 | 0 | ffffff | 0:0 0.22:16.37 1:29 | 0.2 | 0.01 | VelPerpendicular | 0 / 5 | 0 |
| ParticleEmitter | 15667561065 4x4/OneShot flipbook | 7 | 0 | ffffff | 0:0 0.3:9.56 1:19.89 | 0.2-0.6 | 0 | VelPerpendicular | -3 / 15 | 0 |

Raw dump: `structure/White_Clash_Rings.txt` (every property).

Back to [[Hits]]
