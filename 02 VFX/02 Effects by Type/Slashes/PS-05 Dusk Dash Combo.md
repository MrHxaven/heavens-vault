---
tags: [vfx, effect, slash, studied]
---
> [!tldr] TL;DR
> - A whole dash-attack sequence: a dash burst, three slashes in a row and a final kick, laid out along a 45-stud line.
> - 181 emitters, 1624 particles
> - Watched + read 2026-12-10

# PS-05 Dusk Dash Combo

Layer finder

> [!example]- Recorded frames · expand to compare views
> 

| | |
|---|---|
| **Type** | Slash |
| **Use** | A whole dash-attack sequence: a dash burst, three slashes in a row and a final kick, laid out along a 45-stud line. |
| **In Studio** | UNSORTED OS RESOURCES > `Workspace.VFXAssets.Dusk Dash Combo` (was `Model #2`, kept as OldName); copy in VFX Obsidian Testing > ExistingVFXToStudy > Praised |
| **Built from** | Model, 181 emitters: `FlameBreath-Enable` at z=4, `Slashes - Emit 1/2/3` at z=4, 13 and 16 (each with a `4slash` attachment and a `slash` Part), and `FinalKick 2` at z=45 with a `Lightning Body` and 4 more attachments. |
| **Layers** | 181 emitters, 1624 particles per play (EmitCount sum) |
| **Colours** | `00557f` `55557f` `212131` `55aaff` `aaaaff` `3e3e5d` `424263` `3b3b58` `000000` `363636` `8f8f8f` `29293d` |
| **Evidence** | Watched (Play-test video from front, side, back and top, 6-frame angle sheets) + every property read in Studio, 2026-12-10 |

**What you see:** A violet-white star-spike flash bursts with sparkles (~0.8 s). Small helper parts are visible. Only the part of the line near the centre was in frame; the slashes further along and the final kick at 45 studs were **not seen clearly** (camera 38 studs back). Look of the full sequence: **unverified**.

**Video:** `videos/batch03.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/FX-0248 angles.jpg`

**How it's built**
- **Timing in EmitDelay:** FlameBreath at 0, slash 1 at 0.3, slash 2 at 0.7, slash 3 at 1.0 (28 layers each).
- **Grey-violet palette:** `55557f`, `aaaaff`, `29293d`, near-black `1e1e2d`, and a few `5500ff`. Reads as dusk-steel, not bright.
- **Each slash is ~28 layers:** a 4x4 arc flipbook (13805841956) in four tints (white, `aaaaff`, `29293d`, and `55557f` at LightEmission -2 Brightness 35), shockwave rings, needle shards (speed up to 143), small stars, smoke and a `SpinCrescent`.
- `FlameBreath`: 8x8 and 4x4 fire flipbooks in blue-grey, speed 18–48.

**Worth reusing**
- Build a combo as one effect: put each hit's kit on its own Part along the path and step them with EmitDelay (0, 0.3, 0.7, 1.0).

ChatGPT check: labelled "tornado / vortex". Wrong: a dash slash combo.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 97 | 850 | Fire46, Fire47, Dust_2, Dust_3, Dust_1, Lightning 2 ×5, Lightning 1 ×4, Glow, Stars ×3, Spike 3 ×4 ... |
| 0.30 | 28 | 258 | ParticleEmitter5875, ParticleEmitter587, ParticleEmitter ×2, ParticleEmitter4, Alpha1, Alpha, Wind, Shockwave2, Burst3, SpinCrescent ... |
| 0.70 | 28 | 258 | ParticleEmitter1, ParticleEmitter6, ParticleEmitter7, ParticleEmitter, Alpha1, Alpha, Wind, Shockwave2, Burst3, SpinCrescent ... |
| 1.00 | 28 | 258 | Wind, Shockwave2, Burst3, SpinCrescent, Shockwave1, Shockwave, straightline, Stars, Star1, Star ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**FlameBreath-Enable > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire46 | 16860433161 8x8/OneShot flipbook | 25 | 0 | 0:00557f 0.46:55557f 1:212131 | 0:0 → 1:10 | 0.75-1 | 19-48 | FacingCamera | 0.4 / 10 | 1.7 |
| Fire47 | 13455668887 4x4/OneShot flipbook | 25 | 0 | 0:55aaff 0.53:aaaaff 0.99:3e3e | 0:0 → 1:10 | 0.75-1 | 18-33 | FacingCamera | 0.4 / 2.64 | 1.7 |
| Dust_2 | 13435035752 4x4/OneShot flipbook | 0 | 0 | 3b3b58 | 0:0 → 1:5.04 | 0.1-0.3 | 43.2-100 | FacingCamera | 0 / 10 | 8 |
| Dust_3 | 13435036020 4x4/OneShot flipbook | 0 | 0 | 0:000000 1:55557f | 0:0 → 1:5.04 | 0.1-0.3 | 43.2-100 | FacingCamera | 0 / 1 | 8 |
| Dust_1 | 128421829357468 dust | 0 | 0 | 0:00557f 0.33:aaaaff 1:aaaaff | 0:0 → 1:5.04 | 0.1-0.3 | 43.2-100 | FacingCamera | 0 / 10 | 8 |

