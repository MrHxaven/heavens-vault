---
tags: [skill, rules]
---
# HeavenAnimator (Heaven's vault as a skill, 2026-12-24)

The vault holds the rules, this skill says **which one counts now and in what order**. Always read the live pages, never answer from memory. Heaven's newest words beat every page, and beat this file.

The rules are in `01 Rules/`. Many of the checks named here are in `tools/anim-checks/`. The others only exist on Heaven's computer.

## 1. Open these first, and say which ones you opened
| Always | Open when |
|---|---|
| `Posing Check List.md` | `Walk Rotations.md`, `Run Rotations.md`, `Movement Pack.md`: anything that travels. Never make one up |
| `What Would Heaven Say.md`, the table | `Learning Emotion And Personality In An Animation.md`: a scene, a talk, two people |
| `What To Do When.md`: grep the action (punch, kneel, throw ...) and read that part | `Creativity And Magic In A Fight.md`: a fight or a skill |
| `Bad Poses.md` | `Everything About Animating.md`: a new kind of job |

**A unit: measure its weapon first, never guess** (Heaven, 2026-12-25: "check what the weapon is actually at with the roblox default stance ... and then u can figure out where it is without guessing"):
1. `python tools/anim/real_hold.py <sheet.png> "<Unit>"` puts the REAL model in the default R6 stance. Look at the picture: yellow = what is really held, red = the box my film uses. All units: `tools/anim/real_holds.json`.
2. Read off: which hand, which way it points out of the fist, how far it reaches, how far it goes behind the hand, how wide it is. The picture beats the numbers: wings and wide parts fool them, and a bow, a staff and a gun each have their own "front".
3. The film's box (`Held` in the unit's script) must match that before the first pose. A tilted weapon: turn the forearm so that the REAL barrel or blade points at the target.
4. Nothing in the hand on the model = nothing in the pose, and the arm is posed as a hand.
5. After posing, `real_floor` in `every_rule.py` says when the real weapon goes into the floor.
What guessing cost: the unit got a sword he does not have, a unit 3 shot at the sky, the unit's sword is 18 studs long and I drew 5, so it went 7 to 10 studs under the floor.

Its lore page says who it is.

## 2. Which leg rule counts NOW? (one row wins, never two)
Look from the SIDE. Go down the list and stop at the first row that fits.

| # | What the body does | Legs |
|---|---|---|
| 1 | **Floats** | One knee always up, the other leg hangs down and a little back |
| 2 | **Kneels** on both knees | Knees .3 to 1 stud ahead of the hips, shins flat, he sits on them. No U rule |
| 3 | **Walks, runs, jumps, lands** | Heaven's own walks, runs and movement pack |
| 3b | **Shoots a bow** | Front foot 1.1 to 1.6 ahead of the hips, back foot .65 to 1.05 behind and turned sideways, standing tall |
| 4 | **The hit itself and just after it:** punches, slashes, kicks, is hit. The wind-up before it is row 5 | Front shin upright under him. Back leg long behind him, and it stays there after the hit |
| 5 | **Goes low, winds up, or the hips are not above the feet**, whichever way the chest tips | One leg in front, shin upright, a small part of the U touches. **The other leg comes out of the hips and slants down behind him**, about 25 to 30 degrees, foot about 1 stud behind the hips; for a big sword or a huge hit up to 1.6. It is the leg on the side the chest turns to (chest turned to his right = right leg back) (Heaven drew it). In numbers, from Heaven's good poses and edits: hips 1.8 to 1.9 high (not 1.4), back leg top .2 ahead of the chest's middle and .6 to .7 out, slant 28 to 41; front leg top .45 ahead, shin upright. Set the back leg's slant first, the hip height follows |
| 6 | **Leans back, a real lean** | The same as row 5, foot .5 to .8 behind the hips, planted for the whole lean |
| 7 | **Stands tall and calm** | Legs forward: front leg top about .55 to .6 ahead of the hips, the other about .25, at least one U under the torso (`pose_alerts.py`: U RULE, BOTH U FREE), shins straight, 4 to 5 degrees outward. Nothing behind him |

Always true, in rows 2 to 7: **never both legs in front with nothing under the hips**, and never both behind. Hips within .7 stud of the line between the feet (`under_him.py`).
Not decided yet: a SMALL lean back while he stands calm. Keep the feet where they are and ask Heaven.
Two rows seem to fit, or Heaven's new words break a row? Say both out loud and ask which one wins. Then change this table the same day.

