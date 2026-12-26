---
tags: [vfx, library]
---
# Owner preferences and corrections for VFX

Read this before designing any effect. Apply every entry whose **scope** covers the job.

## How to use this file

- Each entry records **what the owner said** (word for word), **what it means**, and its **scope**.
- Scope is one of:
  - **this effect only:** applies to the named effect and nothing else;
  - **this type:** applies to every effect of that type (for example every aura);
  - **all VFX:** applies to everything.
- **Never widen a scope by yourself.** A correction about one effect stays with that effect unless the owner says it is general. If you think it might be general, ask.
- When an effect does not match the style the owner wanted, add a **"What not to do"** entry: what was built, what was wrong with it, and the scope.
- Newest entries go at the bottom of their section. Never delete an entry: if the owner changes their mind, add a new one and mark the old one "replaced by P-xxx".

## Standing rules (scope: all VFX)

| Id | Date | The owner said | What it means |
|---|---|---|---|
| P-001 | 2026-09-24 | Asked that the Forge VFX workflow be remembered. | Every effect is Forge-compatible: emitters on Attachments, `EmitCount` / `EmitDelay` / `EmitDuration` on every emitter (Beams and Trails: `EmitDelay` + `EmitDuration`; Sounds: `Delay`), smooth Size and Transparency curves, clear layer names. Claude builds structure, layers, textures and timing; the owner tunes feel in Forge. See `FORGE_VFX.md`. |
| P-002 | 2026-09-29 | "I want more than copies. Learn what makes each effect recognizable, how its visual style works, and how to adapt those techniques to different effect types." | New effects are original. Take traits from 2 to 4 references and transform them. Never stack whole existing effects. Exception: unit kits made from the OS studio's effects (P-201). |
| P-003 | 2026-09-29 | "Preserve the originals and put new work in a separate folder." | Never edit anything in the reference place or the example packs. New work goes in its own folder. |
| P-004 | 2026-09-29 | "Use my existing textures and meshes when appropriate. If a needed asset is missing, identify it rather than inventing an asset ID." | Only use asset ids that were read from the owner's places or `zonito_catalogue.tsv`. If nothing fits, say which asset is missing. |
| P-005 | 2026-09-29 | "Do not claim to have visually inspected an effect unless you actually saw it play." / "If you cannot view playback, explicitly mark the visual result as unverified." | Follow the wording rules in `ACCESS.md`. |
| P-006 | 2026-09-29 | "After I give feedback, save the specific correction and its scope; do not treat one effect-specific preference as a rule for every effect." | The rules at the top of this file. |
| P-007 | 2026-12-09 | "when I ask you to make vfx, ask questions while making it. One I think that may help is asking 'how should I make it' should I just remake an existing vfx, and recolor it. and another will try making ur own." | **Before building any effect, ask the owner how to make it** (AskUserQuestion, or the wrap-up box): (a) **Remake + recolour** an existing effect from the owner's libraries (name the 1–3 candidates you'd use, with a watched video/frames if possible), (b) **Make my own** original effect from studied traits, or (c) **Mix**: the unit's/owner's existing pieces recoloured and combined with layers of my own (added 12-09: "use a mix of remake, and your own. Also, add that as an option aswell"). Keep asking at real decision points while building (look/palette checks, after the first watched draft), not only at the start. A remake still copies into a new folder and leaves the original untouched (P-003). |
| P-008 | 2026-12-09 | "always make a video" (after NEW-021 v2 was shown only as a frame sheet) | Every time I show the owner an effect I built or changed, I **send the video** (SendUserFile, the mp4 of the watched playback), not only frame sheets or screenshots. Sheets may go with it. Film it close enough to read (mid-size skill: ~18 studs). |
| P-009 | 2026-12-09 | "Never try to do something you don't have info for, so if I give u something in the future, and you haven't fully learned, or missing a certain texture. Always ask for a reference, if i dont have one, atleast a texture." (a suggestion from someone the owner passed on) | Before building, check what I have studied (`study/`, `catalog/`, `STYLE_GUIDE.md`) and which textures exist. If the effect type, style or a needed texture is **not covered**, stop and **ask the owner for a reference effect**; if there is none, ask for **at least a texture**. Never guess or improvise past what I have learned. Name exactly what is missing. |
| P-010 | 2026-12-10 | "Whenever I request new VFX in the future, search my personally praised references and feedback first." / On ChatGPT's gallery: "most of the descriptions ... has the wrong description, bad video, or just horrible, i'd recommend making ur own video on some." | Step 0 of every new effect: grep `OWNER_PICKS.md` (Praised manual > Praised sorted > Good; never an Ignore). Treat the gallery's type, uses, description and clip as unverified: watch the effect myself and film our own video before relying on it. Owner notes are kept word for word. |
| P-011 | 2026-12-10 | "if a vfx is already enabled when u load it in, don't try to emit it." / "a lot of them are supposed to stay enabled not be emited" (after the rated refilm emitted Pink Guard Activation's Enabled layers) | When playing or filming an effect: a ParticleEmitter, Beam or Trail that is **Enabled as authored stays Enabled** (it is a loop): never Emit it or turn it off, even if it carries `EmitCount`. Only layers that start disabled are emitted (`EmitCount` after `EmitDelay`). Use Forge's normal emit when it is available (it treats Enabled emitters as loops). **Added same day:** "Some effects had to be enabled to see": a layer that starts off but **can't be emitted** (a Beam or Trail, or an emitter with no `EmitCount`) is **switched on** for the play instead (Forge's Duration 0 would never show it). Trails need the effect moving. **Beams (owner, same day):** a Beam with no emit (no `Duration`, or 0) that was not Enabled at start gets **Duration 0.1** to mock an emit: on for 0.1 s after `EmitDelay`, then off. |
| P-012 | 2026-12-11 | "the glow doesnt fade away, make a note that everything should have a fade away." (Seed of Life draft 4: the green glow column of the acorn burst was still visible when it ended) | **Every layer of every effect fades out before it is gone**: each particle's Transparency ends at 1 with a smooth ease (P-216), meshes/parts/lights/beams tween to invisible, and nothing is removed while still visible: the effect's Lifetime / Debris time must be longer than its longest particle lifetime. Long soft glows get a short life (about 1 s) with an ease-out fade, not a slow linear one. When an effect ends, disable its Enabled emitters and let their particles finish instead of destroying the part. Check the last frames of the video for anything that pops off. |
| P-013 | 2026-12-11 | "Also describe that I want a gacha fantasy like VFX. Thats the end goal" | **Fantasy gacha VFX is the overall art direction for the game.** See Fantasy gacha art direction for the design interpretation and Welt • first pick for the top reference. |
| P-014 | 2026-12-12 | From the owner's vault note *Gacha video references* ("Owner preference · 12 December 2026"); owner OK'd adding it to Claude's files 12-12: "Yeah add them" | **Before designing a new effect, find one online video reference from a popular gacha game** (closest action + motif, a gameplay view showing the whole cast; one well-matched clip is enough). Record the URL with timestamp, what was actually watched, and one trait to adapt + one to change. Study motion and staging only: never copy, never infer emitter settings or asset ids from footage. If no clip plays, say the lead is unverified and continue from the closest watched local effect. The vault's 13-link compilation shelf is in `05 VFX Workshop/12 Design/Gacha video references`. Scope: all VFX. |
| P-015 | 2026-12-12 | From the owner's vault notes *Charge-ups beyond the circle* / *Obsidian VFX Theory*: Autumn Ascension "showed progress"; Nocturne's butterfly idea was interesting but "the execution missed, and the repeated charge-up was noticeable" (exact words not recorded); owner OK'd adding it 12-12 | **Don't reuse the same charge-up opening.** Before building, compare the first half second of the new effect with the last two casts I made (colour hidden): if they move the same way, change where the force comes from or what moves first (a seam, a gust, a failed pulse, a shadow, a transformation, or no charge-up when the pose already warns). A gathering circle/ring is not the default. Neither Autumn Ascension nor Nocturne is an approved template. Scope: all VFX. |
| P-016 | 2026-12-21 | "Also in my vfx mention to always use this first before copying it into studio." | **Viewer first.** Scope: every effect, by Claude or Codex. Make it, look at it and fix it in `tools/vfx-viewer/` before copying it into Studio. Then check it once with real Forge. |

