---
tags: [animation]
---
﻿# R6 combat and locomotion | Nine video studies

**Block the change in support first.** For the clearest example, step through [v02 f37–54](videos/v02-1.jpg). The claws reach high while the stance is still long. The attacker gathers onto one leg, kicks, then puts a leg down while the opponent is still folded. Copying just the extended silhouette loses both the windup and the weight.

Read the strips left to right, 12 consecutive frames per row. Yellow numbers are zero-based decoded frames, inclusive. [strips.py](strips.py) uses FFmpeg through PyAV, with no rate conversion or duplicate removal. The smaller s.jpg copies show the same samples. Some views are center crops. The fps values in [index.txt](videos/index.txt) describe only the overview sheets. Convert intervals to 60 fps with Δf × 60 / source fps. Capture repeats, playback speed and cuts limit what these intervals tell us about animation keys.

Positions below describe the screen. Lead means nearer the target, trail means away. R6 blocks show leg angle, apparent shortening and clearance. A bent or loaded leg means the hip closes toward that foot. Exact knees, IK settings, depth, pressure and subpixel sliding cannot be measured here. A hold means a readable silhouette persists, even when other parts move.

## v01 · GA_zTgfhTvftfj6O.mp4 · about 60 fps

- [Launch and rotation](videos/v01-0.jpg). Use the hatted figure and platform as stationary rulers. The figure on the right stands tall with legs nearly together through f29. At 30–37 the head and hips drop sharply, feet separate and the body folds toward the partner. The torso reaches almost horizontal at 39–42. The low base survives the first shoulder swing. At 43–49 the chest turns up and a leg trails out to screen right. By 50–56 one leg hangs below the hip while the other reaches back almost level. Both clear the platform. The last pushing sole is hidden.
- At 57–69 the hips continue up as the arms sweep around. The legs open into a diagonal split, close in projection at 74–76 and reopen on a different axis by 80–85. A compact shape persists at 87–91. [Wider view](videos/v01-96.jpg) shows the mover passing over the partner, spinning away left at 136–146 and reappearing right at 155. Do not interpolate a grounded crossover through that disappearance.
- [Second launch](videos/v01-150.jpg). Low, long split at 160–179, gather at 180–185, repeated outward accents, then a particularly clear compression at 233–242. From 243–250 the long axis whips upright, well before the legs fold over at 259–267. [Return](videos/v01-270.jpg) overlaps both bodies by 277, so a floor landing order would be speculative. [Finish](videos/v01-384.jpg) goes from stacked at 412–413 to horizontal at 415 and stays extended through 467. Treat the last 53 frames as a presentation hold. The fixed view and abrupt spacing do most of the work.

## v02 · chimera_vs_sin (2).mp4 · 30 fps

- [Kick](videos/v02-1.jpg). Left character starts narrow and upright through 28. At 29–35 the hips lower and shift away from the target, opening a long brace. At 36–41 the rear leg extends along the diagonal as the chest and claws reach forward and up. At 42–43 the claws sweep down and the body stacks over the screen-left leg. The target-side leg lifts at 44, reaches the opponent at 45 and stays out through about 48. The supporting block stays low, the chest leans away and the opponent tips back. At 49–54 the kicking foot drops into a wider base and the claws hang low. By 55–60 both silhouettes are recovering. No clear airborne gap under the support leg. White streaks follow the hand, not the foot.
- [Rising attack](videos/v02-105.jpg). Wide support at 105–110, deep diagonal sink at 111–114, compact crouch through 119. A vertical arm drive and leg extension lift the attacker at 120–123. Feet draw together then separate again on the way down at 126–130. By 131–134 the attacker is low over two feet while the opponent is still elevated. The white arcs fade over the settling shoulders through 141. The delayed victim reaction lengthens the hit without freezing the attacker.

## v03 · Video Project 49 (1).mp4 · 30 fps

[Overhead throw and aftermath](videos/v03-0.jpg). Track the two outfits separately. At 0–4 the black-clad base gathers both legs close under the trunk. At 5–11 the white torso rises while the base leans back. At 12–16 one black foot reaches screen left and the other stays nearer the load, widening the base under the deepest lean. At 17–24 the base straightens and narrows while the inverted figure's legs continue from almost parallel into a broad V. Those high feet are being carried. At 25–30 the split folds and rolls down over the shoulder in about six frames, with the supporting legs still nearly upright.

The skull insert starts at 31 and dissolves through about 44. It obscures release and floor contact. At 45–50 black is already horizontal and white is low beside it. White folds to the floor at 51–54, sweeps a leg outward at 55–60 and stays low through 71. Several poses repeat in pairs, especially 8–9 and 12–13. Keep the weight transfer and late leg fan. Do not assign the duration of the insert to a physical fall.

## v04 · fighting (1).mp4 · 60 fps

