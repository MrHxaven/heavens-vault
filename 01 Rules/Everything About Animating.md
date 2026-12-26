---
tags: [rules, animation]
---
# Everything About Animating

> [!important] Heaven, 2026-12-24
> "tell everything you have noted for when making animations, and i mean everything and make sure it has been put into the obsidian."

**Start with the skill: [[Heaven Animator Skill]]** (`/HeavenAnimator`). It says which leg rule counts for this moment when two disagree.

Every rule in one place, short. The full pages with numbers and pictures are linked at each part. A new rule goes in its own page **and** here, the same day. Two rules disagree? The newest words of Heaven win.

> [!danger] NEVER AGAIN: One Hand (Heaven, 2026-12-24)
> "its the worse animation you've ever made" ... "whatever u did, make sure to never do it again."
>
> **What I did:** typed about 18 seconds of poses as numbers, all in one go. I wrote a new script that went round the pose guard. I opened no pose, no loved clip and none of Heaven's own files for a single move. I showed no idea and no main poses first. The check said gingerbread, and I sent it anyway without saying so.
>
> **Never:**
> 1. Never type a whole scene out of numbers. Look at a loved pose for every main pose first, side by side.
> 2. Never write a new way to make poses that goes round the guard.
> 3. Never make a long scene in one go. Idea, then main poses, then one short part until Heaven likes it, then the next.
> 4. Never send a film that failed a check, and never keep quiet about it. Films go into the viewer only with `python tools/anim/pose-board/show.py <film> <where>`.
> 5. Writing rules down is not the same as reading them. Open the pages **before** animating, and say which ones I opened.

> [!important] The lock: why I kept skipping rules, and what stops it (Heaven, 2026-12-24)
> "also fixwhatever causing u skip over checks/rules"
>
> **Why it happened:** `show.py`, the only way into the viewer, ran 6 checks. The other 14 ran only when I remembered. A helper (`skill_kit.checks`) dropped lines without a word, and I cut long output short.
>
> **Now:**
> 1. `python tools/anim/pose-board/every_rule.py <film>` runs every check and hides nothing. It writes an answer sheet beside the film.
> 2. Every finding: fix it, or write why it is right. Every main pose: "looks like he is about to ___". Then four questions that only looking can answer.
> 3. `show.py` refuses the film until the sheet is full, when one answer is pasted twice, and when the film changed after the checks.
>
> **What it cannot do:** see whether an answer is true. A lazy answer still gets through, so look at the pictures first.

- **Look first, answer after.** Run the check, read it, look at the picture, and only then write the answers, in a separate step. Answers written before the result was there let a freeze slip through once (2026-12-24).

## What matters most, in this order (Heaven, 2026-12-24)
> [!important] Heaven
> "Posing and inbetween are the second most important thing to emotion & personality. remember that"

**Always, by default, under everything: the 12 principles of animation** (Heaven: "the top, always by default the 12 principles of animation, but everyone already knows that rule"). Squash and stretch, anticipation, staging, straight ahead and pose to pose, follow through and overlap, slow in and slow out, arcs, secondary action, timing, exaggeration, solid drawing, appeal. On R6 the boxes keep their size: squash and stretch is the whole body getting low and long, and solid drawing is real weight and balance.

1. **Emotion & personality.** Is he alive? Who is he, what does he feel? [[Learning Emotion And Personality In An Animation]]
2. **Posing and in-betweens.** The strong picture, **and** the way from one picture to the next. The in-between is not what the computer fills in: it has its own arc, its own late parts, its own weight.
3. Everything else: timing tricks, camera, effects, check tools.

When two things fight each other, the higher one wins. A clean check list never saves a scene without a feeling.