**Slashes - Emit 1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter5875 | 99087657749747 crescent | 1 | 0.3 | 0:363636 1:8f8f8f | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 6 | 0 |
| ParticleEmitter587 | 77080974519287 crescent | 1 | 0.3 | 55557f | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 10 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.3 | 29293d | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0.2 / 10 | 0 |
| ParticleEmitter4 | 13805841956 4x4/OneShot slash | 1 | 0.3 | ffffff | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |
| Alpha1 | 13805841956 4x4/OneShot slash | 1 | 0.3 | aaaaff | 0:8 1:8 | 0.15 | 0.19 | VelPerpendicular | 0.1 / 6.07 | 0 |
| Alpha | 12817881196 4x4/OneShot flipbook | 1 | 0.3 | 55557f | 0:8.91 1:8.91 | 0.35 | 0.13 | VelPerpendicular | -2 / 35 | 0 |
| ParticleEmitter24 | 77080974519287 crescent | 1 | 0.3 | 1e1e2d | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 10 | 0 |

**Slashes - Emit 1 > 4slash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 8077816591 crescent | 5 | 0.3 | 000000 | 0:0 → 1:17.1±4.21 | 0.35-0.55 | 2.93 | VelPerpendicular | 0.1 / 4 | 0 |
| Shockwave2 | 10316078099 ring | 5 | 0.3 | 55557f | 0:0 → 1:15.49±5.18 | 0.25-2 | 0.1 | VelPerpendicular | 0 / 10 | 8.5 |
| Burst3 | 128682225334915 spark | 15 | 0.3 | 0:55557f 0.48:aaaaff 1:ffffff | 0:0 0.16:0.82±0.82 1:0 | 1 | 58.15-87.23 | FacingCamera | 0.25 / 15 | 10 |
| SpinCrescent | 14378472643 crescent | 5 | 0.3 | 00557f | 0:0 → 1:17.28±1.41 | 0.3-0.55 | -0.01 | VelPerpendicular | 0.6 / 1 | 0 |

**Slashes - Emit 1 > slash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter2 | 82916589502826 4x4/Loop@1 flipbook | 15 | 0.3 | 55557f | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0.2 / 8.44 | 3 |
| Shards1 | 13802469635 spark | 15 | 0.3 | 212132 | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 9.34 | 3 |
| Shards2 | 13802469635 spark | 25 | 0.3 | 5500ff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 2.7 | 3 |
| Smoke1 | 15123700665 4x4/OneShot smoke | 25 | 0.3 | 55557f | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| SmokeThrust | 98922406334083 smoke | 15 | 0.3 | 55557f | 0:1 1:4.66±1.63 | 0.42-0.72 | 12.5-15 | VelParallel | 0 / 6 | 0 |
| spp | 14310496299 dot | 15 | 0.3 | 55557f | 0:0.3 1:0.3 | 0.25-0.75 | 10-30 | FacingCamera | -1 / 1 | 5 |
| sp3 | 15138329700 smoke | 15 | 0.3 | 55557f | 0:0 0.13:0.33 1:0 | 0.25-0.75 | 10-30 | VelParallel | 0 / 1 | 5 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0.3 | 3b3b3b | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| ParticleEmitter | 72820755231853 4x4/Loop@1 streak | 15 | 0.3 | 55557f | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0.2 / 8.44 | 3 |

**Slashes - Emit 1 > slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 129666428164126 streak | 25 | 0.3 | 55557f | 0:4.25 → 1:0 | 0.3 | 1-25 | VelParallel | 0 / 10 | 5 |
| ShardsLight | 15511690291 streak | 6 | 0.3 | 55557f | 0:19.29 → 1:0 | 0.15-0.25 | 0-115.75 | VelParallel | 0.35 / 5 | 7 |
| ShardsLight1 | 15511690291 streak | 4 | 0.3 | ffffff | 0:15 0.14:7.3 0.47:2.55 1:0 | 0.15-0.25 | 63.78-143.5 | VelParallel | 0.35 / 5 | 9 |
| Shockwave | 15413779582 burst | 5 | 0.3 | 55557f | 0:0±2.9 → 1:13.05±2.9 | 0.1-0.17 | 0.01 | VelParallel | 1 / 5 | 7 |
| Shockwave1 | 15410978718 burst | 5 | 0.3 | 55557f | 0:0±2.9 → 1:13.05±2.9 | 0.1-0.17 | 0.01 | VelParallel | 1 / 5 | 7 |
| Star1 | 15511703600 star | 3 | 0.3 | 55557f | 0:28 1:0 | 0.08-0.13 | 0.02 | VelParallel | 0.35 / 5 | 7 |
| Stars | 15446757636 star | 7 | 0.3 | 202030 | 0:10 0.08:6 0.3:3.25 1:0 | 0.26-0.43 | 0-89.84 | VelParallel | 0.35 / 5 | 7 |
| Star | 15511703600 star | 1 | 0.3 | aaaaff | 0:10 1:0 | 0.23 | 0.02 | VelParallel | 0.35 / 5 | 7 |

