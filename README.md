# Heaven's Vault

**How Heaven makes Roblox animations, cutscenes, effects, monsters, sounds and 3D clothing with Claude, in one folder you can use yourself.** Version v11. Not finished: it grows as we learn.

It is two things at once:
- **An Obsidian vault:** 356 linked notes you can read, search and look up while you work.
- **A brain for Claude Code:** open this folder in Claude Code and Claude reads the rules by itself, works the way Heaven works with it, and learns **your** taste on top.

It will not make a perfect animation in one try. What it does: Claude starts from hundreds of corrections that Heaven already made, so you don't have to make them again.

## What is inside

| Skill | What you get | Start with |
|---|---|---|
| **Animation** | The full method from idea to video, measured numbers from good animations, leg and weapon studies, walks, idles, fights, beatdowns, how a body and an effect work together | `How Claude Animates.md` |
| **Cutscenes** | The steps from idea to raw video: end goal, storyboard, main poses, camera, cuts, and how a kill is built | `08 Animation/How To Make A Cutscene.md` |
| **VFX** | 175 effects taken apart, sorted by type (slashes, explosions, hits, auras, portals and more), lists of common mistakes, a style guide and every correction Heaven gave | `02 VFX/01 Making/Perfect VFX.md` |
| **Monsters** 🟢 *best with Codex* | How world bosses with a second form and a cute bouncing slime were made: picture, skeleton, body, moves that feel alive, and into Roblox | `Making Monsters.md` |
| **Sound** 🟢 *needs Codex* | Rules for impacts, explosions and cinematic sounds, and how to design a layered sound | `06 SFX/Perfect SFX.md` |
| **3D clothing** | How flat 2D clothes become 3D clothes on an R6 character | `07 3D Clothing/3D Clothing Method.md` |
| **UI** | A 1:1 copier for windows from a picture, quality tips with good and bad examples, recipes to copy, free resources | `09 UI/UI Start Here.md` |
| **Working with Claude** | The loop that gets good results, prompts to copy, and what to do when something looks bad | `How Heaven Works With Claude.md` |

## What it saves
The vault has heavily optimized alternatives to opening Studio and Blender for every little change.

**Tokens to check one change** (lower is better)

```text
ANIMATION, 8 frames
Without the vault  ██████████████ ~20,300
With the vault     ██ ~2,300        9x less

EFFECT, 12 frames
Without the vault  ████████████████████ ~30,500
With the vault     ████ ~5,300      6x less
```

**Time to see one change** (lower is better)

```text
ANIMATION
Blender            ████████████████████ 4.6 s
Roblox Studio      ███ 0.6 s
Animation Viewer   █ 0.2 s

EFFECT
Roblox Studio      ████████████████████ 10 s
VFX Viewer         █████ 2.4 s
```

**Building 12 small 3D models** (tokens, measured by the maker of Sculta)

```text
Blender            ████████████████████ 294,661
Sculta             ██████ 84,551    3.5x less
```

