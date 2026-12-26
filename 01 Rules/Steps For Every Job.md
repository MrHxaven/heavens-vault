---
tags: [rules, steps]
---
# Steps For Every Job

> [!important] Owner, 2026-12-22
> "for my rules add steps for anything I come across, so u wont end up forgetting … Planning, making, fixing"

Claude: read this first on every job. Do the main steps in order, using the list for that kind of job. A quick question or a one-word fix only needs steps 1, 4 and 7.

## The main steps
1. **Understand.** Say in one line what the owner wants. Check what they corrected before on the same kind of thing.
2. **Plan.** Read the rules for this job. Look at the owner's own work of the same kind. Ask only what changes the result, with the best option marked (Recommended).
   **A reference file or video from the owner is watched at 30 or 60 pictures a second** (owner, 2026-12-24), never at a few pictures a second: `python tools/anim/pose-board/watch30.py`.
   **Animation: say which pages, poses and clips I opened before I start** (owner, 2026-12-24: "before u continue what did u go over?"). None opened = not allowed to start.
3. **Make.** Work on a copy or a new version. Never write over an approved or original file.
4. **Check old mistakes first.** Open the list of everything the owner already fixed or called bad on this kind of work, and go through it one by one against the new work. Measure where possible. **One repeat = fix it before showing anything.** (Owner, 2026-12-22: "Instantly I noticed u made the same mistakes I fixed" ... "Add that as a step".)
   Then look at it from the front, the side and close up. Compare it with the owner's work or the reference. Run the tests.
   **Ask "what would Heaven say?"** (owner, 2026-12-24) before showing: finish "looks like he's about to ___" and find the closest line in [[What Would Heaven Say]], and [[Bad Poses]].
5. **Fix.** Fix what the check found, then check again. "Change X" means only X.
6. **Show.** Send a video or picture and the file. Say what was not checked. Wait for the owner's yes.
7. **Learn.** The owner corrected something? Write down their words, what was wrong and what to do next time, the same day, then rebuild the vault.
8. **Finish.** Only after a yes: save it as final, put it in the game, list the Packages. Publishing needs its own OK.

## Every 1:1 copy: human review
> [!important] Heaven, 2026-12-26
> "Claude & Codex eyes arent perfect, so afterwards let the person tell u exactly whats missing so it can be closer to a 1:1, and keep asking till they give the green light."

1. The checks pass? That is not the end. **Only the person can say it is 1:1.**
2. Show theirs next to mine, playing or full size. Say what I already know is different.
3. Ask: **"What is still missing or different?"** Make it easy: name the moments or pieces with numbers, so "3 is too thin" is enough.
4. Write their answer down word for word as a list. Fix every line of it, and only that.
5. Run the checks again, show it again, **ask again**.
6. Stop only at a clear green light ("green light", "perfect", "it's 1:1"). Silence, "ok" or a new question is not a green light: say it still waits for their review.
7. Something they saw and the checks did not? Teach it to the checker, so it is found by itself next time.

For effects see also `tools/vfx-check`, for UI [[UI 1 to 1 Copier]].

## Turn it into a skill (always)
> [!important] Heaven, 2026-12-24
> "add that to vault aswell, to turn things into skills. Since that is better"

**A page is something Claude has to remember to read. A skill loads by itself and says what to do first.** So when a kind of work keeps coming back, or its rules are spread over more than about three pages, it becomes a skill.

1. **Collect:** read every page about it, in full. Not from memory.
2. **Find where two rules fight.** Put them in one table: "what is happening now?" and which ONE rule wins. This matters most.
3. **Keep it short.** The order of work, the table, the checks, what never to do. The skill links to the pages and opens them live, it does not copy them, or it gets old.
4. **Say when it starts** in its description: which words, which jobs.
5. **Test it blind.** A helper gets only the skill and an old mistake. Does it find the mistake and the right fix? What was unclear? Fix that.
6. **Install and show it:** source in `tools/<name>/SKILL.md`, a copy in `~/.claude/skills/<name>/`, and a page in this vault.
7. **Keep it alive:** a correction changes the skill the same day, then copy it again.

