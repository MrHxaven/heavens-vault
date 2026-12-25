---
tags: [animation]
---
# Owner's favourite animations: Workspace.GoodAnimations (2026-12-21)

`Workspace.GoodAnimations`, 6 R6 rigs, 29
KeyframeSequences in each rig's AnimSaves (owner: "animations that I really like that I made"). All are baked one key
per frame (60 fps; "Run/Best" 30 fps). Measured in Studio, read-only. Values: Motor6D.Transform per joint
(studs / degrees), "fastest" = time of the biggest per-frame change.
`Walk for Students / Walk Forward` is the same clip as the in-game walk (see WALK_NOTES.md).

| Rig | Clips | Length |
|---|---|---|
| Walk for Students | Walk Forward / Back / Left / Right | 1.00 s loops |
| Run for student | Run 3, Best | 0.67 s loops |
| DASHES OPEHN SOURCE | Dash Front / Back / Left / Right | 0.42 s |
| new m1s tuff | M1 1-4 | 0.42 s |
| Hit Reactions / Block | Hit Reaction 1-4, Block 1-4 (0.33 s), Block Idle (1.00 s loop) | |
| Parkour | Vault 1-2 (0.42), Wall Run L/R (0.50 loop), Wall Jump L/R (0.33) | |

## What Claude has been missing
1. **Legs are moved by translation as much as rotation.** The leg Motor6Ds travel up to 1.1-1.8 studs:
   Run lifts a leg 1.66 up and 1.1 forward/back, Dash Left lifts 1.76, Wall Jump 1.64. Rotation is the swing
   (Run ±70-77 deg on z). Claude's clips only rotated legs slightly. The R6 "knee" is faked by pulling the leg up.
2. **Body height sells everything.** Run: torso bobs 1.0 (Y -0.39..0.64), lean a steady 50 deg forward.
   Dash Front: torso drops 1.62 and pitches 46 deg. M1s: lowest at 0.25 s (the strike). Hit reactions: torso
   pops UP 0.2-0.45 and back. Walk: 0.08 bob, 12 deg lean.
3. **Snap first, ease after.** Dashes, hit reactions and blocks hit their fastest frame at 0.03-0.08 s of a
   0.33-0.42 s clip: the pose arrives almost instantly and the rest is settle. M1s are the exception: wind-up first,
   fastest at 0.22-0.23 s of 0.42 (about 55%), the same strike point as the unit attacks.
4. **Short clips.** Hits/blocks/wall jumps 0.33 s, M1s/dashes/vaults 0.42 s, wall run 0.50, run 0.67, walk 1.00.
5. **Left/right versions are exact mirrors** (Dash L/R, Wall Run L/R, Wall Jump L/R, Walk L/R: values swap sides
   and flip sign). Make one, mirror it.
6. **M1s and Blocks have no leg keys, but the owner says that was laziness (2026-12-21): they DO need legs.**
   Give every attack and block a stance and weight shift. M1 torso twist is huge: z -88..+125 deg; blocks lock
   the arms at 70-90 deg y.
7. **Direction walks turn the legs, not just the swing.** Walk Left/Right: legs rotate 35-61 deg on y and the
   torso rolls 19-28 deg into the direction; Walk Back stands up (lean -3..-5) with smaller swing (±21).
8. **Arms swing far.** Run arms reach 170-178 deg on z; dashes throw arms 90-160 deg.

## Owner rule (2026-12-21)
The tip of the leg (foot end) always points toward the torso or a little ahead of it, never trailing behind or splayed out.
See OWNER_REMAKE_RAT_EMERGE.md.

## Recipe additions (on top of NOTES.md / WALK_NOTES.md)
- Lift legs by moving them (Y up to ~1.5 for runs/dashes/jumps), swing by rotating.
- Put the biggest body-height change on the key beat: drop for dashes and strikes, pop up for hit reactions.
- Dash / hit / block: key the main pose by frame 3-5, spend the rest settling. Attacks: wind up to ~55%, then strike.
- Build one side, mirror for the other. Every clip keys the legs (owner: the leg-less M1s/blocks were laziness).


Source: `knowledge/anim-study-legs/GOOD_ANIMATIONS.md`. Back to [[Animation Start Here]]