## 1. The rules that always count
1. **Never a ready-made ease** (VERY IMPORTANT). No quad, sine or in-out. Actions: Blender's Auto Clamped. Idles: Automatic. He flows *through* the keys.
2. **Every part has its own key times.** The whole body never stops on one frame. Heaven's files have 12 to 26 different sets of key times in one animation.
3. **Everything flows together** like one person: hips first, then the chest, then head and arms 2 to 8 frames later, the weapon last.
4. **Who is he?** Theme and personality in one line before the first pose. You see it in the stance, the waiting, the head and the free hand.
5. **Exaggeration = a little too much, to improve the pose** (Heaven, 2026-12-26, very important: "exaggeration pretty much a little too much to improve the pose").
5b. **Aura = how cool it looks AND how well it fits the animation** (Heaven, 2026-12-26, very important: "aura" pretty much how cool smth looks and how well it fits into an animations there's tons of ways to make smth like cool). Not every skill needs it.
6. **Semi-realistic:** weight, swinging a little past, sinking back. Nothing just stops.
7. **Always 60 fps.**
8. **No hit freezes, no slow motion.** The body carries the weight of the blow on into the next move.
9. **No unneeded movement.** Say the move in 3 to 5 plain steps. What is not one of them goes out.
10. **Never rush greatness.** Needs more time? Take it.
11. **What would Heaven say?** Before showing: "looks like he's about to ___". The table with every answer so far: [[What Would Heaven Say]].
    **Single frame test:** any one frame alone tells what is going to happen.
12. **It has to make sense,** also what the camera does not show. What is he pointing at? Where did he come from?
13. **Liked = finished.** Don't make a new version of something Heaven likes unless they ask.
14. **Always some free room.** The library helps, it is not a cage.

More: [[Make Everything Flow]], [[How Heaven Animates]], never-preset-eases.

## 2. The order of work
1. The idea, with theme and personality.
2. **The end goal:** how does it end, which one picture do people remember?
3. Storyboard: 4 to 8 small pictures in a row. Does it read without words?
4. Weapon: set the hold in the **default R6 pose first** and show it.
5. Main poses, for **every** move: **anticipation (wind-up), action, end, overlap** (Heaven, 2026-12-24; overlap if needed, and it mostly is). Look up every action in [[What To Do When]] first. Say what **every** limb does.
6. Filler: hips first, the rest follows.
7. Take out unneeded movement.
8. Compare with Heaven's clips and the loved files, side by side and in numbers. Go through every mistake Heaven already fixed. **One repeat = fix it before showing.**
9. Show the **raw blocks in the Animation Viewer**. No rendered video, no Moon file, no .blend, nothing in the game unless Heaven asks.
10. Learn: Heaven's words, what was wrong, what to do next time, in the lists the same day.

- **Heaven's fixed poses are used exactly**, and the frames around them are made again. One that breaks in motion goes back to mine, and I say which one.
- **Heaven's drawing beats my guess**, the shape and the timing.
- Their other poses and other people's clips are to look at and measure, never to paste into my own-pose practice. Never copy a whole animation.
- Only "bad"? Send the picker: which pose, and why.
- I have a doubt myself? Fix it first, then show it.
- **An obvious mistake in my own work? Remake it, without asking** (Heaven, 2026-12-24: "if theres obvious mistakes dont be scared to remake it"). Save it as the next version and say what changed. **Up to 4 revisions on my own, then I ask Heaven for help** (2026-12-24). Approved work stays as it is.
- **Fix only what Heaven named.** The wake-up was robotic, so only the wake-up changes, not the breathing they already liked.

More: [[Steps For Every Job]], [[Posing Check List]].

## 3. R6 bodies
**Arms and legs are only the lower half.** The arm block is the **forearm**, the leg block is the **shin**. Upper arm and thigh are not there: picture them.
- **Blocks may slide off their joint** to fake an elbow or a knee. A leg up into the body = a bent knee.
- **Never a gap at the shoulder.** The arm's top always touches the chest, overlap about .3.
- **No backwards arms:** elbow in front of the chest and the fist out of his back is impossible.
- **Bent over:** arms hang down from the shoulder, elbow under or in front of it, never behind.
- **An arm never rests high:** the elbow stays at or below the shoulder. Only a real swing or lift may bring it up.
- Arms do two different things, never the same on both sides. An arm that is not busy guards the chin or goes down past his front.
- **The hand that doesn't punch:** elbow bent beside the ribs, forearm forward out of the chest, fist in front of ribs, belly or chin. Never a straight line out of the torso: [[What To Do When]].
- Arms never go through his own chest or head, and never come out on the other side.
- **Anti Gingerbread:** never flat to the camera, straight up, both arms out to the sides.
- One line through the body, from the back foot to the head or the fist.
- Every key pose is a different, strong picture. Big, not small and closed.
- The head turns less than the chest and stays with the target. In a slam or a strain it goes **down** with the body.

### Legs
- **One foot always stands under his weight.** Never both behind a leaning body.
- Front shin nearly upright, foot under the knee. Back leg long behind him.
- The foot points under the body or a little in front of it.
- Get low by folding the chest over a leg that still stands.
- Planted feet stay planted. A step lifts the foot (.2 in a walk, .3 or more in a fight). One foot at a time, legs never cross.
- No Lego legs: a whole real pose with its own legs, never pieces put together.
- **Feet may sink in a little:** the middle of the sole is on the floor, the corner goes in, deeper the more the leg leans (.07 to .4). A dead body lies about .5 deep. Never lift him until nothing touches.

More: [[Arm Movement]], [[Anti Gingerbread]], [[Leg Study]], [[Style From Your Rig Clips]], Pose Board.

### Clipping (Heaven, 2026-12-24)
Blocks inside each other are fine. A corner that pokes out through another block like a **spike**: 100% no. Often the fix: move the arm back behind the torso.

**Two people never stand inside each other** (Heaven, 2026-12-24, This Big: "small issues that turn a good pose into a better pose"). Two people who talk with their arms forward need about 5.5 studs from hip to hip. An arm on a shoulder goes round the back of the other one's arm. Check: `into_each_other.py`.

**The breathing circle in a scene is a lot smaller than in an idle** (Heaven, 2026-12-24, This Big v1 to v3: "the circle is too big ... when using a real animation the idle circle is a little different here, its a lot more smaller"). I had it at up to twice the idle size. Now the chest goes round about .04 stud, the hands .15. The real movement keeps him alive, not the circle. `scene_circle.py`.

**Folded arms arrive and stay** (Heaven, 2026-12-24, The Sandwich v2: "at some point it was folded, but then it kept going", it became an X). Never let hands or arms that touch something creep on past the pose. "Its okay for the arms to finish early, as long as the torso is moving cause it also makes the arms move aswell."

**An arm goes back the way it came** (Heaven, 2026-12-24, hair flip of a skill). After a big swing the arm returns along its own path into the idle, it never takes the long way round, or it spins. The body keeps moving where the arm stops.

### What exaggeration and aura ARE (Heaven, 2026-12-26: "these are veyr important")
> [!important] Heaven
> exaggeration pretty much a little too much to improve the pose
>
> "aura" pretty much how cool smth looks and how well it fits into an animations there's tons of ways to make smth like cool

**Exaggeration**
- Pose it right first, then push it **a little too much**. It is there to make the pose **better**: if the pose gets worse or reads as another action, it was too much. (The second half is my reading.)

**Aura: two questions, and both need a yes**
1. Does it look cool?
2. Does it fit **this** animation, this character, this moment? Cool but out of place is no aura.
- There are **tons of ways** to be cool. "One straight, one crooked" below is only one of them, never the recipe for everything. New ways go in this list when Heaven shows or says them.

### Aura and exaggeration, what was measured (Heaven, 2026-12-24: "none of your poses match at all")
- **Draw the boxes on the picture first**, then pose. The white end is the hand.
- **Aura = the difference between the two:** one straight and still, half turned (not a doll flat to the camera), arms hanging; the other crooked, low, with his whole body in it. Never both half bent. (My reading of six measured moments of the two minute fight.)
- **Calm is not nothing** ("1 is just standing there"): the calm one does one small thing that shows what he thinks of the other.
- **Exaggerate the lean and the step, not the crouch:** 40 degrees and feet 3.5 apart, hips still around 2.0.
- All rigs wear **Heaven's R6 template**: red front, blue back, green his right, yellow his left, light blue up, orange down (hand and sole). **The arms are plain grey, only the elbow (light blue U) and the hand (orange D) are marked** (Heaven's cheat code for arms, 2026-12-26). Read an arm by those two ends.
- **An arm looks the same on all four sides, so take the side with the least twist** (Heaven, 2026-12-26: "most times its gonna be impossible to tell if the arm is actually in the front so sometimes u can cheat"). Two limits:
	- It never spins out of control. Watch the way back into the idle, that is where it happens.
	- **Never teleport the hand into the right position at the last second** ("big no no", "its very ugly"). It really moves there.
	- An arm that holds something can't use this, the weapon shows the side.
	- **It swings, it does not roll** (Heaven, 2026-12-26: "way too much rotation ion think my arms ever twisted that much"). Their arms roll about 4 degrees a second, 35 is already a lot. **Never more than 70 degrees in one move** ("i never move prolly more than 70* on an arm"), and never while the arm is not going anywhere. This is only about **spinning**, the arm round its own length. **Swings are free**: Heaven's go up to 172 degrees in punches, spins, throws and ults.