Already skills: `/HeavenAnimator` ([[Heaven Animator Skill]]), `/HeavenVFX` (Heaven VFX Skill), `/HeavenSFX` ([[SFX Designer Skill]]). New ones are called `/Heaven...` too (Heaven, 2026-12-24).

If the same thing misses twice, stop guessing. Ask for a key pose, a picture or a reference.

## When the owner only says "bad"
> [!important] Owner, 2026-12-22
> "if something is bad. all I say is bad? Give me a selection on why? … I can multiselect which one, and also which pose #"

Claude: don't guess. Send one picker (tick as many as fit), then fix only what was ticked.

**Which pose?** 1 to 4 · 5 to 8 (more poses: group them; a clip without poses: ask for the part, such as wind-up, hit or ending)

| Body | Movement |
|---|---|
| **Anticipation:** wind-up missing or too small | **Timing:** too fast or too slow |
| **Posing:** boring, not exaggerated, unclear shape | **Stiff:** stops, or doesn't flow together |
| **Leg positioning** | **No weight:** floaty, or off balance |
| **Weird arms** | **Weapon or clipping:** bad hold, gaps, parts going through |

"Other" is always there for typing something else. If the owner already said why or which pose, don't ask that part again. For VFX, UI and the rest, use the same picker with reasons that fit.

So the numbers are easy to use, **every key pose picture and video shows its pose number**. Write the answer in [[How Heaven Animates]] the same day.

## Animation
**Everything on one page: [[Everything About Animating]].** Rules: [[Make Everything Flow]] · [[How Heaven Animates]] · [[Weapon Animation]]

**VERY IMPORTANT: never a ready-made ease** (Heaven, 2026-12-24). Blender's Auto Clamped or Automatic curves, every part keyed at its own time, and run `smooth_check.py` before showing. See [[Make Everything Flow]].

**The goal** (owner, 2026-12-23): "be able to one shot an incredible animation". So never guess: use the saved pictures and numbers. "Also always have some free room": the library helps, it is not a cage. Something new is always possible.

**Only one line from the owner?** ("make a 10 second dark cool sword animation") Codex first writes the whole scene in 2 to 7 paragraphs (`tools/anim/director/`), so nothing is left to guess. Send the text along, the owner can change it before anything is made.
1. **The idea:** theme and personality in one line. If the moment calls for it, does the character have the **aura** (= cool)? It depends on the skill. Find 2 or 3 of the owner's clips of the same kind of moment.
2. **The end goal** (owner, 2026-12-23): how does it end, and what is the one picture people remember? Decide this **before** any pose, then every pose builds to it.
   **Key poses are edited in the Animation Viewer** (Heaven, 2026-12-23: "from now on this is how imma edit key poses"). So give every film named key poses (`marks` in `save()`), and send no key pose .blend unless asked.
   **No rendered video** for a raw animation (Heaven, 2026-12-23: "no need to render and send it, im looking right at it now"): saving it into the viewer is showing it.
   **Show it live:** write every draft to `tools/anim-viewer/live/`, Heaven watches in the Animation Viewer. Look at the purple lines yourself: a knee and an elbow must bend like a real one.
   **What does he do?** Look up every action in [[What To Do When]] (punch, miss, duck, grab, land ...) before posing it.
3. **Storyboard** (owner, 2026-12-23): the whole thing as one row of small rough pictures, in order, with rough times. For a skill 4 to 8 pictures is enough. Does it read without words? Then go on.
4. **Weapon:** set the hold in the default R6 pose and show the owner **before** animating.
5. **Main poses:** take a **whole real pose with its own legs** (Pose Board), never empty numbers and never pieces of one (owner, 2026-12-23: "Legs once again, It feels like im watching lego pieces fight"). Only the arm that hits may change. What does the waist do? Then legs, chest, arms, head. Say what **every** limb does (owner, 2026-12-23: "take note of how they move all the limbs aswell"). Every key pose is a different, strong picture, calm ones too.
   **Every move gets its key poses in this order** (new rule): "New key frame posing. Always do the Anticipating, the action, and the end and overlap, if needed, which most likely will with my realism rule." (Heaven, 2026-12-24)
   1. **Anticipation = wind-up:** he loads, the other way first.
   2. **Action:** the hit, the miss, the jump itself.
   3. **End:** where it leaves him.
   4. **Overlap:** what comes later than the body (arms, head, weapon, the weight that carries on). Nearly always needed, because the movement is semi-realistic.
   Before posing, write the list per move: which pose is which? An empty place = a missing key pose. The end of one move may be the anticipation of the next one.
