---
tags: [animation]
---
# Arm Movement

Heaven, 2026-12-23: "Study arm movement first." "Take note of the arcs, how it mimics a real arm."
Measured from 75 of Heaven's own clips and 13 loved fights (204 fast swings; the frame table is the middle of 32 forward blows of Heaven's). Only looked at and measured, nothing copied.



Top two rows: Heaven's. Bottom row: mine in the shoulder slam (remake 4). Blue = early, orange = late, white = the way of the fist, red = the hit.


> [!important] Heaven, 2026-12-23: "Punches should always be straight, and feel like a punch."
> The big C below is for **swings** (blades, hooks, slams, limp arms). A punch goes in one straight line from the ribs or the chin to the target.

## 1. The arc
- The fist draws a big **C**: it starts **behind** the chest, goes **wide around the outside**, and ends **past the middle** of the body. Never a straight line from pose to pose, and never a small fan round a fixed point.
- One swing turns the arm about **160 degrees**. The curve bulges about half as far as it is long, and it lies almost in one plane.
- It is fast: top speed .9 to 1.3 studs a frame, 4 frames from calm to top speed, about 5 frames to come to rest.

## 2. The fake elbow (how a stiff block mimics a real arm)
The block is the **forearm**. The upper arm is not there, so the block **slides over the shoulder**, 1.1 to 1.6 studs in one swing.

| Moment | Fist to shoulder | Where the shoulder end of the block is |
|---|---|---|
| Wound up | **1.7** (elbow bent) | slid **back** .55, tucked in .6 |
| On the way round | 1.9 (still bent) | passes the shoulder |
| Hit | 2.1 to 2.4 | slides forward .2 to .5 |
| 3 frames after top speed | **2.6** (elbow straight) | slid **forward** .65 |
| Coming to rest | 2.2 (bends again) | back towards the shoulder |

So: bent, bent, bent, then it shoots out. A real arm straightens last.

## 3. The chest
- It turns about **130 degrees** in the same swing and is fastest at the same moment as the fist or a frame before. The arm does not swing alone.

## 4. The other arm
- It is never still: its fist reaches .8 studs a frame during the blow.
- Only in 3 of 10 swings does it go exactly the opposite way. Mostly it comes round with the chest, or pulls in.

## 5. Limp arms (victims)
- They start with the chest (0 to 2 frames later) and go on when the chest stops. They hang towards the ground, not towards the feet.

## 6. Calm, burst, calm (found after remake 5: main 5, victim 2)
An arm has **one or two jobs** and rests in between. How fast the fist moves against its own chest, in studs a frame:

| | Normal moment (50%) | Busy moment (75%) |
|---|---|---|
| Heaven's | .02 | .10 |
| Loved fights | .01 to .05 | .12 to .17 |
| Mine in remake 5 | up to .14 | up to .34 |

- Mine never rested: four arms swinging at medium speed all the time. That is unneeded movement.
- **Say the job of every arm** before posing: "guard, under him, holds him, slams, rests on his chest".
- **A hand that holds, holds one spot** on the other body, the whole time. Key it in HIS space.
- **A limp arm is a weight on a string:** gravity, the pull of the shoulder, air, the floor. `limp()` in `shoulder_slam_own6.py` does it; it slaps on the floor by itself.
- **An arm goes round the outside** of the other body, never through it.

## What I did wrong
| Shoulder slam, remake 4 | Loved |
|---|---|
| Fist to shoulder 1.6 to 2.0, always | 1.5 to 2.6 |
| The block turns round one point | The shoulder end travels more than a stud |
| Short way from pose to pose | A big C round the outside |

## How to build it
Key the **fist** in the chest's own space (out, forward, up), with one extra point on the outside of the C. The block runs from the shoulder to the fist, and the shoulder point itself moves back in the wind-up and forward in the hit. `arm_to()` in `tools/anim/blender/clips/shoulder_slam_own5.py`.


Source: `knowledge/ARM_MOVEMENT.md`. Back to [[Animation Start Here]]
