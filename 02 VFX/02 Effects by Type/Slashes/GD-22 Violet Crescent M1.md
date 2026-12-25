---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - Purple crescent slashes with dark smoke for a basic attack.
> - 78 emitters, 168 particles
> - Watched + read 2026-12-10

# GD-22 Violet Crescent M1

Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | Purple crescent slashes with dark smoke for a basic attack. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.FullMoveAssets.Particles.Yinlin.Violet Crescent M1` (was `M1`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Rated |
| **Built from** | Folder M1. 78 emitters, 1 meshes. |
| **Layers** | 78 emitters, 168 particles per play (EmitCount sum) |
| **Colours** | `000001` `a470fe` `040100` `000000` `030100` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** At ~0.35 s three purple crescent strokes; a faint arc at ~0.7 s. Gone by ~1 s. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Violet Crescent M1 refilm.jpg`):** Large violet floor glow, a violet ring floating above, black-violet crescent swipe; from above a violet ring with a dark centre.

**Video:** `videos/batch26.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0144 angles.jpg`

**How it's built**
- 78 emitters, a mesh and a PointLight `a470fe` Brightness 10. `slash` at -1, `slash 6` black at -1, `ParticleEmitter` -10.

**Worth reusing**
- The Yinlin kit's M1: same build as Red Crescent M1.

ChatGPT check: the gallery called it a "ground slam". It is a slash.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 78 | 168 | SmokeDark ×10, Specs ×30, FLAME SHARDS ×10, slash ×6, slash 6 ×6, ParticleEmitter ×14, slash2 ×2 |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**m1 > Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |

**m1 > Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.4 | 8.5 | VelParallel | 0 / 15 | 8 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.55 | 8.5 | VelParallel | 0 / 15 | 8 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | a470fe | 0:13.6 1:13.6 | 0.4 | 0 | VelPerpendicular | -1 / 12 | 0 |
| slash 6 | 15594482786 4x4/OneShot slash | 1 | 0 | 000000 | 0:11.9 1:11.9 | 0.65 | 0 | VelPerpendicular | -1 / 5 | 0 |
| ParticleEmitter | 17325409764 crescent | 1 | 0 | a470fe | 0:11.9 1:11.9 | 0.25 | 0 | VelPerpendicular | -10 / 7 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | 0:a470fe 0.43:a470fe 1:000000 | 0:11.9 1:11.9 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.5 | 8.5 | VelParallel | 0 / 15 | 8 |

**m2 > Part**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| SmokeDark | 10180479311 smoke | 7 | 0 | 000001 | 0:0±0.5 → 1:2.5±0.5 | 1-1.55 | 5-20 | FacingCamera | 0 / 1 | 5 |
| Specs | 15841621175 8x8/OneShot debris | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.4±0.1 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |
| Specs | 9997556038 dot | 2 | 0 | 0:a470fe 0.71:040100 1:000000 | 0:0 0.25:0.7±0.2 1:0 | 0.3-1.3 | 5-20 | FacingCamera | 0 / 15 | 5 |

**m2 > Slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.4 | 8.5 | VelParallel | 0 / 15 | 8 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.55 | 8.5 | VelParallel | 0 / 15 | 8 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | a470fe | 0:13.6 1:13.6 | 0.4 | 0 | VelPerpendicular | -1 / 12 | 0 |
| slash 6 | 15594482786 4x4/OneShot slash | 1 | 0 | 000000 | 0:11.9 1:11.9 | 0.65 | 0 | VelPerpendicular | -1 / 5 | 0 |
| ParticleEmitter | 17325409764 crescent | 1 | 0 | a470fe | 0:11.9 1:11.9 | 0.25 | 0 | VelPerpendicular | -10 / 7 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | 0:a470fe 0.43:a470fe 1:000000 | 0:11.9 1:11.9 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.5 | 8.5 | VelParallel | 0 / 15 | 8 |