6. **Filler:** hips first, the rest follows a little later, feet planted, never fully still. The weapon stays still in the hand. Always 60 fps.
   **Fluid like the references** (owner, 2026-12-23: "the animation should feel fluid like all the references"). On a hit only the fist stops. The body turns on, slows down softly, and that turn is already the wind-up of the next move. Needs more time? Take it (owner: "never rush greatness, if u need to extend the time to make it feel right, always do so").
7. **Remake unneeded movements** (owner, 2026-12-23: "I feel like theres to much unneeded movement", "make that a new step, remake unneeded movements"). Before anything is shown:
   1. Say the clip in 3 to 5 plain moves (arms crossed, hands up, hands down, arms crossed).
   2. Go through it and name every step, turn, look and arm swing that is not one of them. Each one goes out, or is made again as part of a move that counts.
   3. Measure how far the feet, the hips and the head travel, before and after. It should go down.
   4. Look again: still not frozen? Breathing and a little drift stay ([[Make Everything Flow]]).
   For a victim: one reaction per hit, then back into the same stance.
   **Carry the weight** (owner, 2026-12-23: "let me carry the weight of the punch, then transition to the next punch"): after a big hit the whole body goes on past it, a step catches him, and that step loads the next move. No slow motion, no hit freezes.
   **Liked = finished** (owner, 2026-12-23: "v1 is good"): don't make a v2 of something the owner likes unless they ask.
8. **Compare with the loved files** (owner, 2026-12-23: "remember to compare yourself, all those animations I sent had good posing you had plenty of references to use from"): put every main pose side by side with a pose of the same kind of moment from Pose Board, then compare the numbers (hips, lean, twist, step, arms). Weaker than the reference? Fix it **before** showing. Learn from it, never copy a whole animation.
   **Old mistakes:** `python tools/anim/blender/clips/compare_owner_poses.py <poses.json>` puts Unit A's new poses next to the owner's fixed ones; other units: compare with their own fixed poses. Then read every "I did / Heaven did" table line by line.
   **Feet in the floor:** the middle of the sole stands on the floor and the corner goes in when the leg leans (`scene_kit.Sole = True`, `Sink = .3`). Table in [[How Heaven Animates]].
   **Legs:** in every pose and every frame, one foot is under the body's weight. Never both behind (the owner had to say it more than once).
   **Check:** front and side of every key pose, no shoulder gaps, nothing through the head or body.

   **Checking key poses Heaven fixed** (owner, 2026-12-23: "My poses are just references. If smth doesnt make sense, just revert it back. 9/10 imma tell u to also revert it back"):
   1. Save every fixed pose as a reference first (`keep_fixes.py`).
   2. Put the pose into the motion and watch the seconds before and after it, not only the still.
   3. Ask: what is he doing here, and does this pose show it? A punch must be a real punch, even when it misses. A held blade stays held.
   4. If it does not make sense in motion, **put my own pose back. Don't ask first.**
   5. Tell Heaven which poses went back and why, and take those out of the references again.
   **The guard and the onion** (owner, 2026-12-23: "use an Onion Rig", "update ur animator to help you ... something to stop you from making those mistakes"): `gingerbread.py` has to say yes to every main pose, and in the onion picture the white wire of the real pose has to fit. **[[Anti Gingerbread]]** counts for every frame.
   **Bad posing twice?** Show new still poses first, big and numbered, before the motion is made again.
9. **Show the raw animation first** (owner, 2026-12-23: "Send the raw animation first, always before "Finalizing" in studio"): a 60 fps video of only the plain blocks, pose or frame numbers on it. No lighting, no effects. Only after their answer is anything finished in Studio. Only "bad"? Use the picker above. Still not liked? Send the key poses. The owner fixes them, Claude does the filler.
10. **Learn:** add an "I did / Heaven did" table.

