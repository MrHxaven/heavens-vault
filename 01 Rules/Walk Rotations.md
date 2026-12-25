---
tags: [rules, animation]
---
# Walk Rotations

> [!important] Heaven, 2026-12-24
> "didnt i give you like 5 different walks" ... "draw down the different type of walks, rotation. so when u make other walks it has that same rotation."

**Every walk I make starts from one of these.** Never make up a walk. The five: Walk Forward, Back, Left, Right, and the game's own walk. The game's walk and Walk Forward start with the same numbers, and "forward" here is my walk v3, traced from it and approved.



## In plain words
| | Forward | Back | Left / right |
|---|---|---|---|
| **Chest turn** | swings 7 left and right, with the arms | swings 5 | stays turned 19 to 28 **away** from where he walks (left walk = chest to his right) |
| **Lean** | 6 forward (game: 12) | 3 to 5 **backwards** | 1 to 3 forward |
| **Head** | always straight ahead, never turns with the chest | the same | the same, chin a bit down |
| **Arms** | -9 to 30, opposite to the legs | small, 3 to 13, both a bit in front | front arm up to 19, the other one to 11 |
| **Legs** | 16 in front, 28 behind | 10 in front, 17 behind | hardly forward or back; the **legs turn** 28 to 81 the same way as the chest and cross |
| **Lift** | about .3 | about .15 | about .1 |
| **Speed** | 2.0 studs a step | 1.3 | 1.3 |

- One round is 60 frames, 30 a step. The second half is the mirror of the first in forward and back. Left and right are exact mirrors of each other.
- Hips: lowest just after a foot lands, highest when the legs pass.
- Another walk (tired, angry, proud)? **Keep these rotations and their timing**, and change only the character on top: how big, how low, how fast, where he looks.
- Going another way = melt from one walk into the next at the same step, feet stay on their spot. `walk_anywhere.py` does it: give the path and where the chest looks.

## For Claude
`tools/anim/blender/clips/heaven_walks.py` (`cycle("left")` = the 60 poses), `walk_anywhere.py` (any path), `walk_rotations.py <picture> <table> <film> <fighter> <first> <last>` (compares a new walk with these ranges). Direction of left and right comes from the file names and from how the standing foot moves.

## All the numbers
Degrees. Turn and twist: + = to his left. Lean: + = forward. Tilt: + = to his right. Arms are seen from his chest, legs from the world. Forward: + = in front. Out: + = away from his body.

### Walk forward

| Part | What | f 0 | f 8 | f 15 | f 22 | f 30 | f 38 | f 45 | f 52 | from .. to |
|---|---|---|---|---|---|---|---|---|---|---|
| **Chest** | turn | -7 | -3 | 1 | 5 | 7 | 3 | -1 | -5 | -7 .. 7 |
|  | lean | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 .. 6 |
|  | tilt | 0 | 0 | -0 | -1 | -0 | 1 | 0 | 0 | -1 .. 1 |
| **Head** | turn | 0 | 0 | 0 | -0 | -0 | 0 | -0 | 0 | -0 .. 0 |
|  | lean | 7 | 6 | 6 | 6 | 7 | 8 | 7 | 7 | 6 .. 8 |
|  | tilt | -0 | 0 | -0 | 0 | 0 | -0 | -0 | 0 | -0 .. 0 |
| **Right Arm** | forward | -8 | 2 | 21 | 29 | 29 | 24 | 11 | -3 | -9 .. 29 |
|  | out | 9 | 8 | 8 | 7 | 5 | 3 | 5 | 7 | 3 .. 9 |
|  | twist | -27 | -16 | 8 | 19 | 17 | 4 | -14 | -24 | -27 .. 19 |
| **Left Arm** | forward | 29 | 24 | 11 | -3 | -8 | 2 | 21 | 29 | -9 .. 30 |
|  | out | 5 | 3 | 5 | 7 | 9 | 8 | 8 | 7 | 3 .. 9 |
|  | twist | -17 | -4 | 14 | 24 | 27 | 16 | -8 | -18 | -18 .. 27 |
| **Right Leg** | forward | 16 | 5 | -8 | -19 | -26 | -28 | -23 | -3 | -28 .. 16 |
|  | out | -1 | -0 | -0 | -0 | -0 | -0 | -0 | -0 | -1 .. -0 |
|  | twist | -4 | -4 | -4 | -5 | -6 | -6 | -5 | -4 | -6 .. -4 |
| **Left Leg** | forward | -26 | -28 | -23 | -3 | 16 | 5 | -8 | -19 | -28 .. 16 |
|  | out | -0 | -0 | -0 | -0 | -1 | -0 | -0 | -0 | -1 .. -0 |
|  | twist | 6 | 6 | 5 | 4 | 4 | 4 | 4 | 5 | 4 .. 6 |
| **Hips** | height | 1.93 | 1.90 | 2.00 | 2.00 | 1.93 | 1.90 | 2.01 | 2.00 | |

