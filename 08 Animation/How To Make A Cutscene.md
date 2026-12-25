---
tags: [animation]
---
# How To Make A Cutscene

> [!important] Heaven, 2026-12-23
> "Follow these steps when making a cutscene: The idea. The end-goal [will most likely end up either killing someone based on what ive showed u]. Storyboard. Main Poses, you pretty much usual things movies directors do, but without the whole lines, sfx"

This page adds to the animation pages, it does not replace them. Bodies still move the way [[How Heaven Animates]] and [[Make Everything Flow]] say. Here is what a **film** needs on top.

Where it comes from: nine cutscenes Heaven sent, measured frame by frame (Cutscene Breakdowns), plus film books and pages on the web. All numbers are 60 fps frames. The library helps, it is not a cage: a new idea is always allowed.

## The steps
| Step | What comes out of it | How |
|---|---|---|
| 1. **Idea** | One line: who, what do they want, what is cool about it | |
| 2. **End goal** | The last picture and how somebody dies | Decide it first, then every shot builds to it |
| 3. **Codex writes the scene** | 2 to 7 paragraphs, nothing left to guess | `tools/anim/director/` |
| 4. **Storyboard** | One small picture per shot: how close, from where, what moves, how long | Take the shots from the tables below |
| 5. **Main poses** | The strongest pose of every shot, seen through that shot's camera | Pose Board, then change it for the moment |
| 6. **Filler and camera** | One unbroken motion per fighter, the camera on top | Movement Cards, [[Beating Someone Up]] |
| 7. **Check** | The list at the bottom of this page | |
| 8. **Raw video** | Plain blocks, 60 fps, frame numbers. **Heaven decides** | `tools/anim/blender/raw_video.py` |
| 9. **Finish in Studio** | Place, light, effects, 60 fps video | [[Animation And VFX Together]] |

## What the loved ones have in common
1. **Quiet, loud, quiet.** Zenitsu's chest is nearly still in 79% of the film and fast in 10%. One blow takes 1 to 6 frames. The waiting before it takes 1 to 5 seconds.
2. **Near, then far.** They start close (a face, a hand on the sword) and end small, or the other way round. A size that jumps is felt as power.
3. **In a quiet moment one thing moves:** only the camera, only the stones, only the coat, only the blade.
4. **Something small first, the big thing later.** A thumb pushes the guard, then the cut.
5. **The hard part is hidden.** A rock covers the teleport, a fist covers the cut, a cut in the film covers the swing.
6. **The result comes late.** Tower tops slide 14 frames after the cut and burst after 59. The samurai's victim flies away after 144. Zenitsu's enemy falls 155 frames after the slash.
7. **The winner does not look.** He puts the sword away, and behind him the body falls.
8. **Sides stay.** One is always left, the other always right, until we see them swap.

## How close
How much of the picture's height a standing body fills.

| Picture | Size | Good for | Seen in |
|---|---|---|---|
| **Only a detail** (hand, guard, fist) | 200 to 400% | the second before the kill | Zenitsu 520, Katana Woman 420 |
| **Face, waist up** | 95 to 190% | the first shot, calm threat, power | Ichigo 33, Katana Woman 60 |
| **Whole body** | 45 to 60% | **every exchange of blows** | last moon 61 to 248, Samurai |
| **Small** | 15 to 40% | speed, a long run, a throw | Katana 32%, Ichigo 41% |
| **Tiny** | 5 to 15% | how huge something is, the very end | Mountain Splitter 320 |

- **Hits need whole bodies seen from the side**, or a little from behind the one who hits (last moon 111 to 248), and a camera that is nearly still. That is where almost all of them put their blows.
- **Low camera, looking up** = strong. From above = weak. On the floor = speed.
- **Lens:** 25 to 45 is calm and natural. 70 to 100 makes a run or a burst feel fast. Going from 60 to 45 slowly makes a waiting moment tight.

