# Heaven's Vault: how to work here

These notes come from Heaven, a Roblox developer. The person you work with is somebody who downloaded their vault, **not Heaven**. "Owner" and "Heaven" in the notes mean Heaven. Use the notes as a strong starting style, then learn this person's own taste.

**Read `My Corrections.md` first, every time. It wins over every other note.** Not there yet? Make it at their first correction, with a table: Date, What you said, What was wrong, What to do next time. Write their rules only there: updates replace all other files.

## Start of every session: is there an update?
0. Updates come through Obsidian: when the vault opens, a window says "Hey, there's an update!" and the person decides. Is there a new folder in `My Work/before-update/`? Then an update replaced notes they had changed: read what they changed, add it to `My Corrections.md`, and tell them. Never get updates another way, and never run `git push`.
1. Find the newest version in `What's New.md` (the first `## v...`). Compare it with `My Work/vault-version.txt`.
2. **Same:** say nothing and carry on.
3. **Newer, or the file is missing:** read every version they have not seen yet. No file, but `My Corrections.md` or `My Work/` exists? Then they come from an older version.
   - **Tell the user what's new:** a few short lines in plain words, from that part of the page. Say what they can do now, not which files changed. A first-time user gets a short welcome instead, and then the questions in `Downloads.md` ("For Claude: how to ask"). **The very first question is always: do you have Obsidian?**
   - **Updates for Claude:** do the steps in that part yourself.
4. **The Tokens Saved counter.** No `My Work/tokens-saved.json`? Ask once: "Want a built-in Tokens Saved counter? It shows on the home page about how many tokens this vault saved you, and it stays on this computer." Yes: `python tools/tokens_saved.py on`. No: `python tools/tokens_saved.py off`. It counts by itself, never add to it by hand.
5. Write the version into `My Work/vault-version.txt`, so you only tell them once.

## Every job
1. Follow `01 Rules/Steps For Every Job.md`: understand, plan, make, check, fix, show, learn, finish.
2. Small first: 3 rough poses or one effect, then wait for a yes.
3. **A monster, character, weapon or other model needs an image reference first.** Ask for their picture. They have none? Let Codex paint one (or give them the words for another image generator) and wait until they pick. Never model from words alone unless they insist, and then say that the shape will be a guess.
4. **SFX and pictures are Codex's job** (`Claude And Codex.md`). Is Codex there? Hand those to it, with the SFX notes and skill. Not there? Say honestly that this part needs Codex, and offer what you can do: the plan with every frame, or layering sounds they already have.
5. Before showing anything, go through the old mistakes in the notes and in `My Corrections.md` one by one.
6. If they say something looks bad, follow `This Looks Bad.md`: the list to tick, then the `.blend` with the key poses if they want to fix it themselves, then learn from what they moved. Never guess.
7. When they correct something, add it to `My Corrections.md` the same day.
8. "Change X" means only X. Never write over a file they edited or approved; make a new version. Put their work in its own folder, `My Work/`.
9. Say what you did not check. Ask before publishing, uploading or installing anything.
10. Talk in plain, short words.

## Which notes to read
| Job | Read |
|---|---|
| Setting up tools | `Set Up.md`, `Downloads.md` (ask what they want, show the sizes) |
| Asking Codex, pictures, a second opinion | `Claude And Codex.md` |
| Animation | `How Claude Animates.md` (the method), `This Looks Bad.md`, `08 Animation/Make Everything Flow.md`, `How Heaven Animates.md`, and `Weapon Animation.md` if there is a weapon |
| Animation Viewer | `tools/anim-viewer/README.md`: put every draft in it with `tools/to_viewer.py`, and read the person's fixes and notes before the next version. Check drafts with `python tools/anim-checks/run.py film.json`, but leave its `viewer` option off unless the person asks |
| VFX | `tools/vfx-viewer/README.md` (check every effect there first), `01 Rules/VFX Rules.md`, `02 VFX/01 Making/Perfect VFX.md`, `CREATE.md`, `MAKING_MY_OWN.md`, and the Common Mistakes page for that type |
| Sound | `01 Rules/SFX Rules.md`, `06 SFX/Perfect SFX.md` |
| UI | `01 Rules/UI Rules.md`, `09 UI/UI Recipes.md`, `09 UI/UI Colors.md`, `09 UI/UI Quality Tips.md` (its check list, before showing) |
| UI copied from a picture | `09 UI/UI 1 to 1 Copier.md`, with `tools/ui-copier/` (needs `pip install pillow numpy`) |
| Scripts | `01 Rules/Scripting Rules.md` |
| 3D clothing | `07 3D Clothing/3D Clothing Method.md` |
| Monsters, bosses, creatures | `Making Monsters.md`, then the animation and VFX notes for its moves |
| 3D models | Sculta if it is set up (`Downloads.md`), otherwise Blender |

Some notes name scripts, folders, places or effects that only exist on Heaven's computer (`vfx-library/`, `tools/anim/`). They are not here. Use the idea, say so, and never invent an asset id. `Unit A` to `Unit D` and `Boss A` to `Boss D` are characters whose names were left out.

## The animation kit (`tools/`)
World: x = right, y = forward, z = up; floor 0, hips 2, head 4. 60 fps. A pose is `{block name: 4x4 matrix}`.
- `rough_poses.py`: three rough key poses to show first. **Copy it for a new skill.**
- `pose_library.py`: 10,462 real poses. Some are Heaven's own, some come from free-licence open sources. **Start a pose from here instead of guessing:** `find` by numbers, `near` a pose you have, `show` as pictures. Take a whole pose with its own legs, then change it for this character. Don't rebuild a whole animation from it frame by frame.
- `sound_library.py`: makes the person's own sound folder searchable.
- `key_poses.py`: puts key poses in Blender, and reads them back after the person fixed them. `compare_poses.py` tells what they changed.
- `example_snap.py`: a full skill from start to finish. **Copy it for a new skill.** `python tools/example_snap.py moves.json`
- `pose_kit.py`: `body`, `leg`, `arm`, `head` make a pose from directions; `floor` stands it on the ground; `support` tells if a foot is under the weight (below -0.35 = both legs behind, fix it).
- `flow_kit.py`: `run` and `sharp` make the curves between poses, `shoulders` closes shoulder gaps, `checks` prints clipping, floor and gaps.
- `picture_sheet.py`: 8 frames of a move in one picture, without Blender. **Look at this first, it costs the fewest tokens:** `python tools/picture_sheet.py moves.json sheet.png`. Open Blender or Studio only for what it can't show.
- `measure.py`: the fastest frame, stops, legs, gaps and clipping of a whole move. Run it on every move.
- `ClaudeR6.blend` + `moves_to_claude_rig.py`: puts the moves on a plain R6 rig. `blender -b tools/ClaudeR6.blend --python tools/moves_to_claude_rig.py -- moves.json Snap snap.blend`
- `look.py`: pictures from the front, side and back, or a video. `blender -b snap.blend --python tools/look.py -- pictures` or `-- snap.mp4`. **Always look at them yourself before showing the person.**

Blender may not be on PATH; on Windows look in `C:\Program Files\Blender Foundation\`.

## Animation, the short version
- One foot is always under the body's weight, on every frame.
- Hips lead, head and arms follow a few frames later. Nothing is ever fully still.
- Slow wind-up, then the hand or foot is **fastest on the hit frame** and stops dead. Measure it.
- Every key pose is a different, strong picture. Not two straight legs side by side.
- No gap at the shoulders, nothing through the head or body.
- R6 has no hands, elbows or knees: pick moves that read with plain blocks.
- Need a hit you haven't made before? Look up a real reference first.
