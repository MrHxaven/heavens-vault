---
tags: [rules, ui]
---
# UI Rules

- **First thing, always: work in 1920 x 1080** (Heaven, 2026-12-25). Set the screen picker above the Studio viewport to **HD 1080** before making, changing or judging any UI. Every game, every style. Phones and other sizes are checked after that.
- **AnchorPoint 0.5, 0.5 is recommended, not required** (Heaven, 2026-12-25). Start every piece with it. How and when not: [[UI Recipes]].
- **Position in Scale is recommended** (Heaven, 2026-12-25): `{0.5, 0},{0.36, 0}`. The second number of each pair, the Offset, stays 0.
- **Size in Scale too** (Heaven, 2026-12-25): `{0.139, 0},{0.234, 0}`, not `{0, 266},{0, 253}`. Tested, with a picture: [[UI Recipes]].
- **UIStroke: always, always `StrokeSizingMode = ScaledSize`** (Heaven, 2026-12-25), never FixedSize. A new UIStroke starts on FixedSize, so change it every time.
- **How many strokes?** (Heaven, 2026-12-25) One: most likely **Center**. Two: **Outer + Inner**. Three: **all three**. Picture: [[UI Recipes]].
- **UIShadow is good for glows** (Heaven, 2026-12-25). Two good settings: **out** (`Inset` off) and **in** (`Inset` on). You can also play with `Spread` and `Offset`. Sizes in Scale. Picture: [[UI Recipes]].
- **Text always goes inside a Frame, never on its own** (Heaven, 2026-12-25). Then it is always in the right place. Picture: [[UI Recipes]].
- **The text's `BackgroundTransparency` is always 1** (Heaven, 2026-12-25), no matter what. The Frame has the design, the text is only the letters. `TextTransparency` stays 0, or you can't read it.
- **Windows start with Google black, `#121212`** (Heaven, 2026-12-25). It is the default; a style can pick another one. All colors: [[UI Colors]].
- **Mockup first**, in the game's own look ("Style B") (ui-style-game-look); compare with the reference before saying done (ui-compare-to-reference).
- **New screens copy the neighbouring screen** (ui-match-sibling-screen).
- **Scale, not offset**; check 5 window sizes (ui-must-scale).
- **Infinite UI is static**: real StarterGui instances, scripts only look up, clone and fill (infinite-static-ui, `specs/infinite-static-ui.md`). Same idea for every new window: never build UI in a script.
- **Highlight = white UIStroke**, no glows or coloured strokes (ui-highlight-white-stroke).
- **UIStroke positions**: Inner / Outer / Center; two rings = black Outer + coloured Inner ([[uistroke-border-position]]).
- **Strokes match the mockup's px 1:1** (ui-strokes-thick).
- **Glows are UIShadow**, two layers (tight + wide), Spread > 0 (`knowledge/uishadow-glows.md`).
- **No light blue** or blue/purple-tinted UI (ui-no-light-blue).
- **FredokaOne is never bold** (ui-no-bold).
- **One confirm pop-up**: every yes/no question uses `StarterGui.SystemMessage` (the blue "Notification !" window), never the old `ScreenSystem` box (ui-one-confirm-popup).

More: [[UI 1 to 1 Copier]] · [[UI Quality Tips]] · [[UI Recipes]] · [[UI Colors]] · [[Free UI Resources]]
