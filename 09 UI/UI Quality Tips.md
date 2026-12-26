---
tags: [ui, tips]
---
# UI Quality Tips

Small things that make a window look finished. **H** = Heaven's rule. **T** = a tip from Claude.

## With pictures

### 1. Two strokes need two sides (H)
Black on `Outer`, the ring on `Inner`. On the same side the thick one hides the thin one.
![[ui-tip-two-rings.jpg]]

### 2. Strokes go on their own frame (H)
A header or picture that reaches the edge covers the ring. Put the strokes on an empty frame on top. How: [[UI Recipes]].
![[ui-tip-border-frame.jpg]]

### 3. Highlight = a white stroke (H)
For a picked tile, the open tab, or "look here". No coloured glow.
![[ui-tip-highlight.jpg]]

### 4. A glow is a soft shadow (H)
Use `UIShadow`, two layers. Never a pile of see-through strokes.
![[ui-tip-glow.jpg]]

### 5. Dark means grey, not blue (H)
Close black, grey and light gray. Red, green and blue the same number. Keep colour for things that mean something: green buys, red closes, gold is a title.
![[ui-tip-greys.jpg]]

### 6. A phone shows the same window, only smaller (H)
Sizes in Scale, never in pixels. Strokes and text shrink with it.
![[ui-tip-phone.jpg]]

### 7. Same gap, same size (T)
Pick one gap and one row height, and use them everywhere in the window. Left edges line up.
![[ui-tip-spacing.jpg]]

### 8. Test the longest name (T)
And the biggest number, an empty list, and a list with 100 things in it.
![[ui-tip-long-text.jpg]]

### 9. One button family (H)
New buttons are copies of the buttons the game already has. Only the colour changes.
![[ui-tip-buttons.jpg]]

## More tips
- **New window next to an old one?** Copy the old one's size, banner and buttons (H).
- **FredokaOne is never bold** (H). Make a word stand out with colour.
- **Mockup first,** then build (H). Decide how thick the lines are in the mockup, and keep them exactly the same in Studio.
- **One main button per window** (T). If everything shouts, nobody knows where to click.
- **Three text sizes are enough** (T): title, normal, small.
- **Buttons answer** (T): they change a little when you hover and press, and can't be clicked twice while buying.
- **Big enough for a thumb** (T): look at every button on a phone, above all the close X.
- **White text gets a black outline** (H). Then it reads on any background.
- **Squint at it** (T). Can you still see what is most important? Good.
- **Compare sharpness** (T): an icon that is blurry next to sharp text makes everything look cheap.

## Before you show it
- [ ] Laid over the mockup or the picture ([[UI 1 to 1 Copier]])
- [ ] 1920×1080, 1366×768, 1280×720, 1024×768 and 844×390
- [ ] Looked at on a phone in Studio's device test: top bar, thumbs and dark layer to every edge
- [ ] Longest name, biggest number, empty list, full list
- [ ] Nothing sticks out, nothing overlaps, nothing is cut off
- [ ] Every button clicked, every window opened and closed twice
- [ ] No leftovers of old rules: coloured glows, blue greys

*The pictures here are drawn for this page. They are not Studio screenshots.*

Back to [[UI Start Here]]
