# Making my own VFX well

My own notes (Claude's), written 2026-12-11 at the owner's request: "make your own notes, on how u could make better VFX, so I can always u to make ur own, and it comes it well."
Read this **every time I build an effect of my own** (P-007 option "make my own", or a mix), after `PREFERENCES.md` and `OWNER_SWAPS.md`.
The owner's words always win over this page. When an entry here turns out wrong, fix it here the same day.

**Build it in the viewer first** (P-016): `../tools/vfx-viewer/README.md`. Seconds per try, so try more: look at the sheet, `--parts` and both stages after every change, and only then go to Studio.

## 1. Why my own effects got replaced (be honest about these)

From the records in `made/` and `OWNER_SWAPS.md`:

1. **I built types I had never studied.** Magic circles and charge-ups on Starfall (N-010); flipbooks used wrong on a skill (N-007, N-011). Owning the unit's pieces is not knowing the type.
2. **Generic shapes instead of the unit's theme.** A star in the middle, "+" signs on a buff, plain puffs. The owner swaps these for icons that fit the unit (spawn symbol, heart, music notes).
3. **Flat, thin looks.** "Feels kinda empty" (Healing Bloom). One layer per idea, one colour, no body behind the bright parts.
4. **Stiff motion.** 2-3 point linear curves (P-216), things that pop off (P-012), hits gone in 0.35 s (P-211).
5. **Bad textures for the job.** Chunky cartoon smoke (N-008), yellow smoke (N-012), the leaf texture (N-013).
6. **Patching a draft that missed** instead of starting again from a strong base. After two misses the owner asks for an existing effect.
7. **Not checked in the real game view.** Floors floating at head height (N-009), effects too dense or too tiny once they're on three units at game distance.

## 2. Before building: the brief (write it out, 5 lines)

- **Moment:** what the player must read (a buff landed, a hit, danger zone, a charge) and from how far away (game camera ~18-25 studs).
- **Unit theme:** the unit's colour, and **one icon** from its identity (music note, heart, leaf, skull, cross). Generic sparkles are a fallback, never the idea.
- **Size class:** buff on allies = subtle, stays out of the way; skill = medium; ult = big and long. A buff on 3+ units must not hide them.
- **Parts list:** every part type (floor, charge, burst, aura, projectile, trail, hit). Check each against `study/` (N-010). An unstudied type: study the owner's examples first, or ask for a reference.
- **References:** 2-4 from `OWNER_PICKS.md` (Praised only), from the same moment. Write down which trait I take from each.

## 3. The craft (what the owner's favourites do)

From the studies of the owner's SB-01 Jade Ground Slash and MW-01 Magma Wall (`study/slashboom-2026-12-11`, `study/magma-wall-2026-12-11`), the owner's notes, and my approved ones (NEW-022 arc, NEW-024 Void Burst). Not yet distilled here: Ember Shock Blast, White Axe Slam, Welt (read their studies when building those types).

- **Pairs, not singles.** Every important layer has a bright copy (the colour, Brightness high) and a dim or white copy (body and contrast, Brightness 0-1). Two-tone pairing (jade + gold) reads richer than one colour.
- **Mix 2-3 textures** for one element (three flame textures in MW-01). One texture repeated looks fake.
- **Timeline with a beat:** anticipation (floor slit, implosion that shrinks to 0 just before) → sharp pop (very short, very bright frames, 0.075-0.15 s, many layers) → after-glow (specs that last 0.7-1.4 s with Drag) → mark left behind (dark ground ring, scorch) → everything fades.
- **Hand-built eases, 8-11 keypoints** on size and transparency (P-216). Ease-out for things that shoot out; hold, then melt for fades.
- **Negative size start** to delay a particle without EmitDelay (SB-01).
- **Floors sit on the ground** (ray down, Y + 0.03), flat layers use Speed 0.0022, not 0.
- **Read time:** hits ~1 s overall (P-211); buffs last the whole buff and fade at its end.
- **Smoke:** soft wispy, neutral or the effect's colour, never yellow/brown, never the banned ids.
- **Flipbooks:** open the sheet, count the grid myself, match Lifetime to the frames (N-011).
- **Density follows size.** When I make particles bigger (e.g. 0.1 specs → 0.3 notes), cut Rate and EmitCount the same way, or it clutters (Encore: 45 notes/s buried the units; 9/s was right).
- **Glow budget.** LightEmission stacks and turns pink into white. Icons and shapes that must keep their colour: LightEmission 0, Brightness ~1.3; save the glow for a soft back layer.

- **Texture variety per theme (N-015, now general rule P-221: 15+ different textures, ~half flipbooks, ~40% reused with changes).** A themed burst needs several textures for its theme, not one icon repeated: e.g. leaves = 2-3 leaf shapes (one a spinning flipbook) + wind/flow strokes + a soft body. Borrowed rings from a praised effect don't carry the theme. Preview each candidate texture before building. Owner target (12-12): **20+ different textures** in a showcase effect (v3 used 23: "went from bad to good"). The praised folder averages ~13-15 textures per effect, but **~46% of their emitters are flipbooks** (`study/praised-texture-count-2026-12-12.md`); aim for that share of animated sheets too. **Reuse well:** ~39% of their textures appear on 2+ emitters (~2 emitters per texture): the copies change speed + size first, then colour + lifetime, then brightness/ZOffset, or the same layer is placed at several attachments and staggered in time. Almost never an exact copy. **Watch flipbook cell edges:** a sheet whose frames touch the cell border (Wind 14356440484) shows a hard square when drawn big; keep it small or skip it. Result (12-12): v2 "bad" → v3 "good" → v4 "pretty good"; owner: "I think u just lack textures" — know more textures (previewed + tagged) before building. **Search the VFX Forge Asset library first** (`library_search` / `library_list` with thumbnails, studio_target the open place): 7,877 sorted textures + 804 meshes, flipbook grids already marked. Thin there: nature, wind, ice, holy, music (see `chatgpt/texture-prompt.md`). More LightEmission-1 layers = re-budget Brightness at the pop, or it turns into a white blob.

- **Forge visual catalogue (2026-12-12):** every Forge texture (7,876) and mesh (804) was looked at and rated; start at `vfx-library/forge-library/INDEX.md` (best picks per theme: nature, wind, ice, holy, hearts, music, feathers, circles, toon smoke, slashes, impacts, rings, lightning, sparkles). Thumbnail-only: test in Studio before trusting. **Ignore the q rating when picking (P-220): the owner wants wide variety, so search every rating.** Watch `edge!` (square edge) and `baked` colours.

## 4. Build habits

- Start from a strong base: a studied praised structure, rebuilt in my colours and timing, then add my own layers. Don't start from an empty part.
- Make **2 quick options** side by side when the look is open, recommended first (P-206). Cheaper than 6 drafts of one.
- After **two misses** on the same look: stop patching, offer a fresh base (an existing effect per P-217, or a new structure).
- Name layers by what they are ("Music Note", "Pop Flash"), keep `MadeBy` on the root.

## 5. Technical gotchas (cost me time)
- **Recolouring a SurfaceAppearance lighter:** SA.Color only multiplies (darkens; >1 is clamped). Drop the ColorMap, keep Normal/Roughness, and colour the part (12-11 Healing Beacon).
- **Unit effects must scale with the unit** (owner 12-11): PerPart effects take a `RefSize` attribute (part height they were made on); the client scales them per unit. Enemy dummies' Torso is 0.912, not 2.
- **Beams on `VFXService.Attach` / Burst (non-PerPart):** before 12-11 the client faded only parts/decals, so beams popped off at Lifetime. Fixed (beam fade added); still give Lifetime > FadeAfter + FadeTime. Library effects come out of UNSORTED by serializing a copy (SerializationService + base64), never by editing there.

- **Filming camera (12-12):** a camera bound in one Client execute call did not hold into the next call; set the camera (RenderStepped) inside the same call that plays the effect. Effects also start a few seconds into the capture: find the pop by brightness, not a fixed time.
- **Soft glow textures (Crystal Glow 14059561458) turn into a white ball when big + bright:** keep LightEmission 0 and add Squash for a crystal shape.
- Forge skips a ParticleEmitter with no `EmitCount`, even with `EmitDuration`. Lasting layers need both.
- `Model:ScaleTo` doesn't scale `PointLight.Range`.
- Edit-mode screenshots show no particles or SurfaceGuis; preview in a Play test.
- Showcase: the test unit needs an `Animator`; first Server call after starting fails, retry; `video_capture` caps at 30 s and has no audio.
- Particle `Squash`: negative = wider/shorter, positive = taller/thinner (tested 12-11). Icons with a wide part (a note's flag) can read squished when small; +0.3 fixed it.
- Units are scaled (0.36-0.457): scale borrowed kits to the unit (size, speed, acceleration, attachments, ZOffset).
- **Decorating a mesh effect (flowers on vines, 12-11 Thornlash):** toolbox flowers are often one-sided cups whose underside uses the leaf texture: they read as green/black blobs from most angles, and a back-to-back twin makes it worse (pink+green mash). Use a solid, untextured bud mesh (owner's Forest map Flower1 `Cube.004`) coloured by the part. On curvy meshes, place by raycasting onto the surface (bounding-box placement floats). Decorations on a `VFXService.Rise` wave must copy the host part's up axis + RiseDepth/Along/RiseAlong or they drift off it.
- **Texture 14762356114 needs LightEmission 1** (N-014, owner 12-12): at 0.96 its black box shows. Any texture with a visible square: check alpha, blend and LightEmission on light and dark floors.
- **Openings (P-015):** compare the first 0.5 s of a new effect with my last two (colour hidden); if they move the same, change the source or direction of force. A gathering circle is not the default charge-up.
- **Reference first (P-014):** one gacha gameplay clip before designing (URL + timestamp + one trait to adapt, one to change).

## 6. Before sending: my own review

1. Watch the video at 8+ fps: first frames (does anything pop on?), last frames (does anything pop off?).
2. Look at it from game distance with 3 units in frame: can I still see the units? Can I read the icon?
3. Put it next to one Praised reference of the same moment. If mine looks thinner, add pairs/body before sending, not after.
4. Colours: the unit's palette, no yellow smoke, no washed-out white where colour was meant.
5. Say what I watched and what I didn't (P-005).

## 7. Open questions for the owner

(Asked 2026-12-11; answers go here word for word.)

**Owner's answer (2026-12-11):** "You'll learn as u go. Since I'll give u vfx to study." So: no upfront study batch; the owner hands me effects to study, and each study's lessons get added to this page.

1. Which of your effects is the "this is how my game looks" style I should aim at for my own: the Welt / Jade Ground Slash look (sharp pop, lingering specs, ground mark), or another?
2. How loud should unit buffs be next to skills and ults in a full match?
3. Should every draft of my own come with a side-by-side against one of your Praised effects in the video?
4. Before my next "make your own", should I study the types I haven't learned yet (magic circles, charge-ups, auras, beams, buffs/heals) from your library?

## Lesson 2026-12-13: borrowed textures can be flipbooks (owner: "a lot of flipbooks didnt work")
I reused textures from the owner's effects (Flash 15930472432 = 4x4, Embers 15841621175 = 8x8, Leaves 138965102259499 = 4x4) as single images, so the whole sprite sheet showed (a grid of blobs). Before using any id, check the grid in the source effect's emitter or in the forge-library / zonito catalogues. FxBuilder (ServerStorage.ClaudeTools.FxBuilder) now sets `knownSheets` automatically; add any new sheet there.
Also: never copy a heavy effect whole into a new one (InkSplashBurst had 166 emitters and washed the screen dark). FxBuilder refuses copies over 40 emitters.

- **Rate stacks into blobs (2026-12-13, Lightbeam/Moonlight):** a layer with Rate over EmitDuration, repeated along a line or dropped through one spot, adds up with LightEmission into a white blob, even when each particle is small. Keep rates low (≤ 20 for the main layer, ≤ 5 for glows) and check by firing each layer alone. A big square-edged sparkle (Star Pulse) close to the camera reads as a white wash.

## VelocityPerpendicular needs Speed > 0 (2026-12-14, tested)
A VelocityPerpendicular emitter with Speed exactly 0 renders nothing at all (VelocityParallel untested). Use 0.0022 for a flat layer that stays put. Check copied layers for this.

## Lessons from NEW-040 Star Crash (2026-12-21, first effect made in the viewer)

What turned a flat first draft into a flashy one, in order of effect:

1. **Keep one shape readable in the middle.** Five bright layers in one spot become a white ball. One star at Brightness 2 to 3, a slightly bigger black copy behind it, everything else in colour around it.
2. **Colour, not white:** LightEmission -1 to -3 with Brightness 5 to 20. For blue, start from a deep blue (`#1a2fd0`): a middle blue at high Brightness turns cyan.
3. **Flat floor layers nearly vanish.** Roblox fades a particle by its own size where it nears something solid: a 15-stud crack 0.1 stud above the ground keeps about 1 %. Give it 0.5 stud height, ZOffset 2 to 4, 2 to 4 copies and Brightness 20 to 70. Dark cracks cannot use Brightness, so give them more copies.
4. **Contrast in time:** hush (dark, 0.15 s), one inverted frame (0.05 s, ColorCorrection Contrast -3), then the burst.
5. **Big dark things in the air** (rocks, black crystals) make the glow look brighter and give size.
6. **VelocityParallel lays the picture's right side along the flight.** A picture that points up needs Rotation 90, or crystals fly sideways.
7. **Beams for pillars and streaks**, with Transparency going to 1 at the end: a tall particle shows its square top. Close them with a Width tween. A texture that fades at one end shows a hard seam when it scrolls.
8. **Look at the texture big before using it.** "Rock" 17465313360 looked like bats; one flipbook had a stray ball in it.
9. **Check the last frame too:** the first draft was empty after 2 s. The floor and slow stars carry the ending.

### Colour (v2, after the owner said the colouring was off)

The owner liked v1 but not its colours. The 22 artists in `refs/stylized-vfx-artists.md` showed why. For my next effect, pick the colours before the layers:

1. **Write a ramp, not a colour:** core > inner > body > edge > dark, with the hue moving (ivory > gold; rose > violet > indigo). Every layer takes a step from it.
2. **One family plus one small accent.** Two full-strength colours side by side (electric blue and lemon yellow) fight.
3. **Never `#000000` or `#ffffff`.** Dark copies: a very dark version of the body colour (`#22134a`). Core: ivory.
4. **Lower the Brightness first.** v1's blue came out electric because Brightness 10 to 70 pushed it to full. v2 uses about 1 to 5 in the air and 6 to 35 on the floor.
5. **A solid shape needs a warm flare in front, or it looks like a sticker.** A violet flare in front of a gold star turns it grey-pink.
6. **Smoke and rocks:** dusty and lighter than you think (`#8f7bb5` at Brightness 1.5, `#a48fce` at 2.4), or they read as black holes.
7. **ColorCorrection counts as colour:** Brightness 0.1 with Contrast 0.25 after the impact frame bleached everything. Use about 0.02, 0.12, Saturation 0.1.
8. **Measure it:** near-white under about 2 % of the bright pixels, except for a flash.

## Textures for the Unity stylized look (NEW-041 Phoenix Burst, 2026-12-21)
**Only when the owner asks for this look.** The default is their current style (P-227).
Star Crash mixed detailed pictures from different styles; the owner missed the "unity stylized look" and named the textures. What the studied artists do instead, and how to paint it (`made/NEW-041-phoenix-burst/claude/textures.py`):
- **The texture is the drawing.** One big shape with a hard edge and 3 to 5 flat tones. No photo detail, no fine noise, no blur. One soft glow at most, behind everything.
- **Height, then cut.** Make a picture that is 1 in the middle of a shape and 0 at its edge, cut it into tones. Dissolve = noise eats the shape frame by frame (16 frames), lower part first so fire leaves upwards. Mirror the noise for a symmetrical shape.
- **Paint the colours in.** Emitter Color white, Brightness 1, LightEmission 0. Added light turns flat tones into a white blob.
- **Contrast in time:** the bright shape opens while the shape behind it goes dark.
- **Keep the ivory small.** The first draft was mostly cream; cut ivory at 0.86 of the height, not 0.6.
- **Obsidian makes colours stronger:** a red painted `#d2324a` looked neon there; `#cf4358` was right.
- VelocityParallel follows the up side of the picture: draw sparks upright.
- Floor layers: Y 0.9 and ZOffset above 0, or the floor hides them.
- Look at every flipbook at full size first, also for faces and other accidents in the holes.

## Neon and black in the owner's current style (NEW-042 Abyss Rend, 2026-12-21)

**The owner liked this one ("actually pretty good"). Start here for flashy work in their style.**

Studied from Welt M1's own settings, then tried in the viewer.

- **Colour ramp first, brightness second.** Glow comes from a ramp that ends dark (mint, teal, deep, black) with LightEmission -3 and Brightness 9 to 16. Brightness 24 to 40 on several copies turned the first draft into a white blob.
- **Two ramps:** `burn` goes to black fast (cuts, wind-up), `shine` stays teal to the end (the blast). With `burn` in the blast, the light was gone after 0.1 s and only black was left.
- **A black core needs a thin white rim in front of it**, about as wide as the core, or it eats the blast. Keep the core under a third of the blast.
- **One white moment only:** about 0.1 s of white spikes round the core, then colour.
- **Cuts smaller than the blast**, or the blast cannot feel bigger.
- **Bigger black copy behind each bright curve**, a little longer life: the black stays when the light has gone.
- Look at shard pictures at full size: 12364065238 is a hexagon icon, 81849795589954 a squiggle; 14059561458 is a clean crystal.

## Remaking a skill that is "not flashy" (NEW-043 Supernova, 2026-12-21, owner: "a huge improvement")

- **Why the old one was weak:** every layer LightEmission 1 and white (gone on light floors), no black, main layers 0.3 to 0.5 s, soft squares, nothing that shows what the skill is called.
- **Show the name:** real pictures of the thing (star surface 133376169075774, fire rim 95698001603661, star-map ring 125177827769037), not just glows.
- **One hero in the middle for the whole blast** (the black hole with a gold rim), the rest leaves round it.
- **Colour tells the story:** the ramp cools from white over gold and orange to violet, so one burst has three looks.
- **Shrink to a point just before the hit** (0.93 to 1 s): the blast feels twice as big.
- A plain 4-point star picture as the main shape looks like a flat icon. Spikes work.
- **Rings that really wrap round something:** put a solid ball inside it. Particles alone never hide each other by depth. The ball glows in the star's colour, the star's pictures get a ZOffset a few studs above the ball's radius, the rings a little more, and the ring radius stays bigger than that ZOffset.

## Scripted skills (2026-12-22, waiting for the owner's verdict)

- How: `made/skills/scripted.py` builds the particles and models, `scripted/kit.luau` holds the shared moves (copyModel, place, burst, grow, crater), `scripted/<Unit> Skill N.luau` is the story. Run `python scripted.py`.
- **One hero model first: the unit's own part** (P-232). For the viewer copy its exact shape: read sizes and CFrames in Studio, measure unions with raycasts on a copy in a CoreGui WorldModel, rebuild in `meshes/make_meshes.py`; arms with `meshes/make_arm.py <Unit> <shirt picture id> <skin hex>`. In the game the script clones the real part. Pieces of one model share a middle, so one CFrame moves them all. Particles only dress its hits.
- **Stop dead on the hit**, squash, then fade. Slow start, fast end for a fall; a pull back before a punch.
- **Neon mesh colours:** the glow is colour squared x 17.5. A mid grey like #868c98 is already near white; bright colours burn out, dim blue goes navy.
- Mesh 3270017 (torus) stretched wide is a white slab: use the thin ring 5922911391. 20329976 looks like flat petals in a cold colour.
- Sparks shrink to nothing and never end black.

## Codex paints the pictures (2026-12-22, a unit Skill 4, waiting for the owner)
1. Codex image_gen paints a storyboard of 6 moments: that is the target look. Then 8 separate pictures, soft white light on pure black (cloud, spiral, thin rays, wisp ring, thin orbit ring, star, 4x4 wisp sheet, stream).
2. `made/skills/cut_pictures.py` turns brightness into see-through. Colour them in the emitter.
3. Build like Astral Sword: big soft pictures as a bright + a dim dark copy, flashes of 0.08 s, thrown wisps with Drag 5, soft fades of 2-3 s, one colour family with a tiny gold heart.
4. Dark copies only for pictures that stay put. On thrown stars they fly off on their own and look like black specks.
5. To throw evenly round a circle use 5-8 points turned to different sides; one point with SpreadAngle [180, x] clumps at the poles.
6. Look at single layers on the black stage (`--only`): that found the chunky dust with a cut edge.
7. Her Skill 2 and 3 were made the same way (`made/skills/astral23.py`): Codex storyboard first, then 6 pictures per skill, so each skill has its own shapes. Thin pictures get `name:0.65` in cut_pictures.py, or they vanish on a bright floor.
8. A Beam runs along the picture's HEIGHT: a side-to-side thread must be turned (the `-thread` ending does that).
9. Put a mark over an enemy's head (y about 3.9), not at chest height: the body hides it.
10. A thing that falls must reach the floor (owner, 2026-12-22, a skill: "It doesnt feel like it falls into the ground"; it stopped over the enemy's head and shrank away). Keep it full size and speeding up until it touches, let it sink under the floor, mark the floor (no rocks, P-233), and only then burst, up out of the hole. The burst must be a real explosion ("shouldnt i explode?"): short flash, fire balls thrown out as a dome (hot, then the unit's colour), rings along the floor; soft flames alone are not enough.
11. Normal textures beat painted ones (owner, 2026-12-22, P-235). Points 1 to 9 about Codex pictures only count when the owner asks for painted pictures.

## What makes a skill flashy (2026-12-22, all 94 skills, waiting for the owner's verdict)
Built with `made/skills/sk.py` (units in `roster.py`, skills in `sk_a..d.py`, player `play.luau`). Every big hit has all of these:
1. A tinted flash (never plain white) and long rays for 0.1 s.
2. The unit's own signature picture (crown, skull, flower, music note): this is what stops the units looking alike.
3. Streamers: 4 to 9 trails that arc out and carry the unit's symbol on their tips.
4. Spikes that jump out of the floor, 2 or 3 rings at different speeds, a second pop 0.1 s later.
5. A real model that moves (weapon, vine, meteor), then clouds that fade.
Traps I hit:
- A flipbook used without its grid shows as a wall of tiny pictures. Look at every sheet at full size.
- A noise ring flipbook fades out over its life, so it cannot be a ring that stays. Use Swirl or a thick ring.
- Trails through 3 points had sharp corners: `play.luau` now rounds the path.
- Gold units: white puffs, gold only in rays, rings and coins (N-012). Yellow clouds turn muddy.
- Rings round a ball: brightness about 2, or they wash out and no longer look wrapped around it.
- `boxes.py` finds textures with a solid background.

## Ink effects (Boss C, 2026-12-22)
- Black ink disappears on a dark stage. Put a slightly larger bright copy behind it (`inked` in `made/skills/sk_boss.py`), so the edge glows and the middle stays black.
- Keep the glow thin. In the first try the cyan edge trail was as wide as the black one and it read as plain cyan energy, not ink.
- Big ink needs a crown splash that grows; small ink is spinning drops. Look at a texture's real picture first: two "drip" picks turned out to be fish and a sword.
- A boss has to stay readable: hits happen beside the body, not on top of it.

## Big moves: change, quiet, blast, chunks (2026-12-24)
From the owner's reference (Roblox effect by Venomec, https://www.youtube.com/watch?v=NjpCQmGyq6s, watched at 30 a second on 8.3-9.9, 17.9-18.9 and 19.4-21.0 s; the rest at 2 a second):
- **Change before power.** A thin spinning ring draws itself, shrinks, is gone for a moment, and THEN the light catches. An orb never just appears.
- **Orbs have a direction:** wisps stream away from them, longer while they are pulled.
- **Quiet before the blast.** Everything turns to dust, the world goes darker, one or two lightning strikes, then nearly nothing for a tenth of a second, then white.
- **The blast breaks into chunks** that fly past the camera and shrink, and the thing it made is standing behind them.
- Lightning is two or three bright frames, then it breaks up into pieces.
Used in `made/final-call` (v2) and `made/two-halves`. Both wait for the owner's verdict.
