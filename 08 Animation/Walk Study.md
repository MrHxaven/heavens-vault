---
tags: [animation]
---
# Owner's walk: IK 21 vs the in-game walk (2026-12-21)

Sources: `Downloads/Hell4CashIKRig (21).blend` (action "Rig Match - Rest Start", frames 1-60 at 60 fps, exported
from PlayerImport with tools/anim/blender/export_keyframes.py); the in-game player walk
(StarterPlayer.StarterCharacterScripts.BodyAnimations.Animate.walk, read with KeyframeSequenceProvider; baked
every 1/60 s, Linear, Loop, priority Action). Owner: IK 21 is "semi close", **the in-game walk is way better**.
Values are Motor6D.Transform in each joint's own space (studs, degrees, Roblox ToOrientation x/y/z).
Making-of video `Videos/2026-12-21 14-56-43.mp4` (8.5 min, no usable audio): sheets walk/making-sheet01-05.png.

## Both share
- 1.0 s cycle (60 frames), contacts at 0 and 30, legs swing on z (about +27 / -13 deg), torso roll on z about ±7.5,
  forward lean about 12 deg, each foot lifted about 0.35-0.4 at a third of the way through its swing (f20 / f50).

## What the in-game walk does that IK 21 doesn't (the better one)
| | In-game (better) | IK 21 |
|---|---|---|
| Symmetry | Left at t = Right at t+0.5 s exactly (mirrored half cycle) | Left and right differ: right leg X 0.04..0.61, left -0.76..0.06; left swing peaks -26 vs right -13 |
| Hip bob | Torso Y -0.133 at contacts (f0/f30), -0.055 at passing (f15/f45): drops 0.08 on each contact | Torso Y flat (0.01) |
| Hip sway | Torso X ±0.05, toward the support foot | none |
| Lean | Steady 12.2-12.4 deg | Pumps 7.9-15.4 deg twice a cycle |
| Head | Counters the torso: head z = -torso z (stays level), pitch -5 to -6.7 against the lean | (not keyed against the torso) |
| Arms | Two axes: y twist -26..+26 and z swing -4..+28, small translation (±0.25 X) so they swing around the body | One axis (z -21..+37), no twist or translation, bigger and off-centre |
| Leg travel | Leg X range about 0.9 (0.65 to -0.26), smooth Linear bake | Similar range, but each leg covers a different half |

## How the owner built IK 21 (making-of, overview only)
Blocks the torso first, then each leg's IK target and the arms, scrubbing between keys; copies key blocks along the
timeline (orange selected columns ~4:00-5:50) and sets interpolation over all keys near 5:06. Details too small to read
at this scale; no commentary in the audio.

## Walk recipe Claude uses from now on (replaces the guessed one in NOTES.md)
1. 60 frames, loop. Key the right-leg half (contact 0, down 4-6, pass 15, up 20, opposite contact 30), then build
   30-60 as an exact mirror (left = right shifted 30 frames). Check the seam: frame 60 = frame 0.
2. Torso: hold the lean at ~12 deg, roll ±7.5 with the forward leg, drop the hips 0.08 on each contact, sway 0.05
   toward the support foot.
3. Head: cancel the torso roll each key (head z = -torso z), pitch about -5 to sit level against the lean.
4. Legs: swing ~+27 / -13 deg, lift ~0.38 at a third of the swing, travel ~0.9 in X.
5. Arms: opposite to the legs, swing on z (-4..+28) and twist on y (±26), with a small sideways drift.


Source: `knowledge/anim-study-legs/WALK_NOTES.md`. Back to [[Animation Start Here]]