**SpinSlash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | a470fe | 0:9.52 1:9.52 | 0.4 | 0 | VelPerpendicular | -1 / 12 | 0 |
| slash 6 | 15594482786 4x4/OneShot slash | 1 | 0 | 000000 | 0:8.33 1:8.33 | 0.65 | 0 | VelPerpendicular | -1 / 5 | 0 |
| ParticleEmitter | 17325409764 crescent | 1 | 0 | a470fe | 0:8.33 1:8.33 | 0.25 | 0 | VelPerpendicular | -10 / 7 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | 0:a470fe 0.43:a470fe 1:000000 | 0:8.33 1:8.33 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |

**SlashParticle > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | a470fe | 0:11.52 1:11.52 | 0.15-0.4 | 0 | VelPerpendicular | -2 / 10 | 0 |
| ParticleEmitter | 16418750446 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:10.2 1:10.2 | 0.65 | 0 | VelPerpendicular | 0 / 5.68 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | 0:a470fe 0.88:000000 1:000000 | 0:11.2 1:11.2 | 0.4 | 0 | VelPerpendicular | -1 / 12 | 0 |
| slash 6 | 15594482786 4x4/OneShot slash | 1 | 0 | 000000 | 0:10.56 1:10.56 | 0.5 | 0 | VelPerpendicular | -1 / 5 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | 000000 | 0:11.44 1:11.44 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| slash2 | 17325409764 crescent | 1 | 0 | 000000 | 0:10.56 1:10.56 | 0.25 | 0 | VelPerpendicular | -10 / 7 | 0 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.4 | 8.5 | VelParallel | 0 / 15 | 8 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.4 | 8.5 | VelParallel | 0 / 15 | 8 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.4 | 8.5 | VelParallel | 0 / 15 | 8 |
| FLAME SHARDS | 15413764911 4x4/OneShot flame | 1 | 0 | 0:a470fe 0.38:a470fe 0.68:0301 | 0:0 → 1:5.1 | 0.4 | 8.5 | VelParallel | 0 / 15 | 8 |

**SlashMesh > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 17325409764 crescent | 1 | 0 | a470fe | 0:19.16 1:19.16 | 0.25 | 0 | VelPerpendicular | -10 / 7 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | 0:a470fe 0.43:a470fe 1:000000 | 0:19.16 1:19.16 | 0.25 | 0 | VelPerpendicular | 0 / 14 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | a470fe | 0:21.9 1:21.9 | 0.4 | 0 | VelPerpendicular | -1 / 12 | 0 |
| slash 6 | 15594482786 4x4/OneShot slash | 1 | 0 | 000000 | 0:19.16 1:19.16 | 0.65 | 0 | VelPerpendicular | -1 / 5 | 0 |

**SlashSlow > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0 | a470fe | 0:11.52 1:11.52 | 0.5-1 | 0 | VelPerpendicular | -2 / 10 | 0 |
| ParticleEmitter | 16418750446 4x4/OneShot flipbook | 1 | 0 | 000000 | 0:10.2 1:10.2 | 0.5-1 | 0 | VelPerpendicular | 0 / 5.68 | 0 |
| slash | 17325340717 4x4/OneShot slash | 1 | 0 | 0:a470fe 0.88:000000 1:000000 | 0:11.2 1:11.2 | 0.5-1 | 0 | VelPerpendicular | -1 / 12 | 0 |
| slash 6 | 15594482786 4x4/OneShot slash | 1 | 0 | 000000 | 0:10.56 1:10.56 | 0.5-1 | 0 | VelPerpendicular | -1 / 5 | 0 |
| ParticleEmitter | 17325373335 slash | 1 | 0 | 000000 | 0:11.44 1:11.44 | 0.5-1 | 0 | VelPerpendicular | 0 / 14 | 0 |
| slash2 | 17325409764 crescent | 1 | 0 | 000000 | 0:10.56 1:10.56 | 0.5-1 | 0 | VelPerpendicular | -10 / 7 | 0 |

Raw dump: `structure/Violet_Crescent_M1.txt` (every property).

Back to [[Slashes]]