**Slashes - Emit 2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter1 | 99087657749747 crescent | 1 | 0.7 | 0:363636 1:8f8f8f | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 6 | 0 |
| ParticleEmitter6 | 77080974519287 crescent | 1 | 0.7 | 55557f | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 10 | 0 |
| ParticleEmitter7 | 13805841956 4x4/OneShot slash | 1 | 0.7 | 29293d | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0.2 / 10 | 0 |
| ParticleEmitter | 13805841956 4x4/OneShot slash | 1 | 0.7 | ffffff | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |
| Alpha1 | 13805841956 4x4/OneShot slash | 1 | 0.7 | aaaaff | 0:8 1:8 | 0.15 | 0.19 | VelPerpendicular | 0.1 / 6.07 | 0 |
| Alpha | 12817881196 4x4/OneShot flipbook | 1 | 0.7 | 55557f | 0:8.91 1:8.91 | 0.35 | 0.13 | VelPerpendicular | -2 / 35 | 0 |
| ParticleEmitter456 | 77080974519287 crescent | 1 | 0.7 | 1e1e2d | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 10 | 0 |

**Slashes - Emit 2 > 4slash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 8077816591 crescent | 5 | 0.7 | 000000 | 0:0 → 1:17.1±4.21 | 0.35-0.55 | 2.93 | VelPerpendicular | 0.1 / 4 | 0 |
| Shockwave2 | 10316078099 ring | 5 | 0.7 | 55557f | 0:0 → 1:15.49±5.18 | 0.25-2 | 0.1 | VelPerpendicular | 0 / 10 | 8.5 |
| Burst3 | 128682225334915 spark | 15 | 0.7 | 0:55557f 0.48:aaaaff 1:ffffff | 0:0 0.16:0.82±0.82 1:0 | 1 | 58.15-87.23 | FacingCamera | 0.25 / 15 | 10 |
| SpinCrescent | 14378472643 crescent | 5 | 0.7 | 00557f | 0:0 → 1:17.28±1.41 | 0.3-0.55 | -0.01 | VelPerpendicular | 0.6 / 1 | 0 |

**Slashes - Emit 2 > slash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitter0986 | 82916589502826 4x4/Loop@1 flipbook | 15 | 0.7 | 55557f | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0.2 / 8.44 | 3 |
| Shards1 | 13802469635 spark | 15 | 0.7 | 212132 | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 9.34 | 3 |
| Shards2 | 13802469635 spark | 25 | 0.7 | 5500ff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 2.7 | 3 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 0.7 | 55557f | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| SmokeThrust | 98922406334083 smoke | 15 | 0.7 | 55557f | 0:1 1:4.66±1.63 | 0.42-0.72 | 12.5-15 | VelParallel | 0 / 6 | 0 |
| spp | 14310496299 dot | 15 | 0.7 | 55557f | 0:0.3 1:0.3 | 0.25-0.75 | 10-30 | FacingCamera | -1 / 1 | 5 |
| spp875 | 15138329700 smoke | 15 | 0.7 | 55557f | 0:0 0.13:0.33 1:0 | 0.25-0.75 | 10-30 | VelParallel | 0 / 1 | 5 |
| Smoke856 | 15123700665 4x4/OneShot smoke | 25 | 0.7 | 3b3b3b | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| ParticleEmitter86 | 72820755231853 4x4/Loop@1 streak | 15 | 0.7 | 55557f | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0.2 / 8.44 | 3 |

**Slashes - Emit 2 > slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| straightline | 129666428164126 streak | 25 | 0.7 | 55557f | 0:4.25 → 1:0 | 0.3 | 1-25 | VelParallel | 0 / 10 | 5 |
| Stars | 15446757636 star | 7 | 0.7 | 202030 | 0:10 0.08:6 0.3:3.25 1:0 | 0.26-0.43 | 0-89.84 | VelParallel | 0.35 / 5 | 7 |
| Star1 | 15511703600 star | 3 | 0.7 | 55557f | 0:28 1:0 | 0.08-0.13 | 0.02 | VelParallel | 0.35 / 5 | 7 |
| Star | 15511703600 star | 1 | 0.7 | aaaaff | 0:10 1:0 | 0.23 | 0.02 | VelParallel | 0.35 / 5 | 7 |
| Shockwave1 | 15410978718 burst | 5 | 0.7 | 55557f | 0:0±2.9 → 1:13.05±2.9 | 0.1-0.17 | 0.01 | VelParallel | 1 / 5 | 7 |
| Shockwave | 15413779582 burst | 5 | 0.7 | 55557f | 0:0±2.9 → 1:13.05±2.9 | 0.1-0.17 | 0.01 | VelParallel | 1 / 5 | 7 |
| ShardsLight1 | 15511690291 streak | 4 | 0.7 | ffffff | 0:15 0.14:7.3 0.47:2.55 1:0 | 0.15-0.25 | 63.78-143.5 | VelParallel | 0.35 / 5 | 9 |
| ShardsLight | 15511690291 streak | 6 | 0.7 | 55557f | 0:19.29 → 1:0 | 0.15-0.25 | 0-115.75 | VelParallel | 0.35 / 5 | 7 |

