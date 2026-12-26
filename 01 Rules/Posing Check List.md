# Posing Check List

Heaven, 2026-12-23: "make a check list and imma tell u 0 to 10, on each remake and the goal is to remake to a atleast an 8." Only the posing is scored; everything else stays exactly the same.

> [!important] The order (Heaven, 2026-12-24): **1. emotion & personality, 2. posing and in-betweens**, 3. the rest. Look at the in-betweens at 30 to 60 pictures a second, never only at the key poses.

## Before a remake goes out, for every main pose
- [ ] 0. **Which loved pose did I look at for this one?** Name it. No answer = no pose. And the film goes into the viewer only through `show.py`.
- [ ] 0b. **Copying or studying a pose? Did I draw the boxes on the picture first?** (Heaven: "maybe drawing the boxes") White end of the arm = hand = orange D of the template, and it has to point the same way as in the picture.
- [ ] 0c. **R6 template on:** can I read which way every block looks? F forward, D = hand and sole. An arm has no F: where is the elbow (U), where is the hand (D)?
- [ ] 1. **The gingerbread check is on and says yes** (no cookie frame at all, on every frame of the film).
- [ ] 2. **My own pose:** Heaven's poses and the clips are only to LOOK at ("cant use my poses, u can use it to view"). Say in one line why theirs works, then pose it myself.
- [ ] 3. **Not flat to the camera:** chest turned, no arm straight out to the side, no star, **no X** (Heaven drew one over The Tap v3: both arms and both legs shoot away from the chest to four corners). Also not when he leans. The guard stops it now.
- [ ] 4. **Both arms do something:** hit, hold, guard, balance or drag behind.
- [ ] 4b. **Is the free arm bent?** Elbow at the ribs, forearm forward out of the chest. No straight line out of the torso (Heaven, The Tap).
- [ ] 4b2. **Does the free arm have a job?** No flat bar across the chest, no arm in front of his face (2026-12-24).
- [ ] 4c. **Does no arm come out on the other side of the body?** `arm_through.py` says never. Look from behind too.
- [ ] 4c2. **No spikes:** blocks may sit inside each other, but no corner or thin edge pokes out through another block (Heaven: "100% no").
- [ ] 4c3. **Does it make sense to stand like this?** Ask it for every copied pose too. No = fix it to a normal stand.
- [ ] 4e. **Is anybody "just standing there"?** (Heaven) Name in one line what the calm one is doing and what he thinks of the other one. No line = no pose.
- [ ] 4f. **One pose = one body.** Two fighters are two poses: show and judge them one by one (Heaven numbered them 1 and 2).
- [ ] 4c2. **Exaggerated?** The pose is right, then pushed a little too much, and it got better by it (Heaven, 2026-12-26).
- [ ] 4d. **Does somebody have aura here?** Is it cool, AND does it fit this animation (Heaven, 2026-12-26)? There are tons of ways. One of them: he stands straight and calm, half turned, arms may simply hang (this beats 4), and the other one is crooked. Never both half bent.
- [ ] 5. **The legs carry him:** one foot under the weight, the back leg points straight back, no Lego legs.
- [ ] 6. **One line through the body:** from the back foot to the head or the fist.
- [ ] 7. **You can read it small:** two bodies, not one lump, face or fist not hidden.
- [ ] 8. **It looks like what he does:** cover the title; is it still clear? Look the action up in [[What To Do When]] first, then let somebody who doesn't know the story say what they see.
- [ ] 8b. **Single frame test** (Heaven): any one frame alone tells what is about to happen.
- [ ] 8b2. **Could it be another action?** Run, jump, throw, hug? (Heaven about my punch wind-up: "looks like hes about to run") A punch: elbow behind, fist in front of the elbow, other fist at the chin, chest turned and not leaning far forward.
- [ ] 8b2b. **Would he fall over?** Where is his weight between the two feet? A leg stretched out in front of a body that hangs back = falling (Heaven, The Tap pink v7).
- [ ] 8b2b2. **`show.py` does not stop "both legs behind"**, `check()` only prints it. Read that line every time; it must say never.
- [ ] 8b2c. **I have a doubt myself? Fix it before sending** (I named that front leg and sent it anyway).
- [ ] 8b2d. **Hit or miss: measure the fist** against the spot it should go through, and measure that **both** feet touch the floor (The Tap pose 2: the fist was at the neck and the back foot hovered, the guard said nothing).
- [ ] 8b3. **Do two rules disagree?** Look in [[What To Do When]] for exactly this action. That page wins over a general rule.
- [ ] 8c. **What does this moment say, and does it say it?** Challenge, fear, tired, winner. An easy man never stands in a guard. The last slash has a calm before it and a pose after it.
- [ ] 8d. **What does he feel here, and what does the other one feel?** Can I see it with the title covered? A body without a feeling is a puppet.
- [ ] 8e. **Where is the idea nobody expects?** And does the other one react to it?
- [ ] 8f. **Does the torso turn first, and does the side that comes forward do the hit?**
- [ ] 8g. **What would Heaven say?** "Looks like he's about to ___": three guesses, the first one counts. Then the closest line in [[What Would Heaven Say]].
- [ ] 8h. **Is the move before still in it?** A missed punch still shows the punch (Heaven: "gave up on the punch completely").
- [ ] 8i. **Has this move all its key poses?** Anticipation (wind-up), action, end, and overlap if needed (mostly yes). Name the pose for each.
- [ ] 8j. **No statue being pushed along:** when he travels, do his arms, head and legs change too? `python statue.py film.json` must say "no statue" (Heaven: "pink looks frozen in 4").
- [ ] 8l. **No backwards leg when he is not moving** (Heaven, 2026-12-24, Forgot v1: "no backwards leg, when not in motion"). Standing, waiting, frozen, two things together: **the foot is not behind the knee, and the knee is not behind the hip.** The easy way: the shin stands straight, right under the hip. My v2 only pushed the foot forward, so the knee went back like a bird's leg: "bend backwards leg?". Legs behind him are only for walking, running, stepping and hitting. Check: `standing_legs.py film.json`. **Except when the torso leans back (8v1): then one leg belongs back.**
- [ ] 8o. **Standing legs lean out a little** (Heaven, 2026-12-24, Forgot v5: "i kinda like the slanted legs, instead of the straight up legs, not exactly a bad pose. Its a good pose, but theres a better pose"). Seen from the front the feet stand wider than the hips, like an A, **only slightly: 4 to 5 degrees each** (11 was too much; Heaven's own fix of v9 made it 7 to 8 on the side that carries him). `standing_legs.py` prints it.
- [ ] 8p. **Every leg stays on its own side** (Heaven, Forgot v5, the turn: "bad pose, right [leg] on left leg side"). When he turns round, one foot stands and the other one sweeps round it to its own side. The body never turns further than the feet. Check: `crossed_legs.py`.
- [ ] 8q. **A head turns 100 degrees at most,** away from its own chest (Heaven, 2026-12-24, somebody looking back in Forgot: "unrealistic head turn", "the head at best should only turn 100 degrees"). Further? Turn the chest too, or stop looking. `show.py` refuses more (`head_turn.py`).
- [ ] 8r. **From one pose to the next never along a ruler** (Heaven, 2026-12-24, Forgot, checking his pockets: "it feels like he's moving in a straight line"). Give it an in-between pose: **the torso goes up and over, like a little hill** (Heaven drew it; I had made it dip, that was wrong), the head comes up with it, the hands go out and round. Hips, chest and head too, not only the arms. Look at the **snail** in the Animation Viewer, or `straight_lines.py`: under about 10% is a ruler line.
- [ ] 8s. **They ALWAYS look at what they are doing during an action** (Heaven, 2026-12-24, Forgot, and they fixed it by hand: "they should always look at what their doing during an action"). A hand in a pocket: the head goes right down to that pocket, about 40 degrees more than I had. The eyes get there a few frames BEFORE the hand. The free arm comes in front of the belly, it does not hang out wide. Measure: `eyes_on.py`, a hand at the hip is about 54 degrees off in Heaven's own pose, mine was 87.
- [ ] 8t. **Small everyday actions stay small** (Heaven, 2026-12-24, Forgot: "the pocket check looks a little silly", and of a facepalm with the whole body thrown back: "looks he's doing an arc to do a facepalm"). Hands stay close to the body and go straight to the thing, no wings. The body does not wind up like for a throw; only a big hit needs that. Never the same thing left and right for the same time: the second pocket takes longer, he is more worried. A facepalm: the hand comes up in front of him and lies ON the forehead, the head sinks into it.
- [ ] 8u. **Not at realistic speed: SNAPPY** (Heaven, 2026-12-24, The Stuck Can v1: "ignore my realistic movement thing, redo. cause that was incredibly slow"). That takes back the slow everyday speed I wrote down after Forgot v10. A small scene is about 8 seconds, not 20: short wind-up (8 to 12 frames), snap (6 to 12 frames), then a pose that is held long enough to read, always breathing. Only a head that turns round or an arm that flips within 2 frames is too fast to see (`pops.py`).
- [ ] 8w. **No invisible wall** (Heaven, 2026-12-24, The Stuck Can v2: "the animation feels like the character is suddenly hitting a wall, and it stops"). It comes from setting the same pose twice: every part arrives on one frame and stands still. Instead (Heaven's own idea, same day: "Try making him quick but then it slowly eases out dont make the movement reach 0."): **quick in, slow ease out, never 0.** APPROVED on The Stuck Can v4 ("its perfect"): copy the timing from `tools/anim/blender/clips/stuck_can_film_4.py` (`ease`). About 80% of the way in a few frames, the last 20% creeps on slower and slower until he leaves for the next pose. Two poses close together: 60 to 70% quick and on to 120 to 140%, or the creep is too small to see. Curves stay Blender Auto Clamped, no preset ease. Check: `never_zero.py`. In a turnaround the hips go first, then the chest, then the hands, so there is never a moment when everything stands still; or he sinks on the way instead of stopping. Only when he really hits something (a button, a slap) the hand stops dead, and the body still goes on. Check: `invisible_wall.py <film> 0 <frames of real hits>`, must say never.
- [ ] 8v. **The tops of the legs never lie open behind his back** (Heaven circled it, The Stuck Can v1: "bad pose a lot of em"). In Heaven's own clips it practically never happens, also when he leans far. The leg block is the shin, so **the knee sits about .4 stud IN FRONT of the hip**: he sits back over his knees, and a leg top only peeks out in front. Leaning or pushing: one long step to the front, never two posts under a tilted chest. Check: `leg_tops.py`, must say never.
- [ ] 8v1. **Where is the torso at?** (Heaven, 2026-12-24, "very important": "When the torso is leaning back, the leg should be back"). Look from the SIDE. Leaning back from about 12 degrees: one leg back under him, on the side the chest turns to, foot .5 to .8 behind the hips, planted until he is up again. `back_leg.py`.
- [ ] 8v2. **The legs are forward AND the torso touches the "U"** (Heaven, 2026-12-24, The Sandwich v3 to v5). The U is the letter on top of the leg in the R6 template. "The torso moves a little too far back, on most scenes. The U should be touching the torso ... its very case sensitive, like if the person is kneeling and bending down the U thing is off the table." Then I pulled the legs under him: "the legs forward rule got overridden". Then: "maybe a small portion of the U should be hitting at max." So while he stands: **the torso covers only a small part of the U at the back edge**, the leg top is .5 to .7 stud in front of the hip, the shin straight up and the foot under the knee. Never .9 (nothing touches), never 0 (legs straight under him). Leaning back lifts the torso, so then the legs come closer. **Moving down, bending or kneeling: the U rule does not matter** (This Big v6, he sinks down over his hands: "like here he's moving down, the U rule doesnt matter here"). It lets go from a hip height of 1.76 or 22 degrees forward. The feet decide it: move the FEET to the right place, do not slant the leg. `move(..., seat=(.52, .7))`, check `open_u.py`.
- [ ] 8v3. **Newer, 2026-12-25 (measured on Heaven's own poses, then "Yes, fix the U"):** the leg numbers above were too far out. The torso reaches only .5 ahead of the hips, so with both leg tops at .5 to .7 both U's are free, and Heaven never does that while standing still. Now: **front leg about .55 to .6 ahead, the other one about .25, still both in front, shins straight.** At least one U under the torso.
- [ ] 8n. **Did Heaven just say something about a pose? Put it in the [[Bad Poses]] box first** (`bad_poses.py add`), then fix it. `show.py` lays the ghosts of all bad poses over the new film.
- [ ] 8m. **When the body goes down, the legs do something** (Heaven, 2026-12-24, Forgot v3, wind-up: "bad leg"). Never let the chest sink into two straight legs side by side. Bend the front knee and step the other leg out long, best towards where he goes next.
- [ ] 8k. **Did Heaven already give me this move?** Look for it first (walks: [[Walk Rotations]], runs: [[Run Rotations]], everything else: [[Movement Pack]], then their other packs in Downloads).
- [ ] 9. **Different from the pose before it:** open, closed, high, low.
- [ ] 10. **Next to a loved pose** it does not look worse.
- [ ] 11. **Big, not small:** the pose is stretched: a long back leg, the face free, arms swept back or thrown out behind him. Closed and compact looks weak.
- [ ] 11b. **Is it big enough?** (Heaven: "lack a bit of exaggeration") The wind-up is the biggest pose of all; the fist or foot comes from far behind him.
- [ ] 12. **No leg hangs loose** from the body: `python tools/anim/pose-board/loose_legs.py <film.json>` says never.
- [ ] 12b. **No snaps, no spinning forearms:** `python tools/anim/pose-board/snaps.py <film.json>`: turns under 45 degrees a frame, no rolls, and **no backwards arm** (elbow in front of the chest, fist out of his back), **no flailing** (a limb that turns round twice in a moment) and **no jerks**: every arm goes through `clips/smooth_arms.py`.
- [ ] 12c. **No arm rests too high** (Heaven: "it should never rest this high"): `python tools/anim/pose-board/high_elbows.py <film.json>` says good.
- [ ] 13. **Arms like real arms** ([[Arm Movement]]): a swing goes round in a big C, **a punch goes straight**, the elbow is bent on the way (fist to shoulder about 1.7) and shoots out at the hit (about 2.6). Calm, burst, calm: every arm has one or two jobs and rests in between.

## The numbers of a loved fight pose (25% / middle / 75%)
Measure my poses against these before anything goes out. Remake 1 got a 0 with the numbers on the right.

| | Loved fights | Remake 1 (score 0) |
|---|---|---|
| Chest tipped to a side | 1 / **6** / 15 degrees | 0 / 0 / 0 |
| Head turned away from the chest | 17 / **34** / 50 degrees | 33 / 49 / 64 |
| Head tipped from level | 13 / **30** / 57 degrees | 6 / 15 / 29 |
| Leg slid off the hip (fake knee) | .3 / **.5** / 1.0 studs | .1 / .2 / .3 |
| Angle between the two arms | 33 / **65** / 102 degrees | 17 / 39 / 58 |
| Feet apart | 1.3 / **1.8** / 2.5 studs | 1.9 / 2.3 / 2.7 |

## The victim (remake 2 got a 0 for him)
| Moment | Loved victims | Don't |
|---|---|---|
| Hangs, is carried | One long line: legs trail behind (30 to 40 degrees from the body), chest rolled about 28 degrees, head and one arm hang down | A table: chest flat, four limbs straight down |
| Thrown | Chin on the chest, the arms fly apart, one leg behind the other | Stiff, all limbs the same way |
| On the floor | Flat, legs nearly straight, arms thrown wide apart | Half sitting, knees up, arms on the belly |
| His own punch | Straight from the chin, the other hand stays at the chin ([[What To Do When]]) | An arm held up like a club, or both arms level |

## Scores
| Animation | Remake | Heaven's score | What changed |
|---|---|---|---|
| Shoulder slam | v1 (my own poses) | "horrible", gingerbread | - |
| Shoulder slam | Remake 1 | **0** | All posed again by hand: side-on bodies, no arm straight out, back leg in line, limp bodies crooked. 0 gingerbread frames |
| Shoulder slam | Remake 2 | **main 4, victim 0** | Measured against loved fights: chest tips, head goes with the chest, legs slide off the hips, arms differ, feet closer |
| Shoulder slam | Remake 3 | **main 4, victim 2** | Only the victim is new, the hitter is remake 2 |
| Shoulder slam | Remake 4 | no numbers, "we got a long way" | Both bigger and more stretched: long back legs, arms swept back, wide stance under the lift, the victim's legs flung up |
| Shoulder slam | Remake 5 | **main 5, victim 2** | New arms after the arm study: C-shaped arcs and bent elbows. Bodies and legs are remake 4 |
| Shoulder slam | Remake 6 | no numbers, "the victim is supposed to be punching?" | Only the arms: one or two jobs each, grey grips a fixed spot, pink's limp arms swing by gravity |
| Shoulder slam | Remake 7 | no numbers, 3 key poses fixed by Heaven | The victim's punch can be read: cocked at the head, bent guard, fist through where the head was, chest up until then |
| Shoulder slam | Remake 8 | **main 8, victim 8. GOAL REACHED, finished** | After Heaven's 3 key poses: straight punch out of a boxer guard, face covered in the duck, upright front leg, legs fold together in the throw |
| Duck and drop | v1, the one-try test | no numbers, 5 key poses fixed by Heaven (only arms and legs, no body) | New animation, no help: miss, duck, belly, face, flat |
| Duck and drop | v2 | no numbers, one arm was backwards (47 to 51) | Heaven's 5 key poses are the keys, new frames around them, forearms no longer spin |
| Duck and drop | v3 | no numbers, "next one" | Grey's left arm in the face punch stays in front of him |
| Block and kick | v1 | no numbers, 5 key poses fixed by Heaven, whole bodies too | New moves: block with the forearm, front kick on one leg, folded flight, lands on his seat |
| Block and kick | v2 | no numbers, "moving too much too fast" (pink's near arm) | Heaven's 5 poses exactly, new frames around them |
| Block and kick | v3 | no numbers, "the arm ... looks its jerking" | Pink's near arm stays in front, calm, 2.9 studs instead of 7.1 |
| Block and kick | v4 | **"looking good", finished** | All four arms turn in one even speed |
| Leap and uppercut | v1 | no numbers, "lack a bit of exaggeration this time", 4 key poses fixed | New moves: leap, low load, uppercut in the air, arched flight |
| Leap and uppercut | v2 | no numbers, victim fixed on 26 and 36 | Huge wind-up, he leaves the floor, higher and more bent flight |
| Catch and spin | v1 | no numbers, 4 key poses fixed, whole bodies | New: catches a kick, almost two turns, throws him past the camera |
| Catch and spin | v2 | no numbers, 34 and 41 fixed | Heaven's 4 poses, long arms through the whole spin, turns on after the throw |
| Catch and spin | v3 | waiting | Hops, dragged low, then spun out flat |
| Leap and uppercut | v3, v4 | no numbers, 13, 18, 24 fixed + jump attack gif | Jump hit with his right hand |
| Leap and uppercut | v5 | "Yes, hang longer" | Fist up and back in the air, over the top last |
| Leap and uppercut | v6 | waiting | Takes off 2.2 studs further back, hangs longer |
| Six idles | v1 | "doesnt feel like an idle I would make" | Gestures all the time |
| Six idles | v2 | "legs arent right, and I dont make my floating animations like that" | One pose each that only breathes, measured in Heaven's idles |
| Six idles | v3 | "perfect legs", elbows of the tired one "behind" | Shins stand straight, the mage hangs with one knee pulled up |
| Six idles | v4 | legs perfect except the tired one, fixed by Heaven | Arms hang down from the shoulder, legs the same |
| Six idles | v5 | "perfect legs", "Keep the new arms", no numbers | The tired one has Heaven's legs |
| Cool idles | v1 | no numbers, 4 poses fixed, "the sword is facing backwards" | Knight, spear, ninja, lazy god, samurai, gunslinger, with weapons, built on six idles v5 |
| Cool idles | v2 | "these are awesome now" = poses locked | Heaven's 4 poses, one default hold, all six side by side |
| Cool idles | v3 | no numbers, better samurai pose from Heaven | The same poses, one small moment each |
| Cool idles | v4 | "the way u animated the idle for the other units is better" | Heaven's samurai: low, leaning in, back leg stretched |
| Old units, row 1 | v1 | same remark: tricks, no story | Heaven's own idles untouched, one small moment each |
| Cool idles | v5 | swings fixed by Heaven, "always swing swords in a realistic arc" | A little scene each: too heavy, nods off, the leaf, the bored orb, one flash, the fumble |
| Cool idles | v6 | waiting | Every swing one arc, knight with his whole body |
| Circle idles | v10 | waiting | v9 "idle circle is way too big compared to v8 but the animation is a lot better now"; v10: v8's circle, v9's wake-up |
| Greatsword v2, Leap v7, Catch v4 | flowing | waiting | "some animations feel robotic": Blender curves, same poses |
| Greatsword swing | v1 | waiting | The 11 beats of Heaven's picture, own poses: spin, over the top, slam |
| The Tap, pose 1 grey | v5 | **"Grey is good", finished** | Checks his nails: calm, but doing something |
| The Tap, pose 1 pink | v5 | "looks like hes about to run" | Leaned far forward with the arm trailing behind |
| The Tap, pose 1 pink | v6 | "if a normal punch was ur goal then yes" | Good normal punch, but the goal was a huge one |
| The Tap, pose 1 pink | v7 | "looks like hes about to fall back", crossed out | Weight on the back leg, front leg slid out |
| The Tap, pose 1 pink | v8 | "Now he looks prepared to fight", left arm next | Weight over the front leg, elbow behind |
| The Tap, pose 1 pink | v9 | **"Now it looks hes about to throw a mean punch", finished** | Only the left arm: forearm level, fist by the jaw |
| The Tap, pose 2 pink | v2 | "exaggeration was good", but the legs look "mid run" | Missed punch through grey's face spot |
| The Tap, pose 2 pink | v4 | **"Perfect use of exaggeration ... great job", finished** | Only the legs: he stands in it |
| The Tap, pose 2 grey | v2 | fits if they travel back, else the previous one; they travel, so kept | Leans back, eyes on his nails, close miss |
| The Tap, pose 3 pink | v1 | **"Good", finished** | Second punch, the right: chest open, wide stance |
| The Tap, pose 3 grey | v1 | "his arm looks like he's about to tap his knee" | Poking arm sloped down too far |
| The Tap, pose 3 grey | v2 | **"looks like he's about to poke his chest", finished** | Only the arm: elbow low, forearm level to the ribs |
| The Tap, pose 4 pink | v1 | "Looks like he's about to go bowling, and gave up on the punch completely" | One arm swinging low, one up behind |
| The Tap, pose 4 pink | v2 | waiting | Fist still out and drags him, one leg, other hand down |

My own poses with their scores: [[Claude Poses]].

## Is there a leg under him?

Look from the side. **Never both legs in front with nothing under the hips,** also when he goes low or tips forward. One foot a little in front, the other one under him or just behind. In Heaven's clips the hips stay within .7 stud of the line between the feet. `under_him.py` checks it.
