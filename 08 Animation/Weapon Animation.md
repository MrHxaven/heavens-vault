---
tags: [animation]
---
# Animating weapons
Researched 2026-12-22 because the owner said: "if ur gonna do weapons, I would recommend researching online on how people make weapons online". Read before any animation with a weapon, together with HOW_HEAVEN_ANIMATES.md.

## THE RULE: do not move the weapon (owner, 2026-12-22)
> "Most roblox animators when animating weapons hardly, actually move the weapon, unless like they were throwing it or doing a trick mid move."

- **Do** keep the weapon locked in the hand, in its approved hold, for the whole clip. The arm and body swing it.
- **Do** turn the ARM when the blade needs to point somewhere else.
- **Don't** key the weapon for lag, follow-through or a nicer angle.
- **Only move it** for a throw, or a trick in the middle of a move (a spin, a toss, a grip flip, changing hands).
- Proof in the owner's own clips: most idles and basic attacks have ONE key on the weapon; only big moments have more.
- This beats every web tip below that says otherwise. Example: `clips/skill_a_flow.py`.

## FIRST: get the hold right in the default pose (owner, 2026-12-22)
> "No wonder u couldnt animate the daggers right. They were positioned terribly wrong. That also explains the idle, i fixed it"

I had set the hold while she was posed. In the default R6 pose one blade pointed sideways and the other forward.
- **Do** set the weapon with the character in the default R6 pose, look from the front and the side, and show the owner BEFORE animating.
- **Do** check a pair mirrors. **Do** pick the grip on purpose: an assassin's daggers point back from the little finger (ice pick).
- With that grip: arms forward = blades down; opening the arms = a backhand cut, the blades lead.

**Second time (2026-12-23, cool idles v1):** I placed the sword in the posed arm again; in the default pose it pointed backwards. The holds now live in one place: `Hold` in `clips/cool_idles_2.py`; `clips/side_by_side.py` writes a film with every weapon in the default pose (`weapons-default-hold.json`). Make that film first, for every new weapon.

**Third time (Heaven, 2026-12-25: "check what the weapon is actually at with the roblox default stance", "and then u can figure out where it is without guessing"):** the skill films used made-up boxes. Now `tools/anim/real_hold.py` measures the real model in the default stance (`tools/anim/real_holds.json`) before anything is posed. It found: the unit has no sword, only a shield; the unit's hands are empty; the unit's rod and the unit's gun point forward AND down; the unit holds a huge blade, no spear; the unit's sword reaches 18 studs.

## What I did wrong
On Skill A v1 the daggers were stuck to the arms at one angle in every pose. At the hit they lay sideways across the arm and hardly read as blades. Then I overcorrected and bent them at the wrist in every pose; the owner: "I would recoommend not moving the daggers". The answer was better ARM poses.

