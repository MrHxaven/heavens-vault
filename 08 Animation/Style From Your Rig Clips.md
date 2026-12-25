---
tags: [animation]
---
# The owner's style, from the "+50 bunch of random animations" rig (2026-12-22)

53 clips in the file, 42 saved as `rig-clips/NN-name.tsv` (reader: `tools/anim/blender/clips_from_rbxm.js`; picture sheets and
measurements: `tools/anim/blender/clip_sheet.py`). Watched as 8 still moments per clip plus speed per frame, not as video.

**Left out:** the M1s (owner: "except for the m1s inside it"). By name I skipped Punch, Double Punch, DoublePunchGround,
InitialBarrage, BarrageHit1/2, SwipeClaw, BigSword, bigswordedit, RemoveTheLegsInMoon. That list is my guess. Clip 1 "Empty" has no motion.
**No legs** in some clips = the owner was "just lazy on those", not a style choice. Always animate the legs.

## Weapon clips (owner: "some animations were for weapons")
Learn body, legs and timing from these, **never bare-hand arm poses**: the hands follow the weapon.
Sorted by weapon joints in the file, a guess until the owner says otherwise:
- Hilt / Hilt2 (sword or two): 02, 11 WeirdUptilt, 09 Walljump, 44 KeyframeSequence, 52 Otherfallbradok, 53 Gokui
- Katana joint: 35 flipbac, 40 IdleSpear
- Tail joints (whip-like weapon): 10 SwordWhip, 17 RunningGS, 25 Fishing1, 26 Fishing2
- Hand joint moves: 04, 05 WhirlWind, 27 LightningArrow (bow), 36 blk, 51 AirAtk
Bare-hand actions, good for fists: 07 Uppercut, 28 BAMBIstomp, 29 + 30 CounterFlipFist, 38 fireballthrow, 50 castmagic.
"TorsoSheathe" alone proves nothing: sitting and eating have it too.

## Timing of the bare-hand actions (60 fps, worst block corner, studs per frame)
| clip | wind-up | the hit | after |
|---|---|---|---|
| Uppercut | 20 frames at 0.1-0.5 | 3.0, 5.1, 3.3 | 1.3, 1.0, 0.7, 0.5, then about 0.2 for 45 frames |
| castmagic | 22 frames at 0.1-0.4 | 1.3, 2.1, 1.0 | 0.1 and less |
| fireballthrow | 60 frames at up to 0.4 | 1.2, 2.8, 3.2, 1.9 | 0.7, 0.6, 0.5, fading |
| BAMBIstomp | wind-up peaks at 0.8, then nearly still | 1.7, 2.8, 2.3 | 0.4, then a second smaller stomp |

- **Slow coil, 3-4 frame hit, long fade.** The pose never freezes: it keeps drifting at 0.1-0.3.
- **The torso does the hitting.** Uppercut turns from -130 to +93 through the hit and drifts on to +128; fireball covers -90..+56.
- The head stays nearer the target than the chest: chest +93, eyes +22; chest -113, eyes -78.
- Body sinks for the coil (2.5) and moves with the hit (uppercut rises to 3.5). Feet wide, up to 2.9 apart.
- Idles: 3 s loops, under 0.03 per frame, body height changes 0.01-0.08.

## Second file: "more animations" (2026-12-22), the GoodAnimations rigs
29 clips, 25 saved in `good-animations/`. No weapon joints in the file. Its four M1s ("new m1s tuff", M1 1-4) are not opened from this
file: the owner had said to leave the M1s out of the first rig, and was asked whether that covers these too.
- **Lengths:** dashes and vaults 0.42 s, hit reactions, blocks and wall jumps 0.33 s, walks 1.0 s, runs 0.67 s, wall run 0.5 s.
- **Reactions have no wind-up.** Fastest at 10-15% of the clip, then the rest settles. Dashes too (4-16%). Only attacks coil first.
- **Dashes:** body drops to 1.9-2.6, side dashes turn the torso 68 degrees, the back dash leans from +30 to -45.
- **Runs:** "Best" leans 74-81, Run 3 leans 50. Walk forward leans 12, walk back -5 to -3.
- **Left / right versions are mirrors** (same numbers): make one, mirror it.
- **Block:** forearms crossed in front of the face, legs still. The guard sits close to the body.
- "Best" has uneven keys (30 fps and gaps), so read its time column, not the row number.

## Theme and personality (owner rule, 2026-12-22)