### Walk back

| Part | What | f 0 | f 8 | f 15 | f 22 | f 30 | f 38 | f 45 | f 52 | from .. to |
|---|---|---|---|---|---|---|---|---|---|---|
| **Chest** | turn | -5 | -5 | -2 | 2 | 5 | 5 | 2 | -2 | -5 .. 5 |
|  | lean | -5 | -5 | -3 | -3 | -5 | -5 | -3 | -3 | -5 .. -3 |
|  | tilt | -1 | -0 | -0 | 0 | 1 | 0 | 0 | -0 | -1 .. 1 |
| **Head** | turn | 0 | -0 | 0 | -0 | -0 | 0 | 0 | 0 | -0 .. 0 |
|  | lean | 5 | 6 | 6 | 6 | 5 | 7 | 7 | 6 | 5 .. 7 |
|  | tilt | 0 | -0 | 0 | 0 | -0 | -0 | -0 | 0 | -0 .. 0 |
| **Right Arm** | forward | 3 | 7 | 12 | 13 | 13 | 11 | 8 | 5 | 3 .. 13 |
|  | out | 14 | 15 | 16 | 17 | 17 | 17 | 16 | 15 | 14 .. 17 |
|  | twist | -5 | -5 | -6 | -7 | -7 | -7 | -6 | -5 | -7 .. -5 |
| **Left Arm** | forward | 13 | 11 | 8 | 5 | 3 | 7 | 12 | 13 | 3 .. 13 |
|  | out | 17 | 16 | 15 | 15 | 14 | 15 | 16 | 17 | 14 .. 17 |
|  | twist | 7 | 7 | 7 | 6 | 5 | 5 | 6 | 7 | 5 .. 7 |
| **Right Leg** | forward | 10 | 1 | -6 | -11 | -17 | -10 | -1 | 7 | -17 .. 10 |
|  | out | -0 | 0 | -0 | -0 | 0 | 0 | 0 | -0 | -0 .. 0 |
|  | twist | 0 | 0 | 0 | -0 | -0 | 0 | -0 | 0 | -0 .. 0 |
| **Left Leg** | forward | -17 | -10 | -1 | 7 | 10 | 1 | -6 | -11 | -17 .. 10 |
|  | out | 0 | -0 | 0 | 0 | -0 | -0 | -0 | 0 | -0 .. 0 |
|  | twist | 0 | -0 | 0 | -0 | -0 | 0 | -0 | 0 | -0 .. 0 |
| **Hips** | height | 1.90 | 1.88 | 1.92 | 1.92 | 1.90 | 1.88 | 1.92 | 1.92 | |

### Walk left

