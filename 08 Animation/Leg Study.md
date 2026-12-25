---
tags: [animation]
---
﻿# How the owner animates legs

> See also GOOD_ANIMATIONS.md (owner favourites in Studio) and WALK_NOTES.md (the walk). Those win where they disagree with this file.

**Start with the footprint and the loaded hip.** In a unit Thug Idle the feet are already 2.10 units apart front to back at frame 0. Each foot then moves only about 0.03 horizontally. The leg animation comes from shifting a low, turned torso over two differently posed legs. For a strike, decide which foot supports the body and which one drives, slides or kicks. Give each its own timing.

## What to key

On a unit and Hell4CashIKRig, work in this order.

1. **Bone** carries the torso and both targets. Leave it still for grounded weight transfers. Move it for shared travel. In I19 it moves 0.34 across and 0.36 vertically, and both feet go with it. In I16 it stays still through a 0.34 hip shift.
2. **Torso** sets the load and facing. At a unit f0 its head is at Z 2.58 against rest 3.00, with the forward axis turned about 50° from −Y. The old make_rat_thug_idle.py stance offsets each target outward 0.12 with zero depth offset. That gets the width almost exactly right but loses the entire stagger.
3. **Right/Left Leg.007** set the floor contacts. a unit f0 target heads are R (0.62, 0.81, −0.01), L (−0.62, −1.31, −0.01) in armature space. These are destinations, not local channel values. Check the Child Of influence before moving the body. It is zero on a unit’s right target.
4. **Right/Left Leg.001** position the upper attachment under the torso. a unit keys both at 0, 90, 160, with identical values each time. Local locations are R (0.146, −0.012, 0.240), L (−0.299, 0.024, 0.150). Right also holds a non-neutral rotation. Preserve those offsets when rebuilding the pose. The two-bone IK solver on .002 includes .001, so treating .001 as a freely rotating FK thigh can be misleading. In I16 its **location** changes on both sides. Relative to the torso, the left attachment spans 0.43/0.76/0.37 along torso-local axes versus 0.22/0.37/0.14 right.
5. **Leg.008** is the pole. Adjust it if the bend flips or the silhouette collapses. **Leg.003** supplies the transform copied by the visible Leg through the tracking chain. Leave that output alone for normal IK posing.

| Varying keyed values in I10–I19 | Files |
|---|---|
| .001 both sides | 10, 13, 15, 16, 17 |
| .001 right only | 12, 19 |
| .007 both sides | 10, 11, 16 |
| .007 right only | 14, 15 |
| .008 right only | 10 |
| .003 or plain Leg | None |
| Bone | 11, 14, 19 |

All seven varying .001 examples translate it. Only I10 also changes a .001 quaternion (left). I18 gets leg motion from the torso with no changing leg channels. Counts use keyed component ranges over 0.0001, excluding static setup keys.

**Other rig family.** On Staff, U and D files look for MasterController, plain Right Leg / Left Leg and sometimes RLeg / LLeg. Inspect the property before counting a target move. In U30 the short names change only their IK switch, while the long names change location and quaternion at 8 right and 7 left keyed times. In U19 both short names also translate and rotate. Staff rotates both long names at 1/135/269 over MasterController location keys at 1/67/135/202/269. Its 0.40 shared rise and fall accounts for much of the foot height range. U35 and U36 leave the feet completely still.

## Timing, spacing and arcs

