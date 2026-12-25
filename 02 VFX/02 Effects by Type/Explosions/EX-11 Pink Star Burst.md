---
tags: [vfx, effect, explosion, studied]
---
> [!tldr] TL;DR
> - Magic star burst with a charge-up (holy or star power, level-up).
> - 33 emitters, 2243 particles
> - Watched + read 2026-12-09

# EX-11 Pink Star Burst

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 
> 

| | |
|---|---|
| **Type** | Explosion |
| **Use** | Magic star burst with a charge-up (holy or star power, level-up). |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Explosion > Only Explosion > **Pink Star Burst** (old name `starsplosion`) |
| **Built from** | Particles, Ring1 and Ring2 parts, 33 emitters. |
| **Layers** | 33 emitters, 2243 particles per play (EmitCount sum) |
| **Colours** | `ff80f2` `ffca3c` `000000` `5490ff` `905bff` `cf22ff` `ff6fad` `1e6dff` `f7d477` `7889ff` `417dff` `6767ff` |
| **Evidence** | Watched (video, 2 angles) + every property read in Studio, 2026-12-09 |

**What you see:** A pink-white diamond star flashes (0.03 s), shrinks to a small golden 4-point star (0.07–0.13 s), then grows into a purple glow orb with a cross star (0.17–0.4 s). It bursts (0.5 s) into a flat pink ring with a horizontal lens line and sparkle shards, and fades by ~1.5 s.

**Video:** `11 starsplosion.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/11 starsplosion shot2.jpg`, `sheets/11 starsplosion shot3.jpg`, `sheets/11 starsplosion shot4.jpg`

**How it's built**
- **Charge, then burst, by EmitDelay.**
  - 0 s: StartingStar, Star1, Glow2.
  - 0.12–0.2 s: Star2/3, GlowRing, lensFlare, RainbowRing and the reachify ring/line.
  - 0.32 s: the burst (Shards ×15 ×6, Symbols ×15, and `specs` ×**1000** ×2 at Brightness 25).
- Palette: pink `ff80f2`, periwinkle `7889ff`, gold `f7d477`, violet `905bff`.