## Type-wide preferences (scope: this type)

| Id | Date | Scope | The owner said | What it means |
|---|---|---|---|---|
| P-201 | 2026-10-02 | Unit kits (attack, passive, ult, idle VFX) built from effects in `UNSORTED OS RESOURCES.rbxl` | Asked "can u make a unit with any vfx combination if i gave u a baseplate with a bunch of vfx". Claude said using whole effects breaks P-002 and asked if they were the owner's. The owner said: "they're mine, look at the OS studio" | For a unit kit, Claude may use the OS studio's effects directly: whole, combined, retimed, recoloured or resized. They are copied into the game, and the originals stay untouched (P-003 still applies). P-002 still covers every other effect request. Mark an effect's look **unverified** until it has been watched (P-005). |
| P-202 | 2026-12-09 | Slashes | "For slashes, add something so you ask to also add the Tip. so it's a full slash." | Whenever the owner asks for a slash, also ask whether to add a **Tip**: the flare that rides the weapon's tip/edge (see SL-03 Crimson Blade Flare, the owner's `Slash [TipOnly]` folder). Slash + Tip = a **full slash**. Ask it alongside the P-007 question; offer: make my own tip, recolour an existing tip, or no tip. |
| P-203 | 2026-12-09 | Sword slashes | "in a sword slash, sparks should always fly all around." | A sword slash's sparks spray all the way round, never only to one side. Check it on video from above. |
| P-204 | 2026-12-09 | Slashes (how Claude works) | "if u fall into any mistakes write it down, so u don't have to backstrack ... maybe make a 'Common Slash Mistakes'" | Read `COMMON_SLASH_MISTAKES.md` before building any slash, and add every new mistake to it the same day, with its fix. The goal is to get close to right first time. |
| P-205 | 2026-12-09 | Slash tips | "the tip is way too small, compared to the references. I think for tips, you may want to copy and already existing tip, if ur having issues making one. you can try making one yourself." | Tips must match the size of the owner's tips (Crimson Slash + Hit, Prism Burst, Navy Ink): compare them side by side on the same stage before showing the owner. Copying and recolouring an existing tip (the `Slash [TipOnly]` folder, or a full slash's tip attachment) is allowed for tips. |
| P-206 | 2026-12-09 | All VFX questions (P-007, P-202) | "From now on, add it so u may think wou;ld give the best result." | When asking how to make an effect, or any choice while building, say which option I think gives the best result: put it first, marked **(Recommended)**, with one line saying why (e.g. a proven owner piece such as a recoloured tip, when my own version keeps missing). The owner still picks. |
| P-207 | 2026-12-09 | All VFX parts (Claude's own attempts) | "So, far from my experience, if it doesnt work the first time, using a pre exisiting is the best choice." + "for the second time" | If my own version of a part (tip, wind, spray, arc, etc.) misses on its first watched try, the **second try** uses (Recommended)  copying and recolouring an existing owner piece that does that job, scaled to the effect. Example: NEW-022's own tip needed 4 tries and was still too small; the recoloured Crimson Blade Flare worked first time. |
| P-208 | 2026-12-09 | Projectiles | "Yes, their pretty fast, if it looks go stationary, it will look good faster." | Projectiles fly fast in the game. Judge and preview a projectile **standing still** (or slow): if it looks good stationary, it will look good at speed. No need to film at game speed. |
| P-209 | 2026-12-09 | Projectiles + impacts | "On a hit, I do do seperate impact effects. which why we learn m1 effects next" | A projectile does not carry its own hit burst: the impact is a separate effect. Next study: M1 (basic attack) effects, which will help with projectile impacts. Some meteors fall straight down, some at an angle. |
| P-210 | 2026-12-09 | Circles (any effect that needs a circle on the ground or in the air) | "for a magic circles ask if to use a normal circle, or a normal circle" (with a frame of the Starfall seal), plus 16 circle textures | When an effect needs a circle, **ask: magic circle (sigil/runes) or normal circle (plain ring)?** Pick from `vfx-library/circles/README.md` (16 named owner circles: 12 magic, 4 normal/ring flipbooks), with the recommended one first (P-206). |
| P-212 | 2026-12-09 | Every reference search and every effect Claude builds or studies | "some effects can be used for different moments, or a layer of an effect can be used for something else, also take note of the \"a layer of an effect can be used\" for something else idea." | Treat the owner's effects as a parts bin, not only whole effects: one layer (a ring, a crack, a spark, a smoke) can be the piece another effect needs, e.g. an explosion's ring as a magic-circle ring or a charge-up. And one whole effect can fit several moments (hit, spawn, level-up). When looking for references, search layers too (study `texture-looks.tsv`, breakdowns, and `LAYERS.md` from the ChatGPT sweep once it exists) and say which effect each layer came from. Still count its flipbook grid (N-011) and still ask how to make it (P-007). |

| P-213 | 2026-12-10 | Gallery notes: "better as floor", "better as a hit effect", "more recommened used as an aura", "better as a charge up", "great for jumping", "good death effect" (14 notes) | Retrieve references by the **moment** they fit, not only their label: an explosion can be a hit, a portal a floor, a burst an aura. Floor layers are wanted. Lessons: `OWNER_FEEDBACK_LESSONS.md`. |
| P-214 | 2026-12-10 | "It's good, but wouldn't really recommend." / "only good studying" / "Helpful for learning beams, but the effect this actually bad" | Good is not a recommendation; only Praised is. Study-only references teach a technique but their look is not copied. |
| P-216 | 2026-12-11 | **Every effect Claude makes** (all layers that grow, shrink, fade or move) | "idk whats wrong with it, maybe the floor could use smoother easing" (Healing Bloom draft 4 rings were 3-point lines), then "also make note about unsmooth vfx" | No unsmooth VFX. Size, transparency and squash curves are hand-built eases with about 8-11 keypoints (ease-out for things that shoot out, eased-in fades that hold then melt), as in the owner's SB-01 and MW-01. Never 2-3 point linear ramps for anything the eye follows, no pops on/off, no particles cut off by Debris. Check the motion on the video at 8+ fps before sending. |
| P-217 | 2026-12-11 | **Every effect for a unit kit** (skill, ult, buff, passive), and every "change X" fix | "do u think it's possible to learn from my 'Change ___' and 'Use existing' vfx. Cause sometimes when you make a VFX, i ask u to use an existing", then "Yah go ahead" (after Claude proposed: existing first + a swap log) | **Existing effects first.** Before building a unit-kit effect, read `OWNER_SWAPS.md`, then search the owner's effects (other units' kits in the match place, the OS library, OWNER_PICKS, Toolbox finds) and show 2-3 existing candidates side by side (one screenshot or video), recommended first (P-206). Make my own only if the owner picks it or the good candidates are already used for that unit. **Every** "use X instead" / "change Y to Z" goes in `OWNER_SWAPS.md` the same day, and its lesson list is updated. |
| P-218 | 2026-12-11 | **Every "change X to Y" request** on any effect | "for the encore, you were only supposed to change the "+". Not make a whole new entire particle emitter, and also remove the other particles" (draft 3 had also resized, re-rated and re-lit the layer and turned two sparkle layers into notes) | Change **only the named piece, only the named property** (here: the "+" layer's Texture). Keep its size, rate, light, timing and every other layer exactly as they were. If I think more should change (size, density), ask first or show it as a second option; never fold it in. |

## Effect-specific preferences (scope: this effect only)

| Id | Date | Effect | The owner said | What it means |
|---|---|---|---|---|
| P-101 | 2026-09-29 | Elite tier aura | "Elite must be light blue" (first message said orange; the owner corrected it) | The Elite aura is light blue. Not a rule for other auras or other Elite visuals. |
| P-102 | 2026-09-29 | Champion tier aura | "champion must be yellow" (first message said red; the owner corrected it) | The Champion aura is yellow. Not a rule for other auras or other Champion visuals. |
| P-104 | 2026-10-04 | Tier auras job: sets of variations | After 30 variations that were 10 styles recoloured per tier: "them all unquie and different designs ive never seen before make sure to use your zonito sstuff, and look at references in bunch of models" | In a variation set, every entry is its own design: its own centrepiece, motif and motion. Never reuse one design recoloured across tiers. Build them from ZonitoVisuals textures (`zonito_catalogue.tsv`), and study the "A Bunch Of Models" `NOT MINE!` packs live for techniques before building. |
| P-105 | 2026-10-04 | Elite tier aura (NEW-013) | After NEW-012 Elite Ascension had taken traits from it: "can u remake the elite using the aquatic open source only" | For this Elite version only, build from `Workspace.AquaticOpenSource` and nothing else. Its layers may be used directly (cloned, recoloured light blue, retuned). No owner textures and no other Zonito picks. The original stays untouched (P-003). This is not a rule for other auras. |
| P-106 | 2026-10-04 | Champion tier aura (NEW-014) | After the optimized Aquatic-only Elite (NEW-013): "make a sure champion one" | Same rule as P-105 for this Champion version: AquaticOpenSource only, built from the optimized NEW-013 and recoloured yellow (P-102). Later the same day: "make the champion more intense than the elite and also add the crown". The Champion must read clearly stronger than the Elite, and the owner's gold crown texture (82264006943936) is the one allowed exception to Aquatic-only. |
| P-107 | 2026-10-04 | Shiny tier aura (NEW-015) + Champion crown | After NEW-014: "make a shiny one and also move the crown higher" | The Shiny is built like P-105/P-106 (AquaticOpenSource only, from the optimized NEW-013). No colour was given, so it uses the P-103 proposal: pearl-white floor plus a pastel rainbow on the particles and body. Still **unconfirmed** by the owner. Champion crown: moved from sitting on the head (y 2.72) to floating above it (y 3.5). |
| P-103 | 2026-09-29 | Shiny tier aura | No colour given. | Open. Claude proposed prismatic white with pastel rainbow glints so it cannot be confused with the yellow Champion. **Not confirmed by the owner.** |
| P-111 | 2026-10-24 | Meteor effects made from the owner's `Ice Meteor` (place "Samuri Ult"; the "Meteor" trait ask) | First ask: "i have a ice meteor with also the VFX but, the trait says meteor u think u can edit the vfx ice mdoel to actually make it metor?" After Claude built an icy rock meteor (NEW-019): "for the ice meteor i meant, turn it into an actual meteor. Like red fire and stuff. The original ice meteor is fine" | Meteor = a burning fire meteor (red/orange flames, molten rock), not an icy one. The owner's `Ice Meteor` stays exactly as it is. The fire version is NEW-020 `Workspace["Fire Meteor"]`. This entry covers this request only. It is not a rule that every meteor or every "ice" effect must be fire. |
| P-112 | 2026-10-24 | The Fire Meteor (NEW-020) only | "i added the meteor model" (`Workspace.Meteor` in Samuri Ult: a Neon lava core `OldMeteor` + a Slate cracked shell) | The Fire Meteor's rock body is a clone of his `Workspace.Meteor` model, not a mesh Claude picked. The original model is read-only. Keep his own beams, emitters and lights unless they fight the effect, and say which were trimmed or moved. This effect only. |
| P-113 | 2026-10-24 | The Fire Meteor (NEW-020) only | "Also remove the crack debree, or whatever this is" (screenshot of the black crack shapes on the ground under the meteor, the match place copy) | No ground-crack layers on this effect: `ScorchCracks` and `MoltenCracks` (ZV Wavy_Ground_Crack_3) were removed from `FireExplosion.Scorch`; undo copies sit in the match place `Backups["2026-10-24 fire meteor cracks removed"]`. This effect only, not a rule against ground cracks elsewhere. |
| P-114 | 2026-10-24 | The Fire Meteor (NEW-020) as the Meteor Strike / Cataclysm trait effect, the match place only | Claude asked whether the owner's unplayed BOOM model (found in the match place Fire Meteor folder) should play; the owner said "yes make boom play at impact" | BOOM (138 layers, as built) bursts at every meteor impact by its own Forge attributes, centred on its slam plate and sized to the trait radius (RelativeScale 1.2). This effect only. |
| P-117 | 2026-12-09 | NEW-022 Sky Slash (test) | "The arc is perfect, it's just the wind, and spray that needs a little work, it isn't bad but it can be a little better." | Keep the arc layers (Backing, Body, Echo, FlashEdge, CoreEdge, Glint, Bloom) exactly as they are. Only rework the wind (WindArcs) and the spray (Sparks, Specks, Mist). Owner later: "The faint mist is fine." Keep the Mist as it is. |
| P-118 | 2026-12-09 | NEW-023 White Shock Blast (white copy of Ember Shock Blast) | "can u change the floor into a floor crack." Then chose White Axe Slam's crack and keeping the floor rings. | The white floor patch (Crack3 turned white at Brightness 100) was replaced with White Axe Slam's two black crack layers (crack lines + crater, life 3). The grey floor rings and ground smoke stay. When an explosion goes white, a glowing crack turns into a flat white patch: use a dark crack instead. |
| P-119 | 2026-12-09 | NEW-024 Void Burst | "add the violet crystal burst", then mid-build: "wait. i change my mind use a softer smoke" | No crystals. The burst smoke uses soft wispy smoke (Violet Crystal Burst's 12823974848) instead of hard cartoon clumps. Scope: this effect only. |

## What not to do

| Id | Date | Scope | What was built or used | What the owner said | What not to do |
|---|---|---|---|---|---|
| N-001 | 2026-09-29 | Tier auras job only | Three drafts in the match place's Workspace: `Elite Aura`, `Champion Aura`, `Prismatic Shards` | "ignore those completely" | Do not read, copy, build on or edit them. The owner gave no reason, so do not guess one. |
| N-002 | 2026-09-29 | Tier auras job only | An earlier set by Claude in the place "A Bunch Of Models", `Workspace["the game Auras"]`: gold ki-flame Elite with a ground sigil, crimson Champion with skulls and a crown, pale gold Shiny with a crystal ring | "ignore those too" / "ignore the the game aura" | Do not reuse that set: not its colours, textures, layer names or ideas. The owner gave no reason. |
| N-003 | 2026-09-29 | Tier auras job only | | "theres other auras in the place for example." | Use the example aura packs in "A Bunch Of Models" (`Workspace["NOT MINE!"]`) as the references. Their study is saved in `refs/aura-packs-study-2026-09-29.json`. |
| N-006 | 2026-10-24 | The owner's Ice Meteor "Meteor" request only (P-111) | NEW-019 Ice Meteor v2: an icy Glacier rock with cyan cracks, a frost-smoke tail, and the owner's ice impact | "for the ice meteor i meant, turn it into an actual meteor. Like red fire and stuff. The original ice meteor is fine" | Do not read "make it a meteor" on his Ice Meteor as "improve the ice version". He wanted a fire meteor, and the original stays unchanged. |
| N-008 | 2026-12-09 | Smoke in Claude's own effects (all types) | NEW-024 Void Burst v1: chunky cartoon smoke clumps `138231890129613` and `117501948203370` (4x4 flipbooks, tinted dark purple) as the burst smoke | "perfect, that old smoke u used, make note to not use that" (after it was swapped for soft wispy smoke, P-119) | Do not use `138231890129613` or `117501948203370` as smoke in effects Claude makes. Use soft wispy smoke instead, e.g. `12823974848` (Violet Crystal Burst). They stay untouched inside the owner's own effects (Ember Shock Blast, White Axe Slam); when remaking those, ask before keeping them. |
| N-009 | 2026-12-09 | All floor VFX | NEW-025 Starfall v1–v3 test: dummies outside `workspace.Enemies`, so the ground ray hit their tops and the seal and impact rings drew at head height | "when u do a floor VFX, it lays above the parts. You have to actually have the effects on the floor, kinda like how u did for your explosions." | Floor layers must sit **on the ground**, under feet, never on top of units. Place them with the ground ray (`floorUnder` / client `groundUnder`, which skip `workspace.Allies`/`Enemies`). **Test dummies go in `workspace.Enemies` and the caster in `workspace.Allies`**: a dummy anywhere else gets hit by the ray, and the floor layers float on its head (NEW-025 v1–v3 mistake). Check a side angle in the video: rings must touch the floor. |
| N-010 | 2026-12-09 | All VFX (how P-009 is applied) | NEW-025 Starfall: built a magic-circle seal and a charge-up without ever studying magic circles or charging VFX; only checked that her kit had pieces, not that I had learned the type | "Also, I told you to ask for help. You never learned nothing about magic circles, nor did u learn anything about charging vfx." | Before building, list **every part type** in the effect (circle, charge, projectile, impact, aura, ...) and check each one against `study/`. Having the unit's own pieces is **not** knowing the type. Any part type not studied: stop and ask for a reference effect (else a texture) **before** building. Studied so far: slashes, explosions, projectiles, hits. Not studied: magic circles, charging, auras, beams, buffs/heals. |
| N-013 | 2026-12-11 | Every effect Claude makes | Seed of Life draft 4 (NEW-030): "Leaves" emitter with texture 9632169630 (Zonito "Leaf debris"), green clumps flying out of the acorn burst | Circled it on the video: "make a note to never use this texture" | Never use texture 9632169630. For leaves, ask the owner or pick another texture and show it first. |
| N-014 | 2026-12-12 | Texture 14762356114 (sparkle/star) in every effect Claude makes | Leaf Explosion draft (owner's vault *Leaf Explosion • worked example*): the Afterglow emitter used 14762356114 at LightEmission 0.96 | "Bad use of texture's, u can see the black box, around the texture" | **Keep LightEmission at 1 on 14762356114** (all three emitters in the live Green Leaf Swirl reference PS-04 use 1); at 0.96 the dark square shows. For any other texture with a visible box: check its alpha, blend and LightEmission against light and dark floors before using it. |
| N-015 | 2026-12-12 | NEW-035 Leaf Explosion (made general by P-221 on 2026-12-12) | v2: one maple texture for every leaf layer + Green Leaf Swirl's flat rings for the pop; pressure-from-below mound opening | "The effect is bad, but I can tell the improved understanding of effects. Maybe we need more texture's hm?" | Don't build a themed burst from one texture plus borrowed rings. Give it more texture variety for the theme (wind/flow shapes, a second leaf shape, flipbooks) and some volume, previewed first. |


### F-031 Benediction bolt: smaller, bouncing (owner 2026-12-11)
- **Said:** "make it 0.42x smaller, and also make it bounce to each unit" (with three arcs drawn).
- **Done:** bolt ×0.42 (×0.21 of the original Violet Stardust Bolt); each hop is an arc (Arc Height 5, HopTime 0.45).
- **Draft 3 (same day):** "Smaller, and Perhaps a m1 heal effect on hit." Bolt ×0.6 again; on hit the unit's own M1 heal effect (HealVFX) shows instead of a new gold burst. **Scope:** Benediction only.

### F-032 Sanctuary: keep the light pillar, change the floor (owner 2026-12-11)
- **Said:** "I dont like the ring so much. the light pillar is really good its the floor vfx i dont like".


- **P-221 (owner 2026-12-12) Use many different textures, like the praised effects.** Scope: every effect I make myself or mix (not a straight remake/recolour of an existing effect). Aim for **15+ different textures** (owner asked for 20+ on Leaf Explosion; praised effects average ~15, median ~12.5), about **half the emitters flipbooks**, and **reuse ~40% of textures** in 2+ layers changed in speed + size first, then colour, lifetime, position or delay (praised effects almost never copy a layer unchanged). Search the Forge catalogue across every rating (P-220). Source: study/praised-texture-count-2026-12-12.md; Leaf Explosion went bad (7 textures) -> good (23) -> pretty good (19 + 33 flipbook emitters).
- **P-220 (owner 2026-12-12) Ignore the catalogue ratings when picking textures.** Scope: every use of the Forge visual catalogue (`forge-library/`). The owner: "Add something 'ignore rating' cuz I may like having a wide verity." The q 1-5 score is only my thumbnail guess: never filter out q1-3 picks, search by theme/shape across all ratings and offer a wide variety. Still skip banned ids and watch `edge!` (square edge).
- **P-219 (owner 2026-12-11) Effects on units scale with the unit.** Scope: any effect attached to a unit or enemy (auras, status looks). Give PerPart templates `RefSize`; check on a small and a big model.

- **NEW-038 Deadeye only · 2026-12-12** · Original red Mark tracking, matching red impact, painted skull #6 rising, stronger burst with 20+ textures. Retain the muzzle color.



- **P-222 (2026-12-15)** Scope: enemy Skills (specs/enemy-skills). Owner: "do whatever for the vfx". For enemy Skills Claude picks the effects itself (existing Assets.VFX.Effects through VFXService); no side-by-side candidates needed. Does NOT change P-007/P-217 for units.

- **P-225 (owner 2026-12-21, NEW-040 Star Crash)** "It's not bad, I like it, but I think it's the coloring thats throwing me off, try studying all of the stylized VFX I sent u, and try again." Scope: Star Crash. v1 = electric blue, lemon yellow, pure black and big pure white; shapes and timing were liked. v2 = violet family, rose near the core, champagne gold accent, tinted darks (awaiting the owner). What not to do: one saturated blue on every layer next to yellow. Colour lessons for my own effects: MAKING_MY_OWN.md, "Colour".

- **P-226 (owner 2026-12-21, NEW-040 Star Crash v2)** "I dont know how to explain it but It doesnt really give that unity stylized look. I think it's the use of textures." Scope: Star Crash, and any effect asked for in the stylized look. What not to do: mix detailed or realistic pictures (cracked rock, lightning webs, painted galaxy) in a stylized effect. Try instead: own painted shapes, hard edges, flat tones, baked dissolve (NEW-041, awaiting the owner). Method: MAKING_MY_OWN.md, "Textures for the Unity stylized look".

- **P-227 (owner 2026-12-21, after NEW-041 Phoenix Burst)** "both are cool, maybe I was far off when I said stylized vfx. lets stick to my current style of vfx for now okey." Scope: all new effects, for now. Use the owner's current style (`OWNER_PICKS.md`, `STYLE_GUIDE.md`, the unit kits already in the game), not the flat-tone painted "Unity stylized" look. This puts the "try instead" part of P-226 on hold; use it only if the owner asks for that look again. The colour lessons (P-225) still count.

### P-228 (2026-12-21) Every unit gets its own textures
Scope: skill remakes. Owner: "most of the vfx feels the same, are u using the same variations of textures?" Each unit has its own pictures and motion (`made/skills/families.py`); check with `same.py`.

### P-229 (2026-12-21) Effects must match the unit

### P-230 (2026-12-22) Script the skill effects

### P-231 (2026-12-22) No thick black shape behind pictures

### P-232 (2026-12-22) Use the unit's real parts

### P-233 (2026-12-22) No rock debris
Scope: all effects. Owner: "from now on no more rock debris". No RockModule crater, no flying rocks, no pictures of rocks. Show a broken floor with a floor mark, rings and dust. (This replaces the earlier rule "debris is always the owner's RockModule".) The paused Skill 4 scripts still call `crater(...)`: take it out when each is redone.

### P-234 (2026-12-22) Match "Heavens personal Work"
Scope: skill remakes, and every new effect in the current style. Owner: "Im gonna be honest all these dont feel like my references at all" (about the scripted Skill 4s). The references are the viewer list "Heavens personal Work": Slam, Astral Sword, Missile Sequence, Fireball, Welt M1, Purple Arcane, Axe Slam. Render mine beside the closest one before showing it. One skill approved before any batch.
What differs, measured: memory note `vfx-heaven-references`. In short: more pictures (17-48, not 9-11), soft glow layers, trails and beams, one subject, one colour family, slow fade; fewer white bursts, plastic models and rock slabs.

### P-235 (2026-12-22) Use the normal textures
Scope: skill remakes and new effects. Owner about the Codex-painted pictures: "why dont u use our normal textures". Take textures from the owner's own effects first (Astral Sword, Purple Arcane: list with ids in `made/skills/astral1.py`), then the Forge library and Zonito. No Codex or Claude pictures unless the owner asks for them.

### P-236 (2026-12-22) Free ball: remake every skill, flashy above all
Owner: "Fuck it go free ball. Ignore my rules, just get what u learned and just remake skills for everyone with my textures. Just make sure it makes since for the unit" and "the end-goal is to make their all flashy ... way more interesting and better than mines".
Scope: all unit skills Claude made. No approval between units. Rocks as debris stay out (P-233). Players call Claude's effects boring, never the owner's.

### P-237 (2026-12-22) Online textures and meshes are welcome, my own meshes look bad
Owner: "if u somehow can use good vfx textures online ... go ahead" and "the meshes u use are pretty [bad] but, use some from online sources somewhere".
Scope: all effects. Use CC0 only and write the source in `made/skills/meshes/online/SOURCES.md`. They need an upload to Roblox, so ask the owner before the import.

### P-238 (2026-12-22) No neon on models
Owner: "New rule, no more neon for models, and also if u can try making a neon version aswell".
Confirmed after seeing both versions: "Yeah no neon for models."
Scope: every model (bosses, weapons, props, creatures). Veins, eyes and gems keep their colour but use SmoothPlastic. A neon version is a separate extra with its own name, never the default.

### P-239 (2026-12-22) No flat sun rays on the floor
Scope: all effects. Never use texture 15773612675, or another flat fan of rays (sunburst) as a floor mark. Use a soft ring, ripple or burst edge.

### P-240 (2026-12-22) No flat segmented discs or brackets on the floor
Owner, about the flat ring with a segmented edge (12362700003; its near twin 12362700915): "remove these aswell, bad texture". About the four curved brackets (12362768191) over the swirl: "remoce whatever the marker is ontop of the magic floor thingy".
Scope: all effects. Never use 12362700003 or 12362700915, and never put 12362768191 on the floor. A field on the floor is the swirl alone, or `RingLight` (90802513972466). Hard, flat, icon-like discs look bad; soft light does not.

### P-241: units without magic get no coloured magic (owner's ratings, 2026-12-22)
- 1/5: the archer with green clouds and leaves ("Makes looks like he has leaf magic") and a burning arrow ("Makes it seem like he has fire magic"); the knight in red fire with another unit's sword ("Doesn't fit the unit").
- So: the weapon is the picture, big and clear, and it stays where it lands. Colours come from the unit's gear: wood, steel, brass, grey dust. Never use another unit's weapon.

### P-242: a sniper fires ONE shot (owner, 2026-12-22)

### P-243: other notes from the 86 ratings (2026-12-22)

### P-244: the streams that curve down are only for something that falls (owner, 2026-12-22)
**Scope:** every use of the Violet Flame Pillar, or streams like it.
- They play only while a real thing comes down (a meteor, sword, crown, shield, the moon) and stop when it lands. Never for a spring, an aura or a beam of light.
- In the build scripts: `falling()` in `made/skills/own.py`, always next to a `move` or `throw` from the sky.

### P-245: the sea dragon is alive and always stands in water (owner, 2026-12-22)
"the water VFX seems a little too high", "I want to feel like the dragons is alive. Also make the dragon look down more, since he is attacking the units", "shouldnt water always come out, it kinda looks weird thats he's clipping through the floor".
**Scope:** the dragon world boss (Boss A, Boss B, the Boss A's attack).
- Wherever its body goes through the floor there is water, at floor height, in every move, not only during attacks.
- Between attacks it keeps its head low, watches the units and does small moves (sniff, snort, shake, snarl).
- It swims from place to place: slow, fast, slow, leaning into the turn. Never a slide.

### P-246: a weapon's beams always follow the blade (owner, 2026-12-24)
"the beam should always follow the blade, my player gears are good examples. look at those". Said about the Moonraven Scythe, whose fire went straight up from a curved blade. It makes an earlier line clearer: "it should always go straight up" (Jade Dragon Greatsword; v1: "u did perfect here").
**Scope:** every weapon aura.
- Straight blade: a straight beam along the blade, never leaning to a slanted point. Curved blade: a curved beam from the root to the point.
- Our own good example: Moonraven Scythe, second version ("perfect", 2026-12-24), `made/weapons/moonraven.py`.
- Good examples (`ServerStorage.GearModels`): Whirlwind Scythe, Zyra Tri Scythe, Champion Scythe. How they do it: `WEAPON_AURA_STUDY.md`, "The owner's player gears".
- The shaft's light follows the shaft, its bend too.
- Tool: `follow()` in `made/weapons/aura_kit.py` bends a beam along the blade and stops when it would leave it by more than 0.12 studs.

## P-247: a 1:1 copy starts with the hidden-things check (2026-12-26)
Heaven: "would it also be better to re-check with very smaller pixels incase u miss something tiny, like a faint wind or smth" and "add that to the vfx 1:1 checker, if there isnt one, add it. ask codex if there's any other ideas to find anything hidden".
- **Scope:** every 1:1 copy of an effect.
- Run `tools/vfx-check/check.py hidden` before building and `compare` after every round. It really found things the eye missed: faint wind rings, flame tails and dark smoke in the Yin Yang Beam.
- Heaven picks what gets copied ("imma find them") and wants 1:1, not our own version of it. Study only, never in the game.

## P-248: a copy from Unity or Unreal is made of real pieces (2026-12-26)
Heaven: "real 1:1 copies of vfx that can actually be used. Last time u used a flat image".
- **Scope:** every effect taken from another engine.
- Real ParticleEmitters, Beams and Trails that can be edited in Studio. Never one flat picture book of the whole effect. A picture book for one single particle (one fire cloud) is fine.
- What real pieces cannot do is left out and named, never hidden.

## P-249: every 1:1 ends with a human review (2026-12-26)
Heaven: "New for EVERY 1:1, in vault & skill. Add the human review, afterwards pretty much Claude & Codex eyes arent perfect, so afterwards let the person tell u exactly whats missing so it can be closer to a 1:1, and keep asking till they give the green light."
- **Scope:** every 1:1 copy: effects, UI, scenes, all of it.
- After my own checks: show theirs next to mine, ask "What is still missing or different?", fix exactly that, show again, ask again. Only a clear green light ends it.
- What they saw and `tools/vfx-check` missed becomes a new check.

## P-250: keep the pictures I paint, and use moving pictures on meshes (2026-12-26)
Heaven: "Also save these textures cause they can be useful for later, and also I heard about animated mesh textures those sound amazing, and probably could help a lot".
- **Scope:** every picture I paint myself, and every beam, tube, ring or shell that should look right from all sides.
- Painted pictures go in `vfx-library/own-textures/` with a line in its `INDEX.md`. Look there first.
- **Animated mesh textures, two ways that work in Roblox:** (1) slide it: `Decal.UVOffset` on a script. A Decal smears past its edge (Forge's docs), so the picture holds the pattern **twice** and each mesh piece shows **half** of it; slide from 0 to half, start again. (2) swap frames: Forge's mesh flipbooks (numbered pictures or mesh shapes). `made/yin-yang-beam-real` uses the first. The VFX Viewer plays both since v3.3. Way 1 is not tried in Studio yet.