- **Idle.** a unit’s torso and arms key 0/45/90/160, left target follows those four beats, right skips 45. Hip midpoint goes from (X 0.01, Z 1.62) to (0.07, 1.69) to (0.07, 1.62) and back. It comes down before it comes back across. The left arm turns 23° from its start, right 9°, torso only 2°. The head channels hold. I13 keeps a 1.44 stagger and practically fixed feet while the two chain bends change by 20° and 33°.
- **Grounded strike, I16.** At 18/21/25/27 the left foot Y is 0.93/0.96/0.49/0.75. It reverses twice without lifting. The left foot peaks at 23, torso turn at 24, right foot at 41 during recovery. Torso turns 12°, 29°, 36°, 29°, 17°, 6° in the six intervals ending at 22–27. That spacing gives the snap. Torso Y stays near 0.60 at 27–28 while the right arm still turns about 8° into 28 and has another key at 34. The hip drops 0.17 by 25. Budget 20 frames to load, 6 to drive and 26 to settle (1→21→27→53). The feet return, but the hips finish displaced.
- **Changing support.** I10 widens from 1.47 at 1 to 3.41 at 132. From 116 to 132 the right foot goes from (1.46, 0.00) to (2.02, −1.18) while the left moves only about 0.03. This is a floor slide. U25 actually lifts both feet near 38. Left speed peaks at 37, torso at 38, right at 39. Right Y sweeps −3.09 → −1.53 → 0.99 → 2.10 at 35/38/40/48, then eases back to 1.66 over 37 frames.
- **Kick, U30.** Right foot (Y, Z) traces (−2.00, 0.07) at 7, (−1.60, 0.57) at 23, (1.17, 1.77) at 32, (0.86, 2.05) at 38 and (3.18, 2.86) at 41. The small recoil before extension matters. Peak foot speed trails torso rotation by 11 frames. Left Z spans only 0.03. U29 reverses roles, left leg turns 71° against 13° right. U26 instead gives the left arm 171° with stationary legs. Choose the main moving limb for the beat.
- **Airborne, U31.** Torso sinks 2.67 → 2.06 by 30, master rises from 0 at 30 to 0.29 at 33 and 4.83 at 50. At 50 the feet are at Z 5.30 and 7.16, a 1.86 difference. On return the right foot settles near −0.05 at 140 and stays there while torso drops another 0.31 by 144. The left foot rebounds. Treat this as a large stunt, not a standard jump height.
- **Repeated movement.** D5 repeats the paired pose at 15/45/70, tightening the interval from 30 to 25 frames. Master X sweeps 7.52 and reverses. U19 swaps the forward foot between 32 and 45 and again by 85, then holds the torso from 160 to 196. Neither establishes a steady walk cycle. Peak order varies by action, including simultaneous peaks in U33.

## Four starting recipes at 60 fps

These are authoring suggestions. Check the evaluated feet from the front and side, then scrub across the loop seam.

| Clip | What to block |
|---|---|
| Fight idle | Start with a unit’s target positions, .001 offsets and low torso above. Rise 0.07 and shift 0.06 sideways at 45, sink at 90, return at 160. Keep foot drift below about 0.04. Hold the loaded arm closer to its starting pose. |
| Attack | Set a 1.5–2.0 stagger. Load through 18–21. Drive the rear target 0.45 along the floor by 25, give back 0.25 by 27. Key .001 asymmetrically to carry the hips through. Hold the body at 27–28, let the arm finish at 34, recover by 53. For a kick, pin the support side and add U30’s recoil. |
| Hop / emerge | Scale U31 down. Crouch 0.5–0.6 by 8, release at 11, lift Bone about 0.6 by 16. Tuck one .007 another 0.3 and offset .001 to keep the legs distinct. Plant one side at 23, the other at 25, let the chest sink another 0.2 by 27, settle by 40. For an underground start, put the shared travel on Bone once. make_rat_emerge.py already staggers apex heights 0.55/0.70 but lands both together at 22. |
| Walk | Proposed test loop, no confirmed walk/run in these actions. Contact at 0, down at 4, pass at 12, rise at 18, opposite contact at 24, mirror through 48. Start with a 1.4 split, 0.2 passing lift, 0.1 hip bob and 0.1 sway toward support. Advance Bone 1.4 per step and counter-key the planted .007 in parent space so its world point holds. For in-place playback remove shared advance and match backward foot speed to travel. Swing the opposite arm. For a run shorten toward 37 intervals and add flight. The separate owner-animation-study.md reports 38 samples in 0.62 s, about 80° leg and 115° arm swing in exported runs. |

## Measurement ledger

Blender 5.2.2 headless, 38 files, 32 moving tracks including repeats. I = Hell4CashIKRig, U = Hell4CashUnparentedRig, D = Heaven&Jermiah DoubleRig, b = second actor. a unit = a unit Thug Idle. I actions are named Rig Match - Rest Start, most others ArmatureAction. Movement descriptions are inferred. Staff/U20 and WindUp/5th match at the precision shown. Jer_emiah, U24/27/28/37 and D6/8 have single poses. D5b has no varying keys. Only active character actions were sampled, excluding stored reference actions and Linear bakes.