## Cutscene
> [!important] Owner, 2026-12-23
> "Follow these steps when making a cutscene: The idea. The end-goal [will most likely end up either killing someone based on what ive showed u]. Storyboard. Main Poses, you pretty much usual things movies directors do, but without the whole lines, sfx, and.. you know. make sure to write all that down"

1. **The idea:** who are they, what do they want, and what is cool about it, in one or two lines.
2. **The end goal:** how it ends. Most likely someone gets killed. Pick the last picture first, then work back to the start.
3. **Storyboard:** one small picture per shot, in order: who is in it, how close, from where, what moves, how long.
4. **Main poses:** the strongest pose of every shot, for both characters, seen **through that shot's camera**. Pick the last hit's picture first. Then compare each one with Pose Board, run the guard (it also stops hits from behind, look at the yellow and white pointers), and fix the weaker ones.
5. **Then** the filler and the camera moves. No spoken lines and no sounds unless the owner asks.
   **Out of view still counts** (owner, 2026-12-23: "the scenes should also make sense out of view ... afterwards it seems it just suddenly teleported into the fight"). While the camera looks somewhere else, everybody goes on with what they were doing, and when we come back we first **see where they are now** before the next hit. Check every cut: the last picture, the first picture after it, and what each body did in between.
   **No hit freezes** (owner, 2026-12-23, later the same day: "dont do hit freezes"; this replaces "only on the final hit"). Every hit flows on, the last one too. Before that it was: freeze only on the final hit (2026-12-23: "don't hit freezes everytime. Hit freezes usually happens on the final hit, before or when it ends"). All other hits go straight on. No slow motion on hits either (2026-12-23: "dont do slow mos either"); only a quiet moment, like the sword in front of the moon, may be slow ("thats cool").
   **Then remake unneeded movements** (owner, 2026-12-23, step 7 under Animation): for every shot and every fighter, take out each step, turn and arm swing that does not tell the story.