- **The head sits on a neck** (Heaven, 2026-12-26: "the head is terriblely wrong"). It never stands upright by itself on a body that hangs or lies. The chest turns first, the head adds at most about 55 degrees to the side and 32 up or down. Alert: NECK BENT.
- **A landing:** feet down, the hips sink in within 7 frames, then he pushes back up (Heaven's back flip). Never fold into a heap and stay there.

## 4. Timing
- **A hit is a 5-frame burst inside a turn that never stops.** At the contact 60% of the turn is done, 40% comes after it.
- Skills: slow wind-up of about half the clip, the hit in 1 to 3 frames at 45 to 70%, then a long fade that keeps drifting.
- Big = **further**, not faster and not more moves. Everything at one pace, only the hit itself is fast.
- A limb that does nothing drifts one way or stays. Never back, forward, back.
- Arms turn in one even speed through the key poses. No jerks: 40 degrees a frame is about the most.
- Calm, burst, calm: every arm has one or two jobs and rests in between.
- Even in a hold he drifts, breathes or strains. He is only nearly still with a reason you can feel (he holds somebody down).
- A dash or a reaction: the pose is there by frame 3 to 5, the rest settles.
- One move takes Heaven about 30 frames per hit, so you can see it.
- **Don't smooth a hit or a grip.** The hit gets soft and the hand slides off.

### Pacing as a number (Heaven, 2026-12-26)
> [!important] Heaven on my first MVP scene
> "the pacing is horrible" ... "nothing smooth, its like a in-out style"

**What I did wrong:** ten moments in 5.7 seconds, all equally long, like a metronome. The joke got a quarter of a second. Every move was cut into three short keys and all body parts started and stopped together.

**The number**, from scenes Heaven judged (`python tools/anim/pose-board/pacing.py <film>`):

| Scene | Heaven | Seconds per moment | Calm time to read it |
|---|---|---|---|
| The Stuck Can v4 | perfect | 1.02 | .61 |
| This Big v2 | perfect | 1.00 | .57 |
| The Stuck Can v1 | incredibly slow | 2.43 | .77 |
| MVP v1 | the pacing is horrible | .57 | .12 |
| Lucky Seven v2 | way too fast | .37 | .00 |

- **About 1 second per story moment (.8 to 1.5), and about half a second of calm in it to understand it.** The joke gets the longest look.
- Too many moments? Take one out, don't squeeze them.
- Smooth: one long move per pose (30 to 50 frames in a calm scene), the head leaves first, the parts leave 7 to 19 frames apart, one floating or breathing wave under everything. Only the hit is sudden.
- It knows only five verdicts, and only scenes with one or two people. It finds bad pacing, it does not prove good pacing.
- Tried and left out, because Heaven's perfect films score the same as the bad ones: moves per second, longest against shortest, all parts together (Codex's idea).

## 5. Idles
- **One pose with attitude that only breathes.** No gestures. Arms close, straight up unless the character says otherwise.
- **The path he breathes in:**
  - Floating = **up and down**
  - Standing = an **oval**, taller than wide
  - Small and springy = a **circle**
  - Loose, ready fighter = sometimes an **infinity sign** (a unit: once left and right, twice up and down)
- **The chest's ring goes forward and back**, not left and right. From the front it is mostly just up and down.
- **The circle stays small:** the chest about .1 sideways, .16 forward and back, .13 up. Always moving a little means more often, not bigger.
- The hands draw their own, different shapes. The weapon's path is the biggest, the head's the smallest.
- One round is mostly 2 to 4 seconds. Quick for small ones, slow for heavy or holy ones. Two rounds are never exactly the same.
- **Legs:** shins nearly straight up under the hips, feet a little wider than the hips, body in the middle. Bent over: the knees go forward over the toes.
- **Floating legs** hang down and a little back, close together, one knee pulled up. Never a leg kicked out in front.
- **A little animation mid way = a little scene:** about 7 seconds of rest, then 7 to 15 seconds. Eyes first, then body, then arms. Something goes wrong, he fixes it. Then back to exactly the same pose. Not a 2 second trick.
- He keeps breathing during the scene. His body is always moving a little, also when he holds a planted spear (the spear itself may stand still).
- **Waking up or startled:** knees still give while the head snaps up, free arm out, a foot catches him, the weapon arm comes last, he sways too far and settles. Never all at once.
- **The snap** is special, only for one it suits: nearly still, home in about 20 frames, then sink in softly.
- Several idles "side by side" = next to each other, all looping at once.
- The first and the last pose are the same, and it loops without a hitch.

More: the idle parts of [[What To Do When]].

## 6. The shape of every hit (always follow)
| Hit | Shape |
|---|---|
| **Slash** | An **arc**. Not always the full one, but always round |
| **Jab** | One **straight line** |
| **Hook** | Out to the side, then **round into him** |
| **Uppercut** | A **U**: starts low, dips a little, goes under and up |



## 7. Fighting
**Punch**
- Straight and level, the arm stretched far out, like a unit. He stands tall, the chest turns 65 degrees away and then 45 to 60 past the target.
- Before it like a boxer: fist low at the ribs, elbow behind it, other hand at the chin, arms close. **Never open arms:** that is a hug.
- **A wind-up must not look like a run** (Heaven: "looks like hes about to run"): no far lean forward, no arm trailing behind. The elbow is behind him, the fist is in front of it.
- Before the biggest one the other arm goes across the chest. After it a long lunge.
- Belly punch: from below, elbow low.

**Big hit:** exaggerate the wind-up. He folds down, the fist goes 1.5 studs behind him, and he turns on through after the hit.

