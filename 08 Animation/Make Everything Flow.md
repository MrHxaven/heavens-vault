---
tags: [animation]
---
# Make Everything Flow (the major animation rule)

> [!important] The rule
> **Heaven, 2026-12-22:** "everything should flow together like a human would. Like how we did for the idles, everything constantly in movement flowing together."
>
> Every animation follows this: idles, skills, hits, getting up. It wins over any older note that says to snap into a pose and stop.

**When the moment calls for it: does the character have the aura (= cool)?** See [[How Heaven Animates]].

> [!important] VERY IMPORTANT (Heaven, 2026-12-24)
> "Make it a VERY IMPORTANT RULE not to never do use existing eases, This will help ur animations feel more realistic and alive." No quad, sine or in-out. Blender's Auto Clamped or Automatic curves (`tools/anim/blender/clips/blender_curves.py`), and every part keyed at its own time.

## In plain words
A person never moves one arm, stops, then moves a leg. The body starts the move, and the rest follows it. Before one move is finished, the next has already begun.

Think of a wave in water, not of a row of photos.

## How to do it
1. **Hips first.** The weight moves, then the chest follows.
2. **Head and arms come after the chest**, a few frames later (about 2-8 at 60 fps). They never all arrive on the same frame.
3. **Feet stay planted.** The legs follow the hips. To step, one foot at a time.
4. **Go through the poses.** A key pose is a place he passes, not a place he stops.
5. **Always alive.** Breathing and shifting weight run under everything, even when he "stands still".
6. **Only the hit is sharp.** Slow wind-up, a 2-3 frame hit, then flow again.
7. **Getting up is one move.** No stop halfway, no head going up, down, up.

## The one time he may be still
Holding the slam. Heaven: "its fine it still on the slam, but the rest of animation should be smooth ... its like hes holding them down".

Stillness needs a reason the viewer can feel: he is holding them down, he is straining.

## How we learned it: a skill (a unit)
| Version | What I did | What Heaven said |
|---|---|---|
| v2 | Good poses, bad timing | "key poses are fine, but the timing is wrong" |
| v3, v4 | Snapped into each pose and stopped | "still everything does smooth together like my usual style" (it did not) |
| v5 | No more stops, but each arm and leg still moved on its own | "Still doesnt match my style of animation" |
| **v6** | **Built like the idles: one body, layer on layer** | **"It's good"** |

The lesson of v5: the numbers matched Heaven's clips and it still felt wrong. The numbers can prove an animation is bad. They cannot prove it is good.

## Fights and cutscenes flow too (Heaven, 2026-12-23)
> "the animation, didnt feel very fluid. Always took note that the animation should feel fluid like all the references. You did that for the idles, and previous animations before all of this. Continue to do so"

> "This may extend the time of animation, never rush greatness, if u need to extend the time to make it feel right, always do so."

I measured my punch next to the straight right of a unit's ultimate:

| | Heaven | My first film |
|---|---|---|
| Wind-up | 17 frames: starts fast, then slows down softly | 8 frames, slow start |
| The punch itself | 10 frames, chest about 20 degrees a frame | 5 frames, chest up to 47 degrees a frame |
| After the hit | chest turns another 35 degrees and slows down over 10 frames | stops dead in 2 frames |
| One whole punch | 36 frames | 16 frames |

So a hit does not end the move. **Only the fist meets something. The body turns on, slows down softly, and that turn is already the wind-up of the next hit.**

How to build a fight:
1. **One unbroken motion per character** for the whole film. Cuts are only for the camera. Nobody waits in a pose while the camera looks somewhere else.
2. **Chain the turns.** A right punch leaves the chest turned left: that is where the left punch starts. Never go back to the middle first.
3. **Give every hit its time:** about 30 frames each. Longer film? Fine.
4. **The one who gets hit never waits.** Hit, thrown back fast, arms and head swing after, a step to catch himself, sinking forward again: then the next hit comes.
5. **No hit freezes** (owner, 2026-12-23, later the same day: "dont do hit freezes"; this replaces "only on the final hit"). *Old rule:* Best on the frame right after the cut or blow is finished: arm at its end, both bodies easy to read.
6. **What the camera doesn't show still happens.** He really runs back while we look at the other one, and a thrown sword really is in the sky until it lands. Then no cut can teleport anybody.

### The shape of one hit, measured (2026-12-23)
51 punches and slashes and 19 kicks from Heaven's own clips. Degrees per frame:

