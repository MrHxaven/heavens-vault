# What To Do When ____

> [!important] Heaven, 2026-12-23
> "haah ! the victim is supposed to be punching? New thing to do, 'what to do when ____'"

Remake 6 of the slam: my punch had good arcs and nobody could see it was a punch. So before posing, look up what he **does** here, and make every line true.

> [!important] The single frame test (Heaven, 2026-12-23)
> "ooo new thing, single frame. Every frame should let u know whats going to happen. Do u think a random person is gonna think he is gonna punch him"

Take **any one frame**, alone, with no title. Somebody who doesn't know the story must be able to say what is about to happen. If they can't, the pose is wrong, whatever the numbers say.

## What to do when he PUNCHES
> Heaven, 2026-12-23: "Punches should always be straight, and feel like a punch."

| | Do | Don't |
|---|---|---|
| **Before** | Like a boxer: fist low at his ribs, **the elbow bent behind it**. The other forearm up, fist at chin height. Arms close to the body, chest turned away, face on the target | **Arms wide open: "looks like he' about to give him a hug"**. Arm trailing behind him (he looks like he runs) |
| **The punch** | **One straight line** from the ribs to where the head is, the arm **level** (Heaven fixed mine twice: it pointed up) and stretched far out. The chest stays up and turns. **The other hand stays at the chin**. In the last, biggest punch it swings down **past his front**, out of the way. Never through the chest and out of his back (Heaven: "the arm like fully rotated backwards?") | A round swing, an arm that points up, the other arm thrown back, the whole body falling on him (a tackle) |
| **Big one coming** | The other arm goes **across his chest** first: coiled up (Heaven's fix) | Both arms open |
| **After** | The weight carries him on into a **long lunge**: the front foot steps out, its shin upright, the back leg stays far behind (Heaven's fix) | Stops dead, or the back leg swings through and he stands up |
| **Seen from the camera** | The fist is never behind a body | Fist hidden at the moment it matters |

### A punch wind-up is not a sprint start (Heaven, 2026-12-24)
> "looks like hes about to run" (The Tap, pink v5)

| Looks like running (mine) | Looks like a punch |
|---|---|
| Chest leans 36 degrees forward | Chest nearly upright, **turned away** from the target |
| The whole arm trails back, fist far behind him | **The elbow** goes behind him, the fist is in front of the elbow, at his ribs or head |
| The other arm hangs low in front | The other forearm stands **up**, fist at chin height |
| One leg stretched far behind | Feet closer, the back leg pushes |

- **Normal or huge?** (Heaven on v6: "if a normal punch was ur goal then yes") Elbow behind, guard up, weight in the middle = a **normal** punch; `the-tap/pose-1-pink-v6` is a good one. A **huge** one needs more. **Not by sitting back** (v7, Heaven: "Pink looks like hes about to fall back", crossed out): his weight was 68% of the way to the back foot and the front leg slid out in front. v8 ("Now he looks prepared to fight"): weight over the front leg, about 20 to 30% of the way, front shin close to upright, chest wound away, elbow behind, fist cocked.
- **The punching arm decides if it is a stance or a punch** (Heaven on v8: "focus on the left arm, to looks hes about to prepare a punch"). In a stance the fist points down or at the camera. For a punch the forearm lies nearly level, elbow behind him and lower than the fist, **fist by the jaw, aimed at the other one**. Pull the whole arm further back and he runs again. Turn the fist end a little to the camera so you can see which end is the hand. **Approved by Heaven (v9): "Now it looks hes about to throw a mean punch".** Copy the idea from `the-tap/pose-1-pink-v9`.
- Say the size of the hit **before** posing, and check that the picture shows that size.
- Before showing, ask: **run, jump, throw or punch?** If more than one fits, pose it again.
- The best example is Heaven's 8 out of 8: `shoulder-slam-remake-8`, frames 0 to 10, the pink one.

### The legs IN the punch: he stands, he does not run (Heaven, 2026-12-24)
> "exaggeration was good. The legs are the problem, looks like he's mid run" (The Tap, pose 2, pink v2)

| Mid run (mine) | Standing in the punch (v4, **approved**) |
|---|---|
| Front foot reaches ahead of the knee, shin slants | Front shin nearly straight up, foot under the knee, under his chest |
| Back leg flies out behind, about 55 degrees | Back shin about 40 degrees, on the ball of the foot, pushing |
| Both legs swing like scissors from one spot | Feet apart sideways too, back toes turned out |

- Heaven on v4: "Perfect use of exaggeration. Arm detached from body but still looks good, and the left leg a bit away yet the character stands. great job". So in a strong, stretched pose a **small** distance is fine as long as he stands. Copy the idea from `the-tap/pose-2-pink-v4`. It is no free pass: visible gaps in calm poses stay wrong.
- Look from the **front** as well: a leg that only touches the body with a corner looks like a peg (Lego), even when the guard says it is fine.

## What to do with THE HAND THAT DOESN'T PUNCH (Heaven, 2026-12-24)
> [!important] Heaven
> "I noticed you always move the arm out a lot, and keep it in a straight line coming out the torso."

Studied in 24 punches of the two minute fight, five of them built again:



- **The arm is bent.** The elbow stays beside the ribs, and the forearm goes **forward out of the chest**. When his chest turns to us, we look at the front of his fist.
- **The fist sits in front of** the ribs, the belly or the chin. Often a bit across to the middle.
- It is one of four things: a guard at the chin, low in front of the belly, a block in front of the face, or hanging down bent behind the hip.
- **Never** a straight line out of the shoulder to the side or to the back.
- It goes with the chest: the chest turns, the free arm comes along.
- **How I build it:** place the **elbow** first, then the way of the forearm (`elbow` in `clips/the_tap.py`). I used to aim the fist, and then the elbow ended up anywhere.

### An arm never goes through the body
> "the arm shouldve never do this" (Heaven, The Tap pose 3: grey's arm went into his chest and came out of the side)

- The top of an arm may sit **in** the shoulder. Nothing may come out again on another side.
- Crossed arms lie **in front of** the chest, one above the other.
- Check: `python tools/anim/pose-board/arm_through.py film.json` (only 8 of 1,744 of Heaven's own poses do it). `show.py` refuses the film.

## What to do about CLIPPING (Heaven, 2026-12-24)
> "clipping the body clipping into each other is fine, but this, no. clips where it looks like a spike coming out 100% no"

- **Fine:** blocks that sit inside each other.
- **Never:** a corner or thin edge that pokes out on the surface of another block like a **spike** (their pictures: the chest's shoulder corner through her arm, the arm's edge through her chest).
- Move or turn the arm a little until the corner is fully in or fully out. Look at shoulders first, from the film camera and from the other sides.
- **Often the answer: move the arm back, behind the torso** (Heaven, 69.5 s: "just move the arm back behind the torso, it sokay to do that sometimes"). When the chest cuts off part of an arm in a picture, that arm is behind it.
- Heaven will add more notes on this later.

## What to do about EXAGGERATION (every big hit)
> Heaven, 2026-12-23, about Leap and uppercut v1: "lack a bit of exaggeration this time"

| Do | Don't |
|---|---|
| **A huge wind-up:** he folds down over his front leg, the fist goes 1.5 studs **behind** him, the other arm crosses his body (Heaven's fix) | Bend a little and keep the fist at the hip (mine: .2 in front) |
| The fist **travels a long way**: behind him, low past the front, then up | Straight from the hip to the chin |
| **After the hit he goes on:** turns through, the fist passes over his own head, both feet may leave the floor | Stop where the hit was |
| The one who is hit flies **higher and bends further** than feels right | A polite arc |
| Big = **further**, not faster and not more moves. The pace stays | Add more movement to make it look strong |

## What to do about AURA and COPYING A POSE (Heaven, 2026-12-24)
> "I guess this a good time to learn some exageration & aura. cuz none of your poses match at all" ... "think ik might help is maybe drawing the boxes"

> [!important] Heaven, 2026-12-26: "these are veyr important"
> Exaggeration: "exaggeration pretty much a little too much to improve the pose"
> Aura: "aura" pretty much how cool smth looks and how well it fits into an animations there's tons of ways to make smth like cool

So: pose it right, then push it a little too much. And ask twice: is it cool, and does it fit here? Everything below is only what I measured in one video, one way of many.

**To copy or study a pose, draw the boxes on the picture first**, all 12 edges of every block, also behind other blocks. Then pose. By eye alone nothing matched.
- **Which end is the hand:** the white end. A white square = the fist points at us, so the orange D of the template has to show there. On the first try 5 arms ran the wrong way in depth although their outline fitted.
- **Where the foot points:** look for the toe cap.
- Tools: `trace_boxes.py` (corners in, 3D pose out), Heaven's R6 template on all my rigs (T in the viewer).

**Check the pixel colours (Heaven, 2026-12-24: "wrong color in the box", "1:1 tip, pixel color checking").** After drawing the boxes, look at what is INSIDE every side of a box:
- Background inside a side = that side is not there. The arm points at us and only the hand shows.
- Cut the fighter out by colour and let the boxes fill that shape, and nothing outside it. Look at the cut-out first: grey jeans on a grey floor get "eaten up".
- The hand end has its own shade. All four of its corners showing = the hand looks at us.
- A body at the edge of the picture is seen from the side: 7 studs off the middle is about 20 degrees.
- A block looks the same after a quarter turn: choose the turn that goes with the chest.
- **Measure the fps of the motion, not of the file:** count which pictures change. The two minute fight is a 60 fps file that moves at 20.
- Example: `art/cutscenes/five-seconds-copy/README.md`

**After copying, ask: "does it make sense to stand like this?"** (Heaven: "Probably not then fix it normally". "some smart guessing might be needed. Like for the legs")
- A picture does not show depth. If the outline fits but the stand is odd, the normal stand wins: legs under the body, both soles flat on the same floor.
- An arm comes off the shoulder, not out of the chest.
- Check which leg is which (at 114.7 I had swapped them).

**What six moments of the two minute fight showed (measured, my own reading of it, one video):**

| | The video | My Tap v2 |
|---|---|---|
| The calm one | straight, 0 to 5 degrees, hips 1.8 to 2.0 | always half bent, 8 to 30 degrees |
| Arms of the calm one | hang, or one arm does the job | always busy |
| The other one | crooked: leans 11 to 40 degrees, or folds up | just as bent as the calm one |
| Chest | to the viewer (.55 to 1.0) | often sideways, or his back |
| Face | to the viewer (by eye, from the hair) | side view in 9 of 12 |
| Big hit | leans 40 degrees, feet 3.5 apart, hips still at 2.0 | sinks to 1.6 to 1.7 |

- **"Chest to the viewer" is NOT a rule for everybody** (The Tap v3, "all these poses suck", "gingerbread"). I turned both chests flat to the camera: grey became a doll, pink became an X. Half turned is the normal one.
- **A big wind-up for a slam, a leap or an overhead blow, NOT for a straight punch** (there it "looks like hes about to run"; see the punch table) (seen in a-unit, a-unit, jump): one slanted line from the back foot over the chest to the head, the hitting arm goes back along that same line, the other arm folds in low in front of the chest, the front leg stands upright under the head.
- **Calm is not the same as nothing.** Heaven about grey in The Tap: "1 is just standing there". A calm one still does something that shows what he thinks of the other: checks his nails, looks away, one hand behind his back, weight on one leg. Arms that only hang say nothing.
- **Aura is the difference between the two.** One straight and still, one crooked and trying hard. Never both half bent.
- Best example: 114.7 s. He puts his whole body in, she stops him with one arm and the other one hangs.
- Picture: `knowledge/img/aura-study-video-next-to-mine.jpg`

## What to do about the PACE (every move)
> Heaven, 2026-12-23: "it was moving too much too fast, in a decent pace animation"

| Do | Don't |
|---|---|
| **One limb, one way:** between two hits a limb drifts one way, or stays | Back, forward and back again within a few frames |
| Everything at **the same pace**: only the punch or the kick itself is fast | One arm that whips while the rest moves calmly (mine: 7.1 studs in 6 frames, the rest 0.3 to 4) |
| Two key poses close together (3 frames) are **almost the same** for the limbs that do nothing | A big change in every limb, only because it is a new key pose |
| An arm turns **smoothly through** its key poses, in one even speed (Heaven: "the arm should be rotating smoothly, rn it looks its jerking") | Speeding up and braking at every key pose |
| Run `snaps.py`: "jerks" and "flailing" say never, or only the punch itself | Send it with "check if it looks like flailing to you" |

## What to do when an ARM BENDS (every move)
| Do | Don't |
|---|---|
| Picture the upper arm that is not there: shoulder, elbow, fist. The fist goes **the way the elbow points, or folds up towards the face** | An arm turned **backwards**: elbow in front of the chest, fist out of his back |
| An arm that is not busy: guard at the chin, or down past his front | An arm **through** the chest, even when the camera hardly shows it |
| Look at the pose from the **front and the side** too (keys 1 and 3) | Trust the film camera alone |
| Run `snaps.py`, also on a pose somebody else fixed quickly | Copy a pose without checking that an arm can do it |

## What to do when he PUNCHES THE BELLY
- Before: he is low, the fist hangs at his hip, **the elbow high behind him** (Heaven's fix).
- The fist comes **up from below** into the belly, about 30 degrees, elbow low. It digs in.

## What to do when he MISSES
- The fist goes straight through **the place where the head just was**.
- **A stumble is never one pose that slides along** (Heaven: "pink looks frozen in 4"). Every step is another picture: the fist pulls, nearly on his face, arms windmill, brakes and sways back. About 12 frames a step.
- **He stumbles after it? The fist stays out in front and drags him along**, the other elbow is still back. Not one arm swinging low and the other up behind: "Looks like he's about to go bowling, and gave up on the punch completely" (Heaven, The Tap pose 4).
- The other one is **already down** when the fist comes, and stays down until it is past.
- His own swing carries him on, he stumbles one step. He never waits there for the next blow.

## A fight TRAVELS (Heaven, 2026-12-24)
> "they dont stand in one stop they moved around a decent amount where it doesnt seem like they were fighting in one circle"

- Decide **before posing** which way the fight goes, and who pushes. The one who attacks steps in with every hit, the other one gives ground.
- **The feet follow that plan:** a back foot braced far behind fits somebody who is moving back. On the spot his stance is tighter (The Tap, pose 2 grey: v2 travels, v1 stands).
- Pressure is more than one punch: the next hit comes out of the last one, with the side that is now behind.

## An open guard is a PROMISE (Heaven, 2026-12-24)
> "his arms doesnt look ready to guard so i'm expecting him to get hit here?" (The Tap, pose 3 pink)

- When somebody has no guard, everybody waits for the hit. So the other one must **do something with it**: hit him, tease him, or clearly choose not to.
- Nobody is meant to get hit yet? Then the free fist stays at the chin.

## What to do when he POKES or TAPS somebody (Heaven, 2026-12-24)
> "his arm looks like he's about to tap his knee" (The Tap, pose 3 grey: I meant the ribs)

- **An arm points at what it is about to touch.** Follow the line of the forearm past the hand: what does it hit? That is what people read, not where the hand happens to be.
- Poke: elbow low at his side, only the forearm goes out, level, to the spot. No weight, he leans back or stands easy (v2: "looks like he's about to poke his chest", read right at once).
- The whole arm level from the shoulder = a punch. The arm sloping down = he reaches for a knee.

## What to do when he DUCKS
- Head and hips go down together, **under** the arm. One foot stays under his weight.
- **A bent arm covers his face**, and the front leg stands upright (Heaven's fix: 6 degrees, mine was 49). He still looks at the other one.

## What to do when he is HIT
| Where | What moves first | What people see |
|---|---|---|
| Belly | Hips fly back | He folds over the fist, head and arms are dragged behind |
| Head, from the side | Head, then the chest | He spins with it, arms fly wide, a crossing step |
| Chin | Head goes back | Belly forward, feet leave the floor |
| Small jab | Chest | Head nods, feet stay |
| From above | Chest, head right after | On the floor 3 frames later |

He never reacts **before** the hit. After it: fast first, then slower and slower.

## What to do when he GRABS or LIFTS somebody
- The arm goes round the **outside** of the body, never through it.
- The hand stays on **one spot** on him, the whole time.
- To lift: get low under him first, wide feet, then the legs push up and the chest leans back.

## What to do when he SPINS and THROWS somebody
(Catch and spin; what Heaven fixed by hand is marked)
- First a little the **wrong way** (wind-up), then round, faster and faster. One direction until the crash.
- The arms are stretched **as long as they go**, he stands tall and leans far back against the weight (Heaven's fix). He turns **on his feet** with small shuffles: big fast steps look jerky.
- He lets go **in front of the camera**, never behind his own body.
- **After letting go he turns on through** (Heaven's fix): he folds down, both arms swing past him to the other side, deep lunge. He never stops facing the throw.

## What to do when he is CARRIED
- One long line, legs trail behind, head and arms hang down by their own weight. Never a table with four legs.
- **Just caught:** the hanging arm stays close to him, the head is knocked to the side (Heaven's fix).

## What to do when somebody FLIPS THEIR HAIR

- **Hair flip: the hand swipes over the TOP OF THE HEAD** (Heaven, 2026-12-24, a skill v1: "for the hair flip, the arm should like swipe the top of her head. instead of in the air ykwim. write that for hair flips"). Four moments: the hand comes up to the forehead and the chin dips to meet it; it slides over the top, touching; it **stops just behind the head** while the head tosses the other way; then it goes **back the way it came**, over the head, forward and down in front, into the next pose ("stop it at 117 and make sure it rotates back that way so the arm doesnt spin into the idle"). Not out behind and round: then the arm spins. Never an arm stuck up in the air next to the head.

## What to do when he THROWS or SLAMS
- Up slowly, down in 3 or 4 frames. The whole body goes down with him, not only the arms.
- The one who is thrown: chin on the chest, **both legs fold the same way**, both arms reach forward for something to grab (Heaven's fix; mine had one leg up and one down).
- The one who throws **stands on his front leg, nearly upright**, and holds him high.

## What to do when he LANDS on his back
- Back first, then head and arms. The legs come down last. A small bounce, then flat, arms wide apart.

## What to do when he BLOCKS
(from Heaven's fixes on Block and kick, 2026-12-23)
- **The whole body blocks, not only the arm:** he leans and turns **into** it, the forearm sweeps **across** in front of him.
- **The block does something to the other one:** it throws him back. His chest comes up and he reels. **The arm that punched stays in front of him** and sinks a little (Heaven's second fix: flung back, it had to whip forward again before the kick).
- Calm before: arms down, he only moves when the fist is close.
- Don't: hold an arm up while the rest just stands there, or let the other one stay leaning forward as if nothing happened.

## What to do when he KICKS
- **The body balances the leg** (Heaven's fix): the further the leg goes out, the further the chest tips back and away. The knee comes up **as high as his own chest**, then the foot goes to the **chest** of the other one, a little upwards.
- After the hit both arms of the kicked one trail back towards the kicker.
- **A high kick tips the whole body over sideways** (Heaven's fix): the chest lies nearly flat, the head goes away from the leg. Standing upright and lifting a leg is not a kick.
- **Is his leg caught?** Then he hangs over sideways on one leg, arms searching for balance.
- **Dragged, then spun fast** (Heaven: "more realistic as if some actually was getting dragged and then spun around quickly"), in this order: he hops along on the free foot with both arms reaching back at the one who holds him, he is pulled off that foot, he hangs low with his head down, and only then the speed throws him out flat. Never flat in the air straight away.

### He does a jump hit (Heaven's gif, 2026-12-23)
- **Run-up:** the arms swing low.
- **Jump:** both arms go through low and forward, the chest tips far forward.
- **In the air:** the front arm reaches at the target, the punching fist goes up and back, behind his head. He **hangs in that wind-up** for most of the flight.
- **Last moment:** the fist comes over the top.
- One hand hits, the other points. Never the same arm stuck out in front the whole way.

### He just stands there (idle)
- Decide who he is first. You must see it with the sound off.
- **One pose with attitude that only breathes. No gestures** (Heaven on my first six: "doesnt feel like an idle I would make"). Measured in 29 of Heaven's own idles:
  - one breath in about 3.3 seconds, in quicker than out
  - hips sink .09 stud, the chest rocks 6 degrees, the head nods 5 degrees **against** it, so he keeps looking at the same spot
  - the arms are fixed to the chest and ride along, the hands travel .2 to .5 stud
  - top speed about .008 stud a frame (my first ones: up to .35)
  - feet planted
- **Legs of an idle** (Heaven on v2: "legs arent right", on v3: **"perfect legs"**, so copy them from `clips/six_idles_3.py`), check from the side:
  - both shins stand **nearly straight up**, 0 to 10 degrees, right under the hips (mine slanted 20 to 29 with the knees forward: that looks like sitting)
  - the feet are a little wider than the hips, like an A, toes a bit out. Never turned inward
  - when he sinks, the shin slides up into the body
  - **bent over (tired): the knees go forward over the toes** (Heaven's fix, the only legs that were not perfect). Knee .5 to .6 stud in front of the hip, about 10 degrees ahead of the foot. The straight shins are for somebody who stands upright
- **The two arms do something different.** One on the hip, the other hangs. Never the same on both sides.
- Arms close. A special moment only when Heaven asks for one.
- The breath fits a whole number of times into the loop, and the first and last pose are the same: then it loops.
- **Bent over: the elbow is never behind the shoulder** (Heaven crossed out both upper arms: "wait its behind"). The arms hang down from the shoulder. In Heaven's bent-over idles the elbow is .2 behind to .4 in front of it, mine were .8 and 1.1 behind. A hand on the knee stays on the knee while he breathes.
- **"A little animation mid way" = a little scene, not a trick** (Heaven on my first ones: "the way u animated the idle for the other units is better"). Measured in several units and Unit A:
  - about 7 seconds of rest, then a story of 7 to 15 seconds in 6 to 12 beats
  - **the eyes go first**, then the body, then the arms and the weapon
  - something goes a little **wrong** and he fixes it (the crown nearly falls, the sword is too heavy). He checks if anybody saw it
  - things have weight: a failed try, bent knees, a breath after it
  - ends in exactly the same pose, the rest of the loop he only breathes
  - a 2 second trick (spin, cut, flip) alone is not enough
- **On an old unit:** play Heaven's own idle exactly as it is and put the moment on top. Outside the moment nothing may change.
- **About to draw** (Heaven's samurai): turned side-on, deep over the front leg, **front knee forward over the foot, never behind it**, back leg stretched behind him, head low, both hands on the sword.
- **He pulls something:** the arm straightens from the elbow. Sliding the whole arm along looks wrong and the hand slips off the grip.
- **Swinging a sword: ALWAYS a realistic arc** (Heaven, 2026-12-23). Arm and blade turn together round the shoulder in one turn, wind-up behind, speeds up once, slows down once, carries on a little. Never move the hand from point to point. Check: `tools/anim/pose-board/sword_arc.py` (off one plane under .05, humps 1).
- **Greatsword** (Heaven's picture, `heaven-reference-greatsword-swing.png`): the body goes first, the sword drags behind and comes last. Both hands, he steps in and folds down with it, a leg kicks up and he leans away as the counterweight. The swing carries on into the next one. The eleven beats of the picture:
  1 drags it behind him, 2 hips up and a leg up, 3 it pulls him right round, 4 high on one leg, 5 lands low and it sweeps through, 6 up the other side, 7 overhead, 8 and 9 hangs behind his back while a leg kicks, 10 over the top with long arms, 11 slams and folds all the way down.
  The tip drags **over** the floor, only the slam bites in. The left hand stays on the handle the whole time.
- **An idle with a weapon:** set the hold in the **default R6 pose first**, then pose the arm. A sword points straight forward out of the fist, edge up and down (Heaven: "the sword is facing backwards, not fowards"). A sword in its sheath sits at the hip, both hands on one line. A pistol points down along the arm.
- **Several idles "in a row" / "side by side":** everybody stands next to each other and loops at the same time (Heaven's drawing). Never one after the other.
- **Somebody who floats, floats all the time** (Heaven, 2026-12-25: "make sure he's always floating like we did with ours"). I had him stand and only float for his moment. He rests in the air too: sits with crossed legs, up and down .3 stud in 2 seconds, and does his moment from that seat.
- **Cheek on the fist** (Heaven's small fixes, 2026-12-25): that arm stands **beside** the head, its elbow next to the ribs, not in front of the chest. The head leans into the hand. The other arm is tucked in close to him, a bit high. The lower shin swings back a little.
- **An arm that reaches forward must not look twisted:** roll it round its own length (Heaven rolled mine 30 degrees) until its top face points up and a bit in.
- **Floating: one leg is ALWAYS up** (Heaven, 2026-12-24, a skill key poses v1: "when animating someone floating, one leg should always be up, like the idle"). In their a unit idle that knee sits .5 to .9 stud in front of the hip and up into the body, its foot up to 1.1 higher; the other leg hangs down and a little back. Leaning forward pushes the raised knee down: pull it in higher and tuck the heel. Check: `one_leg_up.py`.
- **Floating** (Heaven: "I dont make my floating animations like that"): the legs stay close together and hang **down and a little back**, 8 to 20 degrees. One knee is pulled up into the body, its shin still points down. The feet follow the body a bit later. Never a leg kicked out in front, that is a step in the air. Low over the floor: hips at 2.4 to 2.8. Sitting cross-legged also works.
- **Nothing may hang in front of the foot.** Throw the other one's near arm up and open before the kick lands.
- The knee comes up **first** and is seen for a moment, the standing foot right under him.
- The leg opens in the last frames and is fastest at the hit. The free arm swings against the leg.

## What to do when he does an UPPERCUT
- **The path of the fist is a U:** it starts low, dips a little, goes under and comes up.
- **The wind-up is the biggest pose** (see exaggeration). He goes low, the hips go up first, the fist comes last and ends high over his head. The other arm drops.

## What to do when he LEAPS at somebody
(mine, from Leap and uppercut v1, no score from Heaven yet)
- Hips go down first, then he pushes off. In the air: front knee up, back leg trailing, the fist **up behind his head**, the other arm pointing at the target.
- Two bodies in the air and on the ground need **space**: too close and the hit is one lump.

## What to do when he just STANDS there (idles)
> [!important] VERY IMPORTANT: never a ready-made ease (Heaven, 2026-12-24)
> "nothing is smooth" ... "urs move like a quad in-out" ... "Make it a VERY IMPORTANT RULE not to never do use existing eases, This will help ur animations feel more realistic and alive."
>
> A ready-made ease starts and stops at every key. Use **Blender's default (Auto Clamped)**, sometimes **Automatic**: he flows *through* the keys. And give every part **its own key times**, so the whole body never stops on the same frame. For every animation, not only idles.

**Pick the path he breathes in. It depends on who he is:**
| Path | For who | Seen in |
|---|---|---|
| **Up and down** | Everybody who **floats** ("cause it makes sense"); also a calm body | Heaven's own a unit: his body |
| **Oval**, taller than wide | Most people who stand. Not a full circle: "too much circle, lets do like more of an oval" | Anime Expeditions units; one hand of Heaven's a unit |
| **Round circle** | Only a springy one. "the ninja is the only fine one" | The ninja |
| **Infinity sign (∞)** | Sometimes: a loose, ready fighter who shifts from foot to foot | Heaven's a unit: once left and right while he goes up and down **twice**, about 1.2 seconds, .21 stud wide and .11 high; body, head and both hands all draw it |

- **Do:** each part a bit later than the one before: hips, chest, right hand, left hand. The weapon draws the biggest path, the head the smallest.
- **Do:** mostly 2 to 4 seconds a round (Anime Expeditions 2), two rounds never exactly the same, about 3 rounds, then a little scene.
- **Keep the circle SMALL** (Heaven, 2026-12-24: "v9 idle circle is way too big compared to v8"). Good size, all the way across: chest about **.1 stud** sideways, **.16** forward and back, **.13** up and down; head .1, .2 and .13. Mine in v9 was .22 sideways: too much.
- **"Always moving a little" means more often, not bigger.** Feels robotic? Fix the timing and the order of the parts first, leave the size of the circle alone.
- **Do:** keep him breathing during the little scene too.
- **The SNAP is special, only for one it suits** (the ninja; Shadow (Divine) in Anime Expeditions). Wait nearly still, whip home in about 20 frames, then sink in softly for half a second.
- **Don't** let everything turn round on the same frame, or turn a hanging arm round its own length.
- **Did Heaven draw it?** Use that path and that timing (`python tools/anim/pose-board/read_drawing.py`), it beats my guess. "if u can get the drawing timings it can help a ton."
- **Check:** `python tools/anim/pose-board/smooth_check.py film.json`. Stops close to 0, shaking at rest under .1.
- Pictures: Heaven's a unit (top row) and a unit, then Anime Expeditions:





### The shapes in the game's own idles (37 traced, 2026-12-24)
Heaven: "also take looks at my other idles drawing shapes". Picture: 
New one? `python tools/anim/pose-board/idle_shapes.py out.png`.

> [!important] The circle is mostly seen from the SIDE
> From the front the chest just goes **up and down** in 19 of 37. The ring is there, but it goes **forward and back**: in 27 of 37 the chest moves more forward than sideways. Usual size: .03 stud sideways, .11 forward, .10 up. So do not swing a standing one left and right.

| Shape of the chest, from the front | Who | Feels like |
|---|---|---|
| Up and down | several units (.40 high), several units | calm, holy, floating, serious |
| Oval | several units | has weight, sways with what he carries |
| Round circle | a unit (1.3 s), a unit (1.6 s) | small, springy, quick |
| Infinity sign | a unit (1.1 s), a unit (dances), a unit (3.7 s) | shifts from foot to foot |
| Slanted line | several units | leans into one side |

- **The hands draw their own shape, not the chest's.** a unit: chest a line, right hand a circle, left hand a tall oval. Unit A: chest a line, both hands big ovals (.76 and .50 wide). Archer: chest a line, hands flat ovals.
- **Two hands hardly ever draw the same thing**, unless he floats or prays (a unit: both straight up and down, .66 and .56).
- **One round** is mostly 2 to 4 seconds. Quick for small or excited ones (1.1 to 1.6), slow for heavy or holy ones (4 to 5).

## The SHAPE of every hit (always follow, Heaven's drawings, 2026-12-24)
> [!important] "some drawing references to always follow"
> "Slashes are always arcs it doesnt have to be a full arc, but it def has to look like a slash." "Jabs should always be straight, hooks should always, well, be a hook shape, and uppercuts should have a U-like shape."

| Hit | Shape of the path |
|---|---|
| **Slash** | An arc: sword up, round, sword down. Not always the full arc, but always round |
| **Jab** | One straight line |
| **Hook** | Out to the side, then round into him |
| **Uppercut** | A U: the fist starts low, dips a **little**, goes under and comes up ("move this down a bit": not a big drop first) |



- Heaven's own drawings: `heaven-reference-slash-arc.png`, `heaven-reference-jab-hook-uppercut.png` (their hook sketch is rough, use the clean one).
- **Check before showing:** `python tools/anim/pose-board/hit_shapes.py film.json out.png "0:Right Arm@fist@20-40@uppercut"`. It draws the path of the fist or the blade and says if it fits.
- It has to read from where the player looks: round from the **front or the side**. A flat cut is only round from above, and the check now says NOT YET to it.

## What to do when he SLASHES (Heaven, 2026-12-24)
> "The slash is too soft [Soft = slow]." "And the samurai is pointing at what?"
- **Do: fast.** The cut itself takes about 7 frames, not 14 to 18. **A ninja or somebody small and quick: 3 frames** ("make the ninja slash way faster"). Nearly still before it, calm after it, never slow in the cut.
- **Do: the torso leads every slash** (Heaven, 2026-12-24: "a slash should always lead the torso for example, the ninja slash"). The chest turns first, the arm whips after it. On the ninja: 45 degrees of chest, fastest one frame before the arm.
  Heaven's own a unit hammer swings: **HammerSwingLol**: the chest turns 2, 3, 4, 5, 7, 10 degrees a frame for the last 10 frames of the wind-up while the arm stands almost still (3 down to 0), then BOTH about 50 degrees a frame for only 2 frames, then 5, 4, 2, 1 while the free arm swings on longest (30, 27, 24, 18, 7). **HammerGrounded**: chest at full speed in frames 4 to 13, the arms strike in 14 to 17 when the chest is already slowing down. So a cut is 2 to 4 frames, the chest starts it 5 to 10 frames earlier, the free arm ends last.
- **Do: a slam from above ends straight down in front of him** (Heaven, 2026-12-24, a unit skill 3: "the sword is slanted instead of straight down, remember the slash reference"). The whole chop in one flat plane: back over the head, up, forward, down. Ask what the blade points at.
- **Do: the side that hits goes forward** (from Heaven's "fix" on a unit 2, 2026-12-24). A bash with the shield on the left arm = the LEFT shoulder drives. The weapon he does not use points straight ahead, low at his side, never up.
- **Measure the lead:** `python tools/anim/blender/clips/skills/_lead.py <film.json>`. If the chest is late, a later arm alone does not fix it: put the chest about 70% through its turn in the key in the middle of the cut.
- **Do: first ask WHO is punching** (Heaven, 2026-12-24, on a unit's punch: "this one, is actually a weak punch, a unit can actually fight so I wonder how u gonna remake it into a real punch"):
	- **Someone who can't fight (a unit, a skill):** loads far behind his back where everyone sees it, leans 60 degrees, the head flies away, the free arm flings out, he falls over his own punch.
	- **Someone who can (a unit):** both fists start at the chin, short load (turned about 65), leans about 25, eyes stay on the enemy, the free hand stays at the chin, weight between the feet. Back leg slanted, pushing off its toes.
	- Both: the body turns 120 or more, the fist arrives in 2 to 4 frames at 2 to 3.5 studs a frame, straight and level with the ground. My first punches moved 1.0 to 1.4 on two upright legs: too soft.
- **Do reuse Heaven's poses when it helps, but check the FEELING** (Heaven, 2026-12-24: "when copying a pose, make sure it gives that same feeling"). I put the weak punch on a unit's champion moment: right body, wrong feeling. Look up what the clip is for (its name) before borrowing. `theirs(clip, frame)` in `skill_kit.py`.
- **Do: the legs of every hit, throw and slam** (Heaven drew it on a unit 4, 2026-12-24):
	- **Wind-up:** the back foot goes FAR back (1.1 to 1.6 behind the hips) and the top of the leg hangs from the turned hip, so it goes back with it.
	- **After the hit:** the back leg STAYS behind, slanted. Never step it up into a straight post while the arm is still out.
	- **Slam:** lean 25 to 60 BACK first with the arm up, then drop to half height. **Throw:** the chest whips from 65 turned away to 50 past the front in about 2 frames. **Stomp:** the foot goes up to head height, swings out in front, and lands 1.5 to 3 ahead.
	- **The FRONT leg** (Heaven, 2026-12-24, on a unit 3 at 40 and 72: "broke two rules in these"): once the weight goes forward it stands upright UNDER him. Never leaning back, and no corner of it out of his back. Only in the wind-up may it lean back. Check: `front_leg.py`.
- **Do: every pose has a similar REAL pose** (Heaven, 2026-12-24: "look for similar poses for these, any actually every pose, if there isnt one dont add it"). Search with `python like.py <film> <frames> <out.png>`, use it with `alike()` in `skill_kit.py`. No similar real one? Don't use the pose.
- **Do, kicking:** the arm on the kicking side hangs straight down next to the body (Heaven drew it on a unit 3). Don't fold it in front of the face.
- **Do, shooting a BOW: the legs of Heaven's Arrow Rain ultimate** (Heaven, 2026-12-24: "take big note of the legs, thats how u positon legs when u shoot. I notice ur shooting legs are pretty bad"). Seen along the arrow: front foot (bow side) 1.1 to 1.6 studs AHEAD of the hips with the leg reaching out, back foot .65 to 1.05 BEHIND, both nearly on one line, back foot turned sideways like the chest, standing tall (hips 1.74 to 1.91). Never both feet in front side by side like on a chair. Picture: `knowledge/anim-study-legs/bow-legs-arrow-rain.png`. Only for bows, not for the unit.
- **Do: a bow has a STRING** that the fingers really pull: `python tools/anim/blender/clips/skills/_string.py <film.json> <take>-<loose>`. Bow in the LEFT hand (the ultimate shows it).
- **Don't** smooth the frames of the cut: that makes it soft again.
- **Do: a long arm.** The fist about 2 studs from the shoulder. Close to the shoulder it is a cramped little cut.
- **Do: cut and stop where he LOOKS**, in front of him. Then the flick, then the sheath, soon after.
- **Don't** hold the sword out to the side at nothing, or into the one next to him. Ask of every pose: what is he pointing at?

## What to do when an ARM RESTS (every pose, Heaven, 2026-12-24)
> "it should never be this high, as an arm no matter the only special case is if its actively moving but it should never rest this high"
- **Do:** when he rests or holds something, the **elbow stays at or below the shoulder**. The arm hangs down, or reaches forward.
- **Don't** rest with the elbow up beside the head and the forearm hanging down from it (Heaven's drawing). A stiff block hides this: look at the **purple line**, it must not point up.
- Only while he really swings or lifts may the elbow be up there.
- Something heavy low in front of him? The **fists go lower and further out**, the elbow does not go up (Heaven's fix on the knight, circle idles v7 frame 357).
- A hand that leans on the floor may push the elbow up.
- **Check:** `python tools/anim/pose-board/high_elbows.py film.json` must say "elbows good".



## What to do when he WAKES UP or gets startled (Heaven, 2026-12-24)
> "spear still feels robot it should be always moving a little bit" ... "the spear still is fine its the animation itself" ... "when he wakes up it feels robotic"
- **Why it was robotic:** head, body, arm and spear all turned round within a couple of frames of each other, like a machine switching on.
- **Do it in order**, every part a few frames after the one before:
  1. The knees still give a bit more **while** the head already snaps up.
  2. The free arm flies out for balance.
  3. A foot stamps down and catches him.
  4. The arm pulls the spear back **last**.
  5. He sways a little too far, and settles.
- Falling asleep is slow with a small nod in it, waking up is quick: the head is up in about 5 frames.
- Example: circle idles v9, frames 366 to 440. Head turns round on 166 of his scene, chest 172, hips 173, spear 174. Before, all of them on 164 and 165.
- **His body is always moving a little**, also when he holds on to something. The planted spear itself may stand still.
- **Check:** `python tools/anim/pose-board/always_moving.py film.json` shows how long each part stands still.

## What to do when he CARRIES a big sword (Heaven, 2026-12-24)
> "when carrying a big sword most if not all, always uses two hands, or one. But it always uses it shoulder to support the large weapon like my unit for example"
- **Do:** the blade lies **diagonally over his shoulder and his back**, behind the head. It really touches the shoulder.
- **Do:** one hand or two on the grip, in front of the shoulder. The sword rides along with the chest when he breathes.
- **Don't** let it stick straight out behind him: then only his wrist holds it (mine, circle idles v6).
- Lifting it off or swinging it: both hands. Afterwards it goes back onto the shoulder.



## What to do when it feels ROBOTIC (Heaven, 2026-12-24)
> "some animations feel robotic, I its cause of the use of the in-out type of eases. Fix that."
- **Do:** Blender's Auto Clamped curves (`flowing.py` redoes an older film, same poses, same timing), every channel its own key times.
- **Do:** keep his weight moving in a hold: he sinks, leans and strains under a heavy sword. Curves alone do not fix a freeze.
- **Don't** smooth over a hit or a grip: the hand slides off. Those frames stay exactly as they are.

## Which arm, which leg? Look at the TORSO first (Heaven, 2026-12-24)
> [!important] Heaven
> "this why movement is very important, u said he used the same leg again but he didn't he actually did a spin then use the other leg" ... "if u thought abt how the torso was moved if u were to animate u could easily guess which leg is which"

1. **Chest or back?** Chest to us: his right is on the left of the picture. Back to us: his right is on the right.
2. **How did the torso get there?** Follow it from picture to picture. If it turns from chest to back, he spun, and the next hit nearly always comes with the **other** side.
3. Only then name the arm or the leg. "The same one again" is almost never true, because a body that turns through brings the other side.
4. For my own animation it is the same the other way round: **the torso turns first, and the side that comes forward is the side that hits.** Right kick, spin, left kick.

I had 9 of 107 lines wrong because I only looked at the arm. Check: `python knowledge/fight-stories/limbs.py <folder>`.

## What to do to show SUPER SPEED (Heaven, 2026-12-24)
> [!important] Heaven, about the two minute fight at 100.8 s
> "he was actually frozen, and in this scene the guy on the left ... is actually in a super speed tranze. this is a good way to animate speed."

**Way 1, from the inside: the world stands still** (two minute fight, 100.8 s)

1. **Show it at the speed of the fast one:** everybody else is completely frozen, and only the fast one moves, quite normally.
2. He can run past, come back, look at the other one, take his time with the wind-up. The slower he moves here, the faster he seems.
3. **The moment he hits, time runs again**, for both at once.
4. The frozen one is **really** still, in the middle of what they were doing. Not breathing, not looking.

**Way 2, from the outside: only the trail is left** (kill emote, 1.6 to 4.5 s; Heaven: "another way to show super speed animation")

1. **Load up:** he goes down like a runner at the start, hands on the floor, head low, and is quite still for about a second.
   **The back knee goes forward over the foot**, the shin leans forward (Heaven fixed this by hand on One Hand, 306 and 329: mine had the knee behind the foot).
2. **He sinks a little lower and leans forward.** That small move tells us "now".
3. **He is gone within one or two pictures.** We do not see him run.
4. **Something of him stays as a line:** the light of his eyes, a trail. It shows where he went and how fast.
5. **Then the picture is empty for a moment**, and the other one has not noticed anything.
6. **He is already past him**, in his end pose. Only now does the other one react.

**Way 3, the short one: leave out the way.** He is gone, and one picture later his fist is there (two minute fight, 11.95 s).

**Way 4: the victim is frozen in the moment** (Heaven: "another speed one, where the victim ends up being frozen at the moment"; my examples: the duel 7.3 to 9.4 s, the kill emote 3.9 to 4.3 s)

1. The fast one has already hit and is past him, or hangs right beside him.
2. The victim stands there exactly as before, frozen, and does not know it yet.
3. The fast one finishes calmly: holds the pose, stands up, puts the blade away.
4. **Only then does it reach the victim**, all at once: head, chest, everything flies.

**Which one?** Way 4 for a finisher. Way 1 when we are on the side of the fast one. Way 2 when we are on the side of the victim, or for one single big attack. Way 3 in the middle of a fight.


Ways 1 and 4 are the places where standing completely still is right. It is not a hit freeze.

## What to do so that he is ALIVE: emotion (Heaven, 2026-12-24)
> [!important] Heaven
> "Emotion in an animation really brings out if the character is alive"

**Before posing, write one feeling per moment for each fighter**, also for the one who is not doing anything. When the feeling changes, the body changes first: a short stop, the head, then the rest.

How a feeling looks on a box body. The first column is Heaven's rule, the rest is what I read in their videos (my reading, not theirs):

| Feeling | Body | Seen in |
|---|---|---|
| Bored, sure of himself | Tall, arms hang, weight on one leg, moves late and little | White hair (she) before the fight |
| Teasing | Head tilted, a small gesture, shows his back on purpose, open arms | Knife man at the wall |
| Afraid | Far away, leans back, arms in front, big dodges | Knife thrower in the duel |
| Angry | Low, head forward, fists tight, starts too early and swings too wide | Knife thrower after he bleeds |
| Desperate | Hits faster and messier, no guard any more | The dark one at the wall |
| Surprised | Everything stops for a moment, the head comes first, he looks at the thing | He looks at his own hands |
| Hurt | Curls round the place, one arm goes there, legs give | The belly hit, blue against grey |
| Tired | Head and arms hang, the chest goes up and down, gets up in parts | The one who gets up again |
| Proud, finished | Holds the end pose, does not look back, fixes his glove | Duel, kill emote |
| Respect | Turns fully to the other one, gives his full attention, takes him seriously | (idea for my own scene) |

- **The eyes are the head.** He looks first, then he does it. Where he looks tells us what he thinks.
- **Give the feeling time.** One or two quiet moments between the rounds, where only the feeling happens.
- **The same move with another feeling is another move**: a lazy block, a scared block, an angry block.

## First write the fight as a TEXT STORY (Heaven, 2026-12-24)
> [!important] Heaven
> "moments, like '1 is tries to kick, 2 blocks it with their [r/l hand], and then 2 [blank]' like turn the entire fight into a text story."

One line per moment: **who feels what, does what with which arm or leg, how the other one answers, and what that leads to.** If a line does not lead to the next one, the move goes out. Only then pose.

## What to do when he says COME HERE (Heaven, 2026-12-24)
> [!important] Heaven
> "The 'come here'. ... nobody had successfully done a come here. All of them done, but going into a defensive stance instead or a fighting ready stance"

- **He is not scared, so there is no guard.** He stands tall and easy before, during and after it. The other hand is behind his back or just hangs.
- **The arm reaches out to the other man**, chest high. The elbow stays where it is and only the forearm curls back to himself: once, then again a bit more. Then the arm simply drops.
- **Never the fist up beside his head.** That is a guard (my first try).
- There is no voice, so the camera says it: cut to him, the fist big in front, his head a bit tilted. Turn the camera to the side so that the arm shows long and does not hide his face.
- He stays easy until the other one is nearly there.
- From Heaven's video (2024-10-09, 3.0 to 7.5 s): the arm moves for about half a second, then he stays in the pose, and the other one stands still for a moment before he rushes.

## What to do at the END SLASH (Heaven, 2026-12-24)
> [!important] Heaven
> "the end slash and noo aura"

1. **Before it: calm.** The sword lies on his shoulder, his back is half turned, and he moves at the last moment.
2. **The cut does not stop at the body.** The blade goes on in one full circle, up, over and down.
3. **His body drops with the weapon** (the hammer video "practicing": about 6 frames from the top to the floor, the chest folds over it, the hips sink).
4. **He stays down in the end pose** for about half a second, breathing a little. He does not look at the other one, who falls behind his back.
5. **Then he rises slowly**, blade low beside him, and walks on. One flick of the blade, and the other one falls.
- Never: the sword held up at the sky, or straight out to the side at nothing.

## What to do when he CUTS with a sword
- The blade is far on one side before and far on the other side after. The sword stays still in the hand.

## What to do when he KNEELS or is TIRED
- **Kneeling for a king: the approved enemy kneel, frames 0 to 35 only** (Heaven, 2026-12-24: "we have made a lot of kneeling animations so do that"). Front shin upright, back leg long, one hand on the floor, the other on the knee, head down, and he **stays** there. Heaven crossed out what comes after it (shoved down on both hands). Slower than under the weight: 54 frames instead of 24. File: `clips/throne_kneel.py`.
- **Sitting with crossed legs: lay the ankle on the other knee** (Heaven, 2026-12-24: "make him actually crossed"). The block is the shin: flat across, over the upright shin, so it reads from the front. One knee over the other only looks like a leg sticking out. Keep it low enough that the chest shows. A bored king stays bored: only the head comes round. **Approved: "It's good"** (throne hall v2, move `King2`).
- **People kneel for a king, they do not bow** (same day: "kneeling makes much more sense"). A crowd goes one after another, from the throne to the door, about 10 frames per row.
- **Kneeling on both knees: he sits ON his shins** (Heaven, 2026-12-24, circled my kneeling legs). The knees are .3 to 1 stud AHEAD of the hips, the shins lie flat on the floor, the hips rest on them. Never shins that start under the hips and trail out behind: that looks like crawling, and the leg cuts up into the body. Measured in Heaven's own kneels.
- **Front shin upright, foot under the knee, until the very last frame** (Heaven: "bad green leg": mine tipped to 39 degrees because the hips slid back when he came up. Keep the hips over that leg).
- **Picture the thigh that is not there** (Heaven drew it): hip to knee is **level**, the shin goes straight down from there. Not one long slanted line. So the hips are about as high as the knee.
- Back leg long behind him. One hand on **top** of the knee, elbow back beside the chest, not through the leg or the head.

## What to do when he GETS UP
- Hands, one knee, foot, stand. One move without a stop, the chest comes up last.

## Not in here yet
Everything in short, on one page: [[Everything About Animating]].

Stab, push and run: I add each one the first time I animate it, or when Heaven says a move can't be read.

Where it comes from: [[Beating Someone Up]], Movement Cards, Pose Board, [[Arm Movement]], [[How Heaven Animates]]. The scores: [[Posing Check List]].

**Checking a finished skill (12-24):** look at it in the VFX Viewer, on the real unit with its real weapon and effect. The real weapons are bigger than the boxes I animate with, so a low swing can go into the floor.

## Shooting with a big rifle (Heaven, 2026-12-24)

- **Measure how the REAL weapon sits in the hand before posing.** My practice rifle stuck out sideways, so in the game he aimed at the sky. The real one runs straight out of the fist, along the forearm: the right arm points where the barrel points, the left fist holds the barrel about 1.5 further on (like their own rifle idle). Helper: `gun()` in `clips/skills/_shoot.py`.
- **The leg on the trigger side goes back when he shoots** (Heaven drew it with a red line: "move that right leg back"). It braces him against the kick. Out of the shot he pulls it in again.
- A big weapon that goes a bit into the floor is **fine** (Heaven: their own big-weapon idle does it too).

## What to do for a DOMAIN EXPANSION
- **A domain expansion** (Heaven, 2026-12-24): keep it simple. He says "Domain Expansion" and does ONE pose. Here the pose may freeze, for 7 to 8 seconds. Second 0 to 1: into the pose. Then 5 to 6 seconds: a large neon white sphere builds around him. At about 7 seconds: a flash, and the domain is there. No long story before it.

## What to do when he HANGS FORWARD, worn out (from a drawing)
- **Turn the chest first, then bend it** (Heaven fixed my pose, 2026-12-25: "alr I fixed it match the refernce a bit more"). I left the chest facing the camera and only bent it. In a drawing from the side-front the chest is turned over the front knee: then one arm hangs **behind** that leg and the other **in front** of it.
- Folded about 58 degrees (mine was 45), hips 1.86 high, the head hangs almost level with the floor (83 degrees), both arms straight down.
- Wide legs: one shin slants 18 degrees, the far one 30.
- His breath: one slow deep breath in, the head comes up last. Then it falls out of him, a bit lower than before, and a short small shiver: shoulders, head, hands.