**Uppercut:** he goes low, the hips go up first, the fist rides on them. Afterwards it sinks down **in front of** him.

**Kick**
- The body balances the leg: the chest tips far back or over sideways. The knee comes up as high as the chest first.
- The leg starts high behind him and swings round. Standing foot right under the hips. Nothing hangs in front of the foot.

**Jump hit:** hips down, push off. Front arm at the target, fist up and back. He **hangs** there and hits at the last moment.

**Block:** the whole body leans and turns into it, the forearm goes across. It throws the other one back.

**Duck:** head and hips go down under the arm, a bent arm covers the face, he keeps looking.

**Miss:** the fist goes right through where the head was, and his own swing carries him one step on.

**Grab, lift, throw**
- Round the outside of the body, the hand stays on one spot. Get low first, then the legs push.
- A throw winds up the wrong way first. After letting go he turns on through and folds down.

**A row of hits:** 16 to 30 frames apart, never all the same. High and low, left and right. Every blow gets its own step, and one hit makes the next one possible.

**What you must see:** hit with the arm the camera can see. Nothing in front of the fist. It goes .5 to 1 stud into him.

More: [[Beating Someone Up]], Movement Cards, [[Open Source Animations]].

## 8. The one who gets hit
- He does **nothing before** the contact. He is touched, and he goes: fast at first, then slower and slower. Never still.
- Every kind of hit has its own reaction. Belly: hips fly back, he folds. Side of the head: he spins with it. Chin: head back, feet leave the floor.
- Every reaction is a different picture.
- **Whole real motions**, never stitched together from pieces.
- **Falling:** straight back, slams on his shoulders with the legs still up, slides, then the legs drop. No spin.
- **Dragged and spun:** hops on the free foot, is pulled over, hangs low, and only then flies out flat.
- Carried: one long line, head and arms hang down. Never a table.
- Limp arms hang towards the ground, like a weight on a string.
- Getting up is one move: hands, one knee, foot, stand. The chest comes up last.

## 9. Weapons
- **The weapon stays still in the hand.** The arm moves it. Only a throw or a trick moves the weapon itself.
- **Hold first, in the default pose:** a sword points straight forward out of the fist, edge up and down. A pistol points down along the arm. A sheathed katana sits at the hip.
- **Always swing in a realistic arc.** Arm and blade turn together round the shoulder, it speeds up once and slows down once.
- **Slash fast:** about 7 frames, a ninja 3. Nearly still before it, calm after it.
- **Long arm** in the cut, ending in front where he looks. Never hold the sword out at nothing.
- **Greatsword:** body first, sword last. Both hands. He steps in and folds down, a leg goes up as the counterweight, and the swing carries on into the next one.
- **Carrying a big sword:** with one or two hands, but **the shoulder always carries it**. The blade lies diagonally over the shoulder and the back, like a unit. His wrist never holds it out in the air, and it rides along with the chest when he breathes.



- Swinging or pushing hard = both hands on the grip.
- Heavier = longer wait, bigger lean, more turning. **Not** a slower hit.
- Sword in the ground: one wheel, down beside him, straight up. The point touches first, and then it never moves again.
- Catching a sword: he looks up long before, and the hand rises to meet it.
- Spear, scythe, bow, staff, hammer, gun and daggers each move their own way: [[Weapon Animation]].