Each row covers integer frames across the rounded action range, including pre-roll (U19 has an isolated −483 key). D7 ends at 238.58, D7b extends past scene playback. Distances are armature units, X sideways, Y depth, Z up. A rest leg is about 2 units. The foot proxy is the rest bottom center (±0.5, 0, 0) transformed by each evaluated plain Leg pose relative to rest. It tracks the rigid block, not a toe or the lowest tilted corner.

- Foot columns give X/Y/Z spans, including shared travel. Width and split give minimum/maximum absolute X and Y separation. Vertical range alone cannot establish ground clearance.
- Hips give X/Z spans of the .001 head midpoint, or the plain Leg head midpoint on older rigs. The latter can shift during a kick independently of the pelvis. Root gives Bone or MasterController X/Z spans.
- Peaks are frames ending the largest right foot displacement, left foot displacement and torso angular step. A dash means negligible speed. Ignore near-static jitter, setup jumps and resets when judging overlap.
- Turn gives maximum shortest rotation from frame one of the sampled range in degrees for torso, right arm, left arm, right leg, left leg, including inherited motion. Bend gives min/max angle between .001 and .002 orientations, right then left. Their rest axes align. The short upper link is only 0.18 against 1.88 below, so this measures solver flexion, not a visible anatomical knee. Older rigid legs lack that chain.