**Slashes - Emit 3 > 4slash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 8077816591 crescent | 5 | 1 | 000000 | 0:0 → 1:17.1±4.21 | 0.35-0.55 | 2.93 | VelPerpendicular | 0.1 / 4 | 0 |
| Shockwave2 | 10316078099 ring | 5 | 1 | 55557f | 0:0 → 1:15.49±5.18 | 0.25-2 | 0.1 | VelPerpendicular | 0 / 10 | 8.5 |
| Burst3 | 128682225334915 spark | 15 | 1 | 0:55557f 0.48:aaaaff 1:ffffff | 0:0 0.16:0.82±0.82 1:0 | 1 | 58.15-87.23 | FacingCamera | 0.25 / 15 | 10 |
| SpinCrescent | 14378472643 crescent | 5 | 1 | 00557f | 0:0 → 1:17.28±1.41 | 0.3-0.55 | -0.01 | VelPerpendicular | 0.6 / 1 | 0 |

**Slashes - Emit 3 > slash > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Shockwave1 | 15410978718 burst | 5 | 1 | 55557f | 0:0±2.9 → 1:13.05±2.9 | 0.1-0.17 | 0.01 | VelParallel | 1 / 5 | 7 |
| Shockwave | 15413779582 burst | 5 | 1 | 55557f | 0:0±2.9 → 1:13.05±2.9 | 0.1-0.17 | 0.01 | VelParallel | 1 / 5 | 7 |
| straightline | 129666428164126 streak | 25 | 1 | 55557f | 0:4.25 → 1:0 | 0.3 | 1-25 | VelParallel | 0 / 10 | 5 |
| Stars | 15446757636 star | 7 | 1 | 202030 | 0:10 0.08:6 0.3:3.25 1:0 | 0.26-0.43 | 0-89.84 | VelParallel | 0.35 / 5 | 7 |
| Star1 | 15511703600 star | 3 | 1 | 55557f | 0:28 1:0 | 0.08-0.13 | 0.02 | VelParallel | 0.35 / 5 | 7 |
| Star | 15511703600 star | 1 | 1 | aaaaff | 0:10 1:0 | 0.23 | 0.02 | VelParallel | 0.35 / 5 | 7 |
| ShardsLight1 | 15511690291 streak | 4 | 1 | ffffff | 0:15 0.14:7.3 0.47:2.55 1:0 | 0.15-0.25 | 63.78-143.5 | VelParallel | 0.35 / 5 | 9 |
| ShardsLight | 15511690291 streak | 6 | 1 | 55557f | 0:19.29 → 1:0 | 0.15-0.25 | 0-115.75 | VelParallel | 0.35 / 5 | 7 |

**Slashes - Emit 3 > slash**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ParticleEmitterghd | 72820755231853 4x4/Loop@1 streak | 15 | 1 | 55557f | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0.2 / 8.44 | 3 |
| ParticleEmitterjb89y | 82916589502826 4x4/Loop@1 flipbook | 15 | 1 | 55557f | 0:0 0.41:1.06 1:0 | 0.3-0.6 | 5-50 | FacingCamera | 0.2 / 8.44 | 3 |
| Shards1 | 13802469635 spark | 15 | 1 | 212132 | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 9.34 | 3 |
| Shards2 | 13802469635 spark | 25 | 1 | 5500ff | 0:0 → 1:0 | 0.2-0.8 | 5-35 | VelParallel | 0 / 2.7 | 3 |
| Smokekg873 | 15123700665 4x4/OneShot smoke | 25 | 1 | 3b3b3b | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| Smoke | 15123700665 4x4/OneShot smoke | 25 | 1 | 55557f | 0:1.56 1:3.88±1.76 | 0.43-1.62 | 1.3-32.5 | VelParallel | 1 / 6 | 3.9 |
| SmokeThrust | 98922406334083 smoke | 15 | 1 | 55557f | 0:1 1:4.66±1.63 | 0.42-0.72 | 12.5-15 | VelParallel | 0 / 6 | 0 |
| spp | 15138329700 smoke | 15 | 1 | 55557f | 0:0 0.13:0.33 1:0 | 0.25-0.75 | 10-30 | VelParallel | 0 / 1 | 5 |
| sppjg756 | 14310496299 dot | 15 | 1 | 55557f | 0:0.3 1:0.3 | 0.25-0.75 | 10-30 | FacingCamera | -1 / 1 | 5 |

**Slashes - Emit 3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Alpha | 12817881196 4x4/OneShot flipbook | 1 | 1 | 55557f | 0:8.91 1:8.91 | 0.35 | 0.13 | VelPerpendicular | -2 / 35 | 0 |
| Alpha1 | 13805841956 4x4/OneShot slash | 1 | 1 | aaaaff | 0:8 1:8 | 0.15 | 0.19 | VelPerpendicular | 0.1 / 6.07 | 0 |
| ParticleEmitterh | 77080974519287 crescent | 1 | 1 | 55557f | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 10 | 0 |
| ParticleEmitterm89725 | 13805841956 4x4/OneShot slash | 1 | 1 | ffffff | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 1 / 6 | 0 |
| ParticleEmitterj8756 | 13805841956 4x4/OneShot slash | 1 | 1 | 29293d | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0.2 / 10 | 0 |
| ParticleEmitterkm897 | 99087657749747 crescent | 1 | 1 | 0:363636 1:8f8f8f | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 6 | 0 |
| ParticleEmitter | 77080974519287 crescent | 1 | 1 | 1e1e2d | 0:8 1:8 | 0.3 | 0 | VelPerpendicular | 0 / 10 | 0 |

