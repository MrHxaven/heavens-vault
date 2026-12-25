---
tags: [rules, animation]
---
# Bad Poses

> [!important] Heaven, 2026-12-24
> "you got good poses, but never any bad poses. SO ! Anytime I say smth about a pose, add it to the bad poses, and what u can do is, I say "this is a bad pose" u can do a ghost onion overlay check to make sure it doesnt match any existing bad poses"

**Every time Heaven says something about a pose, it goes in this box the same turn,** with their words. Praise goes in too, as a good one.



## How it works
1. Heaven says something is wrong at a frame. I put that pose in the box, and which part was wrong: the whole pose, the legs, or one arm.
2. Before anything new is shown, the **ghost** of every bad pose is laid over every frame of everybody, also mirrored.
3. Does it fit? Then `show.py` **refuses the film**, and says which bad pose it was and what Heaven said about it.
4. Nearer to a pose Heaven approved than to the bad one? Then it may pass.
5. Some poses are only bad while he stands still, like the backwards leg. Those only count when he does not move.

**Better** (yellow): "Its a good pose, but theres a better pose if that makes sense". The good one is allowed, the better one is what I aim for.

139 bad and 139 good or better poses are in it now: 19 bad ones from "The Tap", "Forgot" and "The Stuck Can", the others are older ones Heaven fixed by hand, ticked or turned down.

**Tested on 2026-12-24:** all 143 of Heaven's own clips, 6,938 poses: 4 of them set it off. Every bad pose from "Forgot" v1 to v3 is found again.

**What it can not do:** it only knows poses that were called bad before. Bad timing, a frozen body or a brand new mistake still needs the other checks and Heaven's eyes.

**For Claude:** `python tools/anim/pose-board/bad_poses.py add <film> <frame> <fighter> <whole|legs|left arm|right arm|head> "<words>" [still]`, `good`, `check <film> [ghosts.png]`, `album shapes/bad-poses.png` (run it after every `add`).
