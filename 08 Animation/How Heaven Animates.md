---
tags: [animation]
---
# How Heaven animates (read before every animation)

Owner, 2026-12-22, after fixing my skill key poses: "this one had a TON of mistakes, from now deep research how I animate … do a deep comparison, and make do's and donts for yourself. and something where its like 'I animated this, but heaven did this instead'".

**First read `MAKE_EVERYTHING_FLOW.md`, the major rule** (in Obsidian: [[Make Everything Flow]]).

**The rule:** before I pose anything, I look up how Heaven posed the same kind of moment, and I run the check list at the bottom before I send anything. After each edit I add a new "I did / Heaven did" section here.

Where the facts come from:
- **Edit** = measured between the key poses I sent and the ones Heaven saved (`(a file on Heaven's computer)`, tool `tools/anim/blender/pose_diff.py`).
- **All clips** = 143 of Heaven's clips, 6,938 moments (`tools/anim/blender/heaven_habits.py`). Middle value, then the range most moments fall in. The numbers describe habits; they are not limits.
- Sizes are studs, angles degrees. Standing torso height is 3.0. Shin tilt 0 = upright.

## Does the character have the aura? (owner, 2026-12-22)
> [!important] Heaven's own question while animating
> "I'd say one thing I like to think abt when animating is 'does the character have the aura' … aura = cool."

**It depends on the skill** (owner, later the same day: "not all skills need aura … Its pretty situational"). Ask it when the moment is meant to look cool, and don't ask the owner for aura examples; they will say when something comes up. My reading of it (the owner gave only "aura = cool"):
- Sure of themselves: no hurry before the hit, and none after it.
- The still picture must already look cool. A calm pose still needs a strong shape: never two straight legs side by side.
- One big clear move beats several small ones.

