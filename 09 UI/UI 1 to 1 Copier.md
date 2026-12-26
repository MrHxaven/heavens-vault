---
tags: [ui, method]
---
# UI 1 to 1 Copier

Give Claude a picture of a window, and get the same window in Studio. Measured, not guessed.

> [!tip] What to type
> "Copy this UI 1:1" and send the picture. Best: a full screenshot, not a crop and not a photo of a screen.

![[ui-copy-example.jpg]]
*Left: the picture. Right: a copy with mistakes put in on purpose. Can you see all of them?*

![[ui-copy-overlay.jpg]]
*The copier lays them on top of each other. Pink is the picture, green is the copy.*

What the checker said about it:

| Piece | Result |
|---|---|
| Window | OK |
| Third item | 1.56% too far right |
| Info box | 2.78% too tall |
| Buy button | 2.78% too low, colour `#2f7f8f`, should be `#3fa63f` |

## The steps (for Claude)
1. **Look first.** Name every piece: window, header, rows, buttons, icons, text. Ask only about what the picture doesn't show, like what is behind a tab.
2. **Measure.** `detect` finds the flat pieces. `grid` and `snap` are for the rest. Write every piece with its name in `spec.json`.
   ```
   python tools/ui-copier/refcompare.py detect picture.png
   python tools/ui-copier/refcompare.py grid picture.png
   python tools/ui-copier/refcompare.py snap picture.png 0.42,0.65,0.16,0.07
   ```
   ```json
   { "elements": { "Buy": { "box": [0.42, 0.65, 0.16, 0.07] } } }
   ```
   **Measure inside the black line.** A UIStroke with `Outer` sits outside the Size. Measure the line itself too: how many pixels, which side, which colour.
3. **Read the rest by zooming in:** corner size, both ends of every gradient, text size, text outline, gaps between pieces.
4. **Set Studio to HD 1080** (1920 x 1080, the picker above the viewport). Then **build it** in Studio with real instances and Scale only. Use the game's own buttons and fonts, unless the person wants everything the same. Pictures and icons: use the person's own, never invent an asset id. Something is missing? Name it.
   *Faster for a big window:* build it as a web page first, then bring it in with `tools/ui-copier/` (`extract.js` reads the page, `HtmlImport.luau` builds it).
5. **Read back where Studio put it.** Run `tools/ui-copier/studio_boxes.luau` with the same names. Save the answer as `studio.json`. Take a screenshot.
6. **Compare.**
   ```
   python tools/ui-copier/refcompare.py compare --ref picture.png --cap studio.png --spec spec.json --studio studio.json
   ```
   Every ❌ says what is wrong and by how much. Fix it, then go back to step 5.
7. **Look at the overlay yourself.** The numbers don't see text, icons, corners or gradients. Blurry double edges mean something moved.
8. **Show** the picture and the copy next to each other, plus the overlay. Say what is not the same and why.
9. **Human review.** Ask what is still missing, fix exactly that, show it again, ask again. See below.

## Human review (every time)
The checker measures, but eyes miss things: Claude's and Codex's too. So the person who asked has the last word.

1. The checks pass? That is not the end. **Only the person can say it is 1:1.**
2. Show theirs next to mine, playing or full size. Say what I already know is different.
3. Ask: **"What is still missing or different?"** Make it easy: name the moments or pieces with numbers, so "3 is too thin" is enough.
4. Write their answer down word for word as a list. Fix every line of it, and only that.
5. Run the checks again, show it again, **ask again**.
6. Stop only at a clear green light ("green light", "perfect", "it's 1:1"). Silence, "ok" or a new question is not a green light: say it still waits for their review.
7. Something they saw and the checks did not? Teach it to the checker, so it is found by itself next time.

## When is it 1:1?
- [ ] **The person gave the green light.** Nothing else counts as finished.
- [ ] Every piece is ✅: place and size within 0.5% of the screen, and the right colour.
- [ ] The overlay has no double edges.
- [ ] Same font or the closest one, same text size, same outline.
- [ ] Strokes: same thickness, same side.
- [ ] Gradients go the same way, with the same two ends.
- [ ] It still looks right at 5 window sizes ([[UI Quality Tips]]).

## Good to know
- **Never fix by eye after measuring.** Measure again instead.
- **Different screen shape?** The checker cuts the wider one to match. That is right for a window in the middle of the screen. For pieces on a screen edge, set Studio to the same size as the picture.
- **A gradient gives its middle colour**, so check both ends yourself.
- **The game world shows through?** Then `detect` finds too much. Use `grid` and `snap`.
- **Somebody else's UI:** copy it to learn, or for the layout. Don't release their art, icons or logo as yours.

Back to [[UI Start Here]]
