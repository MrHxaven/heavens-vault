# Forge Emit Module

The effects in this vault are made to play with the **emit module of VFX Forge**. It plays an effect in your game the way it was set up: how many particles, when, and how long. It is in `02 VFX/Forge Emit Module/`.

**It is made by Viewport SIA, the makers of VFX Forge, not by Heaven.** It is here unchanged, under their own license, in the file next to it. You may use it in your Roblox games, also paid ones, and share it with that license. Don't sell the module itself, and don't put it in a Studio plugin without asking them.

- **This is version 3.2.0,** the one Heaven uses. The newest one: https://github.com/vfx-forge/module/releases/latest
- **How it works, by its makers:** https://docs.zili.dev/forge/authoring/emit-module
- **The VFX Forge plugin** is a separate thing, and it is not in the vault: https://devforum.roblox.com/t/3867553

## Put it in your game
1. Drag `ForgeVFX.rbxm` into Roblox Studio and move the model into ReplicatedStorage. Name it `ForgeVFX`.
2. In a LocalScript:

```lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Forge = require(ReplicatedStorage.ForgeVFX)

Forge.init()                  -- once, when the game starts
Forge.emit(workspace.Effect)  -- your effect, as often as you want
```

3. The numbers on an effect: `EmitCount`, `EmitDelay` and `EmitDuration`. [[FORGE_VFX|What they do]]

## And the VFX Viewer?
The viewer in `tools/vfx-viewer` is not VFX Forge and has none of its code. It is our own player that reads the same settings, so you can look at an effect without opening Studio. For Claude: never copy code from this module into the viewer, their license does not allow it.