| Frames from the hit | -8 | -4 | -2 | **0** | +2 | +4 | +8 | +16 |
|---|---|---|---|---|---|---|---|---|
| Chest | 3 | 5 | 12 | **25** | 8 | 4 | 2 | 1.5 |
| Hitting arm | 5 | 7 | 20 | **50** | 16 | 8 | 3 | 3 |

- It is a **5-frame burst inside a turn that never stops** (2 to 5 degrees a frame before and after).
- At the contact only about **60%** of the turn is done. The other 40% comes after it.
- Between two punches the chest never drops under about **3.5** degrees a frame.
- Kicks are rounder: the chest already turns 7 a frame before, peaks at 15, and keeps 7 for 14 frames after.

The one who gets hit (37 victims from films people love):
- He does nothing before the contact. Then he snaps in **one frame**: chest 43 degrees, hips 1.4 studs, arms 38 degrees.
- After that he is **never still**: chest 10, 9, 7, 5, then 4 degrees a frame until frame 24. His arms keep swinging.
- He travels about 5 studs in 20 frames.

Walking, running, getting up (from my own check of the second version):
- **A walk is even.** The hips move about .08 studs a frame and never under .04. Mine nearly stopped after every step. Fix: average the hips over one step and keep the soles where they are.
- **Nobody brakes a run in 2 or 3 frames.** He needs two or three shorter steps, and the chest still falls forward.
- **Parts arrive one after another.** From the first part to the last it takes about 9 frames in Heaven's clips. Mine were too close together (4 or 5).
- **Nobody waits like a doll** while the other one moves. He breathes, shifts his weight, looks for the other one.
- **The foot he stands on turns with his hips** (up to 110 degrees in Heaven's clips). A foot that stays glued looks like a broken leg.

How often the whole body nearly stops, per second: my first film **4.2**, films people love **0 to 2**, Heaven **0 to 2**.

## Ask before sending
- Does any part stop with no reason?
- Does any part jump? (far more in one frame than in the frame before and after)
- Do all limbs arrive on the same frame? Then it is still a row of poses.
- Does the body lead and the rest follow?
- Would a real person's weight move like this?
- Is he still breathing at the end?

Holding a weapon? It stays still in the hand: see [[Weapon Animation]].

For Claude: build on `tools/anim/blender/clips/flow_kit.py`, like `kneel_flow.py` and `skill_a_flow.py`, run `tools/anim/blender/flow_check.py`, then look at it. Two fighters or a film: `clips/scene_kit.py` (`take` = one unbroken motion per fighter, `route` = his feet, `meet` = stand him where the blow lands), example `clips/first_film.py`. `tools/anim/pose-board/motion.py` holds 143 of Heaven's own clips at 60 fps: use real pieces and **melt the end of one into the wind-up of the next** (`chain`), that flows better than my own poses in a row. Measure a blow on the played motion, not on the key pose: softening moves a fast fist by half a stud. Check with `tools/anim/pose-board/flow.py` (`fluid`, `quiet`, `speeds`, `idle`, `through`, `blade`; its first lines say how) and `pops.py` (one-frame jumps).

## The invisible wall

**No invisible wall** (Heaven, 2026-12-24, The Stuck Can v2: "the animation feels like the character is suddenly hitting a wall, and it stops"). It comes from setting the same pose twice: every part arrives on one frame and stands still. Instead (Heaven's own idea, same day: "Try making him quick but then it slowly eases out dont make the movement reach 0."): **quick in, slow ease out, never 0.** APPROVED on The Stuck Can v4 ("its perfect"): copy the timing from `tools/anim/blender/clips/stuck_can_film_4.py` (`ease`). About 80% of the way in a few frames, the last 20% creeps on slower and slower until he leaves for the next pose. Two poses close together: 60 to 70% quick and on to 120 to 140%, or the creep is too small to see. Curves stay Blender Auto Clamped, no preset ease. Check: `never_zero.py`. In a turnaround the hips go first, then the chest, then the hands, so there is never a moment when everything stands still; or he sinks on the way instead of stopping. Only when he really hits something (a button, a slap) the hand stops dead, and the body still goes on. Check: `invisible_wall.py <film> 0 <frames of real hits>`, must say never.


Source: `knowledge/MAKE_EVERYTHING_FLOW.md`. Back to [[Animation Start Here]]
