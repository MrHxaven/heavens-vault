# UIStroke: Inner / Outer / Center (BorderStrokePosition)

The owner, 2026-11-23: "every UI stroke has three settings. Inner, Outer, and Center. its a new uistroke settings. Test those out, and write that down."

## The property

`UIStroke.BorderStrokePosition` (`Enum.BorderStrokePosition`):

| Value | Where the stroke sits | What it looks like |
|---|---|---|
| `Outer` | Entirely outside the frame's edge | The object looks bigger; the stroke's outer corners come out rounded even on a square frame. **The default on a new UIStroke.** |
| `Center` | Half outside, half inside | Before this setting existed, every stroke worked this way. |
| `Inner` | Entirely inside the edge | The object keeps its size; the stroke covers the edge of the fill; the corners stay square. |

It applies to border strokes (`ApplyStrokeMode = Border`, or Contextual on a frame). Tested in the match place Studio on 2026-11-23 with a 160 px frame and a 16 px stroke for each value: `uistroke-border-position-test.jpg` in this folder.

## The rule that matters: two rings need two positions

- **To get two visible rings, give each stroke its own side:** a black edge on `Outer` plus a coloured or grey ring on `Inner`. That's the owner's own recipe on the unit panel's X (`Close`):
  - `UIStroke`: black, 3.5, Outer.
  - `Inner`: red, 3, Inner.
- **Two strokes on the same position stack on top of each other, and the thicker one hides the thinner one.** Claude's first unit-panel pills (2026-11-23) had a black 3 px and a grey 1.5 px stroke, both centred, so the grey ring never showed. Fixed: `DarkStroke` set to Outer 2.5, `Lit` set to Inner 1.5.

## How to use it

- **Pills and buttons, the game look:** black edge Outer, plus a lighter ring of the fill colour on Inner.
- **Keeping a frame's exact size or position:** put the stroke on Inner, for example in tight rows or where something is aligned to a pixel.
- **Text strokes:** `ApplyStrokeMode = Contextual` on a TextLabel strokes the glyphs; there, position works the same way (Outer = a fatter outline that doesn't eat the letters).
- **When reading an existing UI,** always read `BorderStrokePosition` as well as Thickness and Color. Two strokes can only be copied correctly with their positions.
- **Other owner rules still apply:**
  - A highlight is a white UIStroke.
  - A glow is a UIShadow, never a stack of strokes (see `uishadow-glows.md`).
