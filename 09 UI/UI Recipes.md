---
tags: [ui, recipes]
---
# UI Recipes

Copy these. The code is for Studio's **command bar**: click your frame first, then run it once. It makes real instances that you can edit by hand. Game scripts should only find, copy and fill UI, never build it.

## AnchorPoint: start with 0.5, 0.5
**Recommended, not required** (Heaven). The AnchorPoint is the spot of the piece that sits on its Position. With 0.5, 0.5 that is the middle:
- Position `{0.5, 0},{0.5, 0}` puts it exactly in the middle of its parent.
- It grows, shrinks and pops from its middle, so a hover or open animation looks right.

**Set it first.** Changing the AnchorPoint later moves the piece, so set the Position again after that.

Another one can be better (tips from Claude):

| Piece | AnchorPoint |
|---|---|
| A bar that fills up from the left | 0, 0.5 |
| A number that must stay at the right edge | 1, 0.5 |
| A close X in the top right corner | 1, 0, or 0.5, 0.5 placed on the corner |
| Something that stands on the bottom | 0.5, 1 |
| Pieces inside a list or grid | doesn't matter, the list places them |

## Position: Scale, with Offset 0
**Recommended** (Heaven). A Position is `{Scale, Offset},{Scale, Offset}`, first across, then down.
- **Good:** `{0.5, 0},{0.36, 0}`. That is 50% across and 36% down, on every screen.
- **Not this:** `{0, 960},{0, 389}`. Those are pixels: the same spot on a 1920 × 1080 screen, but off the screen on a phone.

From pixels to Scale: pixels ÷ the size of the **parent**. 960 ÷ 1920 = 0.5.

## Size: Scale too
The same sum: 266 pixels wide on a 1920 screen is 266 ÷ 1920 = 0.139. 253 high is 253 ÷ 1080 = 0.234. So `{0, 266},{0, 253}` becomes `{0.139, 0},{0.234, 0}`, and on a 1920 × 1080 screen it looks the same.

![[ui-size-scale-test.jpg]]
*Tested in Studio. Both boxes look the same on a PC. On a phone the one in pixels falls off the screen.*

**Look closely:** on the phone the Scale box is a bit wider than it is high, because a phone screen has another shape. Must it keep its shape, like an icon or a window? Put a `UIAspectRatioConstraint` in it (tip from Claude).

## Stroke: always ScaledSize
**Always, always** (Heaven). A new UIStroke starts on `FixedSize`, so change `StrokeSizingMode` to `ScaledSize` every time.

![[ui-stroke-scale-test.jpg]]
*Tested in Studio. On a PC they look the same. On a phone the FixedSize line stays as thick as before, so it is much too thick for the small box.*

**Change the Thickness too.** With ScaledSize it is a share of the shorter side of the piece, not pixels: pixels ÷ shorter side. A line of 12 on a box of 260 is 12 ÷ 260 = 0.046. Leave it on 1 and the line is as thick as the whole box. On text it is a share of the text size.

## One, two or three strokes
`BorderStrokePosition` says where a stroke sits: outside the edge, on it, or inside it (Heaven).

| How many | Which |
|---|---|
| 1 stroke | most likely **Center** |
| 2 strokes | **Outer** + **Inner** |
| 3 strokes | **Outer** + **Center** + **Inner** |

![[ui-stroke-count-test.jpg]]
*Tested in Studio with black, gray and white.*

**With three strokes,** Center lies half over the other two. With the same Thickness, Outer and Inner look only half as wide (third box). Want three equal rings? Make Outer and Inner **1.5 times** as thick as Center (last box), and give Center a higher `ZIndex` so it is on top.

## Highlight: white stroke
For a picked tile or the open tab. Your script only turns `Enabled` on and off.
```lua
local frame = game.Selection:Get()[1]
local ring = Instance.new("UIStroke")
ring.Name = "Selected"
ring.Color = Color3.new(1, 1, 1)
ring.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
ring.BorderStrokePosition = Enum.BorderStrokePosition.Inner
ring.StrokeSizingMode = Enum.StrokeSizingMode.ScaledSize
ring.Thickness = 0.04 -- a share of the shorter side
ring.Parent = frame
```

## Window edge: black line and ring, on top of everything
The strokes sit on their own see-through frame called `Border`, so a header can't cover them.
```lua
local panel = game.Selection:Get()[1]
local border = Instance.new("Frame")
border.Name = "Border"
border.Size = UDim2.fromScale(1, 1)
border.BackgroundTransparency = 1
border.ZIndex = 50 -- higher than every other child
local corner = panel:FindFirstChildOfClass("UICorner")
if corner then
	corner:Clone().Parent = border
end
border.Parent = panel

local function addStroke(name, colour, side, thickness, order)
	local stroke = Instance.new("UIStroke")
	stroke.Name = name
	stroke.Color = colour
	stroke.BorderStrokePosition = side
	stroke.StrokeSizingMode = Enum.StrokeSizingMode.ScaledSize
	stroke.Thickness = thickness
	stroke.ZIndex = order
	stroke.Parent = border
end
addStroke("Edge", Color3.new(0, 0, 0), Enum.BorderStrokePosition.Outer, 0.012, 1)
addStroke("Ring", Color3.fromRGB(121, 121, 121), Enum.BorderStrokePosition.Inner, 0.01, 30)
```
Thickness: take it from your mockup. Pixels of the line ÷ pixels of the window's shorter side.