**FinalKick 2 > Lightning Body > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning 2 | 14354361887 4x4/OneShot flipbook | 8 | 0 | 383853 | 0:5 1:5 | 0.12-0.36 | 0 | VelParallel | 0.45 / 25 | 5 |
| Lightning 1 | 14354487625 4x4/OneShot flipbook | 5 | 0 | 383853 | 0:5 1:5 | 0.18 | 0.03 | VelParallel | 0.45 / 25 | 5 |
| Lightning 1 | 14354487625 4x4/OneShot flipbook | 5 | 0 | 383853 | 0:5 1:5 | 0.18 | 0.03 | VelParallel | 0.45 / 25 | 5 |
| Lightning 2 | 14354361887 4x4/OneShot flipbook | 8 | 0 | 383853 | 0:5 1:5 | 0.12-0.36 | 0 | VelParallel | 0.45 / 25 | 5 |
| Lightning 2 | 14354361887 4x4/OneShot flipbook | 8 | 0 | 383853 | 0:5 1:5 | 0.12-0.36 | 0 | VelParallel | 0.45 / 25 | 5 |
| Lightning 1 | 14354487625 4x4/OneShot flipbook | 5 | 0 | 383853 | 0:5 1:5 | 0.18 | 0.03 | VelParallel | 0.45 / 25 | 5 |
| Lightning 2 | 14354361887 4x4/OneShot flipbook | 8 | 0 | 383853 | 0:5 1:5 | 0.12-0.36 | 0 | VelParallel | 0.45 / 25 | 5 |
| Lightning 1 | 14354487625 4x4/OneShot flipbook | 5 | 0 | 383853 | 0:5 1:5 | 0.18 | 0.03 | VelParallel | 0.45 / 25 | 5 |

**FinalKick 2 > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 9589703753 glow | 2 | 0 | 55557f | 0:5.05 1:13.47±3.37 | 0.25-0.5 | 0 | FacingCamera | 1 / 0.2 | 0 |
| Stars | 10556525755 star | 5 | 0 | 55557f | 0:0 → 1:0 | 0.08-0.21 | 0-202.4 | FacingCamera | 1 / 15 | 22 |
| Spike 3 | 14219847149 shards | 4 | 0 | fdfdfd | 0:10 1:10 | 0.3 | 0-19.48 | VelParallel | 0 / 0.5 | 7 |
| Star | 12867450128 flame | 7 | 0 | 55557f | 0:0 → 1:0.21 | 0.06-0.14 | 0.01 | VelParallel | 1 / 100 | 5 |
| Spike 3 | 14219847149 shards | 4 | 0 | 55557f | 0:10 1:10 | 0.3 | 0-19.48 | VelParallel | 0 / 3.53 | 7 |
| Lines 2 | 13586240591 4x4/Loop@16 flipbook | 10 | 0 | 55557f | 0:5.36 0.49:4.9±2.7 1:0 | 0.04-0.19 | 134.11-386.05 | VelParallel | 0.75 / 10 | 15 |
| Wind | 8274755886 streak | 10 | 0 | ffffff | 0:7 1:7 | 0.08-0.13 | 165.02-338 | VelParallel | -10 / 0 | 6 |
| MoveWind | 9589705126 ring | 3 | 0 | 55557f | 0:0 → 1:20±5 | 0.21-0.49 | 0-4.84 | VelPerpendicular | 0.2 / 1.76 | 0 |
| MoveWind | 9589705126 ring | 3 | 0 | 55557f | 0:0 → 1:25±3 | 0.21-0.49 | 0-27.05 | VelPerpendicular | 0.2 / 1.76 | 1.25 |
| Shock | 9659008631 ring | 5 | 0 | 818487 | 0:0 1:24.14 | 0.14 | 0.28 | VelPerpendicular | 1 / 5 | 0 |
| Impact | 9641756324 burst | 2 | 0 | ffffff | 0:9.68 → 1:23.23 | 0.15 | 0 | VelParallel | 1 / 1 | 0 |
| Smoke | 9860410723 smoke | 20 | 0 | 55557f | 0:1.57±1.57 → 1:24.49 | 0.2-0.81 | 60-239.83 | FacingCamera | 0 / 9 | 11 |
| Wind | 8382393768 crescent | 7 | 0 | ffffff | 0:0 → 1:10.68 | 0.12-0.24 | 0 | VelPerpendicular | 1 / 40 | 0 |
| Shockwaves | 9710639706 ring | 6 | 0 | 55557f | 0:0 → 1:18.24 | 0.05-0.58 | 0-235.41 | VelPerpendicular | 1 / 10 | 5 |
| Impact | 9641756324 burst | 2 | 0 | ffffff | 0:11.05 → 1:26.53 | 0.26 | 0.01 | VelPerpendicular | 1 / 1 | 0 |
| Shockwaves | 11418716351 crescent | 3 | 0 | ffffff | 0:0 → 1:24.89 | 0.1-0.39 | 0.01-13.52 | VelPerpendicular | 1 / 1 | 0 |
| Smoke2 | 9860410723 smoke | 20 | 0 | 161621 | 0:1.57±1.57 → 1:24.49 | 0.2-0.81 | 60-239.83 | FacingCamera | 0 / 9 | 11 |

