---
tags: [animation]
---
# Unique Motions And Transitions

> [!important] Heaven, 2026-12-26
> "do a re-review on all my animations, and think creative ways to do more motions, when it comes u a unquie idea u intent to struggle a lot", "and transitions"

Claude and Codex looked at Heaven's 143 clips: every transition measured, and pictures of the clips looked at. Codex saw 8 of the 13 picture sheets, stills only. What is not measured is what we saw in stills.

## Why my unique ideas fail
I stay upright. In moving moments Heaven's head is tipped about 42 degrees and the chest 27, mine 7 and 7 (my walking scenes included). Heaven's arms slide over the shoulder about 1.2 studs in a second, mine .5 to .65. **A new idea has to change where the whole body is, not only what the hands do.**

## Motions Heaven uses that I would not think of
| Motion | Clip, frames |
|---|---|
| Chest tips sideways until it lies flat, one leg up above the head | a unit rock throw, 26 to 80 |
| Lies flat, curls into a ball, then stretches out tall | a unit ult, 24 to 96 |
| Both arms up, body tips over sideways, one leg flies up | a unit ult, 37 to 75 |
| Bends far back in the air, lands folded flat | a unit jump slam, 14 to 50 |
| A leg goes from the chest to straight up over the head | a unit ult, 94 to 125 |
| Upside down with both legs up, then sits low | a unit ult, 234 to 292 |
| Stands on one lowered arm, both legs swing up together | Weird uptilt, 16 to 49 |
| Holds a leg up beside the face, waits, then drops into the stomp | Bambi stomp, 8 to 49 |
| Throws the arms up, a leg follows, falls flat on the back | Fishing 2, 11 to 45 |
| Spreads out flat on the floor, pulls together again | a unit ult, 225 to 321 |

## How Heaven gets into the next move
| Measured | Heaven's skills and cutscenes |
|---|---|
| A new move | about every 1.1 seconds |
| Who leaves first | the chest, or an arm |
| Who arrives last | mostly a **leg** (55% in cutscenes). In my scenes it is an arm |
| Speed left at the slowest moment | 8 to 11%, never 0 |
| The hand | turns back 45%, goes on the same way 30% |
| The other foot takes the weight | about 4 of 10 transitions |

What is carried over (something always stays, that is what makes it one movement):
1. **The legs stay**, one arm travels: Archer arrow rain, 16 to 38.
2. **The arm stays out**, the chest leans further back: Arrow rain, 27 to 74.
3. **The lean stays**, the arms swap: a unit double punch, 29 to 46.
4. **The raised leg stays tucked** through the turn and then becomes the kick: a unit attack 2, 13 to 29.
5. **The legs go on over the top** while the head passes below: Wall jump, 12 to 27.
6. **The arm stays up**, the legs sort themselves out below: Uppercut, 25 to 44.
7. **The dip becomes the wind-up**: folds down between the legs, and out of that the arm goes up: a unit spread, 59 to 79.

## Steps for a unique idea without a reference
1. **What is he fighting against?** Something pulls, pushes, is heavy, is slippery. One sentence.
2. **Pick a strange end first.** Not standing: one hand on the floor, chest sideways, sitting, upside down.
3. **Draw the way of the chest** from the start to that end: up and down, tilt, turn. The snail trail should look like something.
4. **One job for each leg**: one carries, the other swings, catches or balances.
5. **One job for each arm**: one acts, the other protects, drags behind or reaches for the floor.
6. **Five outlines**: out of balance, fights it, the big stretch, the strange in-between, new balance. Cover the arms: is it still clear?
7. **Look at a real one for each of the five** (`like.py`): the strange pose is mostly in Heaven's clips already, only in another move.
8. **Carry one thing over** from pose to pose (list above). Chest first, a leg last, never down to 0.
9. Then the checks. STUCK ARM yellow = slide the shoulder, still touching the body.

## Ten new motions from two of Heaven's (Codex, not animated yet)
1. **Scissor slam:** leg up beside the head, it swings down, the chest dives, ends flat. The leg leads. (Bambi stomp + a unit jump slam)
2. **Sideways bow shot:** low draw, tips over one arm, shoots up with both feet sideways. The chest leads. (Arrow rain + Weird uptilt)
3. **Rising punch from the floor:** sits, rolls onto the shoulders, unfolds into the punch. A leg leads. (Fishing 2 + Uppercut)
4. **Corkscrew stomp:** curled up, turns with the feet over the head, one foot drops. The chest leads. (Wall jump + Bambi stomp)
5. **Falling salute:** salutes, leans back more and more, ends sitting, the hand still up. The head leads. (Salute + Sitting)
6. **Windmill kick:** folded low, an arm sweeps over, the other leg circles out. The arm leads. (Whirlwind + a unit attack 2)
7. **Broken launch:** bent far back, springs into a ball, lands on one arm. The chest leads. (a unit ult + Weird uptilt)
8. **Dragging counter:** flat on the floor, pulls himself past a planted arm, a long low punch. The arm leads. (a unit ult + a unit double punch)
9. **Backwards axe kick:** lunge, a leg goes up behind the turning chest, falls back into sitting. The leg leads. (a unit ult + Counter flip fist)
10. **Rebounding cast:** arms up, drops into a split, bounces out sideways, one arm to the sky. The chest leads. (a unit spread + a unit ult)

## Transition tests (Heaven, 2026-12-26: "lets do some transition tests, ask codex for some hard ideas")

Codex gave twelve, the four most different ones are made: `art/cutscenes/transition-tests/`. No verdict yet.

| Test | From | To | What is carried over |
|---|---|---|---|
| Frozen Kick | side kick | a bird on one leg | the raised leg |
| Angry To Afraid | a punch | hides under both arms, peeks | the punch still goes out |
| Upside Down Exit | handstand | low lunge | the split legs |
| Broken Momentum | low on one hand | arched back on one leg | the turn |

What helped:
- **Ask what carries him** (a foot, a hand). That stays on its spot and the body moves over it. Nothing else fixes the place of the body.
- **Never back through standing.** The pose in between is a strange one, and it has its own picture.
- **An arm that has to stay on the floor pulls itself off the shoulder.** Let the hand go earlier, never stretch the arm.
- **Look big before showing.** Loose arms got past 28 checks. `shoulder_gaps.py` is now one of them.
- **An extra pose to steer an arm round the chest made it jerky.** Holding the arm a little further out from the start was enough.

**v2, 2026-12-26:** the arms looked "a lil silly" because they twisted to keep their front in front. Now they take the nearest of their four sides, the right arm in Broken Momentum twists 97 degrees instead of 271.

**v3, 2026-12-26:** still "way too much rotation", so the arms only swing now and do not roll. The head turns on its neck (the handstand had a neck bent 163 degrees). The landing in Upside Down Exit comes from Heaven's back flip.

Not made yet: Low Side Switch, Falling Into Pride, Backward Escape, Heavy To Light, Blind Half Turn, Floor Rebound, Crossed Fall, Late Leg Spiral. Script: `tools/anim/blender/clips/transit_films.py`.

Tools: `transitions.py` (this table), `pacing.py`, [[Detector Ideas]].


Source: `knowledge/UNIQUE_MOTIONS.md`. Back to [[Animation Start Here]]
