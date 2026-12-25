# VFX Viewer

Heaven's own viewer. It plays Roblox effects **outside Roblox**, so you and Claude can make one, look, fix and look again in seconds. Check an effect here before it goes into Studio.

## Set it up once
Claude: do this with the person, and ask before each install.
1. **Deno:** `winget install DenoLand.Deno`
2. **ffmpeg:** `winget install Gyan.FFmpeg`
3. **Luau** (runs an effect's script): get `luau-windows.zip` from https://github.com/luau-lang/luau/releases and put `luau.exe` in `tools/vfx-viewer/bin/`.
4. Open a new terminal in this folder and put the example on the list:

```powershell
deno run -A viewer.js examples/comet.fx.json --shelf "Comet"
```

Then double-click **VFX Viewer.vbs**. The window opens in Microsoft Edge.

## The window
Drag turns, right-drag moves, wheel zooms, Space plays, arrow keys step one frame, R resets, 1 to 4 change the background, K shows the keys. Give effects stars, tags and a note: Claude reads them with `deno run -A ratings.js`.

## For Claude: the loop
1. Write `my-effect.fx.json` in `My Work/`, with `my-effect.luau` beside it if it needs code. Start from `examples/comet.*`.
2. `deno run -A viewer.js <file>` makes a picture sheet. Open it and look.
3. A weak layer? `--parts` shows every layer alone; `--only word` or `--skip word` picks one.
4. When it is good: `--video --slow --shelf "Name"`. The person gets a video, and the effect shows up in their window.
5. After their OK, `--rbxmx` makes a file to drag into Studio. Check it there once.

`deno run -A viewer.js` shows every option. It also opens `.rbxm` and `.rbxl` files: `--list word` shows what is inside, `--path Workspace.Name` picks one.

**Your own texture:** `deno run -A viewer.js texture textures/<name>.tex.json`. Shapes: `glow disc ring star streaks smoke slash spark flow image`. Copy a recipe in `textures/`. Roblox needs the picture uploaded first: ask before every upload.

## What it can't do
- Not shown: PointLight, script Bloom, ImageLabel, Highlight, ParticleEmitter2D, sounds, clothes. It prints `NOT SHOWN`, so read the last lines.
- Meshes and textures that need a Roblox login can't be downloaded. It lists their ids.
- `search` needs Heaven's own texture lists, which are not in this vault.
- It is close to Studio, not identical.

Downloaded textures stay in `cache/`, up to 1 GB.

**It is not VFX Forge and has none of its code.** It reads Forge-style settings (`EmitCount`, `EmitDelay`, `EmitDuration`). Never copy Forge's code into it: Forge's licence limits that.