- [First exchange](videos/v04-350.jpg). White on the left pitches in at 350–359. Red edges arrive at 360–361 as black folds back. White keeps the arm long across the gap through roughly 377 while the dark hips drop. At 382–396 white comes up and turns away while black stays low. At 408–416 the black legs swing above the torso and the silhouette rolls down by 421. This is a knockback arc with the lower half following the initial upper-body hit.
- [Reverse angle](videos/v04-735.jpg). Crowded upright bodies at 735–744, sink and turn at 745–753, red pulse at 754–761. White opens away and drops as black rises through 775–789. By 797–806 the figures separate across the grass. The low moving camera, dark borders, red vignette and foreground blades obscure both soles. Use the timing of the height exchange. Neither the pushing side, knee depth nor a slide distance is defensible.

## v05 · 2026-07-08 22-07-46.mp4 · 60 fps

[Opening](videos/v05-0.jpg) holds a red front-facing leg toward camera and another set back through 22. Empty floor at 23, head rising through the plane around 33–43 and arms opening at 68–85 make this a poor example of an ordinary jump. The colored letters identify **faces** of blocks. A change from red to blue can be a turn of the same leg.

[Roll](videos/v05-126.jpg). At 126–134 the hip rises from the floor over one nearly vertical blue-facing leg. The second leg overlaps it. At 135–143 that long support tilts screen left, hips sink and the back turns toward camera. At 144–155 the legs gather beneath the rotating trunk while the arms spread to either side. At 156–160 the head sweeps low and the body tips onto its side. One red-facing block stays high across the body at 161–182 while the lower silhouette flattens. The limbs fold in at 183–194, one leg reaches down first at 195–203 and the trunk stacks over it by 209–215. [Repeat](videos/v05-404.jpg) shows the same upright, tip and floor shapes near 425, 436 and 448. The checkerboard and changing face colors reveal the rotation without a drawn smear. Ground clipping prevents a reliable two-foot plant.

## v06 · shadow wall combo.mp4 · 60 fps

- [Wall hit and retreat](videos/v06-0.jpg). At 0–9 the white attacker closes with legs trailing. At 10–18 the hips sink away from the wall, feet spread along the attack line and the upper body stays in reach. The target slides down the bricks at 19–29. The attacker maintains the reach as the target comes up at 30–40, then backs out into a long low split at 43–53. Arms sweep wide over that base at 54–64. The red object separates above the hands at 66–74. Its path is independent of the feet.
- [Dash, vault and landing](videos/v06-96.jpg). At 96–102 the trunk leads a low diagonal rush from the left, trailing leg stretched behind, front leg gathered. The gap closes by 103. Hips turn up the wall at 106–112 and both feet clear the tiles. At 115–124 the legs fold above the wall edge while the red object continues upward. The compact crest lasts through about 132. The body opens down at 133–143, reaches floor level at 144–146 and stays compressed through 151 before rising against the target at 152–161. Use the extra low frames after arrival. The overlapping black feet hide which sole lands first.
- [Reset](videos/v06-180.jpg). A second close fold at 185–194 straightens by 201–205. Small arm changes continue over a nearly stationary base from 210–248. The wall and tile lines make the travel legible without a zoom or impact cut.

## v07 · 2026-07-07 04-06-17.mov · 96 fps screen recording

[Start](videos/v07-0.jpg). Narrow tall pose to about 30. Arms open and the body inclines at 31–53. Legs overlap side-on at 65–75, then one reaches back while the other hangs under the pelvis at 80–98. The split closes by 108. The viewport angle changes, so the apparent crossing alone does not prove a crossover step.

[Repeated stride](videos/v07-210.jpg). At 210–221 one leg is long beneath the body, the other foreshortened. They pass at 224–229, open into a long rear reach at 233–249, gather at 254–263 and reverse by 270–281. The forward arm counters the trailing leg. The pitched chest carries through the pass with little visible bob. Similar long reaches around 240 and 305 are 65 capture intervals apart, about 41 frames at 60 fps. [Front view](videos/v07-810.jpg) shows why side review matters. A single long leg masks its partner at 817–828 before the feet separate around 838–849. No clear hit, effect or floor contact marker. Viewport repeats and orbit make flight duration and foot lock uncertain.

## v08 · Roblox-2026-07-04T01_45_03.416Z.mp4 · 30 fps

