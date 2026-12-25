# UI glows with UIShadow (owner rule, 2026-10-24)

The owner said: "instead of using Ui stroke glows Use UIshadow". **Every UI glow is a `UIShadow`.** Never fake a glow with UIStroke: no thick, coloured, semi-transparent or stacked strokes.

Highlights are a separate rule (CLAUDE.md, "Highlighting UI"): a selected tile or the active tab still gets a **white UIStroke**. Use a glow only where a glow is the point, such as a rarity glow, a "ready" pulse or a reward shine.

## What UIShadow is

`UIShadow` is a UI component, like UICorner or UIStroke. You parent it to a GuiObject, and it draws a soft, blurred copy of the parent's shape. Docs: https://create.roblox.com/docs/reference/engine/classes/UIShadow

- **Shape:** it follows the parent's UICorner (rounded corners) and rotates with the parent.
- **Layers:** several UIShadows can sit under one parent, drawn in increasing ZIndex order.
- **Limits:** no Path2D, and no textures.

| Property | Type | Default (read in Studio 0.744) | What it does |
|---|---|---|---|
| `Color` | Color3 | black | The glow colour. |
| `Transparency` | number | 0 | 0 = solid, 1 = invisible. |
| `BlurRadius` | **UDim** | 0, 0 | Softness. Scale is a share of the parent's shorter side; offset is pixels. Negative counts as 0. |
| `Spread` | UDim2 | 0 | Grows the shadow past the parent's edge; the main "glow size" knob. It does not change BlurRadius or Offset. |
| `Offset` | UDim2 | 0 | Moves the shadow. Keep it 0 for a glow, nonzero for a drop shadow. |
| `ZIndex` | int | -1 | Layer order. Always negative: shadows render below the parent. |
| `Inset` | bool | false | true = the glow sits inside the parent's edge (an inner glow). |
| `Mode` | ApplyShadowMode | Shape | `Shape` or `Text`. Text is meant to shadow the text of a TextLabel, TextButton or TextBox (see below). |
| `ShowBehindParent` | bool | true | false should hide the part of the shadow behind a see-through parent (see below). |
| `Enabled` | bool | true | On or off. |

## Tested in the owner's Studio (lobby, Edit viewport, Studio 0.744, 2026-10-24)

Frames: `knowledge/uishadow/lab-1-eight-recipes.jpg` and `lab-2-checks.jpg`. Each test card was a 170×90 or 300×150 TextLabel with a 12 to 16 px UICorner, on a dark background.

| Test | Result in the Edit viewport |
|---|---|
| Drop shadow (black, offset 4,6, blur 8 px, 0.4 transparent) | Works. |
| Glow, blur 16 px, spread 0 | Works but faint: the blur eats the colour. |
| Glow, blur 16 px, **spread 6 px** | Works: a clear, even halo. |
| **Two layers:** tight (blur 6, spread 2, 0.1 transparent, ZIndex -1) + wide (blur 28, spread 8, 0.5 transparent, ZIndex -2) | **The best glow:** a bright rim with a soft falloff. |
| Inset = true (cyan, blur 14, spread 2) | Works: a soft inner glow along the edge. |
| Glow + white UIStroke on the same frame | Works: highlight and glow together. |
| **UIGradient child on the UIShadow** | **Ignored:** the glow stayed the shadow's own `Color`. The docs say a child UIGradient applies, but it did not in this build. |
| **Mode = Text** | **Did not shadow the text:** it drew the label's box, the same as Shape. On a see-through label that is a solid blurred box. |
| **ShowBehindParent = false on a see-through parent** | **Did not mask:** it looked the same as true, with the glow filling the inside of the frame. |

**Not checked:** a live Play client or a phone. The last three rows might behave differently in the game client or a newer Studio, so re-test before relying on them.

## Recipes

Use these for new glows. Tune per element.

```lua
-- Standard glow: two layers, on an OPAQUE parent
local inner = Instance.new("UIShadow")
inner.Color = glowColour
inner.BlurRadius = UDim.new(0, 6)
inner.Spread = UDim2.fromOffset(2, 2)
inner.Transparency = 0.1
inner.ZIndex = -1
inner.Parent = frame

local outer = Instance.new("UIShadow")
outer.Color = glowColour
outer.BlurRadius = UDim.new(0, 28)
outer.Spread = UDim2.fromOffset(8, 8)
outer.Transparency = 0.5
outer.ZIndex = -2
outer.Parent = frame
```

- **One-layer glow:** blur 12 to 20 px with a spread of 4 to 8 px. A spread of 0 looks weak.
- **Inner glow:** `Inset = true`, blur 10 to 16 px, spread 2 px.
- **Scaling with the element:** use scale values instead of offsets, e.g. `BlurRadius = UDim.new(0.15, 0)`. Scale is a share of the parent's shorter side.
- **Pulsing:** tween `Transparency` (or `Spread`) on the UIShadow. Don't swap instances.
- **The static-UI rule still applies:** the UIShadow is a real instance on the owner's template. Scripts only toggle `Enabled` or tween it; they never create glows at runtime.
- **See-through frames:** put the glow on an opaque backing frame. In this build the glow fills the inside of a transparent parent.
- **Glowing text:** use the TextLabel's own stroke or a text-shaped image, not `Mode = Text`, until Text mode is re-tested working.
- **Gradient glows:** not available in this build (UIGradient is ignored). Use one colour per layer, or two layers of different colours.