## The camera
- **It has a reason to move:** it follows, shows something new, or gets closer to a feeling. Otherwise it only drifts.
- **It starts 1 to 3 frames before the body** in a leap or a dash. In the killing blow, camera and blade start on the **same** frame.
- **It is slow at the moment of the hit** and fastest 6 to 7 frames later, after the one who flies (Katana Woman). The other way works too: it races round the two while they hang in the air, and brakes on the hit (last moon 333 to 353).
- **Follow a runner in steps** (Mountain Splitter): stand and let him pass, swing behind him so we see where he runs, run beside him, overtake him when he jumps and look back at his face.
- **One long take works too.** Katana Woman never cuts: ten parked pictures (15 to 43 frames) and nine quick moves (7 to 24 frames) between them.
- **A quick move hides behind something:** her sword trail, a body in front of the lens, a spin.
- **For a hit, stand beside the gap between the two bodies.** Never behind the near shoulder of the one who gets hit: his arm then covers the fist. The camera may glide there during the wind-up.
- **Show the floor before somebody lands on it.** Without the floor a landing looks like floating.
- **Show where the attacker comes from before he runs.** Low, behind his back, the other one small in the distance. Then the run.
- **Nothing important leaves the picture:** both bodies, the tip of the sword and the feet that take the step.
- **Somebody crashes and rolls? The camera already moves that way on the first frame** and opens a little (44 to 48 degrees), or he rolls out of the picture for a moment.
- **The camera for the kill is there early,** about 18 frames before the hit. Eyes need that long to find the two bodies.
- **The first time we see a fighter he is in a real pose** with his whole weapon in the picture. That picture tells us who he is.
- *(Heaven, 2026-12-23: "dont do slow mos" on hits. Only a quiet moment may be slow, like the sword in front of the moon.)* **Slow motion comes and goes softly:** about 6 frames in, 6 frames out. Cut short it looks like a stutter.

## Cuts
- **Cut inside a movement or right on the blow.** 19 of 21 cuts of raidenFreeStyle sit on the frame where a body turns.
- **Same person again? Turn the camera at least 30 degrees**, or it looks like a skip.
- **Almost the same angle twice? Don't cut.** Let the blow throw the camera back instead: one picture, and it feels stronger.
- **Bodies match over the cut:** same pose, same place, same side. The first picture after a cut shows where everybody is now.
- **Somebody flies? Stay with him and cut on the landing.** A cut in the middle of the flight looks like a skip.
- **What we don't see goes on.** Heaven: "the scenes should also make sense out of view". The other one really runs back, a thrown sword really is in the air until it lands.
- **Change to the other side of the two only on a movement** (the blade goes up, somebody steps), never while the blade still lies over a body.
- A shot under half a second shows one clear thing. Far shots stay longer than close ones.

## How long
| | 5 seconds | 10 seconds | 15 seconds |
|---|---|---|---|
| **Story** | one blow | one fight, one kill | the weaker one scores, then it turns |
| **Shots** | 2 to 4 | 4 to 8 (or one long take) | 6 to 11 |
| **Bursts of hits** | 1 | 2 or 3 | 3, the last one short |
| **Start** | 1.5 s wait | 1 to 2 s calm, close | 2 s, wide, we see the place |
| **Long quiet moment** | right before the blow | after two thirds | after the big hit, and before the kill |
| **End** | 2 s | 2 s | 2 to 3 s |

It feels rushed? **Make it longer.** Heaven: "never rush greatness, if u need to extend the time to make it feel right, always do so." The nine loved ones are 1.5 to 14.3 seconds long.

## The kill
Pick one. All of them are in the films, none shows blood.

| Kill | How | From |
|---|---|---|
| **The fist, then the truth** | 1 s only his fist, the picture starts to shake. Then camera, blade and head go on one frame and everything is 5 times smaller 14 frames later | Zenitsu 501 to 575 |
| **The guard clicks** | rush to the guard (7 frames), wait 17, the blade slides out, then far away and the cut in the last 3 frames | Katana Woman 404 to 439 |
| **The dash** | 30 quiet frames, he is past him in 3. The other one hangs in his pose. We look at the sword. White picture, black bodies. Then he flies | Samurai 79 to 257 |
| **The late cut** | the film cuts on the blow, we see only the end pose. Nothing for 14 frames. Then the big thing slides, then it bursts | Mountain Splitter 223 to 304 |
| **The long build** | 5 s with the sword overhead. The body is still, the coat flies up, the camera comes closer, sleeves hide the face, then 4 frames | Ichigo 373 to 735 |
| **Two bodies, one block** | the film cuts on the punch. Both shake as one block, then hold 49 frames, 13 black frames, he flies | counter 186 to 249 |

