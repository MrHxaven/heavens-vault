# What the owner's gallery ratings teach (2026-12-10)

Source: the owner's export from ChatGPT's review gallery (`catalog/owner-exports/the game-owner-ratings 2026-12-10 0222.json`), imported by `tools/import_owner_ratings.py` into `catalog/owner_ratings.jsonl` and `OWNER_PICKS.md`. 141 effects rated by the owner's own click (43 Praised, 16 Good, 82 Ignore), 40 notes. The owner's exact words are in `OWNER_PICKS.md` under OWNER FEEDBACK. This page is my reading of them: **owner's words** are quoted, **pattern** = what I see across the ratings, not something the owner said.

## General lessons (scope: all VFX)

1. **Judge an effect by the moment it fits, not its label.** Many notes move an effect to another role: "better as floor" (LockonTarget FX-0143, Xmark FX-0149), "Could be used as floor aswell" (Portal FX-0010, Charge FX-0055), "the floor is a good floor effect" (FX-0049), "this is a portal, floor" (FX-0261); "better as a hit effect" (shockbig FX-0154, SlashesExplosion FX-0211, explosion FX-0139); "more recommended used as an aura" (black flash FX-0075, AriseBlue FX-0083, ArisePurple FX-0084); "better as a charge up" (CeroSphereCharge FX-0298); "great for jumping" (GoUp FX-0059); "good death effect" (FX-0257); "Good for nature/healing" (FX-0222). Same idea as P-212 (layers are parts). When retrieving references, search by the moment as well as the type.
2. **Floor effects are wanted.** Six notes point at floor use. Look for floor layers inside any effect.
3. **"Good" can still mean "don't recommend".** Four Good ratings say "It's good, but wouldn't really recommend" / "wouldn't really recommend but it looks cool" (Slashes FX-0064, Clash FX-0123, Fire FX-0128, Activation FX-0199). Only Praised is a recommendation.
4. **Study-only references.** Some are kept for learning, not use: "Helpful for learning beams, but the effect this actually bad, and needs better recoloring" (Inferno Breath FX-0240), "Decent hit effect, not that good really only good studying" (casted FX-0360), "good for teaching" (Smoke/Debris FX-0065), "not really that good, but it has a cool concept" (simpledomain FX-0386). Learn from them, don't copy the look.
5. **Check attachments before trusting a look.** Several are broken in place: "Arms are kinda broken" (FX-0075), "Attachment positions are kind of broke" (FX-0083), "attachment are bugged. 181-, and 182 are the correct positions" (PortalFx FX-0180), "kinda bugged" (FX-0068), "slash, its kind of bugged" (SwordHit FX-0215).
6. **ChatGPT's gallery is not evidence.** "You gotta see this one yourself, idk what chatgpt was doing" (LightningBlast FX-0134), plus the 12-10 message that most descriptions and videos are wrong (P-010). Film our own.
7. **Pattern (not owner's words):** beams are mostly Ignore (12 Ignore, 1 Praised: Beam OS FX-0255; Blast FX-0297 noted "good beam"). Plain fireballs are all Ignore (6); travelling meteors are Praised (Meteor FX-0286, meteors FX-0403). Generic slashes are mostly Ignore (8) against 3 Praised (purple-slash FX-0366, redblackslash FX-0367, and the slash-hit SlashesExplosion). Water is mostly Ignore; the owner has a better waterfall ("i have a betterwaterfall", FX-0353): ask for it before making water.
8. **"A little too much, but i like it"** (RingModel FX-0203/0204): the owner tolerates busy effects they like; trimming is fine.

## Effect-specific (scope: that effect only)

- **FX-0561 Welt** (`Workspace.Welt`; probably the same effect as HT-02 Crimson Void Welt, old name Welt, also an owner favourite: not compared side by side): "Love this effect a ton, def my top fav". Highest-priority reference.
- **FX-0180 PortalFx**: use the attachment positions from FX-0181 / FX-0182.
- **FX-0049**: "ignore the diamond", keep the floor.
- **FX-0291 Model #5**: "Actaully its a skill, it has a good floor, and projectile vfx".
- **FX-0224 Thingies**: "its more of a projectile".
- **FX-0337 Model**: "decent waterfall"; **FX-0353** Ignore, the owner has a better one.
- **FX-0230 AxeSlam**: "some we already have" (White Axe Slam is in the explosion study).
- **FX-0074 am todo**: "good fire/ice aura" (fits Frostfire).
- **FX-0223 Part**: "meh".

## Updating

After the owner exports again: `python vfx-library/tools/import_owner_ratings.py`, copy the export into `catalog/owner-exports/` with its date, then rerun `python tools/obsidian/build_handbook.py`. Re-read the new notes and update this page; the numbers above are from the 12-10 export.