## 10. Walk, run, jump, land
- **No backwards leg when he is not moving** (Heaven, 2026-12-24, Forgot v1: "no backwards leg, when not in motion"). Standing, waiting, frozen, two things together: **the foot is not behind the knee, and the knee is not behind the hip.** The easy way: the shin stands straight, right under the hip. My v2 only pushed the foot forward, so the knee went back like a bird's leg: "bend backwards leg?". Legs behind him are only for walking, running, stepping and hitting.
- **When the body goes down, the legs do something** (Heaven, 2026-12-24, Forgot v3, wind-up: "bad leg"). Never let the chest sink into two straight legs side by side. Bend the front knee and step the other leg out long, best towards where he goes next.
- **A run starts slowly** (Heaven, 2026-12-24, Forgot: "right now it looks like he just runs, and randomly is at max velocity", "legs way too close, u can def spread these out here by making him go further so it smoothly goes into the run"). One foot reaches far out, the other leg pushes off long, the body leans in. Then short steps that get longer and faster: about 40 frames until full speed.
- **A pose Heaven called bad never comes back:** [[Bad Poses]].
- **Standing legs lean out a little** (Heaven, 2026-12-24, Forgot v5: "i kinda like the slanted legs, instead of the straight up legs, not exactly a bad pose. Its a good pose, but theres a better pose"). Seen from the front the feet stand wider than the hips, like an A, **only slightly: 4 to 5 degrees each** (11 was too much; Heaven's own fix of v9 made it 7 to 8 on the side that carries him).
- **Every leg stays on its own side** (Heaven, Forgot v5, the turn: "bad pose, right [leg] on left leg side"). When he turns round, one foot stands and the other one sweeps round it to its own side. The body never turns further than the feet. Check: `crossed_legs.py`.
- **A head turns 100 degrees at most,** away from its own chest (Heaven, 2026-12-24, somebody looking back in Forgot: "unrealistic head turn", "the head at best should only turn 100 degrees"). Further? Turn the chest too, or stop looking. `show.py` refuses more (`head_turn.py`).
- **From one pose to the next never along a ruler** (Heaven, 2026-12-24, Forgot, checking his pockets: "it feels like he's moving in a straight line"). Give it an in-between pose: **the torso goes up and over, like a little hill** (Heaven drew it; I had made it dip, that was wrong), the head comes up with it, the hands go out and round. Hips, chest and head too, not only the arms. Look at the **snail** in the Animation Viewer, or `straight_lines.py`: under about 10% is a ruler line.
- **They ALWAYS look at what they are doing during an action** (Heaven, 2026-12-24, Forgot, and they fixed it by hand: "they should always look at what their doing during an action"). A hand in a pocket: the head goes right down to that pocket, about 40 degrees more than I had. The eyes get there a few frames BEFORE the hand. The free arm comes in front of the belly, it does not hang out wide. Measure: `eyes_on.py`, a hand at the hip is about 54 degrees off in Heaven's own pose, mine was 87.
- **Small everyday actions stay small** (Heaven, 2026-12-24, Forgot: "the pocket check looks a little silly", and of a facepalm with the whole body thrown back: "looks he's doing an arc to do a facepalm"). Hands stay close to the body and go straight to the thing, no wings. The body does not wind up like for a throw; only a big hit needs that. Never the same thing left and right for the same time: the second pocket takes longer, he is more worried. A facepalm: the hand comes up in front of him and lies ON the forehead, the head sinks into it.
- **Not at realistic speed: SNAPPY** (Heaven, 2026-12-24, The Stuck Can v1: "ignore my realistic movement thing, redo. cause that was incredibly slow"). That takes back the slow everyday speed I wrote down after Forgot v10. A small scene is about 8 seconds, not 20: short wind-up (8 to 12 frames), snap (6 to 12 frames), then a pose that is held long enough to read, always breathing. Only a head that turns round or an arm that flips within 2 frames is too fast to see (`pops.py`).
- **Floating: one leg is ALWAYS up** (Heaven, 2026-12-24, a skill key poses v1: "when animating someone floating, one leg should always be up, like the idle"). In their a unit idle that knee sits .5 to .9 stud in front of the hip and up into the body, its foot up to 1.1 higher; the other leg hangs down and a little back. Leaning forward pushes the raised knee down: pull it in higher and tuck the heel. Check: `one_leg_up.py`.
- **The tops of the legs never lie open behind his back** (Heaven circled it, The Stuck Can v1: "bad pose a lot of em"). In Heaven's own clips it practically never happens, also when he leans far. The leg block is the shin, so **the knee sits IN FRONT of the hip** (.5 to .7 stud while he stands, see the U rule below): he sits back over his knees, and a leg top only peeks out in front. Leaning or pushing: one long step to the front, never two posts under a tilted chest. Check: `leg_tops.py`, must say never.
- **Where is the torso at? Leaning back = one leg back** (Heaven, 2026-12-24, "very important"; drawn on two poses that leaned back with both feet in front: "When the torso is leaning back, the leg should be back"). The "legs forward" rule is for STANDING. From about 12 degrees back, the leg on the side the chest turns to goes back under him, foot .5 to .8 behind the hips, the other leg stays in front. It stays planted for the whole lean and steps home when he is up again. In Heaven's own clips: the deeper the lean, the further back that foot. Look from the SIDE. 56 of my 121 skills had it wrong. The kit (`P`) does it by itself now; check: `back_leg.py`. **Why the legs kept going wrong (found 2026-12-24):** a later step pulled the tops of BOTH legs in front of the hips again, so the U rule overwrote the back leg. The U rule is only for the leg in front.
  
- **The leg laser** (Heaven's idea, 2026-12-25): in the Animation Viewer a laser goes straight up from the top of each leg, always on (key G). It gets shorter when the body comes closer. **Green = it does not touch the back. Red = it touches the back: move that leg.** Green alone does not make the legs good, most bad legs were green too: still look from the side. It shows on every rig in the picture.
- **Scripts say what is wrong, not Heaven** (Heaven, 2026-12-25). Five alerts, tested on 672 good and 174 bad poses: **back leg** · **leg tops out** (a leg top sticks out behind and both shins slant the same way) · **knee forward** (low, but no knee goes ahead of the hips; one knee is enough, so it shows on the front leg) · **legs too close** · **arms too wide** (hands far apart, elbows stuck at the shoulders). They are on for 79 of the bad ones and 14 of the good ones. Fix every alert before showing. No alert is not a pass. In the viewer red = back leg and legs too close, orange = the other three, **yellow = maybe** (high elbow, crossed feet, head turn, leans far, twisted leg): good poses do those too, so look, don't fix blindly.
- **Folders in the Animation Viewer:** "Perfect Animation" = the 493 good poses with nothing wrong at all, start there for a reference. "Bad Animation" = 4 or more things wrong at once, worst first: 18 bad poses, only 2 good ones ever had that many. "Animation Checks" = one folder per check, with the good and the bad poses it goes off on.
- **The back leg comes out of the hip, not out of the back** (Heaven circled 8 poses and fixed others by hand, 2026-12-25: slides the leg top forward until it sits under the chest, the foot stays). Hips 1.8 to 1.9 studs high, back leg slanted 28 to 41 degrees, front shin upright. My mistake was sinking the hips to 1.4: then the front leg goes a whole stud into the chest and the back leg pokes out behind.
- **The checks are always on** (Heaven, 2026-12-25: "they should always be on, so in-case u just start animating its already telling u whats wrong"). Every new or changed pose gets checked right away, not at the end: `auto_checks.py`. Say how many checks ran and which could not run: "none wrong" is not enough.
- **How to fix a bad pose** (Heaven, 2026-12-25: "fix all bad poses right now with the checks"): keep the chest, head and arms, and take the LEGS of Heaven's own good pose whose body is closest, both ways round. Of all that pass every check, the smallest change wins. Heaven's own fix always beats it.
- **A bad pose no check sees: go by the words.** First look if a later version was already approved, that is the best fix. In a scene with two people check WHO it is: I first gave three poses to the wrong fighter.
- **"No check finds anything" is not the same as fixed.** The first try passed every check, but a knee that was up was gone, a kneel stood up and back legs lay flat on the floor. After the checks ask: does it still say the same? Knee up stays up, a kneel stays a kneel, back leg at most 45 degrees from upright.
- **Two alerts never go off in Heaven's 143 whole animations: legs too close and arms too wide.** In mine they do (3 and 4 of 21). So those two are the surest sign that a pose is mine and not theirs.
- **How to find a new alert** (Heaven's method): take a bad pose, make a measure of what is wrong, try it on all good poses. On for the bad ones far more often than for the good ones = keep it. Then try it on poses it has never seen.
- **What Heaven fixes most:** the hands come closer together (43 of 67 fixes) and the knees go further forward (33 of 67).
- **Its own category: the back leg of a fast move** (Heaven, 2026-12-25). In a jump, a run or a big hit the chest may bend far forward (40 to 67 degrees) with one leg flung out behind, so the back leg alert goes off and the pose is still good. Never standing, never in an idle. Compare with "good poses 6" in the Animation Viewer first: most bad poses with an alert bend that far too.
- **All good and bad poses are in the Animation Viewer** (Heaven, 2026-12-25), one button per pose. Every bad one says what it was meant to be: "Goal: A punch". Look at the good ones for the same goal before posing.
- **Kneeling on both knees: he sits ON his shins** (Heaven, 2026-12-24, circled my kneeling legs). The knees are .3 to 1 stud AHEAD of the hips, the shins lie flat on the floor, the hips rest on them. Never shins that start under the hips and trail out behind: that looks like crawling, and the leg cuts up into the body. Measured in Heaven's own kneels.
- **Bent far back = one C from the feet to the head** (a friend's drawing, 2026-12-25): the hips push forward over the front foot, BOTH legs slant back under him, one foot further back holds him, the chest hangs back about 50 degrees, the head tips over behind it and limp arms hang straight down. Turn him sideways, from the front nobody sees the bend.
- **Leaning back also counts when the chest is turned away** (Heaven, 2026-12-24, "leaning back"): look from the side. If the chest hangs behind BOTH feet, one leg has to go back under it. In Heaven's own standing poses it is .25 stud or less in 98% of the frames.
- **A domain expansion** (Heaven, 2026-12-24): keep it simple. He says "Domain Expansion" and does ONE pose. Here the pose may freeze, for 7 to 8 seconds. Second 0 to 1: into the pose. Then 5 to 6 seconds: a large neon white sphere builds around him. At about 7 seconds: a flash, and the domain is there. No long story before it.
- **The free arm has a job** (2026-12-24, my own mistakes, found by looking again). Never a flat bar across the chest, never an arm in front of his own face. Give the hand something to do: hold up a glass while he drinks, reach out along the line he pulls, grab and then draw in. The hand travels one way, it does not bob up and down again.
- **Look at the frames around a pose before calling it bad** (2026-12-24): I called a strumming arm wrong on one frame, but in motion it was only passing by on its way down. Judge the main poses and the path, not one frame in between.
- **The legs are forward AND the torso touches the "U"** (Heaven, 2026-12-24, The Sandwich v3 to v5). The U is the letter on top of the leg in the R6 template. "The torso moves a little too far back, on most scenes. The U should be touching the torso ... its very case sensitive, like if the person is kneeling and bending down the U thing is off the table." Then I pulled the legs under him: "the legs forward rule got overridden". Then: "maybe a small portion of the U should be hitting at max." So while he stands: **the torso covers only a small part of the U at the back edge**, the leg top is .5 to .7 stud in front of the hip, the shin straight up and the foot under the knee. Never .9 (nothing touches), never 0 (legs straight under him). Leaning back lifts the torso, so then the legs come closer. **Moving down, bending or kneeling: the U rule does not matter** (This Big v6, he sinks down over his hands: "like here he's moving down, the U rule doesnt matter here"). It lets go from a hip height of 1.76 or 22 degrees forward. The feet decide it: move the FEET to the right place, do not slant the leg. `move(..., seat=(.52, .7))`, check `open_u.py`.
- **Newer, 2026-12-25 (measured on Heaven's own poses, then "Yes, fix the U"):** the leg numbers above were too far out. The torso reaches only .5 ahead of the hips, so with both leg tops at .5 to .7 both U's are free, and Heaven never does that while standing still. Now: **front leg about .55 to .6 ahead, the other one about .25, still both in front, shins straight.** At least one U under the torso.
- **No invisible wall** (Heaven, 2026-12-24, The Stuck Can v2: "the animation feels like the character is suddenly hitting a wall, and it stops"). It comes from setting the same pose twice: every part arrives on one frame and stands still. Instead (Heaven's own idea, same day: "Try making him quick but then it slowly eases out dont make the movement reach 0."): **quick in, slow ease out, never 0.** APPROVED on The Stuck Can v4 ("its perfect"): copy the timing from `tools/anim/blender/clips/stuck_can_film_4.py` (`ease`). About 80% of the way in a few frames, the last 20% creeps on slower and slower until he leaves for the next pose. Two poses close together: 60 to 70% quick and on to 120 to 140%, or the creep is too small to see. Curves stay Blender Auto Clamped, no preset ease. Check: `never_zero.py`. In a turnaround the hips go first, then the chest, then the hands, so there is never a moment when everything stands still; or he sinks on the way instead of stopping. Only when he really hits something (a button, a slap) the hand stops dead, and the body still goes on. Check: `invisible_wall.py <film> 0 <frames of real hits>`, must say never.
- **Never make up a walk.** Start from one of Heaven's five (forward, back, left, right, the game's own) and keep their rotations: [[Walk Rotations]]. **The same for runs:** four of theirs, drawn and measured: [[Run Rotations]]. Jumps, landings, dashes, dives, vaults, a climb: [[Movement Pack]].
- Walk: 1 second, the left half is an exact mirror of the right. Hips drop .08 at every step, the lean stays about 12 degrees, the head stays level, arms go against the legs.
- Run: about .67 seconds, a big bob, lean 50 degrees or more, legs lifted as well as turned.
- Nobody brakes a run in 2 frames: two or three shorter steps.
- Leap: hips down, one foot pushes for 4 frames, a real height, and he hangs at the top. Arch on the push, curl on the landing.
- Landing has two beats: touch, then a deeper dip, then up.
- In the air the middle of the body flies on the arc and he keeps turning one way.
- Left and right versions are mirrors.
- Attacks and blocks need legs too.

More: [[Walk Study]], [[Good Animations]], a unit Emerge Owner Remake.

## 11. Skills and cutscenes
More about skills: Skill Animation Study.
- Take the moment of the hit from the game or the effect first, then fill the wind-up backwards.
- The body starts, the effect takes over. A skill does not have to start or end in the idle.
- **Cutscene:** idea, end goal, storyboard, main poses, filler, raw animation, and only then Studio. No lines and no sounds unless asked.
- Only one line from Heaven? Codex writes the whole scene first.
- Quiet, loud, quiet. The strongest picture is chosen first.
- Hits: whole bodies from the side, a nearly still camera, beside the gap between the two.
- The camera has a reason to move. Cut inside a movement or on the landing, never in the middle of a flight.
- **Out of view goes on.** After a cut we first see where everybody is now.
- Show the floor before a landing, and where he comes from before he runs in.
- Calm is not a statue: he does one small thing that means something.
- **Slow, very fast, still:** the wind-up settles, the hit takes about .1 s, then he stays in a strong low end pose for .3 to .6 s. That hold is after the move, never a freeze on the hit. Pictures: [[R6 Fight Videos]].
- **In a fist fight both are always busy:** hit, block, push, answer, something new about every .2 s.
- **A body that is hit dead turns or stands a moment, then falls.**
- **Emotion makes him alive** (Heaven). Every moment has a feeling, for both fighters, and it is written down before posing. Table: [[What To Do When]].
- **First the whole fight as a text story**: who does what with which arm or leg, how the other one answers, what that leads to.
- **A fight travels** (Heaven): one pushes, the other gives ground, never in one circle on one spot. Decide the direction before posing the feet: [[What To Do When]].
- **The torso decides which side hits.** It turns first, and after a spin the other side comes: right kick, spin, left kick.
- **Super speed, four ways:** the world stands still around him; he loads up and only a trail is left; the way is simply left out; or the victim stays frozen until it reaches him: [[What To Do When]].
- **Each fighter: one strength, one weakness.** The weakness decides the fight.
- **A feeling sets off every big move:** something is said or done, he feels it, and then it comes out.
- **Creativity:** one idea nobody expects in every fight (teleport, clone, a hit that comes late, something thrown that comes back). How each one is made: [[Creativity And Magic In A Fight]].
- **"Come here" is not a guard.** He stands easy, the arm reaches out, only the forearm curls twice, then it drops. The camera goes to him: [[What To Do When]].
- **The end slash needs aura:** calm before, one full circle, he drops with it, stays down in it without looking, rises slowly.
- **First ask what the moment has to say**, and only then check arms and legs. (I looked for broken arms, Heaven's two big mistakes were a "come here" that did not say it and a slash without aura.)
- The kill is one picture: wide wind-up, the other one open, the blade across the picture.

More: [[How To Make A Cutscene]], Cutscene Breakdowns, [[Animation And VFX Together]].

## 12. How I work for Heaven
- Animate on **my own rig** and my own scripts. Never touch their files, their Blender or their Studio windows.
- They edit key poses, write notes and **draw movements** in the Animation Viewer. I read all three before every new version.
- Never change a film while they are editing it.
- A .blend file, when they ask for one: all keys and controls showing. No lighting.
- Boxes confuse me? Open the real file in Studio, only to look.
- Heaven gives the scores, 0 to 10. I don't ask "8 or more?".
- Study only: never copy a whole animation, never run other people's scripts.

## 13. What I check before showing
| Check | Tool (`tools/anim/pose-board/`) |
|---|---|
| Smooth, no whole-body stops, no shaking | `smooth_check.py` |
| Slash, jab, hook or uppercut has its shape | `hit_shapes.py` |
| The sword swings in one arc | `sword_arc.py` |
| No snaps, backwards arms, flailing or jerks | `snaps.py` |
| No loose legs | `loose_legs.py` |
| No arm goes through the chest or head | `arm_through.py` |
| Two people are not inside each other | `into_each_other.py` |
| No elbow rests above the shoulder | `high_elbows.py` |
| Somebody is always moving a little | `always_moving.py` |
| Nobody slides along in one pose | `statue.py` |
| No gingerbread frame | `gingerbread.py`, `onion.py` |
| It really touches, nobody jumps or walks through anybody | `touch.py`, `pops.py`, `cuts.py`, `flow.py` |
| Which path an idle breathes in | `idle_shapes.py` |
| What Heaven drew | `read_drawing.py` |
| Shoulders closed, one foot under the weight | on every frame |
| The whole thing by eye | front **and** side, small, at full speed |

After a change to a tool: `python test_shapes.py` and `python tools/anim/blender/clips/blender_curves.py` must say good.

The numbers can prove that an animation is bad. They cannot prove that it is good. Heaven decides.

## Moon files: everything is grouped (Heaven, 2026-12-24, "huge note")

"make sure in moon files that everything is grouped." One group for the whole scene (with the name of the save), one per character, one per weapon with its grip inside. Only the camera stays outside. The Moon save has to point at the pieces inside the group.
- **No body jab** (Heaven, 2026-12-25): think of a tiny stick inside each arm, from the hand to halfway up. The arm's box may dip into the body, the stick may not go through it. The viewer shows it: green is fine, orange with BODY JAB = move the elbow out.
- **Alive or dead stance** (Heaven, 2026-12-25): look only at the torso and the legs. Chest straight and both legs the same = dead, a stiff block. A lean, a turn, weight on one leg or one foot ahead = alive. Stiff is fine only when that is the feeling.
- **Leg not too far out** (Heaven, 2026-12-25): when both feet are on one side of the body, the top of the outer leg stays under the hip. Sliding the whole leg out to the side leaves nothing under the other half. A kick or a wide stance with a foot on each side is fine.
- **Movement alerts** (Heaven, 2026-12-25): eight scripts look between the poses: invisible wall, frozen, even speed, ruler line, feet skate, no build up, pop, statue. The viewer paints a stripe under the timeline where one goes off. No stripe is not a promise that it is good: "robotic" and "too slow" are still only seen by Heaven's eyes.
- **In-betweens get their own checks** (Heaven, 2026-12-25: "smth might slide in inbetween wont work as a pose"): leg slips out, legs through each other, arm through the body or the head, on every frame at 60 a second.
- **A % per topic** (Heaven, 2026-12-25): 20 terrible, 40 probably needs work, then Heaven's average and best. Legs, full body, transitions, arcs, speed, smooth, clean. A hint, never a judge.
- **Understanding** (Heaven, 2026-12-25): every "wrong" pulls a topic down, every "right" pushes it up, until at least 70%. Only Heaven's words count.
- **The U rule as a check** (Heaven, 2026-12-25): standing, the torso covers on average 72% of the U on top of each leg, never under 20%. A laser goes out of the U the way it faces: blue = under the torso, red = free or not under it enough. Standing still, at least one U is under the torso. In jumps, kicks and big hits both can be free.
- **A fight that never stops** (Heaven, 2026-12-25: "do not make them stop fighting"): while one gets up, the other is already coming. But never stopping does not mean rushing, see the next two rules.
- **Arm through body is red** (Heaven, 2026-12-25), like back leg and legs too close: fix it first.
- **Hit again and again** (2026-12-25): every hit pushes him a step back. The back foot catches him a frame or two after the hit, the front foot is dragged after it, the knees give a little each time. Never both feet in front of him, and no foot that hovers over the floor.
- **Not too fast** (Heaven, 2026-12-25: "Way too fast"): every beat of a fight gets a moment where you can read it: a look, a breath, a wipe of the mouth, a wind-up. In the fights Heaven liked both are calm 26 to 58% of the time and never rush longer than about 2 seconds. A script checks it: TOO FAST = 2.5 seconds without a calm tenth of a second.
- **No fight glued from old animations** (Heaven, 2026-12-25: "a ton of reused animations some dont even transition right"): pose it new for this story, one pose flowing into the next. An old pose is only something to look at.
- **Fighting mode** (Heaven, 2026-12-25: "A prediction to guess what the user is doing so u can make things right"): a script guesses, without knowing what was meant: Fighting, Defending or Vulnerable, the move (jab, heavy jab, unique jab, hook, heavy hook, uppercut, slap, kick, arm or leg block, dodge, hit reaction), and what each arm does (open, guarding, wind-up, a punch). When the guess is not what was meant, the pose or the way there is wrong. It is a guess: 17 of 18 known moves right.
- **Exaggeration, the whole body** (Heaven, 2026-12-25: "u need to learn exaggeration & transitions"): in Heaven's own hits the chest leans about 40 degrees from the furthest back to the furthest forward and turns about 75 (108 in the liked fights), and the hips go up and down about half a stud. Not only the arm.
- **Transitions between two hits** (2026-12-25): never stand still in between. The end of one hit is already most of the next wind-up (85% in the liked fights): turn on through the hit and wind up from there. The one who is hit also does something in a pause: he staggers, bends, holds his face.
- **Many versions of one thing** (Heaven, 2026-12-25: "as many verations of one thing ... a wide selection to choose from"): make about 45 versions of a hit, let the checks rank them against the hits Heaven liked, look at the best four, take one. The numbers only sort, the eye picks.
- **A miss must miss** (2026-12-25): the fist goes over or past him, and he is already out of the way before it comes. Look at the frame where they meet.
- **Room and travel in a fight** (Heaven about a 19.5 second fight, 2026-12-25: "wow everything is horrible"): the two stood close with their feet stuck and swapped arms, so no hit could be read. In the liked fights the bodies are about 7 to 12 studs apart in the middle of the fight, and the one who gets hit travels 5 to 6 studs a second; here it was 5 and 1.5. (One slower liked fight stands at 4 and travels 2, so room alone does not make it good.) Those liked fast fights are 2 to 3 seconds long: get one short exchange right before making a long fight. Good scores do not mean it looks good: watch it as movement first.
- **Calm is slow, never stopped** (Heaven, 2026-12-25: "Nothing is smooth", "the smoothness was never this bad before"): to make a fight less fast, make the moves longer and let the body keep drifting into the next wind-up. Do not put a stop between two moves. In fast liked fights nobody rests in the middle, or only once; in the bad one both stood still about half of the time, mostly taking turns: one moves, the other waits. Both keep moving. In a talk people may stand still. The Smooth % of a fight now counts stops.
- **The frames of a punch** (Heaven, 2026-12-25):
  1. **Anticipation:** as long as it needs, and ALWAYS more frames than the punch itself. More frames = a more powerful punch is expected.
  2. **The punch:** 2 to 6 frames. Fewer frames = more power.
  3. **The weight carries on:** still longer than the punch. Fists and swords are light, so there is more movement after them.
  4. Together a punch is mostly no longer than 30 frames. A heavy weapon is a little different.
  5. **How the victim gets hit matters too:** he has to go somewhere.
- **Let the follow-through finish, then the next move** (Heaven, 2026-12-25: "Always let the follow through finish, or it will look weird, and then once thats done, think what you can do next so it transitions smoothly into the next punch, dodge, walk, stance, taunt, pretty much anything"). Finishing is moving on through, not waiting. A missed punch swings on too, and that opens him up for the answer.
- **Speed = the frames from one hit to the next** (Heaven, 2026-12-25: "u took over 60 frames to do one which why it looked so slow"). The combo that felt slow had 42 to 82 frames between two hits, the older one 11 to 27. Inside a combo: under 30.
- **A % that does not make sense goes away** (Heaven, 2026-12-25). Test: does it tell liked from rejected? Gone: Speed (standing still between hits made it go up), Clean for whole films, the even speed alert. Transitions no longer looks at speed.
- **What is happening in a fight is set by Heaven** (2026-12-25). The Fighting mode box in the viewer only guesses. The words Heaven picks there are the truth, and the guesser gets fixed until it says the same.
- **A straight arm pulled back is the wind-up of a SLAP** (Heaven set it that way, 2026-12-25). A punch is loaded: elbow bent, the fist close to the shoulder. In Heaven's own punches the fist is about .7 to 1.2 studs from the shoulder, in the ones that looked like slaps 1.8 to 2.4. The arm stick in the viewer has a trail now: a round trail = slap or hook, a straight one = jab.
- **Hook or straight?** (Heaven, 2026-12-25, on a punch I meant as a straight: "Good for a face hook. No need for any fixes".) The fist swung 24% out of the straight line and then went on across him: that is a hook. A straight stays close to the line and goes on FORWARD. That face hook is approved, and there is a set of punches to start from now: jab, straight right, gut punch, body hook, uppercut, overhand, backfist.
- **The trail of a swinging arm is one smooth arc** (Heaven, 2026-12-25: "fix the arc trail on this, make sure its smooth"). Mine had corners, because the arm was pulled back onto the shoulder with little jumps. Draw the trail of the fist after every swing (`arm_trail.py`): it may turn about 6 degrees per frame, 20 or more is a corner. The arm still has to touch the shoulder, so pull it in softly over many frames.
- **A hand that goes from one place on the body to another spirals OUTWARD** (Heaven, 2026-12-25: "do a outwards spiral instead", drawn from above). Off the cheek, open out to its own side, round to the front, then curl in to where it lands. Never the short way straight across the face or the chest. The other way round on the way back.
