---
tags: [start, animation]
---
# This Looks Bad

Heaven's way of fixing an animation. You don't need to know what is wrong. Just say **"this looks bad"**.

## What happens
1. **You say "bad".**
2. **Claude sends a list to tick.** Which pose number, and why. Tick as many as you like. "I don't know" is fine.
3. **You choose who fixes it:**
   - *Claude fixes it:* it changes only what you ticked and sends a new video.
   - *I'll fix the poses:* Claude sends you a **.blend file with only the key poses**, each one named and numbered.
4. **You move the body parts** in Blender until each pose looks right, then save. You don't animate anything: one pose every 20 frames.
5. **Say "I fixed it".** Claude reads your file, sees exactly what you moved, and builds the full animation from **your** poses.
6. **Claude writes down the difference** in [[My Corrections]] as "I did this, you did that". Next time it starts from your version.

## The list
**Which pose?** The numbers are on the pictures and the video.

| Body | Movement |
|---|---|
| **Anticipation:** wind-up missing or too small | **Timing:** too fast or too slow |
| **Posing:** boring, not exaggerated, unclear shape | **Stiff:** stops, or doesn't flow together |
| **Leg positioning** | **No weight:** floaty, off balance, soft hit |
| **Weird arms** | **Weapon or clipping:** bad hold, gaps, parts going through |
| **No aura:** it should look cool and doesn't | **The idea itself** |

## Fixing poses in Blender
- Open the file and jump between the markers at the bottom.
- Click a control and press **G** to move it, **R** to turn it. Press **I** to key it on that marker's frame.
- Keep the markers. Claude uses them to find your poses.
- Save it under a new name, like `fixed.blend`.
- Only one pose bad? Fix only that one.

## Lost?
Say "I don't know how to fix this pose". Claude finds a real reference and sends 3 different versions to pick from. Heaven did exactly that with the "Snap" kick.

## For Claude
1. Only "bad"? Ask **once**, with the list above. Don't guess, and don't ask what they already told you.
2. Never send them a pose you know is broken. Fix it or send choices.
3. Make the file: `key_poses.py write`. Read it back: `key_poses.py read`. What changed: `compare_poses.py`. The commands are in `How Claude Animates.md`.
4. Never write over their file. Build from it, and make a new one.
5. You may change one of their poses if it breaks in motion (a planted foot that slides, an arm inside the head). Change as little as possible and tell them exactly what.
6. After each fix, add an "I did / they did" table to `My Corrections.md`. Look for what they fix **every** time.