- [Walk](videos/v08-0.jpg). Front foot on screen right at 0–4, rear foot tucked shorter. Hips travel over the long leg, feet nearly superimpose at 7–9 and the screen-left foot leads at 11–16 with the opposite arm forward. The legs close again around 21–23 and the initial split returns at 27–30, then again near 55–58. Small rise through the pass, little lateral lean, no conspicuous flight or strike hold. [Continuation](videos/v08-55.jpg) shows the repeated exchange while the scenery moves. The following camera makes a stationary pixel a poor test for a locked sole.
- [Run](videos/v08-372.jpg) and [wider pass](videos/v08-400.jpg). At 372–376 the chest pitches forward, rear leg lifts well clear and arms swing farther than in the walk. The legs pass close at 377–379 and split again by 382–386. Around 409–414 both legs stretch away from the pelvis above the shadow. At 416–420 the reaching leg drops under the hip as the other folds back. By 423–428 the roles reverse. At 451–456 the rear leg extends almost horizontally. Preserve the moving gaps between legs and shadow. The camera swings around the runner and crops the head, exaggerating apparent stride length. No need for a speed streak.

## v09 · NO MORE GAMES.mp4 · 60000/1001 fps

[First impact](videos/v09-264.jpg). Close framing already in motion at 264–268, five red-on-black frames at 269–273, return to nearly the same close composition at 274–288. Pull back at 289–299. The glowing character reads as a broad low mass, opponent close on the left, then the gap opens at 308–323. Bright white ground burst at 324–326 silhouettes a hunched body that remains low through 335. The flash is a measurable hold in the edit. It gives no evidence of a five-frame leg freeze.

[Second impact](videos/v09-675.jpg). Red floor rays at 675–690, white burst at 691, diagonal streaks and separation through 704, abrupt close-up at 705. Red graphic frames at 721–722 and vertical streaks interrupt the close-up before the wide view at 742–746. Neither anticipation nor a complete recovery survives these cuts. Bloom, shake, cropping and overlays make specific foot support, crossing and knee action unreadable. Use this for effects timing only.

## What the videos add

| Starting point in NOTES.md | Decision for blocking at 60 fps |
|---|---|
| a unit idle, 2.10 stagger and small drift | Keep a unit for a loaded guard. v02 starts much narrower and v06 pauses close to the wall. Choose a footprint for the available space. None measures the 0.04 drift limit or confirms the 160-frame breath. |
| I16 load 20, drive 6, settle 26 | Keep the uneven spacing. In v02 the visible preparation from 29 to 43 takes 28 converted frames, extension from 43 to 45 takes 4, and the leg is down again by about 54, 18 after extension. A chained move can spend its recovery preparing the next hit. |
| U30 support pin and recoil | Keep a separate support track. v02 gives a gather after the claw sweep and a short extended hold. It does not establish a universal 11-frame torso lead or the exact recoil distance. In v03 the high legs belong to the passenger. |
| U31 scaled hop, contacts 23/25 and sink to 27 | Keep the offset leg heights and post-contact sink. v06 gives roughly 6 frames from floor arrival to the end of compression. The wall crest is longer than a small hop. The footage cannot verify a two-frame landing split. |
| Proposed 48-frame walk and 37-frame run | v08 suggests about 27–29 source intervals per walk cycle, or 54–58 at 60 fps. Try 56 with opposite lead at 28 and passes near 16 and 44. v07 suggests roughly 41 for a faster stride. Test travel speed before adopting either. |

The most useful distinction is **what keeps moving during the accent**. In v02 the victim continues back while the kicking foot comes down. In v06 the weapon travels while the body coils. In v01 the entire final silhouette holds. In v09 the edit takes over. Choose one deliberately before adding extra keys.

## Claude's finish checklist

- [ ] Name the move, source window and playback rate. Mark load, drive, contact, last readable extension, first recovery and next usable guard on the working timeline.
- [ ] Draw both footprints at each support change. Label each foot planted, pushing, sliding, swinging or airborne. Mark the intended distance and stop frame of any slide.
- [ ] Verify the rig family and parent influences. On a unit inspect Bone, Torso, both .001 attachments and .007 targets. Check .008 for flips. On other rigs verify the IK switches and evaluated output.
- [ ] Scrub front, side and gameplay views with effects off. Check the hip over the loaded foot, clear depth split, leg clearance at the pass and distinct limb arcs. Fix accidental crossing, floor clipping and straight-leg pops.
- [ ] Track evaluated soles against a world grid through the entire plant. For a a unit-style idle check drift against about 0.04 units. Compensate shared travel once. For locomotion compare stride distance per cycle with gameplay speed.
- [ ] For a kick show the gather, support, extension, recoil and next usable base. For flight show the push, unequal feet, descent, first contact and continuing hip compression. For knockback check both characters together.
- [ ] Compare adjacent frames around impact. Identify what leads, what stops and what follows through. Make every duplicate, smear or hold intentional. Check that the hit reads before adding flash, shake or trails.
- [ ] Play at target speed, then step across the loop or transition. Check foot position and velocity, hip height, arm phase and facing. Confirm the next action can start without a corrective foot teleport.


Source: `knowledge/anim-study-legs/VIDEO_NOTES.md`. Back to [[Animation Start Here]]