6. **Send the raw animation** (owner, 2026-12-23: "Send the raw animation first, always before "Finalizing" in studio"): plain blocks through the film's own camera, 60 fps, frame and shot number in the corner. `tools/anim/blender/raw_video.py` makes it. Wait for the owner's answer.
   **What not to do in a fight** (owner, 2026-12-23, learned on the fist fight of Heaven's first film: "Still a little bad", then "way better"):
   - Don't stop after a punch. The body goes on past it, and that loads the next one.
   - Don't freeze a hit, don't slow it down, don't hold a pose so that it can be read.
   - Don't let the one who is hit snap into his pose and stop dead. Fast at first, then slower and slower.
   - Don't let him react late: he reacts on the frame he is touched.
   - Don't leave him standing still until the next hit. He is thrown, staggers, sways.
   - Don't move the hitter backwards to load his next punch.
   - Don't film a fist fight from far away in one long shot.
   - Don't stitch his poses out of unrelated clips.
   - **Don't make a new Moon file by yourself** (owner: "dont make anew moon file"). A new version of an animation is raw video only. A Moon file only when the owner asks for one.
7. **Finalize in Studio:** the set, the light, the effects, the 60 fps video.

### Two characters in a fight
Go through this list before the raw video. Every line is a mistake I really made (2026-12-23).
1. **Hit with the arm the camera can see.** A punch or a miss with the far arm is hidden behind two bodies.
2. **Nothing in front of the fist,** also not the other fighter's hanging arm.
3. **Does it really touch?** Measure it on the finished motion (`touch.py`). A fist goes 0.3 to 1 stud in. A blade: `flow.py blade`.
4. **Nobody walks through anybody.** `flow.py through` lists every frame. Give him room to pass.
5. **A miss keeps going.** The arm sweeps on and the body falls after it. It never hangs in the air.
6. **A belly blow or a kick folds him:** hips fly back first, head, arms and legs are dragged behind toward the attacker.
7. **Every reaction is a different picture:** folded, thrown to the camera, thrown away from it.
8. *(Old, from before "dont do hit freezes":)* **the freeze sits on the frame after the last cut is done:** arm at its end, both bodies readable, the whole weapon inside the picture.
9. **Play it for somebody who does not know the story.** What they can't tell you back is not clear yet.
10. **The row of hits tells a story:** one hit makes the next one possible (belly: both hands go down, so the head is free). Not every hit after the same time.
11. **The kill is one picture:** wide wind-up, the other one open, the blade across the picture, freeze when it is in. Then he flicks the blade clean, and on that flick the other one drops. More: [[How To Make A Cutscene]].
12. **Plant every surprise.** He looks up at the sword in the sky long before he catches it.
13. **The camera stands beside the gap** between the two bodies, never behind a shoulder, and we see the floor before anybody lands on it. Do two limbs of two people touch in the picture although they are apart? Move the camera.
14. **Show where he comes from** before he runs in.
15. **Calm is not a statue.** The calm one does something small that means something (he waves him in).
16. **No part jumps.** `pops.py` finds a head, arm or leg that moves far more in one frame than before and after it.
17. **Cut on the landing,** never in the middle of a flight.
18. **Try the frozen picture and the dead body first:** 12 versions next to each other, through the film's own camera.
19. **Out of the freeze: blade first, then the body,** softly over 5 frames. When does the blade leave him? `inside.py` counts it frame by frame.
20. **Before he leaps, one foot stands and pushes.** Every step lifts the foot (0.3 studs or more).
21. **His own legs stay out of his own body:** the kicking leg hangs at the hip, and in a deep crouch the knee stays back.

## VFX
Rules: [[VFX Rules]] · [[Perfect VFX]] · [[CREATE]] · [[PREFERENCES]]
1. **Ask:** remake and recolour one of the owner's effects, make a new one, or a mix? Unit kits: existing effects first.
2. **Plan:** a short brief, 2 to 4 references, and the mistakes list for that type.
3. **Make:** in the VFX Viewer first. Forge-ready, only the owner's textures.
4. **Check:** watch it play next to the reference. Every layer fades out.
5. **Show:** always a video.
6. **Learn:** the correction goes in PREFERENCES, and swaps go in OWNER_SWAPS, the same day.

## UI
Rules: [[UI Rules]]
0. **Studio on HD 1080 (1920 x 1080) first, always** (Heaven, 2026-12-25). Then start.
1. **Plan:** look at the screen next to it and copy its window, banner and sizes.
2. **Mockup:** in the game's own look, and get a yes.
3. **Make:** real instances in StarterGui. Scripts only find, copy and fill.
4. **Check:** lay it over the mockup, then test 5 window sizes, phone included.
   **Phone looks like PC** (owner, 2026-12-16 and 2026-12-23): the same screen, only smaller. No sizes in pixels. Look at it on the iPhone emulator before showing it: thin outlines, the same number of rows, dark layers to every edge. How: `specs/phone-matches-pc/README.md`.
5. **Fix:** only the new piece, never the owner's existing cards.

## Maps and scenery
Rules: [[Maps and Styles Rules]]
1. **Plan:** pick **one** style and read its sheet and the kits.
2. **Make:** blocky terrain, the water kit, only that style's trees, rocks and props.
3. **Check:** walk it at ground level. Nothing floats, nothing clips.
4. **Learn:** write a build note in `builds/`.

## Scripts and systems
Rules: [[Scripting Rules]]
1. **Plan:** find what already exists and everything that uses it.
2. **Make:** the smallest full change, in the owner's style. Never ALL_CAPS.
3. **Check:** the safe Play test, so no real saves are touched.
4. **Fix the cause**, not only the place where it showed.

## Sounds
Rules: [[SFX Rules]] · [[Perfect SFX]]
1. **Plan:** time every sound to the picture's frames.
2. **Make:** allowed sources only.
3. **Check:** measure it. Claude can't hear, so the owner's ears decide.
4. **Learn:** corrections go in SFX Preferences.

## Bugs
1. **See it happen** first, or get the exact steps.
2. **Find the cause** before changing anything.
3. **Fix it once**, in the shared place.
4. **Do the same steps again** to prove it is gone, and check what else uses that code.

## Something new
No list here fits? Use the main steps, then add a short list for it on this page, so it is ready next time.
