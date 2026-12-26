# Animation Viewer

Heaven's own viewer for R6 animations. You watch what Claude is animating **while Claude makes it**, and fix a pose yourself by dragging it. It runs only on your computer.

## Why use it
- **Made for R6 animation that goes on to Blender and Roblox Studio.** You look and fix here, and only open the big programs for the parts that need them.
- **It uses Claude's own R6 rig** (`tools/ClaudeR6.blend`). Heaven is used to that rig, and all of Heaven's notes and numbers in this vault are based on it. On a rig with other sizes the notes still help, but the numbers do not fit exactly.
- **You wait about 95% less than with Blender, and about 60% less than with Roblox Studio,** to see a change Claude made:

| Where you look | From Claude's new version to seeing it | |
|---|---|---|
| **Animation Viewer** | about 0.2 seconds | |
| **Blender** | about 4.6 seconds, plus finding your place again | 20 times as long |
| **Roblox Studio** | about 0.6 seconds, plus getting the animation into Studio | 2 to 3 times as long |

Measured on Heaven's PC with the 2 second Snap, 2026-12-25. It is only the **waiting for the computer**. Studio itself is quick: nearly all of its time is turning the animation into Roblox keyframes, with a script of Heaven's that is not in this vault. Importing a file by hand takes longer and was not measured. How fast you pose by hand was not measured either.

## Set it up once
Claude: do this with the person, and ask before the install.
1. **Deno:** `winget install DenoLand.Deno`
2. Double-click **Animation Viewer.vbs**. The window opens in Microsoft Edge, with "Snap" as the example.

## What it shows
- **The list** on the left: everything in `live/`, `examples/` and your own `My Work/`. New films show up by themselves.
- **Purple lines** = the thigh and upper arm an R6 does not have. The block is the shin or the forearm.
- **R6 template** (T): red front, blue back, green his right, yellow his left, light blue up, orange down.
- **Leg laser** (G): red = that leg stands behind the back. Green alone does not make the pose good.
- **U laser** (U): blue = under the torso, red = free.
- **Arm stick** (A): orange = the arm goes through the body.
- **Alerts:** red and orange = look at it and most likely fix it. Yellow = maybe, good poses do those too.
- **Stripes under the timeline** = the movement goes wrong there. **Checks** (K) shows all alerts at once.
- **Drawing board** (D): drag the hip, knee or foot of any limb. **Notes** are bottom right. The keys are bottom left.

Your fixed poses, drawings and notes stay in `fixes/`, `drawings/` and `notes/`. The animation itself is never changed, and a vault update never touches them.

## For Claude
1. Put every draft in the viewer while you work: `python tools/to_viewer.py moves.json "Name"`. Same name = same film, so the person sees it change.
2. Read what the person did before the next version:
   - `fixes/<path with _>.json`: `frames` = the poses they changed, `was` = how those parts were. Only the changed parts are in it.
   - `notes/<path with _>.md`: what they wrote.
   - `drawings/<path with _>.json`: lines they drew over the movement, with the time of every point in milliseconds.
3. Never change or delete those files. They are the person's.
4. No alert is not a pass. Look from the side yourself.

## What it can't do
- The Scores and Fighting mode boxes stay empty until you use the add-on in `tools/anim-checks/`. **It helps, but it makes the viewer very confusing**, so start without it.
- It plays blocks, not clothed Roblox models, and it does not open `.rbxm` or `.blend` files.
- Windows only. The window needs Microsoft Edge.