## Rules (source in brackets)
1. **The weapon has its own joint** (a Motor6D from the holding arm) [1], so a throw or trick is possible. Otherwise that joint holds ONE key.
2. **Turn the arm so the blade's long side shows to the camera**, even when that looks odd up close [2].
3. **Smooth arc, fastest AT the hit** (Heaven: the strike is 1-3 frames). Sources disagree (one says 60-70% through [3], one says early in the downswing [5]), so the owner's clips decide.
4. **Never stop at the hit:** carry on past it 30-60 degrees. (The web also says to slow down on contact [3]. **Heaven's rule wins: no hit freezes, no slow motion.**)
5. **Light weapon:** short coil (0.1-0.2 s), quick swing (6-12 frames at 30 fps). Heavy weapon: about twice as long, and the body drives it [3].
6. **Two weapons:** the one that isn't cutting stays on guard, never dangling in a fight [3].
7. **Grip:** forward = reach and slashes; reverse (blade from the little-finger side) = close, downward stabs, needs the body to turn [4]. Pick one per pose on purpose.

## My own choices, not from a source
- Handle and guard stay showing (owner's rule), and the turn is round the handle so it never slides in the hand.

## By weapon type
The owner meant every type: "like all weapons, like scythes, spears, etc. Like how they animate them". **Heaven** = measured on their clips with `tools/anim/blender/weapon_habits.py` (numbers only; weapon types guessed from unit and clip names). **Web** = a source below. **Mine** = my own idea, untested. "Hands" = studs between the ends of the two arm blocks.

| Weapon | Hands | How it moves |
|---|---|---|
| **Greatsword** | together, 0.3-0.7 (Heaven) | Knees bend, hips load, shoulders wind, then the blade (Web 1b). The weapon pulls the body round: 287 deg of turning in a skill, hips and hands peak on nearly the same frame, 2.5-4 studs a frame, feet up to 2-3.7 apart (Heaven). The next swing starts out of the last one. |
| **Hammer, axe** | top hand slides down to meet the bottom hand during the swing (Web 6, real axes) | Longest wait of all, overhead, through the target, one small rebound off the ground, long recovery. Example 250 ms up, 150 ms strike, 400 ms after (Web 7, a 2D artist's own choice). None in Heaven's clips. |
| **Scythe** | two handles on a real one: one hand high, one in the middle, arms straight (Web 8) | It SLICES in a long flat arc to one side with a small step; it does not chop. Mine: body turns first, the blade arrives last from behind, and it needs a full turn or a big step to stop. Hook, then pull toward her. None in Heaven's clips. |
| **Spear** | wide, 3-4 (Heaven's idles) | Thrust: pull back, back foot pushes, the point travels in ONE straight line, hold it out, pull back. Holds longer before and after than a sword (Web 1b, 7). Sweep: the hips turn it. a unit spin: hands together 0.6, about 9 full turns in 3.3 s (Heaven). |
| **Staff** | 2-3.6 when still (Heaven); hands split it in thirds (Web 9) | Loose guiding hands, both ends can hit. Magic: quick push for a bolt, wide circle for an area spell (Web 10). a unit's ultimate: 269 deg turn, hands 3.4-5.4 apart (Heaven). |
| **Bow** | 2.0-4.1, widest at full draw (Heaven) | Body leans BACK 20-25 deg to shoot up, feet nearly together, raised by 9 frames, aims to 27, lets go on 29-30 (Heaven, Arrow Rain). After it: the bow arm STAYS on the target, the string hand drifts back to the shoulder (Web 11). |
| **Gun** | 0.3-0.4 pistol or close hold, 1.6 rifle (Heaven) | Small and still. The kick goes shoulder, then torso, then settles (Web 10); fast out, slow back (Mine). |
| **Sword, one hand** | 2-4.6, free arm balances (Heaven) | Hip turn, front foot planted, one clear arc, on guard before and after (Web 1b). |
| **Katana draw** | hands start together at the hip | Three things at once: sword hand forward, other hand pulls the sheath back, hips turn. The edge stays on its line. Stay alert after the cut (Web 12). |
| **Daggers** | 3.7-4.3 (Heaven) | Long low coil, then she is GONE: the whole body drops 5.2 studs under the floor in one frame (f45) and is back at f50, turned about 180 deg (Heaven, Unit A's ultimate; corrected 2026-12-22, I had read this as a fast cut). |
| **Whip, chain** | 3.1-5.4 (Heaven, Sword Whip) | A full 361 deg turn; hips, chest and hands all peak on the same frame, 5.5 studs a frame (Heaven). Mine: the tail follows 2-4 frames per link behind. |

**Heavier = longer wait, bigger lean, more turning, longer after. Not a slower hit:** in Heaven's clips the greatsword still strikes at 2.5-4 studs a frame.

### Sticking a sword in the ground (Heaven's first film, 2026-12-23)
- **One wheel:** behind him, up, forward, down. On the way down it goes out to his side, so it lands **beside** him, not in front of his belly and leg.
- **Straight up, 10 degrees off at most.** At 44 degrees it looked like it had fallen over.
- **The point touches first.** Then hips, chest and shoulder push it in for 7 frames. The knees give a little and come back.
- **Once it is in, it never moves again.** He holds it about 9 frames, the hand opens, slides back and down behind the sword, and the same movement straightens him up into his walk.
- **The grip sticks out of the fist a little on every side** (.06 studs). At .01 its light strip flickers on and off.

### Catching a thrown sword (Heaven's first film, 2026-12-23)
- **He looks up at it long before.** Then the catch is a plan and not luck.
- **The hand rises to meet it,** slowly from half a second before, most of the way in the last 17 frames. A hand that is already up there and waits looks dead.
- *(The old film had a little slow motion here. Not any more: "dont do slow mos either", 2026-12-23.)*
- **The blade comes out of a body again** after a freeze: the numbers are in [[How To Make A Cutscene]], "The body in the kill".

### Two hands on one weapon (R6)

**Heaven's own fix (2026-12-23): a swordsman who swings or pushes hard holds the grip with BOTH hands.** Fists .05-.5 studs apart, arms in a V of 44-70 degrees; the left arm may slide off its shoulder to get there (up to 1.4 studs by the tool). Poses: `find.get("Heaven's fix footprint 1 Jumps at him pink fixed:0")` and 2-7. One hand is for a calm hold or a trick. The guard cannot see a missing second hand, so look for it.

- Animate the WEAPON first, then point both arms at its handle: the main hand steers, the other is pinned to a point on the shaft (Web 10). In Blender one hand owns the weapon joint and the other is keyed to follow.
- An R6 arm has no elbow, so when a hand cannot reach: turn the torso or slide the hand along the shaft. Never pull the arm off the shoulder (owner: no gaps).
- Check every frame that the second hand is still on the shaft and that the weapon does not pass through the body.

## What the owner's own clips do
The weapon's joint is held still in most of their idles and basic attacks (one key), and animated in big moments: a unit's ultimate (77 keys), a unit's attacks (36), a unit's ultimate (14), a unit's cutscene (96).

## Sources
[1] https://devforum.roblox.com/t/how-to-fully-customize-your-tool-using-motor6d-idle-unsheathing-multiple-attacks-inspect-animations-and-sound-effects/3026706
[2] https://80.lv/articles/tips-on-weapon-attack-animation-from-god-of-war-animator (short summary of a tip video)
[3] https://mocaponline.com/blogs/mocap-news/sword-melee-animation-guide (their numbers, one source)
[4] https://www.personaldefensenetwork.com/article/conventional-and-unconventional-knife-grips/ (real knives, not animation)
[1b] https://github.com/moritzbrantner/asset-tooling/issues/737 (one project's own animation standard)
[5] https://www.gamedev.net/forums/topic/706618-feedback-on-attack-animation/ (search summary only)
[6] https://www.artofmanliness.com/skills/outdoors/a-primer-on-the-ax-how-to-use-an-ax-safely-and-effectively/ (search summary only)
[7] https://www.slynyrd.com/blog/2025/5/23/pixelblog-56-top-down-character-attack-animation
[8] https://en.wikipedia.org/wiki/Scythe
[9] https://www.karatemart.com/blog/bo-staff-techniques-for-beginners (search summary only)
[10] https://mocaponline.com/blogs/mocap-news/weapon-animation-systems-guide (a shop's article, general advice)
[11] https://ensocenter.org/release-and-follow-through-fundamentals-series-11/
[12] https://fightencyclopedia.com/blog/blog-iaido-drawing-the-sword-explained (may be machine-written)
Weakest: scythe and axe as game weapons. Find real footage, or ask the owner for a reference, before the first one.
Not read: Animation Mentor's sword-fight tutorial (site refused). Nothing solid found on dual daggers, or on making weapon models: research that before the next weapon MODEL.

## Carrying a big sword (Heaven, 2026-12-24)
One or two hands, but the **shoulder always carries it**: the blade lies diagonally over the shoulder and the back, like a unit. It touches the shoulder, and it rides along with the chest. See [[What To Do When]].

## Slash fast, in an arc (Heaven, 2026-12-24)
About 7 frames, a ninja 3. Long arm, ending in front where he looks. Those frames are never smoothed.

## Swings are arcs (Heaven, 2026-12-23)
- **Swinging a sword: ALWAYS a realistic arc** (Heaven, 2026-12-23). Arm and blade turn together round the shoulder in one turn, wind-up behind, speeds up once, slows down once, carries on a little. Never move the hand from point to point. Check: `tools/anim/pose-board/sword_arc.py` (off one plane under .05, humps 1).
- **Greatsword** (Heaven's picture, `heaven-reference-greatsword-swing.png`): the body goes first, the sword drags behind and comes last. Both hands, he steps in and folds down with it, a leg kicks up and he leans away as the counterweight. The swing carries on into the next one.
Code: `arc()` and `swung()` in `clips/cool_idles_6.py`.

## Shooting with a big rifle (Heaven, 2026-12-24)

- **Measure how the REAL weapon sits in the hand before posing.** My practice rifle stuck out sideways, so in the game the unit aimed at the sky. The real one runs straight out of the fist, along the forearm: the right arm points where the barrel points, the left fist holds the barrel about 1.5 further on (their own a unit idle). Helper: `gun()` in `clips/skills/_shoot.py`.
- **The leg on the trigger side goes back when he shoots** (Heaven drew the red line on Skill 2: "move that right leg back"). It braces him against the kick. Out of the shot he pulls it in again.
- A big weapon that goes a bit into the floor is **fine** (Heaven: "my unit has the weapon go through the ground").


Source: `knowledge/WEAPON_ANIMATION.md`. Back to [[Animation Start Here]]
