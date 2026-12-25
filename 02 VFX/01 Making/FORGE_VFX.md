---
tags: [vfx, library]
---
# Forge VFX — how the user builds effects

The user's VFX plugin is **Forge VFX**. Its window is the CoreGui ScreenGui **"VFX Designer"** (not a
docked PluginGui). It works on whatever is **selected in Studio** and cannot be driven from scripts.

## What Forge writes / expects

- Every emitter carries **`EmitCount`**, **`EmitDelay`**, **`EmitDuration`** attributes (Forge's Emit menu sets them).
- Playback contract (same as the user's EmitVFXv2 script):
  - **ParticleEmitter**: wait `EmitDelay` → `Enabled = true` + `Emit(EmitCount)` → `Enabled = false` after `EmitDuration`
    (`EmitDuration` 0 = pure burst).
  - **Beam / Trail**: wait `EmitDelay` → enabled for `EmitDuration`.
  - **Sound**: wait its `Delay` attribute → `Play()`.
- Emitters live on **Attachments** inside a part; layers are separate emitters.

## Forge's tools

| Tool | Does |
|---|---|
| Emit menu | Emit count / Delay / Duration fields; **Emit** button with **repeat** (Emit Repeat Timer setting) |
| Bezier graph | Draw **Size / Transparency / Squash** NumberSequences — point count, min/max, envelope, easing presets (Linear, In/Out/InOut Sine, Cubic, Quint, Expo) |
| Resize | Scale a whole effect (0.5×–2×) |
| Re-time | Scale a whole effect's timing (0–2×) |
| Shift Properties | ×, +, −, ÷ on any property of the selection: Color, Drag, ZOffset, TimeScale, LightInfluence, Squash, Speed, Brightness, Size, Acceleration, RotSpeed, Rate, Rotation, Transparency, LightEmission, VelocityInheritance, SpreadAngle, Lifetime, beam CurveSize0/1, TextureSpeed, Width0/1, Segments, TextureLength, trail WidthScale, Max/MinLength, **EmitDelay, EmitCount, EmitDuration** |
| Recolor | Hue / Saturation / Lightness / Brightness shift for the selection |
| Property Copier | Copy / paste / **flip ⇄** Size, Transparency, Squash, Color, Brightness, LightEmission, LightInfluence sequences |
| Toggle Enable | Enable/disable all selected emitters |
| Trail Preview | Preview trails on a spinning part / camera view (speed, spin radius settings) |
| Settings | Live stats (total EmitRate, EmitCount, max lifetime, ZOffset range), Select Children (recursive), Emit Sounds, Use RepStorage, UI scale, themes |

## Working agreement (Claude ↔ user)

1. **Claude builds Forge-compatible effects**: emitters on Attachments, `EmitCount/EmitDelay/EmitDuration`
   set on every emitter, Size/Transparency as smooth curves, sensible layer names.
2. **The user fine-tunes by feel in Forge** — Resize, Re-time, Recolor, Shift Properties — instead of
   describing tweaks in chat.
3. When Claude needs a Forge-style operation (e.g. "1.5× bigger", "20% faster"), it does the same maths in code:
   scale Size keypoints, Speed, Acceleration, beam widths; scale Lifetime + EmitDelay + EmitDuration for timing.

See also: `TEMPLATES.md` (templates + how the user's scripts trigger effects), `my_vfx_records.jsonl`,
`zonito_catalogue.tsv`.
