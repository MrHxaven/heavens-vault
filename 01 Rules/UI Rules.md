---
tags: [rules, ui]
---
# UI Rules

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
