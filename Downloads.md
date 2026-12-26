---
tags: [start]
---
# Recommended Downloads

You don't have to do this by hand. Open this folder in Claude Code and say:

> Read Downloads and ask me what to install.

Claude then shows this list, you tick what you want, and it goes one at a time. Sizes were measured on 2026-12-23 and are close, not exact.

## 1. First of all: Obsidian

| | Size | What it is for | Where |
|---|---|---|---|
| **Obsidian** | 239 MB, free | **Get this before anything else.** It is the app this vault opens in. Without it you only have a folder full of text files | https://obsidian.md/download |

In Obsidian: *Open folder as vault*, and pick this folder.

## 2. You need these

| | Size | What it is for | Where |
|---|---|---|---|
| **Claude Code** | | Does the work with you | https://claude.com/claude-code |
| **Git** | 72 MB | Gets the vault and its updates | https://git-scm.com |
| **Python** + `numpy`, `pillow` | 29 MB + about 60 MB | The animation kit, pose library and update tool | https://www.python.org/downloads/ |

## 3. Pick what you want to make

| You want | Get | Size |
|---|---|---|
| **Animations and cutscenes** | Blender, animation skill | about 900 MB, 1 KB |
| **Monsters and 3D models** | Codex CLI, Sculta, Blender, monster skill | about 490 MB, 2 MB, 900 MB, 1 KB |
| **VFX** | VFX skill, and for the viewer Deno, ffmpeg and Luau | 1 KB, 42 MB, 72 MB, 3 MB |
| **SFX** (needs Codex) | **Codex CLI**, SFX skill, ffmpeg, and sounds (see below) | 490 MB, 48 KB, 72 MB, up to 7.5 GB |

### The tools

| | Size | What it is for | Where |
|---|---|---|---|
| **Codex CLI** (by OpenAI) | about 490 MB | **Claude can talk to Codex, like Heaven does.** Codex paints the picture you model from, builds models, writes whole scenes and gives a second opinion. Needs a ChatGPT account | [[Claude And Codex]] |
| **Blender** | about 900 MB | Animation, rigs, fixing poses by hand | https://www.blender.org/download/ |
| **MCP for Blender** | 6 MB, plus `uv` 15 MB | Lets Claude work inside Blender while it is open | https://github.com/ahujasid/mcp-for-blender |
| **Sculta** | 2 MB, plus Node.js 32 MB | Builds 3D models **without opening Blender**. Very fast | https://github.com/wrong-nebula/sculta |
| **Deno**, **ffmpeg**, **Luau** | 42, 72 and 3 MB | Run Heaven's VFX Viewer. The Animation Viewer only needs **Deno** | Steps in `tools/vfx-viewer/README.md` and `tools/anim-viewer/README.md` |
| **RBXMonkey** (by Cautioned) | small | Moves animations between Blender and Roblox Studio | Search "RBXMonkey" and check that the maker is Cautioned |

### The skills
A skill lets Claude work this way **in any folder**, also in your own game, not only in this one.

| | Size | From |
|---|---|---|
| **Heaven's animation skill** | 1 KB | in this vault: `skills/heaven-animation` |
| **Heaven's VFX skill** | 1 KB | in this vault: `skills/heaven-vfx` |
| **Heaven's monster skill** | 1 KB | in this vault: `skills/heaven-monsters` |
| **Heaven's SFX skill** | 48 KB | in this vault: `skills/sfx-designer`. **For Codex:** sounds are its job, see [[Claude And Codex]]. Looks at a silent video, layers sounds on the right frames, and measures the result |
| **Roblox skills** | 3 MB | https://github.com/nonlooped/roblox-suite |
| **Blender skills** | 0.2 MB | https://github.com/ra100/blender-claude-plugin |
| **Ponytail** | 14 MB | Stops Claude from overbuilding: https://github.com/DietrichGebert/ponytail |
| **LihFolk Vault V2** | 42 MB | A big set of Roblox notes and skills; the look of this vault comes from it: https://github.com/lihfolk-cy/v2-vault |

### Sounds
Heaven's own sound folder is **not** in here. Most of it comes from paid sound libraries and other games, and those don't allow passing the files on. These you can really use:

| | Size | What it is | Where |
|---|---|---|---|
| **Sonniss GDC 2026 bundle** | 7.5 GB, free | 347 big professional game sounds | https://sonniss.com/gameaudiogdc |
| **Older Sonniss bundles** | 27 GB and more each, free | The same, from other years. Much bigger, take one at a time | same page |
| **Kenney audio packs** | small, free | Clicks, impacts, UI sounds. Free for everything (CC0) | https://kenney.nl/assets/category:Audio |
| **ElevenLabs** | nothing to download | Makes a new sound from words. What Heaven uses. Has a paid plan | https://elevenlabs.io |