| Part | What | f 0 | f 8 | f 15 | f 22 | f 30 | f 38 | f 45 | f 52 | from .. to |
|---|---|---|---|---|---|---|---|---|---|---|
| **Chest** | turn | -19 | -23 | -28 | -28 | -27 | -23 | -23 | -21 | -28 .. -19 |
|  | lean | 3 | 2 | 2 | 1 | 1 | 2 | 3 | 3 | 1 .. 3 |
|  | tilt | -1 | -2 | -2 | -3 | -3 | -2 | -2 | -2 | -3 .. -1 |
| **Head** | turn | -2 | -2 | -2 | -2 | -2 | -2 | -2 | -2 | -2 .. -2 |
|  | lean | 10 | 12 | 12 | 11 | 10 | 12 | 11 | 11 | 10 .. 12 |
|  | tilt | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 .. 1 |
| **Right Arm** | forward | 11 | 10 | 3 | -5 | -4 | -5 | -1 | 6 | -5 .. 11 |
|  | out | 8 | 9 | 14 | 15 | 9 | 11 | 11 | 10 | 8 .. 16 |
|  | twist | 4 | 9 | -1 | -26 | -36 | -24 | -9 | 1 | -36 .. 10 |
| **Left Arm** | forward | -4 | -0 | 13 | 19 | 14 | 4 | -1 | -3 | -4 .. 19 |
|  | out | 15 | 13 | 13 | 10 | 6 | 9 | 12 | 14 | 6 .. 15 |
|  | twist | 10 | 7 | -10 | -25 | -25 | -14 | -1 | 7 | -26 .. 10 |
| **Right Leg** | forward | -6 | -2 | -2 | -1 | 0 | -1 | -3 | -6 | -6 .. 0 |
|  | out | -19 | -16 | -4 | 3 | 6 | 11 | 3 | -14 | -20 .. 11 |
|  | twist | -81 | -77 | -75 | -69 | -63 | -68 | -74 | -79 | -81 .. -63 |
| **Left Leg** | forward | 6 | 3 | -0 | -1 | 0 | -1 | 3 | 5 | -1 .. 6 |
|  | out | -13 | -9 | 0 | 9 | 14 | 7 | 0 | -8 | -13 .. 14 |
|  | twist | -52 | -57 | -51 | -38 | -33 | -30 | -41 | -49 | -58 .. -28 |
| **Hips** | height | 1.85 | 1.84 | 1.89 | 1.86 | 1.81 | 1.86 | 1.91 | 1.88 | |

### Walk right

| Part | What | f 0 | f 8 | f 15 | f 22 | f 30 | f 38 | f 45 | f 52 | from .. to |
|---|---|---|---|---|---|---|---|---|---|---|
| **Chest** | turn | 19 | 23 | 28 | 28 | 27 | 23 | 23 | 21 | 19 .. 28 |
|  | lean | 3 | 2 | 2 | 1 | 1 | 2 | 3 | 3 | 1 .. 3 |
|  | tilt | 1 | 2 | 2 | 3 | 3 | 2 | 2 | 2 | 1 .. 3 |
| **Head** | turn | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 .. 2 |
|  | lean | 10 | 12 | 12 | 11 | 10 | 12 | 11 | 11 | 10 .. 12 |
|  | tilt | -1 | -1 | -1 | -1 | -1 | -1 | -1 | -1 | -1 .. -1 |
| **Right Arm** | forward | -4 | -0 | 13 | 19 | 14 | 4 | -1 | -3 | -4 .. 19 |
|  | out | 15 | 13 | 13 | 10 | 6 | 9 | 12 | 14 | 6 .. 15 |
|  | twist | -10 | -7 | 10 | 25 | 25 | 14 | 1 | -7 | -10 .. 26 |
| **Left Arm** | forward | 11 | 10 | 3 | -5 | -4 | -5 | -1 | 6 | -5 .. 11 |
|  | out | 8 | 9 | 14 | 15 | 9 | 11 | 11 | 10 | 8 .. 16 |
|  | twist | -4 | -9 | 1 | 26 | 36 | 24 | 9 | -1 | -10 .. 36 |
| **Right Leg** | forward | 6 | 3 | -0 | -1 | 0 | -1 | 3 | 5 | -1 .. 6 |
|  | out | -13 | -9 | 0 | 9 | 14 | 7 | 0 | -8 | -13 .. 14 |
|  | twist | 52 | 57 | 51 | 38 | 33 | 30 | 41 | 49 | 28 .. 58 |
| **Left Leg** | forward | -6 | -2 | -2 | -1 | 0 | -1 | -3 | -6 | -6 .. 0 |
|  | out | -19 | -16 | -4 | 3 | 6 | 11 | 3 | -14 | -20 .. 11 |
|  | twist | 81 | 77 | 75 | 69 | 63 | 68 | 74 | 79 | 63 .. 81 |
| **Hips** | height | 1.85 | 1.84 | 1.89 | 1.86 | 1.81 | 1.86 | 1.91 | 1.88 | |