"Every animation should have a theme, and a personality to it. Always remember that." Decide both before the first key (from `lore/units.md` for a unit, otherwise ask), write them at the top of the clip file, and show them in the stance, the timing, the head and the free hand.

M1s 1-4 and the combo (`clips/m1_set.py`, 2026-12-22): jab, left straight, right hook, left uppercut, one shared guard. Built BEFORE this rule: a plain boxer, no personality yet. Waiting for the verdict.

a unit (a unit) floating idle v1, 2026-12-22 (`clips/a-unit.py`, `a-unit.blend`): celestial theme, distant stargazer; hand open to the stars, once a loop a star whispers and hand + head drift together. 5 s loop, 0.36 studs over the floor at its lowest. Waiting for the verdict; not in the game.

that idle v2 (2026-12-22): owner on v1: silly, no star feel. Star = one strong silhouette held (hand on hip, long straight arm in ONE line, high bare knee), then one big moment (twirl, pose, look, hair sweep). Arms look broken when elbow offset and forearm direction do not agree.

## Unit idles must look STRAIGHT, arms close (owner rule, 2026-12-22)
Owner on that idle v2: "idea is really good. Always remember to make the idle look straight ... the arms is way too far, compared to my usual idles of all my units." Then: "for the spin, the exaggeration is good, but for the unit is still it should be a bit closer."
Measured in the 25 unit idles in `ingame/` (averages over each loop): the outer edge of an arm is **1.1 studs past the torso side** (middle; most units 0.75-1.4). Casters (several units): body turn 0, side tilt 0, lean about 4 forward, head a little down (3-9 degrees).
So: still poses square to the front, arms at 0.9-1.2, chin slightly down. Big, wide arms and lean only inside a fast move, and settle back at once. Dense keys are hard for the owner to edit: use few keys and named markers.

## What the owner changed in my first pose (that idle v2, 2026-12-22)
They kept my angles (right arm, both legs and the body unchanged) and **plugged the limbs back into the body**. Offsets of the block's top from its joint, in body space:
| Block | mine | owner |
|---|---|---|
| Right arm (hand on hip) | 0.34, -0.16, -0.54 | 0.21, -0.08, -0.24 |
| Left arm (at the side) | -0.02, -0.16, -0.78 | 0.21, -0.08, +0.06 |
| Standing leg | -0.04, 0.12, -0.46 | 0.03, 0.18, +0.05 |
| Raised leg | 0.02, 0.88, 0.30 | same |
Head: straight on the neck, no side tip, chin a little down (mine was tipped 5 and up 8). Body kept its 20 degree turn and 8 degree tilt, so "straight" was mostly the head and the gaps.
Rule: in a pose the arm tops stay within about 0.33 of the shoulder and the standing leg touches the hip. No gap between limb and body; my "imaginary elbow / thigh" offsets of 0.5-0.8 were too big for a still pose.

### Round 2: what the owner changed in my other key poses (same day, `(a file on Heaven's computer)`)
Kept as they were: wind up, hair, all bodies and heads. Changed:
- **Spin:** legs crossed and tucked up (tops +0.25 / +0.15 into the hips, directions 0.41 and 0.29 inward), toes meeting in one point. A twirl has crossed legs, not parallel ones.
- **Land big:** the flung right arm pulled in by 0.7 (top 0.51 inside the shoulder) and angled 16 degrees down; the raised left arm 0.2 higher. Even a "big" arm reaches only about 2 studs past the torso, never 2.9.
- **Star pose:** the bare thigh 0.6 higher (top +0.63) and crossing further in front (0.45 inward). A held star pose wants a clearly high knee.
Filler: `clips/a-unit.py` hits every owner pose exactly; holds breathe, body leads, arms follow.

### Filler must flow (owner on v4: "what happened to all its smoothness?")
Measured with `tools/anim/blender/smooth_check.py`: v2 (liked) stood still 0-2% of the loop, v4 10-22%: it eased to a full stop at every pose. v5: 0-4%, change of snap at or under v2 in every part.
How: the sway (4 slow bobs, limbs late) runs all the time, also in the poses; the path between poses is the calmest curve through them (`smooth()` in `clips/a-unit.py`), not ease-in/ease-out per pose. The owner's poses are references: near is enough. Animate and fill on ClaudeR6 (`moves_to_claude_rig.py`), and render from the rig.
Trap: check the frame where the loop restarts; a 0.026 miss there was a visible pop in every part.