**Measured on 2026-12-24** in six moments of the two minute fight, block for block over the video: the calm one stands straight (0 to 5 degrees), chest to the viewer, arms hanging; the other one is crooked (11 to 40 degrees). The difference between the two makes the aura. Full table: `Handbook/Rules/What To Do When.md`. Draw the boxes on the picture before copying any pose (Heaven's tip). Careful: making every chest face the viewer gave dolls and an X (The Tap v3, "all these poses suck", "gingerbread"). Half turned is normal.

**Clipping (2026-12-24):** "clipping the body clipping into each other is fine, but this, no. clips where it looks like a spike coming out 100% no". And after copying a pose: "does it make sense to stand like this? Probably not then fix it normally."

**Calm is not nothing (2026-12-24):** "1 is just standing there". The calm one needs one small thing to do that shows his feeling, for example checking his nails while the other one winds up.

## The order of importance (Heaven, 2026-12-24)
Always, by default: the 12 principles of animation. On top of that: 1. Emotion & personality. 2. Posing **and in-betweens**. 3. Everything else. Study and check at 60 pictures a second, 30 at the least: the good movement is in between.

## Do / Don't

| Do | Don't | Proof |
|---|---|---|
| **When she leans, one foot stays right under her weight**, the other can go far back | Let both legs trail behind a leaning body (owner on Vanish pose 3: "Once again the legs are behind") | Skill A, 8 of 8 owner poses: nearer foot within 0.2 studs of her weight. Mine: 1.4 behind |
| Keep the **front shin nearly upright**, foot under the knee | Push the front shin forward to look "bent" | All clips, low poses: 14 (4-24). Mine: 33. Edit: 33 > 9 |
| **"Come here": stand easy, reach out, curl the forearm twice, drop the arm** | Go into a guard or a ready stance for it (Heaven: "nobody had successfully done a come here") | Heaven's video 2024-10-09, 3.0 to 7.5 s |
| **End slash: full circle, the body drops with the blade, stay down in it, rise slowly, never look back** | Stop at the hit and hold the sword up at the sky ("the end slash and noo aura") | Heaven's videos: winner at 76 to 79 s, hammer 13.25 to 13.7 s |
| **Give every moment a feeling, for both fighters**, and time to show it | Only move the limbs correctly (Heaven: "Emotion in an animation really brings out if the character is alive") | The duel: he looks at his own hands before he gets angry |
| Get low by **folding the torso over a leg that still stands** | Sink the hips and stay half upright | Folded poses: hips still 1.5 up. My enemy's: 0.9 |
| Let the **head go down with the body** when hit, slamming or straining | Keep the face up and level while the body bends | Lean 0 > chin -7; lean 30 > -39; lean 60 > -64. Mine at lean 33: -10 |
| Stretch the **back leg long behind** him | Keep both feet close together | Low poses: feet 1.4 apart (0.7-1.9). Mine: 0.7. Edit: 1.8 |
| Tilt the back shin **45-65** when kneeling, knee just off the floor | Lay the shin flat on the floor (90) | Low 45, folded 61. My enemy's: 90 |
| Finish a slam: **fist on the floor, arm straight down** | Stop the hand in the air in front of him | Edit only |
| Give the **free arm a job**: across the chest, thrown up behind, elbow out, braced on the knee | Leave it hanging in the same place | Edit only |
| Push the arm **into** the shoulder, overlap about 0.3 | Leave a gap at the shoulder | Gap 0, overlap 0.32-0.34 in every group. Mine: gap 0.12, overlap 0.14 |
| Let feet and fists **sink a little** into the floor (0.1 standing, 0.2-0.3 low) | Balance everything exactly on the surface | All clips: -0.11 standing, -0.27 low |
| Make **every key pose a new picture** with its own story | Repeat one pose with tiny changes (my king's poses 4-6) | Edit only |
| Show effort by **pushing with the head down** | Show effort by looking up | Edit only |
| Recover in steps: half up, tired and hanging, then tall | Go from low straight to standing | Edit only |
| **Hold the character moment and the ending** | Rush them to finish | Edit: crown fix 10 > 44 frames, end 14 > 30 |
| **Bend an arm only the way a real one bends**: elbow in front = the fist is in front too | An arm turned backwards: elbow in front of the chest, fist out of his back (mine, Duck and drop v2, frames 47 to 51) | Heaven: "the arm like fully rotated backwards?" `snaps.py` finds it |
| **Punch in one straight, level line** | A round swing, or a fist aimed at the sky | Heaven: "Punches should always be straight, and feel like a punch"; fixed by hand on frames 16 and 49 |
| **Free hand: elbow bent at the ribs, forearm forward out of the chest**, fist in front of him | Stretch it out in a straight line from the torso, or let it go through the chest | Heaven on The Tap 3 and 4, 24 punches of the two minute fight |
| **Punch wind-up: chest turned away and nearly upright, elbow behind, fist in front of the elbow, other fist at the chin** | Lean far forward, arm trailing behind, long back leg: a sprinter | Heaven on The Tap, pink v5: "looks like hes about to run" |
| **Stand in the punch:** front shin upright under the chest, back foot pushing, feet apart sideways | Front foot reaching ahead and back leg flying out: "looks like he's mid run" | The Tap, pose 2 pink v2, then v4: "Perfect use of exaggeration ... great job" |
| **Huge = wound further and stretched, weight still between the feet** | Sit back on the back leg: "looks like hes about to fall back" | The Tap, pose 1 pink v7 |
| **Loaded fist: forearm nearly level, fist by the jaw, aimed at him** | Fist pointing down or at the camera: that is only a stance | The Tap, pose 1 pink v9: "Now it looks hes about to throw a mean punch" |
| **After a miss the fist stays out and drags him along** | One arm low, one up behind: "about to go bowling, and gave up on the punch completely" | The Tap, pose 4 pink v1 |
| **Poke or tap: elbow low, only the forearm, level, straight at the spot** | Arm sloping down: "about to tap his knee" | The Tap, pose 3 grey: "looks like he's about to poke his chest" |
| **An open guard gets an answer** from the other one | Leave him wide open and nothing happens | Heaven: "i'm expecting him to get hit here?" |
| **Let the fight travel**, feet follow the direction | Fight in one circle on one spot | Heaven on The Tap, pose 2 grey |
| **Calm one: give him one small thing to do** (checks his nails) | "just standing there" | The Tap, pose 1 grey: "Grey is good" |
| **Key poses of every move: anticipation, action, end, overlap** | Go from hit to hit with only the action posed | "New key frame posing. Always do the Anticipating, the action, and the end and overlap, if needed, which most likely will with my realism rule." (Heaven, 2026-12-24) |
| **While he travels, every step is another picture** | One pose that slides along: "pink looks frozen in 4" | The Tap v1, pink's stumble |
| Wind up like a boxer, **arms close** | Arms wide open before a punch | Heaven: "looks like he' about to give him a hug" |
| Belly punch: elbow high behind, then the fist comes **up from below** | Poke at the belly from straight ahead | Heaven's fix, frames 16 and 21 |
| Before the biggest punch the other arm goes **across the chest** | Leave it out in front | Heaven's fix, frame 45 |
| After the big punch stay in a **long lunge**, front shin upright | Swing the back leg through and stand up | Heaven's fix, frame 57 |
| Kneeling: **thigh level, shin straight down** | One long slanted line from hip to foot | Heaven's drawing; "bad green leg" |
| **Block with the whole body**: lean and turn into it, forearm across | Only hold up an arm | Heaven's fix, Block and kick 22 |
| **Every hit and every block moves the other one** | He keeps leaning forward as if nothing happened | Heaven's fix, frames 30 and 33 |
| **High kick: tip the body over sideways** until the chest lies nearly flat | Stand upright and lift the leg | Heaven's fix, Catch and spin 19 and 25 |
| **Idle legs: shins nearly straight up** under the hips, feet a bit wider | Slant both shins back 20 to 29 degrees, knees forward | Heaven on six idles v2; v3: "perfect legs" |
| **Swing swords in a realistic arc**, arm and blade as one turn round the shoulder; a greatsword pulls the whole body | Move the hand from point to point | Heaven: "always swing swords in a realistic arc", "same with greatswords" |
| **A small breathing circle:** chest about .1 sideways, .16 forward, .13 up | Make it bigger so that he "moves more" (.22 sideways) | Heaven: "v9 idle circle is way too big compared to v8" |
| **Waking up: one part after the other**, knees still sinking while the head snaps up, the weapon arm last | Head, body, arm and weapon turn round together | Heaven on the spear, circle idles v8: "when he wakes up it feels robotic" |
| **A resting elbow stays at or below the shoulder**, fists lower and further out | Rest with the elbow up and the forearm hanging down from it | Heaven's fix and drawing, circle idles v7 frame 357: elbow .42 above > .12 below |
| **A big sword lies on the shoulder**, diagonally over the back, one or two hands | Let it stick out behind him, held only by the wrist | Heaven's fix on circle idles v6, like a unit |
| **Slash fast**: about 7 frames, a ninja 3, long arm, ending in front where he looks | A soft (slow) slash; hold the sword out at nothing |
| **Every hit draws its own shape**: slash = arc, jab = straight line, hook = out and round into him, uppercut = a U with a small dip (hit-shapes-redrawn.png) | A flat slash, a bent jab, a hook that goes straight, an uppercut that only goes up |
| **VERY IMPORTANT: flow through the keys** with Blender's Auto Clamped (default) or Automatic curves, every part with its own key times | Use a ready-made ease (quad, sine, in-out): it stops at every key |
| **Idles breathe in a path**: standing = an oval taller than wide, floating = up and down, sometimes an infinity sign like a unit, a round circle only for a springy one | Give everybody the same round circle; stop dead after a snap |
| **The chest's ring goes forward and back**, seen from the side; from the front mostly just up and down. The hands draw their own, different shapes (37 idles traced) | Swing the chest left and right, or let both hands copy the chest |
| **Weapon: set the hold in the default pose first**, sword straight forward out of the fist, then turn the arm | Place the sword while he is already posed | Heaven on cool idles v1: "the sword is facing backwards" |
| **Bent over: knees forward over the toes**, about 10 degrees, feet stay | Straight shins under a bent body | Heaven's fix, six idles v4 frame 810 |
| **Bent over: arms hang down from the shoulder**, elbow under or in front of it | Elbow behind the shoulder | Heaven crossed it out, six idles v3 |
| **Floating: legs close, hanging down and a little back**, one knee pulled up with the shin down | Kick one leg out in front | Heaven on six idles v2, measured in several units |
| **Moment in an idle: a little scene**, eyes first, something goes wrong, he fixes it, 7 seconds or more | A 2 second trick with the weapon | Heaven: "the way u animated the idle for the other units is better than what u did now" |
| **Idle: one pose with attitude that only breathes**, each arm does something different, .008 stud a frame | Fill an idle with gestures (jab, dusting off, wiping) | Heaven on six idles v1, measured in 29 of their idles |
| **Dragged: hop on the free foot, get pulled over, hang low, only then fly out flat** | Go flat in the air as soon as he is grabbed | Heaven's fix, Catch and spin 34 and 41 |
| **Jump hit: front arm at the target, fist up and back, hang there, hit last** | Fly with the same arm stuck out the whole way | Heaven's fix + gif, Leap and uppercut 13, 18, 24 |
| **After a throw turn on through**, fold down, arms swing past | Stop facing the one who flies | Heaven's fix, Catch and spin 80 |
| **Exaggerate the wind-up**: fold down, fist 1.5 studs behind, other arm across; turn through after the hit | A small, polite wind-up | Heaven: "lack a bit of exaggeration this time"; fixed by hand on Leap and uppercut 16, 24, 41 |
| **Turn an arm in one even speed through the key poses** | Stop and start at every key pose: it jerks | Heaven: "the arm should be rotating smoothly"; `smooth_arms.py` does it, then "looking good" |
| **Keep one pace**: a limb that does nothing drifts one way or stays | Let it whip back and forth between two hits | Heaven: "it was moving too much too fast, in a decent pace animation" |
| **Kick: tip the chest far back**, knee up to the chest, foot to his chest | Stand upright and lift a leg to belly height | Heaven's fix, frames 33 and 36 |
| Make **every single frame** tell what comes next | Poses that only work in motion | Heaven: "Every frame should let u know whats going to happen" |
| Keep a planted foot planted | Lift a foot because "it's a stomp" | Edit only |

"Edit only" means one skill so far. Treat it as Heaven's taste for a heavy slam until another edit agrees.

Heaven does go very low sometimes (26 clips have the torso under 2.0, front shin about 40 there). The upright shin is for kneels, slams and lunges, not for landings and rolls.

## I animated this, but Heaven did this instead: a skill (2026-12-22)

Pictures: `(a file on Heaven's computer)`, `-2`, `enemy-mine-vs-heaven-1.jpg`, `-2` (mine above, Heaven's below).

### The king

| Pose | I animated this | Heaven did this instead | Why it is better |
|---|---|---|---|
| 1 Arm goes up | Arm cocked, left forearm in front | Kept it | The start was right |
| 2 Top | Right foot lifted 0.67, arm away from the body | Foot stays down, arm pulled in, left forearm flat across the chest | He is solid, and the arm belongs to the shoulder |
| 3 KNEEL | Lean 25, face forward, hand still at waist height | Lean 65, head down with it, arm nearly at the floor, back leg stretched far back | The whole body throws the slam, not just the arm |
| 4 Deepest | Almost the same as 3, hand in the air | Fist ON the floor, body tipped sideways over it, left arm thrown up behind | A clear end to the hit, with a counterweight |
| 5 Presses them down | The same pose again | Front shin upright, head turned, left elbow out | Reads as pushing |
| 6 Holds | The same pose again | Body rises half a stud, face forward | He is in control now, not still falling |
| 7 Lets go | Low, looking forward | Higher, head hanging, both hands by the thighs | It cost him something |
| 8 Stands tall | Arms a little out | Arms tucked in | Straight and royal |
| 9-10 Crown | Fixed in 10 frames | Hand stays on the crown, takes 44 frames | It is the personality moment, so it gets time |
| 11 End | 14 frames | 30 frames | The pose settles |

### The enemy

| Pose | I animated this | Heaven did this instead | Why it is better |
|---|---|---|---|
| 1, 2, 9 | Arms slightly off the body | Only pulled the arms in | Poses were right, gaps were not |
| 3 Knee hits | Hips at 1.0, front shin 43, back shin flat | Hips higher, front shin 17, back shin 67 | A leg that still holds him |
| 4 Hand on the floor | Flattened, left arm flung back | Head hanging, body tipped over the fist, left forearm braced on the knee | Weight goes through real supports |
| 5 Fights it | Head up, body up | Head down, leaning 46, one hand by the floor, one on the knee | You push with your back, not with your face |
| 6 Shoved back down | Same kneel, lower | The second foot slides back too, on both hands | A new pose, clearly worse for him than 4 |
| 7 Let go | Low | Higher, arms resting over the knee | Catching his breath |
| 8 Pushes itself up | | Kept it | |

### What Heaven kept
- Every timing up to the crown fix, king and enemy.
- The body and head of king poses 1, 2 and 8-11, and enemy poses 1, 2, 8 and 9.
- So: my standing poses, timing and story hold up. My **low poses** and **arms** do not. Spend the time there.

## I animated this, but Heaven did this instead: Skill A (2026-12-22)
Files: `(a file on Heaven's computer)` (owner-key-poses-done.blend, owner-poses.json). All 8 poses changed.

| I animated | Heaven did instead |
|---|---|
| Two arms opening outward, chest turned a little | **One waist slash:** both daggers wound up at the right hip, then the waist whips to the far left and drags them |
| Arms reaching out in front, or straight out to the side ("bad") | Arms folded close and across the body, hands at the hip |
| Bent low long after the hit (lean 60) | Coming up already in the follow-through (lean 32, hips 0.5 higher) |
| Back shin leaning 28 to 41 | Back shin leaning 43 to 54: she pushes off it |
| Calm ending = legs together, straight ("bad exaggeration and leg positioning") | Feet turned and staggered, body still twisted, head looking back past the shoulder |

**Do** decide what the waist does first, then hang the arms on it. **Do** pose the arm, then look where the blade went. **Don't** twist an arm only to aim a blade.
**I repeated it the same day (Vanish, Skill 2 rough poses):** an arm straight out with the dagger hanging down, a hand 2.9 studs out from the body (Heaven's wind-ups: 0.6 to 1.5), a body lower than Heaven ever put it (1.99; theirs 2.27 or more). Heaven: "Instantly I noticed u made the same mistakes I fixed." So: **start from Heaven's own arm and leg positions**, not from empty numbers, and run `clips/compare_owner_poses.py` before showing.
**And legs behind again (Vanish pose 3, mid spin):** I judged the shin angles and never checked if a foot was under her. `compare_owner_poses.py` now flags it. Run it on the whole clip, not only the key poses: this pose came out of my filler.
**Vanish pose 5 (back, low in the smoke), owner:** "u did good on the right leg, but on the left once again u left it behind". One foot under her is NOT enough; the other leg matters too. My left foot was 1.3 studs behind her weight. Heaven moved it to 0.8.
**Vanish key poses, Heaven's edit (2026-12-22): only the legs of 2 of 8 poses.** Pose 3 (mid spin): left foot 1.6 forward so it stands under her, both feet lower to the floor. Pose 5: left foot 0.65 forward and 0.4 in. Upper bodies, arms and daggers untouched; I had started those from Heaven's own Skill A poses. "Much improvement, wasnt much to fix realsitcally making progress". **So: start from Heaven's poses, and look hardest at the legs in poses that came out of my own filler.**
(I guessed a back foot is never "in between" a lunge and a stance. Wrong: they left poses 6 and 8 with it 0.9 to 1.1 behind.)
**Snap (free skill), my open-palm lunge with the other arm thrown up behind:** Heaven: "palm strike it looks stupid" (posing, weird arms, the idea). Don't use that strike again; Heaven, seeing it on their rig: "what is this supposed to be", "im so lost with this pose i dont even know how to fix it". So: look up a real reference for a hit BEFORE posing it, point the hit at the target, and never hand Heaven a broken pose to fix; send choices.
**Snap v1 kick, "I guess power? idk the name for it - too slow, feels soft" (2026-12-23).** The word is impact / snappy. My leg took 16 frames from floor to hit and was fastest while lifting. What I changed for v2 (Heaven on v2: "Its good a little fix on the pose to have more aura"; v3 = wider stance, more lean, hand behind the back, verdict open):
- Sink deeper right before going, then launch fast (floor to hit about 10 frames).
- Pull the knee in first, so the leg still has distance left to shoot out.
- The foot or hand must be FASTEST on the hit frame. Measure it. (I first wrote "and stop dead after it". Wrong: in Heaven's clips the limb keeps a third of its speed two frames later and the body turns on, see [[Make Everything Flow]].)
- Hips drive forward into the blow, and he holds it for a moment.

**My wrong guess:** I said leg tops must stay on the hips and the front leg must lean. Heaven's leg tops sit up to 1.3 off the hip point (with no visible air) and the front shin stands upright, as the table at the top already says. Read it first.
**Filler lesson:** a pose with a gap at the shoulder is closed by swinging the arm from the shoulder with the hand kept in place, not by sliding the whole arm (that pushed it into the head).

## Punches: do them like a unit's ultimate (2026-12-23)
Heaven on the punches in my first cutscene: "these are bad punching poses". Then: "Oh! My unit ultimate has a lot of punches in them, look at that". So I measured it (`a-unit`, `_Attack1`, `_Attack2`, `_Attack3`) and rebuilt mine from those poses.

| I animated | a unit does this |
|---|---|
| Folded over the punch, low, looking down | **Stands tall.** The body stays up, only the chest turns |
| Chest turned a little | Chest turned **63 to 67 degrees away** first, then **43 to 62 past** the target |
| Fist somewhere in front | Arm **straight out at shoulder height**, one line from the back foot to the fist |
| Other arm hanging or stuck out | Other arm pulled **far back**: it is the counterweight |
| Feet close | Legs in a **wide A** |
| Head down | Chin tucked, **eyes on the target** |

- The strongest picture is 2 to 4 frames **after** the contact. Hold that one a little.
- His hits are about 30 frames apart: long enough to see every pose.
- A punch from below: the knee comes up with the fist.
- **A folded-over punch only works very fast** (a barrage against a wall). Never hold it as a picture.
- **Nothing in front of the fist.** The victim's near arm must be out of the way, or film from the other side.

## I animated this, but Heaven does this instead: the legs in Heaven's first film (2026-12-23)
Heaven on raw v2: "Huge improvement, but the posing is very bad." What was bad: "**Legs once again, It feels like im watching lego pieces fight** but animation huge improvement." And: "You said the limbs matches but they really dont." They were right, three times:

| What I did | Why it looked like Lego | Now |
|---|---|---|
| I took the chest and arms of a real pose, but built the legs again from the foot spots, always with the same knee | The top of the leg sat stuck in the hip joint, both knees apart, like a toy on two pegs | The leg stays exactly where the real pose has it. **Whole real poses, never pieces** |
| My helper lifted a leg that was a bit in the floor | Up to .46 studs off, without telling me | It leaves whole poses alone |
| My filler only came **near** its own key poses | Between two hits the chest was .7 off, the legs up to 1.5, the arms up to 2.3 studs | He really goes **through** every pose now, and stays as soft in between |

**The top of the leg block is the knee. It floats away from the hip.** Where Heaven puts it, from 143 clips (studs from the hip joint):

| Where the foot is | Where the knee goes |
|---|---|
| .3 to .8 in front of the hip | forward .5 to .6, up .15 to .3 |
| .8 to 1.5 in front | forward .7 to .95, up about .2 |
| right under the hip | forward .2 (upright), .4 (leaning), .5 (leaning a lot) |
| .3 to .8 behind | forward .3 to .5, out .1 to .3, toes 25 out |
| far behind (.8 to 1.5) | nearly a straight leg, toes 30 to 37 out |

How far the knee is off the hip joint, bigger leg / smaller leg:

| Lean of the chest | Hips 1.8 to 2.2 over the lower foot | 1.4 to 1.8 | .8 to 1.4 |
|---|---|---|---|
| 0-8 | .26 / .19 | .60 / .40 | - |
| 8-15 | .51 / .30 | .69 / .50 | 1.08 / .58 |
| 15-25 | .70 / .32 | .99 / .62 | 1.23 / .88 |
| 25-40 | .75 / .40 | .85 / .53 | 1.27 / 1.03 |
| 40 and more | .95 / .46 | 1.08 / .65 | 1.47 / 1.29 |

**The more he leans and the lower he is, the further the knees leave the hips.** Both knees never leave by the same amount.

**What Heaven's own hand changes most in my poses:** knees forward (the leg that carries him .44 instead of .10), arms further into the shoulder, hands closer together (3.0 studs apart, mine 4.2), and arms **across** the body instead of both out to the sides.

Also a rule since that day: [[Anti Gingerbread]].

## I animated this, but Heaven did this instead: the sword fight, first round (2026-12-23)

Heaven made 17 changes: 14 of my 24 poses (two of them for both fighters) and one new pose at frame 434. Picture: my pose left, theirs right.



| Pose | I did | Heaven did | Learn |
|---|---|---|---|
| 1-7 pink with the sword | One hand on the sword, the other arm loose | **Both fists on the grip** every time: .05-.5 studs apart, the arms in a V of 44-70 degrees | A big swing or a push needs two hands. The left arm slides off the shoulder to reach the grip |
| 1 Jumps at him | Sword up behind him, one arm | Both arms overhead, blade hanging down his back | The longest way for a chop |
| 2 (frame 206) | The blade already in the grey hand | Still overhead, blade level behind him | The chop starts later; the catch comes after 206, in by 214 |
| 1 grey | Head level | Head tipped up at the one who jumps | Look at the danger |
| 11 and 434 pink | Looks at the sky, arm out to the side | Looks at the one who waves; left forearm in front, over the knee. Held until 434 | Somebody who gets called looks at the caller |
| 13 the missed blow | Upright, arm over his own face | Flies at him: left fist far in front, right fist high behind, both legs trailing | An attack goes at somebody with the whole body |
| 14 belly punch | One arm flung up | Both arms thrown forward past the fist, head tipped | The arms go to where the hit came from |
| 16 right hook, grey | Deep split, chest tipped | More upright, feet closer, left arm lower and further back | Do not overdo the split |
| 17 and 19 | | Only small arm and leg changes | These were nearly right |

They also changed pink in 23 and 24. They left 8, 9, 10, 15, 18 and 20-22 alone.

### Second file: start, in-betweens and ending (17 changes)



| Pose | I did | Heaven did | Learn |
|---|---|---|---|
| 32, 41, 42, 46-50 grey | A leg off to the side or folded away | The leg closer under him, shin more upright | Bring the leg back under the weight, every time |
| 43 THE KILL | Chest upright, left arm away | Chest and head go further into the thrust, he stands about .6 studs further back | The whole body follows the blade |
| 44, 45 | Deep lunge, leg far behind | He stands up over his other leg and moves back | After the hit he rises, he does not stay in the lunge |
| 46, 47 pink | Arm across the chest, elbow out | Both arms wrapped over the wound | A wound gets both hands |
| 47, 48 grey, 48-50 pink | Sword down at his side, pink lies flat | Changed, then in motion: "use the pose u did here" | **Mine went back in.** The sword stays down at his side while the other one falls |

Left alone: the start (25-31), 33-40 and 51.

### Third round: the crouch before the rush (2026-12-23)

| Moment | I did | Heaven did or said | Learn |
|---|---|---|---|
| Pink behind the walking grey | He stood there, chest flat to the camera, one arm out | "get rid of this pose idk what this is, I think will be better for a "getting up" animation then he rushes at him" | Nobody just stands and waits in the background. Give him his own small story |
| 794, the crouch | Right arm out to the side, left shin upright, the right foot crossed in behind the left one | Right hand on the floor, left foot further in front under his chest, left arm thrown back: a sprinter's start. "did the issue again on the leg" | **A back leg points straight back, never in under the other foot.** The other foot carries the weight |
| 23 and 24 | I read their hunched poses as standing | "That what I was trying to do at first" | When a fixed pose looks odd as a still, ask what action it belongs to |

The get-up is built out of Heaven's own fixed poses (king's enemy 6, 4, 5, then this crouch): both hands, one foot, up, eyes on the target, then the long back leg swings straight into the first step.

## Before I pose
0. Does this moment need aura? If so, does the character have it?
1. Theme and personality in one line.
2. **Start from a real pose, never from empty numbers.** Heaven on my first cutscene poses, which I had made up from words: "these poses are terrible". Pick one from Pose Board and Movement Cards, then change it for the moment. Nothing there fits? Use what you know: the library is help, not a cage ("always have some free room").
   Find two or three of Heaven's clips with the same kind of moment (`heaven_habits.py` prints the deepest folds by name; `anim-study-skills/SKILLS_STUDY.md` for skills; `anim-study-legs/STYLE_FROM_RIG_CLIPS.md` for idles and walks) and look at their poses.
3. Block each key pose as a different picture before any in-between.
4. **Every limb has a job.** Heaven, 2026-12-23: "take note of how they move all the limbs aswell, when making something that is very important". Before the filler, say for each hit what the chest, the head, the far arm and **both** legs do.

## Before I send
**Ask first: what would Heaven say?** "Looks like he's about to ___" (`Handbook/Rules/What Would Heaven Say.md`).
**First the guard and the onion** (Heaven's idea: "use an Onion Rig"): `python tools/anim/pose-board/gingerbread.py <film.json>` and `onion.py`: the white wire of the real pose has to fit on every limb. See Pose Board.
0. Has it got a hit? Tick the list in `OPEN_SOURCE_ANIMATIONS.md` (2026-12-23): my skills wait too much, swing too straight, and the head turns too little compared with Heaven's clips.
1. `python tools/anim/blender/heaven_habits.py <my moves or key poses.json>`: compare my rows with "Heaven, all clips". Anything outside the range needs a reason.
2. Shoulder gap about 0 on every frame.
3. Look at front **and side** pictures of every key pose. My worst mistakes only showed from the side.
4. Two neighbouring poses that look the same: change one or drop it.
5. Hands and arms do not pass through the head between poses.


Animating with a weapon? Read `WEAPON_ANIMATION.md` too.

## Timing and flow: never stop (2026-12-22)
Owner on a skill v2: "key poses are fine, but the timing is wrong". On v3/v4, where I snapped into each pose and stopped: "still everything does smooth together like my usual style" (not smooth). Then I measured 20 of their skills and cutscene clips (`tools/anim/blender/flow_check.py`, run it on every skill before sending):

| | Heaven (middle) | My v4 | My v5 |
|---|---|---|---|
| Whole body still | 1% of the time | 18% | 1% |
| Full stops per second | 0.4 | 2.8 | 0.6 |
| Hand speed on a slow moment | 0.05 studs a frame | 0.01 | 0.04 |

- **Do** let a pose be a place the body passes through: arrive, keep drifting about 30% of the way to the next pose, then speed up. **Don't** snap in, freeze, snap out.
- **Do** make the slow parts slow, not still: 0.03-0.1 studs a frame somewhere on the body.
- **Do** keep contrast: a long wind-up (about 24 frames), a 2-3 frame hit, then a slow drift.
- **Don't** use a fine shake for effort unless they ask for one (they did for the unit).
- Keep planted feet planted while everything above them flows.
- The animation decides, the effect follows: move the effect's start instead of squeezing the wind-up.

### Build skills like the idles (owner, 2026-12-22)
**Approved: a skill v6, built this way, got "It's good". Start every new skill from this method.**
On v5, whose numbers already matched: "everything should flow together like a human would. Like how we did for the idles, everything constantly in movement flowing together." So matching the still/stop numbers is needed but not enough. v5 filled each limb between key poses; the idles are one body.
- **Do** build a skill as layers, like `clips/kneel_flow.py`: hips first, chest on the hips, head and arms on the chest arriving 2-8 frames later, feet planted with the legs following the hips, breath and weight on top of everything.
- **Do** give each limb its own arrival frame. **Don't** make all limbs reach a key pose on the same frame.
- **Do** make getting up ONE move with no stop in the middle. Leave out a pose that makes him go up, down, up.
- A tense hold on the blow is fine: "its fine it still on the slam ... its like hes holding them down". Only the hold.
- `getup_study.py` prints how the owner's characters get up.

## Their key poses are help, not law (owner, 2026-12-22)
"if one of my key poses doesnt make sense u can change it, all im doing is to help u pose animator". So after I fill in between their poses, I check every one in motion and may change what breaks: a planted foot that is on a new spot in each pose, a limb inside the head, a gap. Change as little as possible, keep the idea of the pose, never touch their file, and tell them exactly what I changed. **2026-12-23, even clearer: "My poses are just references. If smth doesnt make sense, just revert it back. 9/10 imma tell u to also revert it back."** The steps are in [[Steps For Every Job]] (Checking key poses Heaven fixed). If they say a pose is right ("the way i had the left arm here is correct"), it stays.


## Buffs, casts and vanishes on the spot (studied 2026-12-22 for Vanish)
Measured on Heaven's saved clips by a subagent; I rechecked only the floor drop in the raw data. Small sample, a habit and not a law.
- **To vanish, Heaven drops the whole body under the floor in one frame**, hidden about 5 frames, back facing another way (her ultimate). Also reported in several units's ultimate and a unit's cutscene.
- **Length:** 0.67-3.0 s, middle 1.57 s. The release sits 40-71% in (6 of 8).
- **Face stays to the front while the chest winds away** (8 of 10).
- **Lean back around the release** (6 of 9). Hands are slower than in a cut: 0.5-1.6 studs a frame (7 of 7).
- **Ending:** chest turned off, head turned back 30 deg or more (6 of 8); one hand high, one low (5 of 9).

## Sinking into the floor and into bodies (2026-12-23)

> [!important] Heaven
> "for dead corpses notice how he's a little sinked into the ground, dont be scared to let some parts sink into the ground a bit." "same thing happens in other animations, like their moving"

Measured in Heaven's own clips (90) and in the fight files:

| What | How deep (studs) |
|---|---|
| Foot, idle or walking | .1 is normal, one in ten .2 |
| Foot, attacks and ults | .14 is normal, one in four deeper than .28, one in ten deeper than .44 |
| Slam on the back | up to .8 |
| Lying dead | about .5 (chest .48, head .4, arms .3 to .4, legs .2 to .4) |
| Fist or foot in a body, on the hit | about to the middle of that body |

- **Never lift a body** until nothing touches the floor any more: then he lies **on** it like a toy.
- My old limit was .12. New attacks: `scene_kit.Sink = .3`. The guard now stops a standing body only below .6 and a lying one below .9.
- Still wrong: limbs through his **own** chest or head, and a body walking through a body.

## Falling back (Heaven's a unit ult)

1. Straight back. No spin, no tumble.
2. Slams on his shoulders, **the legs are still up**.
3. Slides like that, fast first, then slower (about 40 frames in all).
4. Then the legs drop (20 frames) and he lies flat, half a stud in the floor.

## No unneeded movement (2026-12-23, Skill D)

> [!important] Heaven
> "I feel like theres to much unneeded movement"

| I did (v2) | Now (v3) |
|---|---|
| Stepped back to load, forward to open, out to lift | Feet stay. One small step on the hit |
| Looked up, down, up again | Head level, it only bows on the hit |
| Lurched forward to get up | Stands up straight where he is |
| 9 poses, 2.6 s, right foot travels 13 studs | 6 moments, 2.0 s, 4 studs |

- **Say the skill in 3 to 5 plain moves first** (arms crossed, hands up, hands down, arms crossed). What is not one of them goes out.
- "Never fully still" means breathing and a little drift, not more actions.
- Look in Heaven's own clips for one that already does the **whole** move. Here it was the unit's landing (ult 106 to 138).

## When the feet go into the floor (2026-12-23)

Heaven asked: "did u study the foot in the floor thing". 130 clips (Heaven's and the open-source ones), 32,311 feet that stand on the floor:

| Leg leans | Corner of the foot | Middle of the sole |
|---|---|---|
| 0 to 10 degrees | .07 in | **0** |
| 10 to 20 | .15 in | **0** |
| 20 to 35 | .25 in | **0** |
| 35 to 50 | .30 in | .1 above |
| more than 50 | .40 in | .2 above (up on the edge) |

- **The middle of the sole stands on the floor, the corner goes in.** The more the leg leans, the deeper. That is why wide, low and landing poses sink most.
- Just landed: .22 in, one in ten .53. Body low: .27. Standing tall: .06.
- **I did:** lifted the foot until its corner was nearly out (.12 at 30 degrees), so leaning feet hovered. **Now:** `scene_kit.Sole = True` and `scene_kit.Sink = .3` in every new clip.


Source: `knowledge/HOW_HEAVEN_ANIMATES.md`. Back to [[Animation Start Here]]
