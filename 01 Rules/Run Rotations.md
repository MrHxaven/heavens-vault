---
tags: [rules, animation]
---
# Run Rotations

> [!important] Heaven, 2026-12-24
> "did I also have other runs I gave you or nah?" "You should have 4 in total" "Draw all of them, and do the same thing"

**Every run I make starts from one of these,** just like the walks: [[Walk Rotations]]. Never make up a run.

**The four to use** (Heaven, 2026-12-24, after seeing the videos: "remove run3 [general movement pack], run2 & run1"):
- **Run4** from Heaven's *35+ General Movement Animations Pack*. **Do not use that pack's Run1, Run2 and Run3.**
- **The game's own run** (= their "Run 1" file "run.rbxm").
- **Run 3** and **Best** from the *Run for student* rig. "better" and "snappy fix" from "run anim 2" are the same run as Best.



## In plain words
| Run | Chest leans | Chest turns | Head | Speed | Feels like (my reading) |
|---|---|---|---|---|---|
| **Run4** | **18 to 24** | 19 | a bit down | **26** | Nearly upright, long steps: "I'm late!" |
| **Game's run** | 46 to 52 | 16 | a bit down | 16 | The normal one |
| **Run 3** (student) | 50 | 21 | looks at the floor, turns 11 with the chest | 22 | Head down, charging |
| **Best** | **74 to 81** | **54** | 41 to 55 down | 25 | Ninja: nearly lying on the air |

## Starting to run
**A run starts slowly** (Heaven, 2026-12-24, Forgot: "right now it looks like he just runs, and randomly is at max velocity", "legs way too close, u can def spread these out here by making him go further so it smoothly goes into the run"). One foot reaches far out, the other leg pushes off long, the body leans in. Then short steps that get longer and faster: about 40 frames until full speed. `started()` in `forgot_film_1.py` does it with any of these runs.