**FinalKick 2**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Spec34 | 16879828729 streak | 15 | 0 | ffffff | 0:0 → 1:0 | 0.5-0.8 | 10-400 | FacingCamera | 1 / 4 | 10 |
| Dust | 12823974848 4x4/Loop@1 flipbook | 20 | 0 | b1b1b1 | 0:0 → 1:7.31±2.03 | 1-2.5 | 10-400 | FacingCamera | 0 / 0 | 10 |
| DiamondSpark | 7216979807 streak | 20 | 0 | ffffff | 0:7.52 → 1:0 | 0.2-1 | 10-400 | VelParallel | 0 / 0 | 10 |

**FinalKick > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Wind | 8274755886 streak | 10 | 0 | 55557f | 0:10.99 1:10.99 | 0.12-0.19 | 193.65 | VelParallel | 1 / 25 | 6 |
| Star 1 | 10556525755 star | 1 | 0 | 55557f | 0:1.16 → 1:0 | 0.31 | 0 | VelPerpendicular | 1 / 10 | 0 |
| Star35 | 17062491705 4x4/OneShot flare | 5 | 0 | 6085ff | 0:8.81±5.29 1:8.81±5.29 | 0.15-0.28 | 0.18 | VelParallel | 0.5 / 25 | 0 |
| Wind | 14356440484 4x4/Loop@5.1 flipbook | 4 | 0 | ffffff | 0:0 → 1:28.75 | 0.43-1.02 | 0 | FacingCamera | 1 / 0.3 | 0 |
| Shockwave 2 | 13461057562 4x4/OneShot flipbook | 10 | 0 | 0:2a2a2a 1:000000 | 0:6.98 1:23.14±8.78 | 0.18-0.47 | 3.38-19.61 | VelPerpendicular | 1 / 1 | 1.75 |
| Swirl | 8382393768 crescent | 4 | 0 | ffffff | 0:0 → 1:15.52±2.59 | 0.69-1.15 | 0 | VelPerpendicular | 1 / 0.3 | 0.25 |
| Lines | 13586240591 4x4/Loop@16 flipbook | 10 | 0 | 6085ff | 0:4.13 0.5:4.66±4.66 1:0 | 0.1-0.19 | 60.95-404.58 | VelParallel | 0.75 / 25 | 7 |
| Fire50 | 16860461660 4x4/OneShot smoke | 15 | 0 | 55557f | 0:0 → 1:0.51 | 0.04-0.24 | 271.89 | VelParallel | 1 / 25 | 22 |
| Lightning19 | 17005524119 4x4/OneShot flipbook | 15 | 0 | 55557f | 0:4.93±2.96 1:4.93±2.96 | 0.16-0.48 | 0.1-285.41 | FacingCamera | 0.5 / 25 | 22 |
| Wind | 115605042094236 crescent | 4 | 0 | ffffff | 0:2.06±1.12 → 1:21.41±6 | 0.43-1.02 | 0 | VelPerpendicular | 1 / 0.3 | 0 |
| air | 13374313411 ring | 6 | 0 | ffffff | 0:0 → 1:13.44±3.58 | 0.21-1.15 | 8.96 | VelPerpendicular | -0.5 / 4 | 1.75 |
| Wind | 14214139606 glow | 8 | 0 | ffffff | 0:2.36±1.29 → 1:24.54±6.88 | 0.14-0.69 | 0 | VelPerpendicular | 1 / 0.1 | 0 |
| Stars | 10556525755 star | 15 | 0 | aaaaff | 0:0 → 1:0 | 0.27-0.68 | 90-331.89 | VelParallel | 1 / 25 | 14 |
| Spike 3 | 14219847149 shards | 4 | 0 | 6085ff | 0:15.69 1:15.69 | 0.47 | 68.52 | VelParallel | 1 / 0.11 | 7 |
| Star | 12867450128 flame | 7 | 0 | 55557f | 0:0 → 1:0.33 | 0.09-0.22 | 68.52 | VelParallel | 1 / 25 | 5 |

