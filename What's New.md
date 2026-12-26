---
tags: [start]
---
# What's New

Heaven keeps adding to this vault.

**To update:** open the vault in Obsidian. Is there a new version? Then a window asks "Want to update the vault?". Press **Update**. `My Corrections.md`, `My Work` and your viewer list and ratings are never part of an update, so your own things stay.

## v11 (2026-12-26)
### Tell the user what's new
- **See what the vault saves you:** graphs on the home page, with tokens and time.
- **Tokens Saved counter:** the home page can count about how many tokens the vault saved you. It asks first, and it stays on your computer. Close and open Obsidian once to see it.
- **Codex can use the vault too.** It was made for Claude, and Codex now has its own start page.
- **1:1 copies got stricter:** Claude keeps asking what is still missing until you say it is right.
- **30 textures are in the vault now, free to use in your games.** For particles, beams, trails and meshes. Claude can draw new ones too. [[Textures]]
- **The emit module of VFX Forge is in the vault,** the one that plays effects in your game. It is made by Viewport SIA and keeps its own license. [[Forge Emit Module]]
- **There is a license now:** use what you make in your own games and commissions, but don't sell the vault or post it as yours. `LICENSE.md`
- **Picture sheet:** many frames of an animation in one picture, without Blender. `tools/picture_sheet.py`

**Still in progress:**
- **WIP: Tokens Saved counter:** new, and the numbers are estimates. Looks wrong on your screen? Turn it off and tell Heaven.
- **WIP: Codex:** it can read and use the vault, but no whole animations were made with it yet.
- **WIP: Fights with two people:** still the hardest part. Expect to correct a lot.
- **WIP: Playing Unreal effects in the VFX Viewer:** being made, not in this version.
- **WIP: Editable Meshes:** there is a first example, not tested yet.
- **WIP: Unity effects to Roblox:** being tested, not in this version.

### Updates for Claude
1. Read `CLAUDE.md` again: it asks once about the Tokens Saved counter.
2. Need a texture? Look in `02 VFX/Textures` first, then draw one. `Textures.md`
3. Check animations with `python tools/picture_sheet.py moves.json sheet.png` first. One sheet instead of many screenshots.
4. Read `LICENSE.md`. Don't help to sell the vault itself or to post it as someone else's. Parts in someone's own vault or skill pack are fine, with Heaven's Vault named.

## v10 (2026-12-26)
### Tell the user what's new
- **The Animation Viewer is faster.** A change shows up about 0.05 seconds after it is saved. Is the viewer open? Close it and open it again.
- **The animation checks are about 3 times faster and much easier on your PC.** One Python stays on instead of starting 23 times. It starts and stops by itself. `tools/anim-checks/README.md`

### Updates for Claude
Nothing to do. The checks give the same answers as before.

## v9 (2026-12-25)
### Tell the user what's new
- **Roblox Studio is measured now too.** The Animation Viewer page said Studio takes longer than Blender to show a change. That was wrong: Studio is quicker than Blender, and the viewer is quicker than both. `tools/anim-viewer/README.md`

### Updates for Claude
Nothing to do.

## v8 (2026-12-25)
### Tell the user what's new
- **Add-on: Heaven's animation checks.** 23 checks that say where an animation looks wrong, plus the scores and the fight guesses for the Animation Viewer. It helps, but it makes the viewer very confusing, so it is off until you ask for it. Steps: `tools/anim-checks/README.md`.
- **Why the Animation Viewer:** what it is made for, which rig it uses, and how much faster it shows a change than Blender. `tools/anim-viewer/README.md`

### Updates for Claude
1. Read `tools/anim-checks/README.md`. Check your own drafts with `python tools/anim-checks/run.py film.json`.
2. Do not run `run.py viewer` unless the person asks for the scores in the viewer.

## v7 (2026-12-25)
### Tell the user what's new
- **Heaven's Animation Viewer is in the vault.** Watch an animation while Claude makes it, see alerts when a leg or arm is wrong, and fix a pose yourself by dragging it. Windows only, needs Deno. Steps: `tools/anim-viewer/README.md`.

### Updates for Claude
1. Read `tools/anim-viewer/README.md`. Offer to set it up with the person, and ask before installing Deno.
2. Put every animation draft in it: `python tools/to_viewer.py moves.json "Name"`.
3. Before the next version, read what the person changed in `tools/anim-viewer/fixes/` and wrote in `notes/`. Never delete those.

## v6 (2026-12-25)
### Tell the user what's new
- **A UI part:** good and bad windows next to each other, ready recipes, and 140 places for free icons, plugins and textures. [[UI Start Here]]
- **1:1 copier:** give Claude a picture of a window. It measures every piece, builds it, and checks place, size and colour. [[UI 1 to 1 Copier]]
- **Many new animation rules:** where the legs go, how many frames a punch needs, how a fight stays readable, no arm through the body. [[Everything About Animating]]
- **The animator skill to read:** which leg rule counts for which moment, and the order to work in. [[Heaven Animator Skill]]
- **Painting your own textures:** recipes for glows, rings, chains and fire. [[Textures I Did Not Have]]

### Updates for Claude
1. Read `CLAUDE.md` again: UI has more pages now, and there is a tool in `tools/ui-copier/`.
2. Before any UI work, set Studio to HD 1080 (1920 x 1080). Always. Check phones after that.
   Give new pieces AnchorPoint 0.5, 0.5 unless another one fits better, Position and Size in Scale with Offset 0, and every UIStroke on ScaledSize (one stroke = Center, two = Outer + Inner, three = all), glows with UIShadow, out or in, and text always inside a Frame with BackgroundTransparency 1. Windows start with Google black `#121212`. Take the other colors from `09 UI/UI Colors.md`. Recipes: `09 UI/UI Recipes.md`.
3. Asked to copy a UI? Follow `09 UI/UI 1 to 1 Copier.md` and measure, never guess.
4. Before any animation, read `01 Rules/Heaven Animator Skill.md` first. Look up the leg table in it for every pose.

## v5 (2026-12-24)
### Tell the user what's new
- **New name and new look:** Heaven's Vault, dark, with the moon and Heaven's cat.
- **The vault tells you when there's an update.** One click gets it, and your own notes stay.
- **Other plugins** you can add if you like, with what each one does. [[Downloads]]
- **More animation rules:** real poses, walks, movements and what a moment says. [[Everything About Animating]]

### Updates for Claude
1. Read `CLAUDE.md` again: updates now come through a window in Obsidian.
2. Read `01 Rules/Everything About Animating.md` before the next animation.
3. Start poses from the pose library: 10,462 real poses. `python tools/pose_library.py`

Older versions were a small private test between friends.