## The same in every one of them
- **Arms:** far in front, 122 to 174 degrees (fist up at the face), and only 18 to 41 behind. Best never lets them go behind him at all.
- **Legs:** 7 to 40 in front, but **100 to 122 behind**: the shin folds up behind him. That is the R6 knee.
- **The arm and the leg of the same side go opposite ways.**
- **The head stays where he looks** while the chest swings under it (only the student's Run 3 turns it a little).
- **Hips:** lowest when he is over the standing foot, highest in the air. One round is 38 to 40 frames, two steps.

Speed = how fast the standing foot goes back. Move him by exactly that, or his feet slide.

## For Claude
`tools/anim/blender/clips/heaven_runs.py` (`clip("run4")`, `speed("run4")`, also `clip("stop")` = their Walk Stop), files in `knowledge/anim-study-legs/movement-pack/`, videos in `tools/anim/pose-board/shapes/runs/`.

## All the numbers
Degrees. Turn: + = to his left. Lean: + = forward. Tilt: + = to his right. Arms are seen from his chest, legs from the world. Forward: + = in front. Out: + = away from his body.

### Run4

| Part | What | f 0 | f 5 | f 10 | f 14 | f 19 | f 24 | f 29 | f 33 | from .. to |
|---|---|---|---|---|---|---|---|---|---|---|
| **Chest** | turn | -19 | -13 | 1 | 13 | 19 | 13 | -1 | -13 | -19 .. 19 |
|  | lean | 18 | 21 | 24 | 24 | 18 | 21 | 24 | 24 | 18 .. 24 |
|  | tilt | 2 | 1 | -0 | -2 | -2 | -1 | 0 | 2 | -2 .. 2 |
| **Head** | turn | -0 | -1 | -0 | -0 | 0 | 1 | 0 | 0 | -1 .. 1 |
|  | lean | 13 | 11 | 11 | 12 | 13 | 11 | 11 | 12 | 11 .. 13 |
|  | tilt | 0 | 0 | 0 | 0 | -0 | -0 | -0 | -0 | -0 .. 0 |
| **Right Arm** | forward | -37 | -28 | 27 | 76 | 114 | 116 | 62 | 24 | -41 .. 122 |
|  | out | 29 | 31 | 18 | -9 | -166 | -156 | 4 | 20 | -166 .. 33 |
|  | twist | -11 | -12 | 15 | 73 | 124 | 129 | 41 | 13 | -16 .. 132 |
| **Left Arm** | forward | 114 | 116 | 62 | 24 | -37 | -28 | 27 | 76 | -41 .. 122 |
|  | out | -166 | -156 | 4 | 20 | 29 | 31 | 18 | -9 | -166 .. 33 |
|  | twist | -125 | -129 | -41 | -13 | 11 | 12 | -15 | -73 | -132 .. 16 |
| **Right Leg** | forward | 40 | -5 | -38 | -61 | -93 | -97 | -61 | -11 | -100 .. 40 |
|  | out | -0 | -0 | -0 | -0 | -180 | -180 | -0 | 0 | -180 .. 180 |
|  | twist | -0 | 0 | 0 | 0 | -180 | -180 | 0 | -0 | -180 .. 180 |
| **Left Leg** | forward | -93 | -97 | -61 | -11 | 40 | -5 | -38 | -61 | -100 .. 40 |
|  | out | -180 | -180 | -0 | -0 | -0 | -0 | -0 | -0 | -180 .. 180 |
|  | twist | 180 | 180 | -0 | 0 | 0 | -0 | -0 | -0 | -180 .. 180 |
| **Hips** | height | 1.71 | 1.61 | 1.78 | 1.80 | 1.71 | 1.61 | 1.78 | 1.80 | |

### Run 1, the game's run

| Part | What | f 0 | f 5 | f 10 | f 15 | f 20 | f 25 | f 30 | f 35 | from .. to |
|---|---|---|---|---|---|---|---|---|---|---|
| **Chest** | turn | -15 | -6 | -1 | 16 | 15 | 6 | 1 | -16 | -16 .. 16 |
|  | lean | 49 | 49 | 52 | 46 | 49 | 49 | 52 | 46 | 46 .. 52 |
|  | tilt | -3 | -3 | -0 | 3 | 3 | 3 | 0 | -3 | -3 .. 3 |
| **Head** | turn | -0 | -0 | -0 | 0 | 0 | 0 | 0 | 0 | -0 .. 0 |
|  | lean | 11 | 18 | 16 | 13 | 11 | 20 | 18 | 15 | 11 .. 20 |
|  | tilt | -0 | -0 | -0 | -0 | 0 | 0 | 0 | 0 | -0 .. 0 |
| **Right Arm** | forward | -18 | 10 | 81 | 123 | 116 | 95 | 50 | -4 | -18 .. 123 |
|  | out | 10 | 18 | 66 | -180 | -151 | 174 | 27 | 20 | -180 .. 174 |
|  | twist | -61 | -21 | 58 | 113 | 122 | 93 | 18 | -44 | -61 .. 122 |
| **Left Arm** | forward | 118 | 95 | 50 | -4 | -18 | 10 | 80 | 123 | -18 .. 123 |
|  | out | -164 | 174 | 27 | 20 | 10 | 18 | 61 | -180 | -180 .. 176 |
|  | twist | -120 | -93 | -18 | 44 | 61 | 22 | -60 | -113 | -120 .. 61 |
| **Right Leg** | forward | 29 | 10 | -13 | -46 | -87 | -110 | -74 | 9 | -110 .. 29 |
|  | out | -1 | -1 | 1 | -1 | -29 | -178 | -0 | -1 | -178 .. 1 |
|  | twist | -12 | -3 | 0 | -2 | -83 | -166 | -8 | -5 | -169 .. 0 |
| **Left Leg** | forward | -87 | -110 | -74 | 9 | 29 | 4 | -13 | -46 | -110 .. 29 |
|  | out | -29 | -178 | -0 | -1 | -1 | -1 | 1 | -1 | -178 .. 1 |
|  | twist | 83 | 166 | 8 | 5 | 12 | 3 | -0 | 2 | -0 .. 169 |
| **Hips** | height | 1.82 | 1.72 | 2.09 | 1.91 | 1.82 | 1.72 | 2.05 | 1.91 | |

### Run 3

| Part | What | f 0 | f 5 | f 10 | f 15 | f 20 | f 25 | f 30 | f 35 | from .. to |
|---|---|---|---|---|---|---|---|---|---|---|
| **Chest** | turn | -21 | -20 | -11 | 6 | 21 | 20 | 11 | -6 | -21 .. 21 |
|  | lean | 50 | 50 | 51 | 51 | 50 | 50 | 51 | 51 | 50 .. 51 |
|  | tilt | -4 | 2 | -1 | 2 | 4 | -2 | 1 | -2 | -4 .. 4 |
| **Head** | turn | -11 | -8 | 0 | 8 | 11 | 8 | 0 | -8 | -11 .. 11 |
|  | lean | 55 | 60 | 58 | 56 | 55 | 60 | 58 | 56 | 55 .. 60 |
|  | tilt | 0 | 0 | -0 | -0 | -0 | -0 | 0 | 0 | -0 .. 0 |
| **Right Arm** | forward | -20 | -12 | 55 | 147 | 174 | 153 | 95 | 6 | -20 .. 174 |
|  | out | 18 | 18 | -2 | -172 | -172 | 179 | 114 | 34 | -178 .. 179 |
|  | twist | -59 | -46 | 3 | 163 | 155 | 140 | 85 | -25 | -59 .. 163 |
| **Left Arm** | forward | 174 | 153 | 95 | 6 | -20 | -12 | 55 | 147 | -20 .. 174 |
|  | out | -172 | 179 | 114 | 34 | 18 | 18 | -2 | -172 | -178 .. 179 |
|  | twist | -155 | -140 | -85 | 25 | 59 | 46 | -3 | -163 | -163 .. 59 |
| **Right Leg** | forward | 28 | -4 | -22 | -64 | -101 | -118 | -71 | 6 | -118 .. 28 |
|  | out | 1 | -0 | -0 | 1 | 180 | -178 | -7 | -3 | -180 .. 180 |
|  | twist | -12 | -6 | -5 | -13 | -145 | -163 | 1 | -7 | -164 .. 1 |
| **Left Leg** | forward | -101 | -118 | -90 | 6 | 28 | -4 | -22 | -64 | -118 .. 28 |
|  | out | 180 | -178 | -90 | -3 | 1 | -0 | -0 | 1 | -180 .. 180 |
|  | twist | 145 | 163 | -86 | 7 | 12 | 6 | 5 | 13 | -86 .. 175 |
| **Hips** | height | 1.74 | 1.66 | 1.93 | 2.06 | 1.74 | 1.59 | 1.93 | 2.06 | |

### Best

| Part | What | f 0 | f 5 | f 10 | f 15 | f 20 | f 25 | f 30 | f 35 | from .. to |
|---|---|---|---|---|---|---|---|---|---|---|
| **Chest** | turn | 47 | 29 | -22 | -53 | -49 | -29 | 22 | 53 | -53 .. 54 |
|  | lean | 76 | 75 | 80 | 79 | 75 | 75 | 80 | 79 | 74 .. 81 |
|  | tilt | -5 | -14 | -20 | -3 | 3 | 14 | 20 | 3 | -20 .. 20 |
| **Head** | turn | 6 | 3 | 0 | -2 | -6 | -3 | -0 | 2 | -6 .. 6 |
|  | lean | 47 | 41 | 48 | 55 | 47 | 41 | 48 | 55 | 41 .. 55 |
|  | tilt | -12 | -5 | 0 | 8 | 12 | 5 | -0 | -8 | -12 .. 12 |
| **Right Arm** | forward | 156 | 102 | 37 | 10 | 21 | 51 | 114 | 157 | 10 .. 161 |
|  | out | -172 | 145 | 6 | 20 | 15 | 17 | 164 | -179 | -180 .. 179 |
|  | twist | 134 | 101 | -5 | -19 | -24 | -24 | 155 | 137 | -30 .. 155 |
| **Left Arm** | forward | 21 | 51 | 114 | 157 | 156 | 102 | 37 | 10 | 10 .. 161 |
|  | out | 15 | 17 | 164 | -179 | -172 | 145 | 6 | 20 | -180 .. 179 |
|  | twist | 24 | 24 | -155 | -137 | -134 | -101 | 5 | 19 | -155 .. 30 |
| **Right Leg** | forward | -105 | -122 | -91 | -35 | 2 | -12 | -47 | -81 | -122 .. 7 |
|  | out | -175 | -179 | -107 | -8 | -13 | -6 | -1 | -5 | -180 .. -1 |
|  | twist | -149 | -151 | -96 | -35 | -19 | -24 | -22 | -40 | -155 .. -19 |
| **Left Leg** | forward | -0 | -17 | -47 | -83 | -105 | -122 | -91 | -35 | -122 .. -0 |
|  | out | -15 | -8 | -1 | -7 | -178 | -179 | -106 | -8 | -180 .. 180 |
|  | twist | 18 | 24 | 22 | 45 | 154 | 151 | 96 | 35 | 18 .. 157 |
| **Hips** | height | 1.97 | 1.82 | 1.93 | 2.16 | 1.95 | 1.82 | 1.93 | 2.16 | |