**FinalKick**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Flash | 14376604973 spark | 2 | 0 | 000000 | 0:0 → 1:0 | 0.15-0.44 | 50-350 | VelParallel | 0 / 1 | 15 |
| WhiteLines | 8532862085 drop | 4 | 0 | ffffff | 0:0.35 1:0 | 0.5 | 50-350 | VelParallel | 0 / 0 | 15 |
| Flash | 6444340454 streak | 10 | 0 | 55557f | 0:1.5 0.44:2.54±1.44 1:0 | 0.2-0.4 | 50-350 | VelParallel | 0 / 10 | 15 |
| Flash | 13586240591 4x4/Loop@1 flipbook | 2 | 0 | ffffff | 0:0 → 1:0 | 0.15-0.4 | 50-350 | VelParallel | 0 / 0 | 15 |
| Flash | 13586240591 4x4/Loop@1 flipbook | 2 | 0 | ffffff | 0:0 → 1:0 | 0.15-0.4 | 50-350 | VelParallel | 0 / 0 | 15 |
| WhiteLines | 8532862085 drop | 4 | 0 | ffffff | 0:0.31 → 1:0 | 0.5 | 50-350 | VelParallel | 1 / 10 | 15 |
| Flash | 14376604973 spark | 2 | 0 | 000000 | 0:0 → 1:0 | 0.15-0.44 | 50-350 | VelParallel | 0 / 1 | 15 |
| Flash | 14376604973 spark | 3 | 0 | 000000 | 0:0 → 1:0 | 0.15-0.4 | 50-350 | VelParallel | 0 / 1 | 15 |

**FinalKick > Dust**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Clouds | 9171262291 8x8/OneShot flipbook | 25 | 0 | 55557f | 0:0 0.47:8.49 1:10.53 | 0.48-1.74 | 59.51-253.4 | FacingCamera | 0.45 / 2.26 | 11 |
| Clouds | 9171262291 8x8/OneShot flipbook | 20 | 0 | 55557f | 0:0 0.47:6.03 1:7.47 | 0.48-1.74 | 42.25-111.26 | FacingCamera | 0.45 / 2.26 | 13 |

**Emit IntoFinalKick**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning 3 | 13780092154 4x4/OneShot flipbook | 15 | 0 | 6085ff | 0:2.62±1.57 → 1:2.62±1.57 | 0.03-0.17 | 0.05-310.43 | VelParallel | 0.5 / 25 | 0 |
| Flash | 13586240591 4x4/Loop@1 flipbook | 2 | 0 | ffffff | 0:0 → 1:0 | 0.08-0.2 | 1-250 | VelParallel | 0 / 0 | 15 |
| Flash | 14376604973 spark | 3 | 0 | 000000 | 0:0 → 1:0 | 0.08-0.2 | 1-250 | VelParallel | 0 / 1 | 15 |
| WhiteLines | 8532862085 drop | 4 | 0 | ffffff | 0:0.31 → 1:0 | 0.25 | 1-250 | VelParallel | 1 / 10 | 25 |
| Lightning 2 | 13780092154 4x4/OneShot flipbook | 5 | 0 | 6085ff | 0:5.92±3.55 1:5.92±3.55 | 0.11-0.21 | 0.12-500 | FacingCamera | 0.5 / 25 | 22 |
| WhiteLines | 8532862085 drop | 4 | 0 | ffffff | 0:0.35 1:0 | 0.25 | 1-250 | VelParallel | 0 / 0 | 25 |
| Lightning | 11861841517 4x4/OneShot flipbook | 5 | 0 | 6085ff | 0:0 → 1:0.34 | 0.02-0.14 | 182.52 | VelParallel | 1 / 25 | 4.75 |
| Flash | 14376604973 spark | 15 | 0 | 000000 | 0:0 → 1:0 | 0.08-0.22 | 1-250 | VelParallel | 0 / 1 | 15 |
| Flash | 14376604973 spark | 2 | 0 | 000000 | 0:0 → 1:0 | 0.08-0.22 | 1-250 | VelParallel | 0 / 1 | 15 |
| Flash | 6444340454 streak | 10 | 0 | 6085ff | 0:1.5 0.44:2.54±1.44 1:0 | 0.1-0.2 | 1-250 | VelParallel | 0 / 10 | 5 |
| Lines | 7136536841 streak | 50 | 0 | 000000 | 0:0 → 1:0 | 0.08-0.17 | 1-250 | VelParallel | 0 / 1 | 0 |
| Flash | 13586240591 4x4/Loop@1 flipbook | 2 | 0 | ffffff | 0:0 → 1:0 | 0.08-0.2 | 1-250 | VelParallel | 0 / 0 | 15 |
| Stars | 10556525755 star | 15 | 0 | 6085ff | 0:0 → 1:0 | 0.25-0.64 | 0-182.52 | VelParallel | 1 / 25 | 7 |

**Emit IntoFinalKick > Dust**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| SM2\ | 14683477626 4x4/OneShot smoke | 14 | 0 | 939393 | 0:1.33±0.07 → 1:9.43±1.4 | 0.13-0.63 | 30-125 | VelParallel | 0.45 / 2.26 | 7 |
| 11 | 14683477626 4x4/OneShot smoke | 18 | 0 | 939393 | 0:1.33±0.07 → 1:13.32±2.67 | 0.16-0.63 | 34.5-172.5 | FacingCamera | 0.45 / 2.26 | 4 |
| Clouds | 9171262291 8x8/OneShot flipbook | 25 | 0 | 939393 | 0:0 0.47:8.49 1:10.53 | 0.31-1.12 | 53.4-159.51 | FacingCamera | 0.45 / 2.26 | 11 |
| 10 | 14683477626 4x4/OneShot smoke | 10 | 0 | 939393 | 0:1.15 → 1:6.43 | 0.32-0.65 | 34.5-172.5 | FacingCamera | 0.45 / 2.26 | 5 |
| Clouds | 9171262291 8x8/OneShot flipbook | 20 | 0 | 939393 | 0:0 0.47:6.03 1:7.47 | 0.31-1.12 | 42.25-111.26 | FacingCamera | 0.45 / 2.26 | 13 |