"Without" is Claude looking in Roblox Studio, one screenshot per frame. "With" is one picture sheet from this vault's own tools. The numbers are estimates from Heaven's PC (2026-12-26), and they are only for **checking** a change: making the animation or effect costs tokens either way. Several frames in one Studio screenshot would cost less too. Sculta is made by [wrong-nebula](https://github.com/wrong-nebula/sculta), not by Heaven.

**Made for Claude, works with Codex too.** The vault was made and tested with Claude Code. Codex can use the same notes and tools (it starts at `AGENTS.md`), but Heaven has not made whole animations with it. Checking a change with Codex took about 8x fewer tokens for an animation, and 3x fewer for an effect.

**Tokens Saved counter:** the home page can count about how many tokens the vault saved you. It asks first, and it stays on your computer.

## The tools in it

| Tool | What it does |
|---|---|
| **R6 animation kit** (`tools/`) | Builds an animation from poses, puts it on a plain R6 rig in Blender, makes pictures and 60 fps videos, and checks it: feet under the body, shoulder gaps, limbs going through each other, speed of the hit |
| **Pose library** (`tools/pose_library.py`) | **10,462 real R6 poses.** Some are Heaven's own, some come from free-licence open sources. Search them by numbers, find the ones closest to yours, see them as pictures |
| **UI copier** (`tools/ui-copier/`) | Measures a picture of a window and tells what is wrong with your copy: place, size and colour |
| **Picture sheet** (`tools/picture_sheet.py`) | Many frames of an animation in one picture, so the AI can check it with few tokens |
| **Sound search** (`tools/sound_library.py`) | Makes your own sound folder searchable: "metal hit", "deep boom" |
| **4 skills for Claude** (`skills/`) | Animation, VFX, monsters and SFX, so Claude works this way in your own game folder too |
| **"Snap"** (`examples/`) | A full example skill: rough poses, three versions as video, and the script that makes it |
| **Animation Viewer** (`tools/anim-viewer/`) | Shows an R6 animation in a window **while Claude makes it**. Alerts say what is wrong, and you fix a pose by dragging it |
| **Animation Checks** (`tools/anim-checks/`), an add-on | Says where an animation looks wrong. It helps, but it makes the Animation Viewer very confusing, so it is off until you want it |
| **VFX Viewer** (`tools/vfx-viewer/`) | Plays Roblox effects in a window **outside Studio**, in seconds, with ratings, slow motion and video |
| **This Looks Bad** | Say "this looks bad", tick what is wrong, fix the key poses in Blender if you like, and Claude learns from exactly what you moved |
| **Update window** | Open the vault and it says so when there is a new version. One click gets it, and your own notes stay |

> **Making a monster or another model? Bring a picture.** For the best results, use a real image reference, or let Codex paint one first. From words alone the shape is a guess.

## What you can ask for
- "Make a skill animation for a calm swordsman. Send me 3 rough poses first."
- "This looks bad, send the list."
- "Make a water slash effect. Ask me what to base it on."
- "Plan a 10 second fight cutscene with me."
- "Make a small cute slime enemy with me. Let Codex paint three pictures first."
- "Design a heavy impact sound for this video."

More to copy: `Prompts.md`.

## Set it up
1. **Obsidian first:** https://obsidian.md/download . It is the app this vault opens in.
2. **Download the vault:** open https://github.com/MrHxaven/heavens-vault, press the green **Code** button, then **Download ZIP**. Unzip it somewhere simple, like `Documents`.
3. In Obsidian: *Open folder as vault*, and pick that folder. It asks if you trust the author: **say yes if you want the update window** and the coloured note map. The notes work without it too.
4. In Claude Code: open **the same folder** and say "Read Downloads and ask me what to install."

Claude then asks what you want to make, and shows a list to tick **with the size of each thing**, like VFX skill [1 KB], SFX skill [48 KB], Codex CLI [490 MB] or a sound bundle [7.5 GB]. Nothing is installed that you didn't pick.

**Recommended: Codex CLI.** Then Claude can talk to Codex by itself, like Heaven's does: Codex paints the pictures and builds models, Claude does the rest. See `Claude And Codex.md`.

> 🟢 **Some skills need Codex.** SFX and painting pictures are Codex's job, Claude can't do those alone. Animation, VFX and cutscenes work with Claude alone.

## Updates
When there is a new version, the vault tells you as you open it:

> **Hey, there's an update!** Want to update the vault?

Press **Update** and it gets only the files that changed. Press **Later** and it asks again next time. You can also look yourself: `Ctrl + P`, then "Is there an update?".

**Your own things are never touched:** `My Corrections.md`, `My Work`, your viewer list and your ratings. Changed one of Heaven's notes? A copy of your version is put in `My Work/before-update` first.

## What is not in it
- Heaven's game, its story, unreleased characters, and its unit and monster files. Some names are replaced, like `Unit A` or `Boss B`.
- The effects and sounds themselves, and textures from other people's packs. The notes explain them; the files belong to Heaven or to the packs they came from. **30 textures made for this vault are in it:** [[Textures]]. `Downloads.md` has free sound bundles you may use. An id in a note is not permission to use it.
- The animation files from other people that the notes study. Only what was measured in them. (The pose library is separate: some poses are Heaven's own, some come from free-licence open sources.)

## License
The whole license is in `LICENSE.md`. In short: use the vault, and what you make with it, in your own games, videos and commissions. Reposting is fine when the link goes to Heaven's own page, https://mrheavengpt.com. Don't sell the vault and don't put it on your own page. The poses are there to start from, not to copy frame by frame. Credits: `Credits.md`.

## What it can't do
Not made yet, or not part of this vault:

| | |
|---|---|
| **UI** | Copies a window from a picture 1:1, with recipes. No ready-made UI kit |
| **Map building** | ❌ Only a few rules, no kits |
| **Scripting and game systems** | ❌ Only style rules. No game code is included |
| **R15 characters** | ❌ Everything is made for R6 |
| **Faces, talking and lip sync** | ❌ |
| **Music and voices** | ❌ |
| **Icons and 2D art** | ❌ |

And even where it does help:
- **Claude can't hear.** It plans and measures sounds, but your ears decide.
- **The first try is often wrong.** It gets good because you correct it.
- **Nothing goes into your game by itself.** You check it in Studio and publish it yourself.

Something gets added? It shows up in `What's New.md`.