### Hold the big pose (owner on v5, 2026-12-22)
"it quickly goes into its next pose as if she doesnt know what to do, make her hold this pose" (the landing after the spin). v5 left it after 5 frames, and the next pose moved the hip hand AND the knee a little: that reads as fidgeting.
Rule: after a big move, land in ONE pose and hold it about 1.5 s (still floating, never frozen). Then change one thing on purpose (v6: only the knee rises, the hand stays on the hip). Two similar poses close together look unsure.
Owner on v6: "hold the second pose for longer, and the first pose a lot longer". v7: first pose 8.2 s, landing 3.2 s, loop 16.5 s. An idle is mostly its rest pose; the special moment comes rarely, and its big pose is held about 3 s.
Trap: check how long a pose is really held (hands and feet within 0.3 stud), not only the loop length; v7's first try drifted out of the pose and through the floor.
Owner on v7: "hold it from 9, to 11 longer. the transition from 12 to 15 can be better now." v8: landing held 5.5 s. The old way back was three small moves with a dead stop between them (knee up, stop, hair, home), and the arm swung wide.
Rule: hold long, then leave in ONE move: gather first (sink, chin dips), the knee and body unwind together, the hand passes the hair while the body keeps turning, arm comes down close in front, the leg and arm settle last. Never stop on an in-between pose.
Owner on v8: "the end feels a little slow for going into a resting pose". v9: the part after the hair pose runs at 0.6 of its time. Rule: the way INTO the rest pose is brisk with a soft landing; keep slowness for the holds, not for the travel.
Owner during v9: "remember ur trying to go for a semi-realistic feel". So quick arrivals get weight: body sinks 0.2 stud and rebounds, small nod, arm swings about 10 degrees past rest and drifts back over half a second, legs a little less.
Owner on v9: "Its perfect". a-unit.py v9 is the approved example of an idle.

## Idle recipe (from a unit v1-v9, approved 2026-12-22: "Its perfect")
1. Theme and personality first; the special moment shows who they are.
2. Mostly the rest pose: about 8 s of a 17 s loop. Straight body, arms close (outer edge ~1.1 studs past the torso), always breathing or floating, never a dead stop.
3. One special moment per loop. Big moves may exaggerate; the still parts may not.
4. Land it in ONE clear pose and hold it 5-6 s. No second, similar pose right after.
5. Leave in ONE move: gather (sink, chin dips), body and limbs unwind together, no stop on the way.
6. Into the rest pose briskly (~0.6 s), then semi-realistic weight: body sinks ~0.2 and rebounds, small nod, arm swings ~10 degrees past and drifts back, legs a little less.
7. Parts arrive one after another: head, body, legs, arms.
8. Animate on ClaudeR6; the owner's key poses are references. Numbers to check: smooth_check.py, hold lengths (within 0.3 stud), arm reach, floor, loop seam.

## What the owner changed on a unit's key poses (2026-12-22, poses 4-7 of 8)
- **Arms gathered in, not opened out.** Left arm lies ACROSS her in all four (points to her other side, 0.7-0.85 sideways and forward); mine pointed out or up. A calm character stays closed.
- Seat: no hand on the hat. Left arm across the lap, right hand on the staff a little out, **right leg crosses over the left** (points 0.76 across), both shins hanging lower than mine. Relaxed beats posed.
- Hop: both arms tucked in low / in front, legs together and swinging forward, not one leg kicked straight out.
- Slip off: right arm reaches toward the staff (0.92 out), left stays across, legs straight down. The arm has a reason.
- Gather: looks at the staff over there, one leg bent back.
- Limb tops shift up to 0.6 stud from the joint for the pose, they are not locked to it. Rest, "oh?", letting go and the catch were left as I made them.
- Tool lesson: their arm blocks can be rolled 90/180 on their own axis between poses; unroll before filling in, or the arm spins.

