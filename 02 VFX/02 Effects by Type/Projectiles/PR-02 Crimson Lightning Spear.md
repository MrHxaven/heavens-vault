---
tags: [vfx, effect, projectile, studied]
---
> [!tldr] TL;DR
> - OWNER FAVOURITE. Red-pink energy spear: a piercing shot, the projectile look to aim for.
> - 28 emitters, 19 particles
> - Watched + read 2026-12-09

# PR-02 Crimson Lightning Spear

Isolated layer · Layer finder

> [!example]- Recorded frames · expand to compare views
> 
> 

| | |
|---|---|
| **Type** | Projectile |
| **Use** | OWNER FAVOURITE. Red-pink energy spear: a piercing shot, the projectile look to aim for. |
| **In Studio** | VFX Obsidian Testing > ExistingVFXToStudy > Projectile > Detailed Quality > **Crimson Lightning Spear** (old name `ArrowThingy`) |
| **Built from** | Part 5.06x2.34x32.17 (Transparency 1), 7 attachments along its length. 11 beams, 17 emitters, all always on. |
| **Layers** | 28 emitters, 19 particles per play (EmitCount sum) |
| **Colours** | `ff3437` `ffb65c` `ff1111` `ff7247` `ff0e3a` `ff4b8a` `ff2a4a` `ffa250` `ff2672` `ff0000` `ff2655` `090b32` |
| **Evidence** | Watched (video, close side camera, flying past) + every property read in Studio, 2026-12-09 |

**What you see:** A red-pink energy spear with pink lightning swirls and a white-hot head. Red ring pulses, red lightning bits and gold sparks sit at the head; the sparks are left behind along the path. When it stops, the head layers finish there and fade. Red, pink, orange, a navy backing. ~32 studs long. **Refilm 12-10 (looping layers left on, P-011; `study/refilm-enabled-2026-12-10/sheets/Crimson Lightning Spear refilm.jpg`):** Steady red-pink lightning spear with a dark-purple smoky tail streaming behind; looping.

**Video:** `batch2 close.mp4`

**Frame sheets** (every moving frame at 30 fps, time in yellow): `sheets/PR-02 Crimson Lightning Spear.jpg`

**How it's built** (textures previewed: `texture-sheets/fav-spear-tex.jpg`)
- **The spear is 11 beams along one 32-stud part, every one FaceCamera, LightEmission 0.** Attachments sit along the part: the head end (`AttachmentBeam1`, `AttachmentPoint`, `Attachment3`), the middle (`AttachmentGlow`) and the back (`AttachmentBeam2`, `AttachmentBeam4`, `AttachmentBeam5`).
- **LightEmission 0 on every beam keeps the red deep.** Additive glow would wash it pink-white; the glow comes from the particles at the head instead.
- **Five stacked tail beams** (`Attachment3` → back, Width 6 → 0, so it tapers to a point): wavy smoke 139432087095970, a lightning bolt 12505188370, noise 120225055902597 twice (red and orange), and wisps 12788868051. Transparency hides the first 15–22% and the rest is solid, all scrolling (TextureSpeed 2).
- **The spear head is a static flame cone.** Two `Beam` layers with the spiky flame 126936896847976, red `ff2a4a` (Width 10.8 → 0) and orange `ffa250` (6.2 → 0), TextureSpeed 0, so the point keeps its shape.
- **The full-length body** (head → back): a lightning beam whose colour runs pink `ff2672` → red → orange (Width 14 → 4), noise, and a twisting ribbon 12957647371 (Width 13.9 → 3.1, TextureSpeed 1.5). The ribbon is the pink spiral seen around the spear.
- **A dark navy backing beam.** `Beam4` on `AttachmentBeam5`: noise 18795204125 in `090b32`, Width 30.8 → 4.6, TextureSpeed -1 (scrolls the other way). It sits behind everything and gives the red contrast on any background: the same black-under-bright trick as the favourite explosions.
- **The head is a locked particle stack on `AttachmentPoint`:** a growing dot-ring pulse (`Pulse` 13992057187, 0 → 13 studs), a thinning white ring (`PulseRing` 14762708319), a chromatic ring tinted pale blue (`PulseRipple` 12188469991), a star flare (12090248314), and two swirls. The magenta `Swirl` (11855202643) has Brightness 0 and ZOffset -1: a dark-pink backing behind the head.
- **Toon lightning on the part:** four `ToonLightning` layers, each a different 4x4 lightning flipbook (88209568981749, 128704617763218, 98371801305515, 98016283117283), all `ff432a`, life 0.1–0.7, locked. Different sheets stop the crackle from looking repeated.
- **One bright layer.** `Lightning` 15057992719 at Brightness 50 is the white-hot flicker; the rest are at 5–10.
- **The only free particles are the sparks.** `Specs` / `Specs2` (pink and gold, speed 1.5–54, Drag 2, not locked) are left behind along the path. Everything else is locked to the spear.
- **No impact of its own.** All 17 emitters are Enabled. The EmitCount on 10 of them is not used, because projectiles are always emitted (owner, 2026-12-09).

**Worth reusing**
- Build a long projectile from FaceCamera beams along one part, LightEmission 0, tapering to 0 width at the back.
- Keep the point's shape with a static (TextureSpeed 0) flame-cone beam; scroll only the body.
- Put a wide dark beam (navy or black) behind the whole projectile, scrolling the opposite way, for contrast.
- Use several different toon-lightning flipbooks at once so the crackle never repeats.
- Lock the head stack; leave only the sparks unlocked to mark the path.

## Timeline (EmitDelay)