![[ui-stroke-test.jpg]]
*Tested in Studio: the three sides, then two rings done right, then two rings on the same side.*

## Glow: UIShadow, out and in
**UIShadow is good for glows, and it has two good settings: out and in** (Heaven). The property is `Inset`.

| | `Inset` | Looks like |
|---|---|---|
| **Out** | off | light around the piece: rare items, "ready", a reward |
| **In** | on | light inside the edge: a filled or charged piece, and there is no room needed around it |
| **Both** | one of each | the strongest glow, so only for the most special thing |

![[ui-shadow-in-out-test.jpg]]
*Tested in Studio. The last box is the same glow on a piece as small as on a phone: with Scale it shrinks along.*

```lua
local frame = game.Selection:Get()[1]
local colour = Color3.fromRGB(255, 190, 40)
-- name, Inset, BlurRadius, Spread, Transparency, ZIndex. Leave out the lines you don't want
for _, layer in {
	{ "GlowTight", false, 0.03, 0.01, 0.1, -1 },
	{ "GlowWide", false, 0.16, 0.045, 0.5, -2 },
	{ "GlowInside", true, 0.16, 0.02, 0.1, -1 },
} do
	local shadow = Instance.new("UIShadow")
	shadow.Name = layer[1]
	shadow.Color = colour
	shadow.Inset = layer[2]
	shadow.BlurRadius = UDim.new(layer[3], 0)
	shadow.Spread = UDim2.fromScale(layer[4], layer[4])
	shadow.Transparency = layer[5]
	shadow.ZIndex = layer[6]
	shadow.Parent = frame
end
```
- Out looks best with two layers: one tight, one wide.
- `Spread` 0 looks weak.
- Put it on a piece you can't see through, or the glow fills the inside.
- Pulse it by tweening `Transparency`.
- In our test (October 2026) these did not work: a UIGradient on the shadow, `Mode = Text`, and `ShowBehindParent = false`.

### Spread and Offset
Play with these two as well (Heaven). **Spread** makes the shadow bigger. **Offset** moves it.

![[ui-shadow-spread-offset-test.jpg]]
*Tested in Studio. One UIShadow per box, everything in Scale.*

| You want | BlurRadius | Spread | Offset | `Inset` | Colour |
|---|---|---|---|---|---|
| Soft glow | 0.12 | 0.03 | 0, 0 | off | the glow colour |
| Strong glow | 0.12 | 0.08 | 0, 0 | off | the glow colour |
| It floats above the page | 0.12 | 0 | 0, 0.08 | off | black, 0.35 see-through |
| 3D button | 0 | 0 | 0, 0.08 | off | black, or a darker shade of the button |
| Light from the top left | 0.06 | 0 | 0.07, 0.07 | off | black, 0.35 see-through |
| Shine on the top edge | 0.12 | 0 | 0, 0.08 | on | white, 0.35 see-through |

- A glow has Offset 0. With an Offset it looks like a shadow.
- Pick **one** light direction and use it for the whole UI (tip from Claude).
- Spread with Blur 0 looks like a stroke. For that, use a UIStroke.

## Button: the chunky look
| Piece | Settings |
|---|---|
| `ImageButton` | no image, background = the button colour, `AutoButtonColor` on |
| `UICorner` | scale 0.123 |
| `UIGradient` | white to grey (99, 99, 99), rotation 90 |
| `UIStroke` "Inner" | the button colour, thickness 0.1, `ScaledSize`, Center, ZIndex 0 |
| `UIStroke` "Edge" | black, thickness 0.05, `ScaledSize`, Outer |
| `TextLabel` "Text" | in the middle, size 0.726 × 0.571, FredokaOne, white, `TextScaled`, black stroke 0.1 `ScaledSize` Outer |

Green = yes or buy. Red = no or close. Grey = neutral. Blue = active. Orange = careful.

## Text: always inside a Frame
**Never put text on its own** (Heaven). Make a Frame, and put the `TextLabel` in it. The text then moves and shrinks along with the Frame.

![[ui-text-in-frame-test.jpg]]
*Tested in Studio. Only the button was changed, never the text.*

In the middle of the Frame: AnchorPoint 0.5, 0.5, Position `{0.5, 0},{0.5, 0}`, Size in Scale and `TextScaled` on.

**`BackgroundTransparency` of the text: always 1** (Heaven). The Frame has the design: colour, gradient, corners, stroke. The text is only the letters. A new TextLabel starts on 0, and then its own box covers the design.

![[ui-text-background-test.jpg]]
*Tested in Studio. The same button twice, only this one number is different.*

Don't mix it up with `TextTransparency`. That one makes the letters invisible, so it stays 0.

## Text that never gets cut off
1. `TextScaled` on, and the label's Size in Scale.
2. Want `TextWrapped` off? Set it **before** `TextScaled`. The other way round turns `TextScaled` off.
3. Labels that belong together get the same height, so the letters are the same size.
4. Short numbers: 1,250,000,000 becomes 1.25B.

## One window for every screen size
1. Design at 1920×1080: pick **HD 1080** above the Studio viewport, always, before you start. Every Size and Position in Scale, also in lists and grids.
2. A `UIAspectRatioConstraint` on the window keeps its shape.
3. Every stroke on `ScaledSize`. A stroke in pixels is three times too thick on a phone.
4. The dark layer behind a window: `ClipToDeviceSafeArea = false` on the ScreenGui, and make the layer bigger than the screen, so it also covers the edge around the camera.

Back to [[UI Start Here]]