**Emit IntoFinalKick > Attachment**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Star | 12867450128 flame | 7 | 0 | 6085ff | 0:0 → 1:0.22 | 0.06-0.14 | 46 | VelParallel | 1 / 25 | 5 |
| Spike 3 | 14219847149 shards | 4 | 0 | 6085ff | 0:15 1:15 | 0.3 | 180 | VelParallel | 1 / 0.11 | 15 |
| Wind | 8274755886 streak | 10 | 0 | 6085ff | 0:7.37 1:7.37 | 0.08-0.13 | 250 | VelParallel | 1 / 25 | 6 |
| Shockwave 2 | 13461057562 4x4/OneShot flipbook | 10 | 0 | 0:2a2a2a 1:000000 | 0:4.69 1:15.53±5.89 | 0.12-0.3 | 2.27-13.17 | VelPerpendicular | 1 / 1 | 1.75 |

**Activate- Emit > CounterEmit**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 9621785225 ring | 1 | 0 | 0:35004f 1:7f7f7f | 0:0 → 1:10 | 0.5 | 0 | FacingCamera | 0.6 / 1 | 0 |
| 3.2 | 7536961546 burst | 3 | 0 | aaaaff | 0:0 → 1:7.75±2.25 | 0.4 | 0.42 | FacingCamera | 1 / 5 | 0 |
| 1.1 | 116812186822120 glow | 1 | 0 | aaaaff | 0:0.75 → 1:4.55 | 0.55 | 0 | FacingCamera | 0.45 / 5 | 0 |
| 3 | 95705069895856 crescent | 3 | 0 | ffffff | 0:0 → 1:8.68±1.88 | 0.65-0.85 | 0.4-0.66 | VelPerpendicular | 0 / 2 | 0 |
| 6 | 89066822862578 crescent | 6 | 0 | aaaaff | 0:8±2 1:2.48±0.46 | 0.15-0.3 | 0.34 | FacingCamera | 1 / 2.5 | 0 |
| 2.4 | 7536961546 burst | 3 | 0 | ffffff | 0:0 → 1:7.75±2.25 | 0.4 | 0.42 | FacingCamera | 1 / 5 | 0 |

**Activate- Emit > Ground**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Debris | 14903063302 2x2/Random@0 debris | 25 | 0 | aaaaff | 0:0 → 1:0 | 0.5-1 | 30-60 | FacingCamera | 0 / 0 | 2 |
| ParticleEmitter | 13210528590 4x4/OneShot flipbook | 5 | 0 | aaaaff | 0:0 0.11:5.63±0.77 1:8.31±1 | 0.2-0.5 | 10-30 | VelParallel | 0 / 1 | 10 |
| Shockwave | 89562654817805 smoke | 1 | 0 | 180024 | 0:0 1:8.13 | 0.5 | 1 | VelPerpendicular | 0 / 10 | 10 |
| SmokeSpread | 7216851605 smoke | 4 | 0 | aaaaff | 0:2±2 → 1:6±2 | 0.8-1.2 | 20-120 | FacingCamera | 0 / 0 | 10 |
| wind | 12823974848 4x4/OneShot flipbook | 10 | 0 | ffffff | 0:0 → 1:5 | 0.3-0.5 | 30-50 | VelParallel | 0 / 0 | 8 |
| wind5 | 13401773180 ring | 15 | 0 | ffffff | 0:2±3 → 1:20±3 | 0.5-0.85 | 0 | VelPerpendicular | 0 / 0 | 0 |
| GroundCrack | 89555662516791 swirl | 1 | 0 | 3e3e3e | 0:0 1:9.31±0.69 | 0.5 | 1 | VelPerpendicular | 0 / 10 | 10 |
| wind3 | 12823974848 4x4/OneShot flipbook | 15 | 0 | 55557f | 0:0 → 1:5 | 0.3-0.5 | 30-50 | VelParallel | 0 / 0 | 8 |
| wind2 | 13401773180 ring | 15 | 0 | 55557f | 0:2±3 → 1:20±3 | 0.5-0.85 | 0 | VelPerpendicular | 0 / 0 | 0 |
| TinySpecks | 14903241353 dots | 15 | 0 | aca9a9 | 0:0 0.18:2.19±0.14 1:1.5 | 0.8-1.3 | 20-60 | FacingCamera | 0 / 1 | 2 |
| TinySpecks2 | 14903241353 dots | 15 | 0 | 55007f | 0:0 0.18:2.19±0.14 1:1.5 | 0.8-1.3 | 20-60 | FacingCamera | 0 / 1 | 2 |

Raw dump: `structure/Dusk_Dash_Combo.txt` (every property).

Back to [[Slashes]]