**The kill is ONE picture.** Everybody must get it in a blink:
1. A low, wide wind-up with the weapon far behind him.
2. The other one is open: he jumps or runs in with both arms up.
3. The blade lies at full length across the picture when it goes in. The free arm is out of the way.
4. Everybody must see the blade **in** him. *(Heaven's first film froze here for 12 frames and that was approved. New work: no freeze and no slow motion, the pose itself has to read.)*
5. The two bodies pass **next to** each other, not through each other.
6. The blade goes **up or down** across the picture. A level cut seen from the side is only a thin line.

**The body in the kill** (mine stood there like a post first):
- **Wind-up:** the chest turns about 45 degrees **against** the cut, the free arm lies across the chest, the weight is on the back leg. Low, but not sitting on the floor.
- **Order:** head first, then the chest, then the arm with the blade.
- **The cut:** the whole body goes with it. About 28 degrees forward, the shoulder with the sword in front, the free arm straight out behind him, his eyes on the other one.
- **After the freeze he stays in that lean** and only sinks a little. He does not stand up straight again until the other one has landed.
- **Out of the freeze the blade goes first:** 18, 17, 14, 10, 6, 4 degrees a frame. It is out of his chest after 1 frame, past his head after 5.
- **Then he is thrown, softly at first:** his chest turns 6 degrees a frame for 4 frames, he is at full speed after 5 or 6. All at once is a jerk. Too late, and he hangs on the blade like on a hook.
- **The blade leans out to the side** (about 35 degrees) and he flies past **behind** it.

**Try it alone first.** Make 12 versions of the frozen picture next to each other, through the film's own camera, and pick one. Then build the seconds around it.

**Then let it sink in:** the winner breathes, stands up slowly, flicks the blade clean, and **on that flick** the other one drops. He puts the sword in the ground **beside** himself (a blade in front of his own leg looks like it goes through it), and we see it from the side with the whole blade in the picture. The hand opens away from the sword first, then he walks off with even steps.

**The dead body gets its own try-out too.** Flat on his belly, seen from low, he is only three bricks. On his side, head on the stretched arm, one hand on the wound, legs apart: now it is a person. The hand slips off last.

**No hit freezes** (owner, 2026-12-23, later the same day: "dont do hit freezes"; this replaces "only on the final hit"). Before that Heaven said: "Hit freezes usually happens on the final hit, before or when it ends."

After it: the winner stays calm, the body falls late, the last picture stays for at least a second.

## Calm is not still
The calm one still **does** something small, and it means something. In Heaven's first film he waves the other one in, twice, with an open hand. That is also why the other one charges. Two seconds like a statue is not calm, it is empty.

## Hits that really hit (learned on the tiny fight, 2026-12-23)
1. **Pick the frozen picture of the last hit first.** Bodies apart, the face on the foot, everything leaning away from the kick. Then choose his poses before it so that they lead there.
2. **A hit throws him.** On the contact frame he has not reacted yet. Four or five frames later his head is 3 studs or more along the way of the blow, **while both feet are still planted**. The body whips over the feet, then comes the stagger step.
3. **He never moves back before the blow lands.** If he does, it looks like he dodges and the punch grazes.
4. **He is open before a belly punch:** both hands pulled back for his own next swing.
5. **A hook turns him.** From the calm one's left hand he turns to the camera, one foot swings back to catch him, then he turns to his enemy again, and then comes the kick.
6. **Which way does he face?** Write it down for every key pose. A full turn nobody asked for hides in still pictures.
7. **Both feet always in the picture.** The camera moves back before a foot is cut off.
8. **The hips of the two stay apart.** Pick a victim whose legs are far from the one who punches.
9. **At the end he brakes with his head down. When he stands still, it comes up.** That is the aura.
10. **A clip that was made for a camera cut** can have a twist inside one frame, a shake or a dead stop. In a shot without a cut spread the twist over 5 frames, blend over the shake, and let him keep leaning during the stop.

## Before I send it
- [ ] **The guard says yes** to every main pose, and finds no gingerbread and no cut-off foot in the whole film.
- [ ] Can somebody who does not know the story tell it back to me? For Claude: one fresh helper gets only the pictures, no story, and writes down what happens and which hits freeze. Only then a second, strict one looks for faults, with frame numbers.
- [ ] One picture people remember: which one?
- [ ] Every cut: last picture, first picture, and what everybody did in between.
- [ ] Every blow: seen from the side, nothing in front of it, it really touches.
- [ ] Nobody jumps to a new place. Nobody walks through anybody.
- [ ] Every surprise was planted: he looks up at the flying sword long before he catches it.
- [ ] Every shot shows the floor before a landing, and both bodies during a hit.
- [ ] No hit freezes (Heaven, 2026-12-23).
- [ ] No part jumps: `pops.py` finds every head, arm or leg that moves far more in one frame than before and after it.
- [ ] Every key picture still reads as a **small black shape** (`shapes.py`): who hits, with what, where. A closed lump gets one arm out of the body.
- [ ] In a kick wind-up the hips sit back over the **standing foot**. Hips in front of it = both legs look left behind.
- [ ] Every main pose next to a real one from Pose Board.
- [ ] In every quiet moment something still moves.
- [ ] Watched at normal speed from start to end, not only as single pictures.
- [ ] **Three fresh pairs of eyes** looked at it, each with one job: movement, story and camera, poses. They find what I no longer see. Then the worst things first.

## My mistakes so far (Heaven's first film)
| Raw video | What was wrong | What I do now |
|---|---|---|
| Poses before v1 | made up from words: "these poses are terrible" | start from a real pose |
| v1 | all 7 hits froze | only the last one |
| v1 | after the slow sword shot "it just suddenly teleported into the fight" | he runs back while we look at the other one, and we see him come |
| v1 | "didnt feel very fluid": the bodies nearly stopped 4 times a second | one motion per fighter, the end of one move is the wind-up of the next |
| before v2 (my own check) | nobody could see the killing cut: too quick, and an arm in front | low wide wind-up, arms up, blade across the picture, freeze when it is in |
| before v2 | the catch came out of nowhere | he glances up at the sky first |
| before v2 | he braked a full run in 2 frames, and stopped after every step of the last walk | even hips: the speed never drops under half |
| before v2 | the purple arm covered the uppercut | the camera glides between the two bodies |
| before v2 | after the kick he landed on his feet again, like the first time | he crashes, tumbles, and has to fight to get up |
| before v2 (three fresh pairs of eyes) | the swordsman came out of nowhere | a shot behind his back first, then the run |
| before v2 | the calm one stood like a statue | he looks up, shifts his weight, waves the other one in |
| before v2 | after a hit the head and arms jumped 60 to 100 degrees in one frame | thrown fast, then slower and slower over 9 frames |
| before v2 | the camera cut while he was still in the air | it stays with him and cuts on the splash |
| before v2 | folded over, his hands went through his own legs | "hand on the belly" is measured from his own chest, not from the room |
| before v2 | the dead body was three flat bricks | on his side, arm stretched out, legs apart |
| before v2 (second look) | he swung over the head, but nowhere near it: it looked like a mistake | the arm really passes over the ducked head, and his own swing carries him on |
| before v2 (second look) | he punched from one spot, with crossed legs | every blow gets its own step, the way a unit does it |
| before v2 (second look) | the kick was slow at the belly, and the other one got faster in the air | the foot is fastest at the belly, and he is fastest right after it |
| before v2 (second look) | in the flip his chest hung still in the air | the middle of the body flies on the arc, the hips go round it |
| before v2 (second look) | the winner stood like a post in the frozen picture | the whole body is in the cut, see "The body in the kill" |
| before v2 (second look) | after the uppercut the fist went back through his own head | it sinks in front of him |
| before v2 (second look) | the first time we saw the swordsman, half of his blade was outside the picture | low and wide, turned like a spring, the whole blade next to him, then he dives |
| before v2 (second look) | he rolled out of the picture after the kick | the camera follows the crash from the first frame |
| before v2 (second look) | a free arm flipped over in 3 frames | it gets its own way: down and round behind him, 10 degrees a frame |
| before v2 (four helpers) | his leap was skating: one foot slid along the floor | hips down, push, both feet in the air, land, and only then the swing |
| before v2 (four helpers) | after the killing cut he hung in the air without turning | he keeps rolling the same way, about 2 degrees a frame, arms and legs a little later |
| before v2 (four helpers) | the landing did not give, and the dead body was propped up on one side | the hips sink and come up again, and he rolls on over his shoulder onto his belly |
| before v2 (four helpers) | the sword stood crooked in the ground, in front of his own leg | one wheel, down beside him, straight up |
| before v2 (last two helpers) | after the freeze he hung on the blade for 13 frames | blade first, then he is thrown, and the blade leans out of his way |
| before v2 (last two helpers) | the last leap had no push, he was just in the air | one foot stands still for 4 frames, the hips sink and rise over it |
| before v2 (last two helpers) | a leg came through his belly in the duck and in the uppercut | in a deep crouch the knee stays back until that foot leaves the floor |
| before v2 (last two helpers) | the kicking leg went through his own chest | it hangs at the hip while it comes round |
| before v2 (last two helpers) | his hand was already up in the air and waited for the sword | it rises to meet it |
| before v2 (last two helpers) | the hurt arm stuck out of his belly like a stick | the forearm lies on top, across the belly |
| **v2, sent 2026-12-23** | "Huge improvement, but the posing is very bad": the sword block, the uppercut, all the punches, the kick, the crash and the catch. "Legs once again, It feels like im watching lego pieces fight but animation huge improvement" | whole real poses with their own legs, see [[How Heaven Animates]]. The guard checks every one |
| v2 | "You said the limbs matches but they really dont" | the onion view: the real pose as a white wire over mine |
| v2 | "i dont like this part, the old one had more aura when the guy got knocked back" (he tumbled into a lump) | the old one comes back: one long line in the air, he **lands on his feet**, slides at the low camera until he fills half the picture, head up. The calm one, small in the back, just puts his leg down |
| tiny fight, before sending | the guard caught a gingerbread: dazed, flat to the camera, both arms out | another real pose, seen from the side. The rule: [[Anti Gingerbread]] |
| tiny fight, before sending | he turned a full circle after the hook, so the kick hit the **back** of his head. No picture showed it | pointers out of face and chest, and the animator checks every blow by itself (`pointer.py`) |
| before v3 (own look) | he stood 11 studs further back after a camera cut, as if he had teleported | his start and the camera behind him moved back too. The animator stops now when anybody jumps over a cut (`cuts.py`) |
| before v3 (own look) | the uppercut landed, but he went up standing straight, like in a lift, and the camera pulled back in the same moment, so he hardly rose in the picture | a real launch out of a loved file: chest thrown back, both arms fly, the sword leaves his hand. The hips go up at once and then slower and slower. The camera waits 6 frames before it pulls back |
| before v3 (own look) | he already stood up straight before the uppercut touched him | he hangs bent over his own sword arm, face over the fist, until it lands |
| before v3 (guard) | the calm hold was a gingerbread for 40 frames, although every key pose was fine | look at a hold through the film's own camera. The best calm hold is Heaven's own idle (a unit): upright, the free arm just hangs |
| before v3 | the leap had a snap of 36 degrees in one frame | one real running step more, then the clip's own push-off foot (Heaven's a unit ultimate) |
| before v3 | while he was pulled in, his blade went through the calm one's chest | the sword arm swings 40 degrees to the outside, the blade passes on the far side. Check the blade against the holder's enemy on every frame |
| raw v4 (Heaven's fixed key poses) | a second blow was caught before it was swung: the catcher already pulled while the blade was still up | first the swing goes all the way into the hand, then he pulls. Whoever gets hit only gives way after the contact (4 frames later) |
| raw v4 | arms halfway between two fixed poses came off the shoulder by 1.7 studs | close the shoulders on every frame, not only on the key poses. The one exception is two fists on one grip |
| raw v5 (Heaven: "supposed to try to punch and miss") | the wind-up pose was held as if it were the punch; nothing was ever thrown | a miss needs four pictures: wind-up, the fist all the way through where the head was, his weight carried past, belly open. The other one ducks because of the punch, not before it |
| raw v5 (Heaven: "have grey hold the sword, the entire time") | the blade slipped and even came free | fix one spot of the blade in the fist (studs from the grip) and let the one who pulls hang on it with his body. Keep the hilt in sight, or he looks stabbed |

**Taking a film through fixed key poses:** `clips/first_film_4.py`, `warp()`. It spreads the difference between my frame and the key pose over time, and only changes it while that limb already moves. So the film keeps its flow, planted feet stay planted, and it still goes exactly through Heaven's poses. When a limb's old motion no longer fits (one hand becomes two), build that limb from the key poses alone.

For Claude: `tools/anim/director/direct.py` (Codex writes the scene), `tools/anim/blender/clips/scene_kit.py`, `first_film.py` and `tiny_fight.py` (how a film is built; `tiny_fight.py` is the newest way: whole real bodies, guard on), `tools/anim/pose-board/`: `stills.py` (pictures through the film's camera), `shapes.py` (the same as plain black shapes), `cuts.py` (does anybody jump over a cut), `touch.py`, `flow.py`, `compare_me.py`, `film_board.py` (a picture sheet out of any film), `pops.py` (one-frame jumps), `legs.py` (gaps and legs inside the body). In `scene_kit.py`, `even()` evens out a thrown head or arm, and `heal()` closes a seam between two pieces of motion. Then `tools/anim/blender/raw_video.py`, and after Heaven's yes `tools/anim/studio-film/`. In Studio's Edit mode the camera must be set on every drawn frame (`RunService.PreRender`, `film.luau` does it), or Studio turns it back. A cutscene that goes **into the game** uses our own kit: `tools/CutsceneKit/README.md` and `tools/blender/README.md`. The web sources: `knowledge/cutscene-study/research-directing.md`, `research-hits.md`.


Source: `knowledge/HOW_TO_MAKE_A_CUTSCENE.md`. Back to [[Animation Start Here]]
