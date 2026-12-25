---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - Sparkly star orb with a starry smoke tail: a magic or celestial shot.
> - 17 emitters, 210 particles
> - Watched + read 2026-12-09

# PR-04 Violet Stardust Bolt

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | Sparkly star orb with a starry smoke tail: a magic or celestial shot. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Violet Stardust Bolt** (old name `Stardust`) |
| **Built from** | Part 2x2x2. 4 trails, 13 emitters. |
| **Layers** | 17 emitters, 210 particles per play (EmitCount sum) |
| **Colours** | `4f49ff` `4558ff` `ffc766` `7e7ad0` `ffdd99` `6d53ff` `ffde59` `7b2eff` `000000` `fff694` `45576a` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A violet-white sparkly star orb with a dark blue starry smoke tail and gold sparkles. Violet, blue, gold, white. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Stardust Bolt refilm.jpg`):** Big soft violet-white glowing ball with dark smoky edges; loops.

**Video:** `batch2 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-04 Violet Stardust Bolt.jpg`

**How it's built**
- **Four trails** make the tail; the emitters dress the head.
- **Gold on blue.** `ffdd99` and `fff694` sparkles over `4f49ff` / `7b2eff`: one warm accent on a cool body.
- One layer has **Brightness 5000** (an outlier; most are ≤5). Do not copy that number; it blows out to white.
- Only 1 of 13 emitters is locked, so most particles are left behind as a tail.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 17 | 210 | Flare1, OrientForward, Spec1 ×6, CoverSmoke, Trail1, Trail4, Trail3, Trail2, Flame ×2, RealFlame ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flare1 | 10598374841 flare | ? | 0 | 4f49ff | 0:5 1:5 | 0.3-0.6 | 0.01 | FacingCamera | 1 / 1 | 0 |
| OrientForward | 17834796043 4x4/OneShot flipbook | 10 | 0 | 4f49ff | 0:0 → 1:5 | 0.15-0.3 | 0.1 | VelParallel | 0 / 2.13 | 3 |
| Spec1 | 16878181512 dot | 25 | 0 | 0:4558ff 0.39:ffc766 0.81:7e7a | 0:0.36±0.2 → 1:0 | 0.6-1.3 | 10-18 | FacingCamera | 0 / 6 | 4 |
| Spec1 | 16878181512 dot | 25 | 0 | 0:4558ff 0.39:ffc766 0.81:7e7a | 0:0.72±0.41 1:0 | 0.5-1 | 5-15 | FacingCamera | 0 / 4 | 4 |
| Spec1 | 16878181512 dot | 25 | 0 | 0:4558ff 0.39:ffc766 0.81:7e7a | 0:0.72±0.41 1:0 | 0.5-1 | 5-15 | FacingCamera | 1 / 15 | 4 |
| Spec1 | 16878181512 dot | 25 | 0 | 0:4558ff 0.39:ffc766 0.81:7e7a | 0:0.72±0.41 1:0 | 0.6-1.2 | 5-15 | FacingCamera | 0 / 5 | 4 |
| Spec1 | 16878181512 dot | 25 | 0 | ffdd99 | 0:1.5±0.41 → 1:0 | 0.2-0.3 | 5-15 | FacingCamera | 0 / 5 | 4 |
| Spec1 | 16878181512 dot | 25 | 0 | ffdd99 | 0:1.5±0.41 → 1:0 | 0.2-0.3 | 5-15 | FacingCamera | 1 / 15 | 4 |
| CoverSmoke | 13712000835 8x8/OneShot flipbook | 10 | 0 | 6d53ff | 0:0 → 1:5 | 0.5-1 | 0.15 | FacingCamera | 0 / 25 | 7 |
| Trail1 | 18568378162 shape | ? | 0 | 0:4f49ff 0.52:ffde59 1:4f49ff |  | 0.5 | None | FacingCamera | 0 / 1 | 0 |
| Trail4 | 18604729281 noise | ? | 0 | 0:4f49ff 0.52:ffde59 1:4f49ff |  | 0.5 | None | FacingCamera | 0 / 1 | 0 |
| Trail3 | 18568048335 smoke | ? | 0 | 0:4f49ff 0.52:ffde59 1:4f49ff |  | 0.5 | None | FacingCamera | 0 / 1 | 0 |
| Trail2 | 18568183566 smoke | ? | 0 | 0:4f49ff 0.52:ffde59 1:4f49ff |  | 0.5 | None | FacingCamera | 0 / 1 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flame | 18198549229 4x4/OneShot flipbook | 10 | 0 | 0:7b2eff 0.5:000000 1:7b2eff | 0:0 → 1:8 | 0.5-1 | 1 | FacingCamera | 0 / 1.66 | 3 |
| RealFlame | 17077939650 4x4/OneShot flipbook | 10 | 0 | fff694 | 0:0 → 1:1 | 0.3-0.6 | 1-5 | FacingCamera | 1 / 5000 | 3 |
| RealFlame | 17077939650 4x4/OneShot flipbook | 10 | 0 | 0:4f49ff 0.49:4f49ff 1:4f49ff | 0:0 → 1:5 | 0.3-0.6 | 0.1 | FacingCamera | 1 / 1 | 3 |
| Flame | 18198549229 4x4/OneShot flipbook | 10 | 0 | 45576a | 0:0 → 1:8 | 0.5-1 | 1 | FacingCamera | 0 / 1.66 | 3 |

Raw dump: `structure/Violet_Stardust_Bolt.txt` (every property).

Back to [[Projectiles]]