| Track | Frames | R XYZ | L XYZ | Width | Split | Hips XZ | Root XZ | Peaks R/L/T | Turn T/RA/LA/RL/LL | Bend R · L |
|---|---|---|---|---|---|---|---|---|---|---|
| #4 Comm [WindUp] | 1–125 | 0.65/0.73/1.58 | 0.02/0.03/0.06 | 0.68/1.31 | 0.36/1.08 | 0.29/0.77 | 0.00/0.00 | 101/54/100 | 68/114/134/17/13 | — |
| 5th | 1–125 | 0.65/0.73/1.58 | 0.02/0.03/0.06 | 0.68/1.31 | 0.36/1.08 | 0.29/0.77 | 0.00/0.00 | 101/54/100 | 68/114/134/17/13 | — |
| D5 | 1–235 | 10.74/8.06/5.80 | 10.92/8.25/6.06 | 0.01/2.76 | 0.00/2.64 | 8.49/3.38 | 7.52/0.00 | 59/59/33 | 180/179/178/178/180 | — |
| D7 | 1–239 | 2.03/5.37/5.43 | 1.34/6.05/5.30 | 0.05/1.79 | 0.01/3.12 | 1.06/3.49 | 0.00/0.00 | 238/136/171 | 168/180/176/176/179 | — |
| D7b | 1–583 | 1.11/8.11/12.13 | 1.66/8.55/12.08 | 0.78/2.21 | 0.00/2.29 | 1.28/8.07 | 0.31/6.83 | 121/121/172 | 176/179/179/180/176 | — |
| I10 | 1–420 | 1.26/1.34/0.00 | 0.76/0.06/0.01 | 1.47/3.41 | 0.00/1.22 | 1.99/1.36 | 0.00/0.00 | 124/9/124 | 72/152/104/26/56 | 0.00/101.79 · 0.00/123.18 |
| I11 | 1–200 | 0.04/0.16/0.22 | 0.10/0.31/0.22 | 0.83/0.97 | 0.05/0.52 | 0.09/0.26 | 0.00/0.22 | 41/182/123 | 6/13/9/4/7 | 93.36/100.37 · 0.00/1.27 |
| I12 | 1–80 | 0.00/0.00/0.00 | 0.00/0.00/0.00 | 1.01/1.02 | 1.93/1.93 | 0.13/0.18 | 0.00/0.00 | -/-/21 | 12/12/17/9/5 | 9.54/62.84 · 2.89/34.06 |
| I13 | 1–200 | 0.00/0.00/0.00 | 0.00/0.00/0.00 | 1.14/1.14 | 1.44/1.44 | 0.01/0.08 | 0.00/0.00 | -/-/170 | 6/1/18/3/4 | 40.82/60.37 · 41.94/74.50 |
| I14 | 1–370 | 0.06/0.50/1.48 | 0.01/0.04/0.52 | 1.15/1.21 | 0.00/0.52 | 0.21/0.54 | 0.00/0.58 | 363/361/58 | 58/27/38/81/58 | 0.23/7.18 · 0.05/1.08 |
| I15 | 1–240 | 0.03/0.00/0.00 | 0.00/0.00/0.00 | 1.24/1.26 | 1.42/1.42 | 0.08/0.11 | 0.00/0.00 | 62/-/27 | 8/6/27/2/2 | 42.42/73.41 · 0.18/2.38 |
| I16 | 1–53 | 0.00/0.24/0.00 | 0.00/0.46/0.00 | 1.08/1.09 | 1.50/2.00 | 0.34/0.19 | 0.00/0.00 | 41/23/24 | 68/44/92/23/15 | 0.20/36.00 · 0.25/24.86 |
| I17 | 1–120 | 0.01/0.01/0.00 | 0.01/0.01/0.00 | 1.70/1.70 | 0.25/0.26 | 0.80/1.15 | 0.00/0.00 | 50/53/90 | 38/146/180/26/37 | 0.00/107.17 · 0.00/123.65 |
| I18 | 1–200 | 0.00/0.00/0.00 | 0.00/0.00/0.00 | 1.51/1.51 | 0.35/0.35 | 0.05/0.15 | 0.00/0.00 | -/-/83 | 5/5/5/2/4 | 4.10/27.68 · 13.51/59.58 |
| I19 | 1–300 | 0.33/0.03/0.35 | 0.34/0.01/0.36 | 0.71/0.72 | 0.22/0.23 | 0.43/0.36 | 0.34/0.36 | 56/57/57 | 15/15/15/5/4 | 4.32/23.54 · 5.11/9.51 |
| a unit | 0–160 | 0.03/0.00/0.01 | 0.00/0.03/0.00 | 1.20/1.24 | 2.10/2.13 | 0.08/0.10 | 0.00/0.00 | 126/14/20 | 2/9/23/4/3 | 71.78/92.10 · 43.90/69.40 |
| Staff Idle | -13–269 | 0.05/0.17/0.40 | 0.10/0.31/0.37 | 0.49/0.54 | 0.62/0.77 | 0.00/0.40 | 0.00/0.40 | 229/226/-4 | 11/11/11/5/3 | — |
| U19 | -483–196 | 1.74/2.88/0.52 | 1.42/2.48/0.38 | 0.00/1.78 | 0.00/2.44 | 1.42/0.26 | 0.00/0.00 | 83/38/79 | 127/178/172/69/118 | — |
| U20 | -13–269 | 0.05/0.17/0.40 | 0.10/0.31/0.37 | 0.49/0.54 | 0.62/0.77 | 0.00/0.40 | 0.00/0.40 | 229/226/-4 | 11/11/11/5/3 | — |
| U21 | 0–240 | 0.01/0.00/0.01 | 0.01/0.00/0.01 | 1.54/1.55 | 0.60/0.60 | 0.10/0.00 | 0.00/0.00 | 1/1/215 | 9/9/9/2/2 | — |
| U22 | 0–240 | 0.00/0.01/0.02 | 0.01/0.02/0.04 | 0.63/0.63 | 1.41/1.42 | 0.08/0.00 | 0.00/0.00 | 1/1/66 | 11/11/11/4/6 | — |
| U23 | 0–200 | 0.01/0.23/0.03 | 0.01/0.00/0.03 | 3.15/3.16 | 0.69/0.93 | 0.14/0.00 | 0.00/0.00 | 1/1/21 | 11/8/30/8/3 | — |
| U25 | 1–85 | 0.67/5.20/0.46 | 0.69/2.14/0.44 | 0.10/1.07 | 0.00/3.32 | 0.38/0.52 | 0.00/0.00 | 39/37/38 | 76/132/108/92/39 | — |
| U26 | 1–60 | 0.00/0.00/0.00 | 0.00/0.00/0.00 | 1.00/1.00 | 0.00/0.00 | 0.00/0.00 | 0.00/0.00 | -/-/32 | 67/65/171/0/0 | — |
| U29 | 1–41 | 0.03/0.02/0.07 | 1.44/2.80/1.75 | 0.00/0.97 | 0.82/3.60 | 0.55/0.39 | 0.00/0.00 | 19/18/5 | 86/108/151/13/71 | — |
| U30 | 0–60 | 0.47/5.18/2.87 | 0.01/0.36/0.03 | 0.83/1.30 | 0.04/3.17 | 0.10/0.85 | 0.00/0.00 | 40/1/29 | 88/116/125/93/9 | — |
| U31 | 0–149 | 1.05/1.58/8.08 | 3.67/3.06/9.72 | 0.02/1.97 | 0.00/1.96 | 1.39/8.33 | 0.00/8.25 | 90/89/89 | 178/180/179/125/176 | — |
| U32 | 0–183 | 0.20/0.18/0.27 | 0.00/0.00/0.00 | 1.01/1.21 | 0.00/0.17 | 0.04/0.12 | 0.00/0.00 | 1/10/68 | 20/33/179/11/2 | — |
| U33 | 1–110 | 1.93/2.79/0.73 | 2.64/3.02/0.29 | 0.05/3.06 | 0.03/3.92 | 0.56/0.73 | 0.00/0.00 | 66/66/66 | 163/179/176/170/84 | — |
| U34 | 0–267 | 3.98/4.45/11.82 | 3.98/4.08/12.00 | 0.44/1.65 | 0.14/2.22 | 3.98/10.53 | 3.98/8.08 | 266/266/266 | 180/179/176/174/178 | — |
| U35 | 1–36 | 0.00/0.00/0.00 | 0.00/0.00/0.00 | 0.38/0.38 | 0.15/0.15 | 0.00/0.00 | 0.00/0.00 | -/-/32 | 19/118/92/0/0 | — |
| U36 | 1–39 | 0.00/0.00/0.00 | 0.00/0.00/0.00 | 1.00/1.00 | 0.00/0.00 | 0.00/0.00 | 0.00/0.00 | -/-/38 | 49/49/120/0/0 | — |