## How the owner poses R6 creatively (owner, 2026-12-22: "take note of the personality of the idle, and the way I pose some things, cuz r6 take a bit of creativity to get the correct idle pose")
Measured in their a unit poses; the reasons are my reading. Joint places for comparison: arm top (1.5, 0, 4), leg top (0.5, 0, 2).
| Trick | Their numbers | What it fakes |
|---|---|---|
| Slide the leg UP into the body | hop left leg top at z 2.67, seat left 2.55, hop right 2.39 | a bent knee: only the shin is left showing |
| Slide the leg forward or back off the hip | gather right leg top 0.86 forward while it points back; seat left 0.42 forward | a thigh that goes forward, then a shin that goes back |
| Pull the shoulder INTO the chest | right arm top x 0.79 (gather), 0.99 (slip off) instead of 1.5 | an upper arm held against the body, forearm reaching out |
| Push the shoulder out and forward, then point the arm back across | left arm top x -1.94, y 0.44, way (0.70, 0.70, -0.15) | a bent elbow: the forearm lies across her front |
| Drop the shoulder | seat left arm top z 3.28, 3.39 at slip off | a relaxed arm resting in the lap |
So: think of the block as the forearm or shin, put IT where it belongs, and let the hidden end go inside or off the body. Do not start from the joint and only rotate.
**Personality in the pose (a unit = the moon: calm, quiet, sometimes wild):** the wild idea is in WHAT she does (rides her own staff); HOW she does it stays closed and unhurried: arms wrapped in, head tipped, legs crossed low, no showing off. a unit is the opposite (supermodel): open arms, hand behind the head, high knee. Decide open or closed first, from who they are.

## What the owner changed on a unit's key poses (2026-12-22: "I made it more playful, and fixed up the posing")
- **Playful = asymmetry and switching sides.** The last look is not "the same, more"; she flips and looks the OTHER way, body and head turned. Mine only leaned further.
- **Hand goes HIGH.** Lookout hand over the hat (forearm top at z 5.2, over a full stud above the shoulder), then across the brow. Mine stayed at the cheek.
- **Free foot tucked up behind** (shin points back, -0.68, leg top slid up into the body 2.67), not swung out to the side.
- **Little steps under a heavy lift**: one foot, then the other, scampering sideways while the arms haul.
- Transition rule from "pretty bad transition": a heavy thing never stops at the top and starts again. Check with a speed table (tools: speed of the blade per 6 frames): it should rise once and fall once. Feet that are down stay put; lift them to move them.
- Owner picked a unit's REALISTIC version (failed pull, legs lift, out of breath, falling blade, buckling knees) over the playful v2, but viewers missed the little hop. So: realistic weight AND one or two small charming beats; realism must not remove the personality.

## a unit (2026-12-22)
- Owner on v1 (one hand behind his back, one at his belt): "its a good idle, I just dont like the pose". A stiff formal pose is not enough; the resting pose itself must have attitude. Picked: arms crossed as the default, fists on hips for a laugh.
- What worked: a sheet of 4 numbered poses, each with a one-line idea, before animating. Do this when the pose is the open question.
- Laugh recipe: hold it in (small shoulder jumps), big breath, burst, HAs every 15 frames (belly squeezes first, elbows 1.5 frames later, head 2.5), a breath, a second harder round.
- **Approved ("This is perfect"), and what the owner loved most was the crown nearly falling off and him fixing it.** So: a proud unit gets one small human slip, and he fixes it.

## Unit A idle (approved 2026-12-22, (a file on Heaven's computer))
- The unit already had an idle the owner likes: play it untouched and add one moment on top. Don't replace the pose unless they say "remake".
- Personality follows the job: an assassin is quiet and still (only the head turns, blade raised before the mask, a long hold). The big friendly wave was wrong for her. The evo version of a unit can be the open one.
- Two weapons: one mirrored hold for both hands. Check it close up from the front: handle, guard and end ring must show, nothing buried in the hand block or cutting through her own arm.
- When the body rises out of a crouch, look at the hips from the front: a leg the arm was hiding can stick out. Step that foot in under the hip, and back out at the end.

## Learned from a unit's key poses (owner's edit, 2026-12-22)

- After a casual throw the arm follows through and drops straight away. The owner tried holding it back there for half a second, then took it out: "what u did was better".
- After a toss the hand stays up while the thing is in the air.
- A resting arm's shoulder end is level with the shoulder, not above it.
- An arm that has no job keeps one pose; don't let it drift between poses.
- Keyed poses are exact: the filler has to go right through them.

## No shoulder gaps (owner, 2026-12-22, on the skill key poses, with a picture of the shoulder joint)

- "do NOT put gaps here looks unrealistic": the arm's top always touches the torso's side at the shoulder, in every frame, big swings too.
- My skill v1 had up to 0.23 studs of air (king "Stands tall", right arm), 0.10 even in the enemy's plain standing pose. Hands too far out to the side pull the arm off: bring the elbow end to x 1.5 or less, let it overlap the torso a little.
- Check: `shoulder_gap()` in tools/anim/blender/clips/standing.py, about 0 on every frame before anything is sent.


Source: `knowledge/anim-study-legs/STYLE_FROM_RIG_CLIPS.md`. Back to [[Animation Start Here]]