**Worth reusing**
- The charge-up shrinks a star before the burst (big, then small, then big). The pause is what sells the burst.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 3 | 3 | Star1, Glow2, StartingStars |
| 0.12 | 1 | 2 | reachifyring |
| 0.15 | 9 | 14 | Star2, Glow, GlowRing, Star3, lensFlare, GlowRing2, Impact, reachifylineglow, RainbowRing |
| 0.20 | 1 | 1 | reachifyline |
| 0.30 | 1 | 1 | Glow2 |
| 0.32 | 18 | 2222 | Shards ×2, Shards2 ×2, Shards3 ×2, Stars ×2, specs ×4, Symbol2 ×2, Glow3, Symbol1 ×2, Glow |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Particles**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star1 | 15590535821 shape | 1 | 0 | ff80f2 | 0:13.86 → 1:0 | 0.1 | 0.1 | FacingCamera | 1 / 5 | 10 |
| Star2 | 8535194548 flare | 1 | 0.15 | ffca3c | 0:0 → 1:0 | 0.4 | 0.1 | FacingCamera | 1 / 10 | 10 |
| Glow | 12160798454 glow | 1 | 0.15 | ff80f2 | 0:0 → 1:7.5 | 0.2 | 0 | FacingCamera | 0 / 5 | 0 |
| Glow2 | 12160798454 glow | 1 | 0 | 000000 | 0:7.5 1:7.5 | 0.3 | 0 | FacingCamera | -1 / 10 | 0 |
| GlowRing | 13450667463 ring | 1 | 0.15 | 0:5490ff 0.74:905bff 1:cf22ff | 0:0 → 1:5.5 | 0.8 | 0.05 | FacingCamera | 1 / 15 | 25 |
| Star3 | 17733110991 4x4/OneShot flipbook | 1 | 0.15 | ff6fad | 0:0 → 1:13 | 0.55 | 0.1 | FacingCamera | 1 / 5 | 10 |
| reachifyring | 17708477042 4x4/OneShot flipbook | 2 | 0.12 | 0:ff80f2 1:1e6dff | 0:0 → 1:5.5 | 0.7 | 0.02 | FacingCamera | -0.5 / 5 | 0 |
| Shards | 7046374898 streak | 15 | 0.32 | f7d477 | 0:0 0.05:1.69±1.57 1:0 | 0.25-0.4 | 22.5-45 | VelParallel | 0.4 / 7 | 5.5 |
| Shards2 | 10439119562 spark | 15 | 0.32 | f7d477 | 0:0 0.05:1±0.75 1:0 | 0.25-1 | 33.75-56.25 | VelParallel | 0.4 / 7 | 5.5 |
| Shards3 | 10439119562 spark | 15 | 0.32 | f7d477 | 0:0 0.05:0.68±0.34 1:0 | 0.34-1 | 33.75-45 | VelParallel | 0.4 / 7 | 7 |
| Glow2 | 12160798454 glow | 1 | 0.3 | ff80f2 | 0:7 1:7 | 1 | 0 | FacingCamera | 1 / 5 | 0 |
| Shards2 | 10439119562 spark | 15 | 0.32 | ff80f2 | 0:0 0.05:1±0.75 1:0 | 0.25-1 | 33.75-56.25 | VelParallel | 1 / 10 | 5.5 |
| Shards3 | 10439119562 spark | 15 | 0.32 | ff80f2 | 0:0 0.05:0.68±0.34 1:0 | 0.34-1 | 33.75-45 | VelParallel | 1 / 10 | 7 |
| Shards | 7046374898 streak | 15 | 0.32 | ff80f2 | 0:0 0.05:1.69±1.57 1:0 | 0.25-0.4 | 22.5-45 | VelParallel | 1 / 10 | 5.5 |
| Stars | 8535194548 flare | 15 | 0.32 | ff80f2 | 0:0 0.05:1±0.7 1:0 | 0.34-1.1 | 20-30 | FacingCamera | 1 / 10 | 7 |
| Stars | 8535194548 flare | 15 | 0.32 | 7889ff | 0:0 0.05:1±0.7 1:0 | 0.34-1.1 | 20-30 | FacingCamera | 1 / 10 | 7 |
| specs | 13627608693 4x4/Loop@0 dots | 20 | 0.32 | ff80f2 | 0:0 0.1:0.3±0.2 1:0 | 1-2.2 | 3.75-112.5 | FacingCamera | 0 / 10 | 13 |
| specs | 13627608693 4x4/Loop@0 dots | 20 | 0.32 | 7889ff | 0:0 0.1:0.3±0.2 1:0 | 1-2.2 | 3.75-112.5 | FacingCamera | 0 / 10 | 13 |
| Symbol2 | 16527918009 4x4/OneShot flipbook | 15 | 0.32 | ff80f2 | 0:0±0.4 → 1:0.75±0.4 | 0.75-2 | 10-50 | VelParallel | 1 / 5 | 10 |
| Glow3 | 12160798454 glow | 1 | 0.32 | 417dff | 0:1 0.52:0.77 1:0 | 0.3 | 0 | FacingCamera | 1 / 10 | 0 |
| Symbol1 | 16527898403 4x4/OneShot flipbook | 15 | 0.32 | ff80f2 | 0:0±0.4 → 1:0.75±0.4 | 0.75-2 | 10-50 | VelParallel | 1 / 5 | 10 |
| Symbol2 | 16527918009 4x4/OneShot flipbook | 15 | 0.32 | 7889ff | 0:0±0.4 → 1:0.75±0.4 | 0.75-2 | 10-50 | VelParallel | 1 / 5 | 10 |
| Symbol1 | 16527898403 4x4/OneShot flipbook | 15 | 0.32 | 7889ff | 0:0±0.4 → 1:0.75±0.4 | 0.75-2 | 10-50 | VelParallel | 1 / 5 | 10 |
| lensFlare | 14010452821 flare | 1 | 0.15 | 7889ff | 0:1.8 → 1:0 | 0.8 | 0 | FacingCamera | 1 / 10 | 0 |
| GlowRing2 | 13348146849 ring | 1 | 0.15 | 0:5490ff 0.74:905bff 1:cf22ff | 0:0 → 1:7.5 | 1 | 0 | FacingCamera | 1 / 10 | 0 |
| Impact | 15112965255 burst | 5 | 0.15 | ff80f2 | 0:0±0.4 → 1:7.55±0.4 | 0.15 | 0 | FacingCamera | 1 / 5 | 0 |
| reachifyline | 15380222206 4x4/OneShot flipbook | 1 | 0.2 | 6767ff | 0:1.83 → 1:5.82 | 0.7 | 0 | FacingCamera | 0 / 5 | 0 |
| reachifylineglow | 15393254529 glow | 2 | 0.15 | 916fff | 0:6.98 1:4.69 | 1.1 | 0 | FacingCamera | 0 / 8 | 0 |
| RainbowRing | 17719943256 ring | 1 | 0.15 | ffffff | 0:0 → 1:9 | 0.8 | 0.05 | FacingCamera | 1 / 3 | 25 |
| Glow | 13348146849 ring | 1 | 0.32 | 7889ff | 0:0 → 1:12 | 0.17 | 0 | FacingCamera | 1 / 10 | 0 |
| StartingStars | 13853120945 flare | 1 | 0 | 0:ffa0f7 0.07:ff9ee4 0.23:ff84 | 0:0 → 1:0 | 0.4 | 0.01 | FacingCamera | 0 / 8.5 | 0 |

**Ring1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| specs | 13627608693 4x4/Loop@0 dots | 1000 | 0.32 | ff6937 | 0:0 → 1:0 | 0.75-1.25 | 50 | FacingCamera | 1 / 25 | 10 |

**Ring2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| specs | 13627608693 4x4/Loop@0 dots | 1000 | 0.32 | ff6937 | 0:0 → 1:0 | 0.5-1 | 50 | FacingCamera | 1 / 25 | 10 |

Raw dump: `structure/Pink_Star_Burst.txt` (every property).

Back to [[Explosions]]
