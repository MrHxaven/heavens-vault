---
tags: [start, animation]
---
# How Claude Animates

This is what Heaven's Claude really does to make a skill, step by step. `CLAUDE.md` tells your Claude to do the same. Heaven's taste is in [[How Heaven Animates]]; this page is the **method**.

**The honest part:** Claude can't feel if an animation is good. It can only measure, look at pictures and compare. So it makes small things, shows them early, and studies every fix you make. That is why it got better.

## 1. Think before posing
- Say the idea in one line: who is it, what happens, how should it feel?
- Pick **3 key poses**: the wind-up, the hit, the ending. Each one is a different, strong picture.
- A new kind of hit? Look up a real reference first. Guessing gave Heaven the palm strike they called stupid.

## 2. Pose it: hips, legs, chest, arms, head
1. **Hips:** how low, which way, how far do they lean?
2. **Legs:** one foot right under the weight. The other makes the shape.
3. **Chest:** what does the waist do? The arms hang on that.
4. **Arms:** close to the body unless the arm is the hit. No gap at the shoulder.
5. **Head:** looks at the target, or back past the shoulder.

Claude writes poses as numbers in a file like `tools/rough_poses.py`, puts them in Blender and looks at them from the **front, side and back**. Most of its mistakes only show from the side.

## 3. Show the 3 poses and wait
Pictures with pose numbers, plus the `.blend`. You pick, or fix them by hand: [[This Looks Bad]].

## 4. Learn from your fixes
**This is the most important step.** Claude reads your fixed file, compares every body part with its own pose, and writes down "I did this, you did that". The next skill **starts from your poses**, not from zero.

## 5. Fill in between, in layers
Not from pose to pose. The whole body is one wave:
1. **Hips move first**, on a soft curve through the poses.
2. **Chest** rides on the hips.
3. **Head and arms** ride on the chest and arrive **2 to 8 frames later**, each at its own time.
4. **Feet** stay planted. A leg in the air hangs from the hip, not from the floor.
5. **Breathing and a small weight shift** run under everything, so he is never frozen.
6. **Only the hit is sharp.**

## 6. Make the hit strong
From "Snap" (60 frames is 1 second):

| | v1: "too slow, feels soft" | v2: "Its good" |
|---|---|---|
| Floor to hit | 16 frames | about 10 |
| Foot is fastest | when it leaves the floor | **on the hit** |
| Top speed | 0.78 studs a frame | 1.3 |
| Before it | goes straight up | sinks lower first, then pulls the knee in |
| After it | keeps drifting | stops dead for a moment |

## 7. Measure
`tools/measure.py` checks what the eye misses:
- Which frame is the hand or foot fastest on? It should be the hit.
- Is there ever a moment where the whole body stops? Heaven's own clips: about 1% of the time.
- Are both feet ever behind the weight?
- Gaps at the shoulders, limbs inside each other, feet under the floor.

Good numbers **don't** prove it looks good. They only catch mistakes.

## 8. Look, then show
Claude looks at pictures of every key pose, then sends a **video**: full speed first, then slow with pose names, then the other side. It says what it did not check.

## 9. Write it down
Your words, what was wrong, what to do next time. Same day, in [[My Corrections]].

## What Claude is still bad at
Heaven had to fix these again and again. Check them first:
- **Legs:** both trailing behind the body.
- **Low poses:** sinking the hips when it should fold the chest over a leg that still stands.
- **Arms:** reaching too far out, or hanging with nothing to do.
- **Two poses that look the same.**

## The tools, in order
| Step | Command |
|---|---|
| Write poses | `python tools/rough_poses.py poses.json` |
| Put them in Blender | `blender -b tools/ClaudeR6.blend --python tools/key_poses.py -- write poses.json poses.blend` |
| Look | `blender -b poses.blend --python tools/look.py -- pictures` |
| Read your fixes | `blender -b fixed.blend --python tools/key_poses.py -- read fixed.json` |
| Learn from them | `python tools/compare_poses.py poses.json fixed.json` |
| Build the full move | `python tools/example_snap.py moves.json` (copy it for a new skill) |
| Measure | `python tools/measure.py moves.json` |
| Put it on the rig | `blender -b tools/ClaudeR6.blend --python tools/moves_to_claude_rig.py -- moves.json Snap snap.blend` |
| Video | `blender -b snap.blend --python tools/look.py -- snap.mp4` |
