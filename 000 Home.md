---
cssclasses: [moon-home]
tags: [hub, type/hub]
---

> [!moon-hero] Heaven's Vault
> How Heaven makes Roblox animations, cutscenes, effects, monsters, sounds and 3D clothing with Claude. It grows as we learn. v11 · [[What's New]]

> [!moon-strip] Saves you tokens
> This vault saves about **18,000 tokens every time Claude checks an animation**, and about **25,000 for an effect**. It uses heavily optimized alternatives to opening Studio and Blender. The graphs are at the bottom of this page.

```tokens-saved
The Tokens Saved counter shows here when this vault's plugins are on.
```

> [!moon-strip] Start here
> **What is all this?** → [[README|Everything inside]]
> **First time** → [[Set Up]] · [[Downloads|Recommended downloads]] · [[Claude And Codex]]
> **How to get good results** → [[How Heaven Works With Claude]]
> **Something looks bad** → [[This Looks Bad]]
> **What to type** → [[Prompts]]
> **Your own rules** → [[My Corrections]] (Claude makes this page the first time you correct it)

> [!moon-grid]
> > [!moon-p2] Rules
> > [[Steps For Every Job|The steps for every job]] · [[UI Rules]] · [[Scripting Rules]] · [[Maps and Styles Rules]]
>
> > [!moon-p3] VFX
> > **VFX Viewer:** `tools/vfx-viewer` · **Animation Viewer:** `tools/anim-viewer` · [[Textures]] · [[Forge Emit Module]] · [[VFX Rules]] · [[Perfect VFX]] · [[MAKING_MY_OWN|Making your own]] · [[CREATE|Step by step]] · [[Effects by Type|Effects, taken apart]] · [[VFX Preferences Index|Every correction]]
>
> > [!moon-p4] Monsters
> > [[Making Monsters|Bosses and small enemies]]
>
> > [!moon-p5] Sound
> > [[Perfect SFX]] · [[SFX Rules]] · [[SFX Designer Skill]]
>
> > [!moon-p6] 3D Clothing
> > [[3D Clothing Method]] · [[3D Clothing Questions]]
>
> > [!moon-p7] Animation
> > [[How Claude Animates|The method]] · [[Animation Start Here|All pages]] · [[Make Everything Flow|The big rule]] · [[How Heaven Animates]] · [[Weapon Animation]] · [[How To Make A Cutscene|Cutscenes]] · [[Beating Someone Up]] · [[Animation And VFX Together]] · [[Good Animations]] · [[Walk Study]]
>
> > [!moon-p8] UI
> > [[UI Start Here|All pages]] · [[UI 1 to 1 Copier|1:1 copier]] · [[UI Quality Tips|Quality tips]] · [[UI Recipes|Recipes]] · [[UI Colors|Colors]] · [[Free UI Resources|Free resources]]

## What it saves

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