| Delay (s) | Layers | Particles | What fires |
|---|---|---|---|
| 0.00 | 28 | 19 | Beam2, Beam3, Beam4 ×3, Beam5 ×2, Beam6 ×2, Specs, Specs2, Beam ×2, ToonLightning ×4, Glow ... |

## Every layer

Grouped by the part/attachment they sit on. `tex` is the texture id (see the textures notes); Count/Delay are Forge's EmitCount/EmitDelay.

**Attachment3**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam2 | 139432087095970 smoke | ? | 0 | ff3437 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam3 | 12505188370 lightning | ? | 0 | ffb65c |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam4 | 120225055902597 noise | ? | 0 | ff1111 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam5 | 120225055902597 noise | ? | 0 | ff7247 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam6 | 12788868051 wisp | ? | 0 | ff0e3a |  | None | None | FacingCamera | 0 / 1 | 0 |
| Specs | 8084996370 spark | ? | 0 | ff4b8a | 0:0 0.16:1.54±1.54 1:0 | 0.2-2.3 | 1.54-53.85 | FacingCamera | 0 / 5 | 2 |
| Specs2 | 8084996370 spark | ? | 0 | ffb65c | 0:0 0.16:1.54±1.54 1:0 | 0.2-2.3 | 1.54-53.85 | FacingCamera | 1 / 5 | 2 |

**AttachmentBeam1**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam | 126936896847976 flame | ? | 0 | ff2a4a |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam | 126936896847976 flame | ? | 0 | ffa250 |  | None | None | FacingCamera | 0 / 1 | 0 |

**AttachmentBeam4**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam5 | 120225055902597 noise | ? | 0 | ff7247 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam4 | 12505188370 lightning | ? | 0 | 0:ff2672 0.7:ff0000 1:ff7247 |  | None | None | FacingCamera | 0 / 1 | 0 |
| Beam6 | 12957647371 ribbon | ? | 0 | ff2655 |  | None | None | FacingCamera | 0 / 1 | 0 |

**AttachmentBeam5**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Beam4 | 18795204125 noise | ? | 0 | 090b32 |  | None | None | FacingCamera | 0 / 1 | 0 |

**(root)**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| ToonLightning | 88209568981749 4x4/OneShot lightning | 1 | 0 | ff432a | 0:4.62 1:4.62 | 0.1-0.3 | 0.01 | VelParallel | 1 / 5 | 0 |
| Lightning | 15057992719 4x4/OneShot lightning | 3 | 0 | ff1010 | 0:7.69 1:7.69 | 0.25-0.55 | 0.02 | FacingCamera | 0 / 50 | 13 |
| Swirl 2 | 15048949714 4x4/OneShot lightning | 1 | 0 | ff8f57 | 0:3.6±3.6 1:3.6±3.6 | 0.9-1 | 0 | VelPerpendicular | 0 / 7.24 | 0 |
| Swirl 2 | 15048949714 4x4/OneShot lightning | 1 | 0 | ff3e7b | 0:3.6±3.6 1:3.6±3.6 | 0.9-1 | 0 | VelPerpendicular | 0 / 7.24 | 0 |
| Swirl | 13603608421 8x8/Loop@30 spark | 1 | 0 | ff1919 | 0:3.08 1:3.08 | 1 | 0.02 | FacingCamera | 0 / 30 | 1 |
| ToonLightning | 128704617763218 4x4/OneShot lightning | 1 | 0 | ff432a | 0:4.62 1:4.62 | 0.6-0.7 | 0.17 | VelParallel | 1 / 5 | 0 |
| ToonLightning | 98371801305515 4x4/OneShot lightning | 1 | 0 | ff432a | 0:4.62 1:4.62 | 0.6 | 0.14 | FacingCamera | 1 / 5 | 0 |
| ToonLightning | 98016283117283 4x4/OneShot lightning | 1 | 0 | ff432a | 0:4.62 1:4.62 | 0.3 | 0.21 | FacingCamera | 1 / 5 | 0 |

**AttachmentGlow**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Glow | 12159555294 glow | 7 | 0 | 0:ff1b06 1:ff7700 | 0:23.08 1:23.08 | 0.3-0.5 | 0 | VelParallel | 1 / 0.5 | 0 |

**AttachmentPoint**

| Layer | Texture | Count | Delay | Colour | Size | Life | Speed | Facing | Light / Bright | Drag |
|---|---|---|---|---|---|---|---|---|---|---|
| Pulse | 13992057187 8x8/OneShot ring | ? | 0 | ff335f | 0:0 1:13.17 | 1 | 0.02 | FacingCamera | 0 / 10 | 0 |
| PulseRing | 14762708319 4x4/OneShot ring | ? | 0 | ff8258 | 0:0 1:7.69 | 1-2 | 0.02 | FacingCamera | 0 / 10 | 0 |
| PulseRipple | 12188469991 ring | 2 | 0 | c0d1ff | 0:0 1:7.69 | 1 | 0.02 | FacingCamera | 1 / 10 | 0 |
| Star | 12090248314 flare | ? | 0 | ff8258 | 0:7.69 1:7.69 | 0.5-1 | 0.02 | FacingCamera | 0 / 10 | 0 |
| Swirl | 11855202643 4x4/OneShot swirl | ? | 0 | ff3ad4 | 0:0 1:15.38 | 1-2 | 0.02 | FacingCamera | 0 / 0 | 0 |
| Swirl 2 | 15132691346 4x4/OneShot swirl | ? | 0 | ff2121 | 0:0 1:9.04 | 1 | 0.02 | FacingCamera | 0 / 10 | 0 |

Raw dump: `structure/Crimson_Lightning_Spear.txt` (every property).

Back to [[Projectiles]]