## 3. The order
1. **Feeling first.** Who is he, what does he feel right now? One line each, for everybody in the picture.
2. **Say the move in 3 to 5 plain steps.** Per step: wind-up, action, end, overlap. An empty place is a missing pose.
3. **One pose, one body at a time.** First look at a real one: `like.py <film> <frame> <out.png>`. Reusing is fine when it gives the SAME feeling. Nothing close = don't use the pose.
4. **Pose from the ground up:** the leg row above, hips, chest, head (he looks at what he does, eyes before the hand), arms (elbow first, free hand bent), weapon.
5. **Look from the side, 45 degrees and behind** (`stills.py <film> <out.png> 3 <frames> <degrees>`). Finish "looks like he's about to ___". Wrong answer = pose again, don't explain it. The Animation Viewer shows a leg laser: red = that leg is behind the back, fix it; green alone proves nothing. `pose_alerts.py <film>` gives all seven alerts (back leg, leg tops out, knee forward, legs too close, arms too wide, body jab = the stick in the hand half of an arm goes through the body, leg too far out = leg top over 1 stud to the side while the other foot is on that side too): fix them before showing. It also says where he stands DEAD (stiff torso and legs): give him a lean, a turn or weight on one leg, unless stiff is the feeling. The only good back leg ones are fast moves bent far forward ("good poses 6").
6. **In-betweens:** hips first, then chest, head and arms 2 to 8 frames later. Quick in, slow ease out, never 0, over a little hill and never along a ruler. Blender Auto Clamped, no preset ease. 60 fps.
   **After EVERY new pose or change, before the next one:** `python auto_checks.py now <file.json>` (Heaven: the checks "should always be on, so in case u just start animating its already telling u whats wrong"). It takes a film or a list of poses. Read all of it, fix, then go on. It takes 2 to 4 seconds: `helper.py` keeps one Python on (2026-12-26). It starts and stops by itself; `python helper.py stop` turns it off.
7. **Movement:** `motion_alerts.py <film>` (invisible wall, frozen, ruler line, feet skate, no build up, pop, statue, leg slips out, legs through, arm through body or head) must be clean, or meant; `pace.py <film>` must say pace good (Heaven on a fight: "Way too fast"), and never glue old clips into a new fight; for a fight also `fight_mode.py want <film> "frame:fighter:move:arm"` (does it look like what I meant?), `exaggeration.py <film>` (chest tips about 40 degrees and turns 75 to 108 in a hit, never still between two hits) and 45 versions of each hit to pick from; `scores.py <film>` gives the % per topic, watch Arcs. Every arm swing: `arm_trail.py <film> <out.png> <fighter> <right|left> <from-to>`, under about 6 degrees per frame = a smooth arc. A fight: `stop_go.py <film>` near 0% rest in the middle; slower = longer moves, never a pause. Every hit: `punch_frames.py <film> <frame>:<fighter>:<right|left|kick> ...`: wind-up always longer than the punch, punch 2 to 6 frames, the weight carries on longer than the punch and FINISHES before the next move grows out of it, 30 frames together, under 30 from hit to hit. What Heaven SET is happening beats every guess of `fight_mode.py`: run `fight_labels.py` first and fix the guesser against it. A punch wind-up is LOADED: elbow bent, fist .7 to 1.2 studs from the shoulder; a straight arm pulled back reads as a slap. Start a punch from the set in `art/cutscenes/punches/README.md` (approved ones first). Hook or straight: `straight.py`. **Every check, nothing filtered:** `every_rule.py <film> --hits 34,50`. Read it, look at the picture, and only then write the answers, in a separate step.
8. **Show:** films only through `show.py <film> <where>`, always as the next version. Say what is still weak and what was not checked.

## 4. When Heaven corrects something
- A drawing beats every number: lay the line over the picture and match it (`draw_shapes.py`, or by hand).
- "Change X" means only X. What Heaven likes is finished, never touch it.
- Every verdict, good or bad, the same turn: `python tools/understanding/understanding.py right|wrong "<topic>" "<their words>"`.
- The same turn: `bad_poses.py add ...`, their words in the vault page (source `<project>/Handbook/Rules/`), this table if a row was wrong, then `python tools/obsidian/build_handbook.py < /dev/null` with Obsidian closed and no timeout.
- One mistake found? Count it in ALL the work before fixing one, then fix the cause.
- Up to 4 tries alone on an obvious mistake, then ask.

## Never
Type a whole scene out of numbers · send a film that failed a check and say nothing · let a tool move a leg without looking · a freeze on the hit · a rendered video, Moon file, .blend, upload or game change that was not asked for.

Back to [[Everything About Animating]]