Reproduce from this folder with Blender 5.2 in background mode using `-b --factory-startup --disable-autoexec -t 5 --python study_legs.py`. It opens each source without saving and writes study_*.json here. Run `python study_report.py a unit I16` with NumPy to regenerate table.txt and print selected samples. Run `python study_detail.py` for attachment spans and repeated poses.

## IK or Unparented

**Use IK as Claude’s default rig for grounded animation. Use Unparented for exaggerated kicks, aerial attacks and big stunts.**

| Clip type | Recommended rig | Why |
|---|---|---|
| Idle | **IK** | Planted feet, asymmetric stances and natural weight shifts |
| Grounded attack | **IK** | Strong lunges and controlled foot slides |
| Kick or spinning attack | **Unparented** | Greater freedom over leg arcs and extension |
| Hop / emerge | **IK** | Easier compression, takeoff and landing |
| Walk / run | **IK** | Easier alternating foot contacts and slide correction |
| Big stunt | **Unparented** | Independent limb positioning and exaggerated airborne silhouettes |

### What the owner's files demonstrate

| Measurement | IK | Unparented |
|---|---:|---:|
| Moving actions studied | 10 | 15 |
| Median leg-control keys | 6 | 16 |
| Median distinct leg keyframes | 3 | 7 |

The Unparented collection contains more complex stunts, which partly explains its higher key counts.

- **IK I17** moves the hips 0.80 sideways and 1.15 vertically while both feet remain within 0.009 horizontal units of their starting positions.
- **Unparented U30** achieves a 5.185-unit horizontal kick excursion while the supporting foot moves only 0.016 horizontally. Excellent foot planting is possible with either rig.
- **Unparented U31** separates the feet vertically by 1.86 units during flight. U34 moves the master 8.08 vertically and 3.98 sideways.
- **IK I16** deliberately slides the left foot 0.461 units through the strike while maintaining almost constant floor height.

### Cleanup considerations

**IK** makes grounded revisions easier. Watch for solver flips, awkward leg attachment positions and unintended movement inherited from `Bone`.

**Unparented** gives more direct control over silhouettes. Check for disconnected-looking hips, floating feet, floor penetration and sliding between keys. Its independent leg controls require more deliberate coordination.

The walk/run recommendation remains a proposed workflow because neither collection contained a confirmed gait loop.

**My recommendation for Claude:** Learn both rigs, with IK as the everyday starting point. Block the legs, weight transfer and contact poses before animating the weapon and arms. Switch to Unparented when the leg movement itself is the centerpiece of the action.

Source: `knowledge/anim-study-legs/NOTES.md`. Back to [[Animation Start Here]]