Read the license on the page itself before a sound goes into your game. Then make your folder searchable:

```powershell
python tools/sound_library.py index "D:\My Sounds"
python tools/sound_library.py find "metal hit"
```

### Nice extras for Blender

| | Size | Where |
|---|---|---|
| **B Onion Skin:** the poses before and after the one you are on | 0.6 MB | https://github.com/Dinesh0N/B_Onion_Skin |
| **Easeit:** easing for keyframes | 0.4 MB | https://github.com/andycuccaro/easeit-addon |
| **Camera Shakify:** camera shake | 0.2 MB | https://github.com/EatTheFuture/camera_shakify |

## 4. Other plugins

Not needed, but they can enhance your experience. Heaven has these six in their own vault. They are all free in Obsidian's own plugin list.

| | Size | What it adds | Good to know |
|---|---|---|---|
| **Excalidraw** | 5.4 MB | Draw poses and storyboards inside your notes | |
| **Media Extended** | 2.9 MB | Go through a video frame by frame, and link a note to a moment in it | Computer only. **Closed source:** nobody outside can read its code. It offers an extra module for video websites and saved logins; videos in your vault play without it |
| **Advanced Canvas** | 0.4 MB | More tools for boards, and you can play a board like a slideshow | |
| **New 3D Graph** | 1.5 MB | Your notes as a 3D star map | Computer only |
| **Iconic** | 0.8 MB | Your own icon and colour for files and folders | |
| **Homepage** | 0.1 MB | Always opens on the page you pick, like `000 Home` | |

**To add one:** in Obsidian, *Settings → Community plugins → Browse*. Type the name, press **Install**, then **Enable**.

Heaven didn't make these. Only want one? For animating, start with Excalidraw or Media Extended.

## For Claude: how to ask
1. **Obsidian first.** Ask: "Do you have Obsidian? That's the app this vault opens in." No? Help them get it before anything else, and let them open this folder in it.
2. Check what is there already (`git --version`, `python --version`, `node --version`, `blender`, `codex --version`), so you don't offer it again.
3. Ask **what they want to make:** animations, cutscenes, VFX, SFX, monsters. They can pick more than one.
4. Then show a tick list with only what fits, each with one short line and its size. Like this: "Should I install: VFX skill [1 KB], SFX skill [48 KB], Codex CLI [490 MB], sound bundle [7.5 GB]?" Use your question tool if you have one. Put the ones you recommend first, and say how big it is all together. **They tick SFX or monsters? Say that those need Codex**, and that Codex needs a ChatGPT account, before they download anything.
5. Check that there is enough free space. Ask again before anything over 1 GB.
6. Install only what they ticked, one at a time, only from the links above. Read the project's own page first, because commands change. Prove each one works with a tiny test.
7. Accounts, passwords, payments and sign-ins are theirs. Never type those.
8. **The other plugins (part 4) come last, and only if they want extras.** Say that the vault works without them. They install them in Obsidian themselves; you tell them where to click.
9. Write what is installed and what they said no to in `My Work/setup.md`, so you don't ask twice.

**The skills in `skills/`:** copy the folder to `~/.claude/skills/`, and replace the word `VAULT` in its `SKILL.md` with the full path of this folder. **`sfx-designer` goes to Codex too:** copy it to `~/.codex/skills/` in the same way. Ask before you overwrite a skill that is already there. After an update of this vault, copy them again.

**Sculta** needs Node.js 18 or newer. The npm package is `sculta-3d`; its connection for AI tools is:

```json
{ "mcpServers": { "sculta": { "command": "npx", "args": ["-y", "-p", "sculta-3d", "sculta-mcp"] } } }
```

- Only use the GitHub page above or the npm package `sculta-3d`. Its makers warn about download sites that are not theirs, such as `sculta.cc`. `forma-3d` is not the same package.
- Test: make one small box and check that it reports one part.
- It makes models, not movement. Its makers measured it about 77 to 89 times faster than starting Blender for the same small models. Heaven's side did not measure that. For `.fbx` it needs Blender too.

**MCP for Blender** needs `uv`. Its page has the install steps for Claude Code and Codex.
- Set `DISABLE_TELEMETRY` to `true`, and leave the consent box in the add-on's preferences off. That box shares prompts and screenshots.
- It can run any code inside Blender, so save first. Keep it on this computer only.
- In Blender: press N, open the MCP for Blender tab, and start the server. This is needed each time Blender opens.
