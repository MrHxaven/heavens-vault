---
tags: [vfx, textures, method]
---
# Textures I Did Not Have

What to do when the texture you need is not in the library, or its id will not load. Written 2026-12-24, after painting 16 pictures for one effect.

> [!tip] The order
> 1. **Search first.** `deno run -A viewer.js search <words>`, in `tools/vfx-viewer`. A normal library texture beats a painted one (P-235).
> 2. **Change one you have:** other colour, Squash, turned, two copies turning against each other, only one picture of a flipbook.
> 3. **Paint it** when nothing fits. It takes a few minutes.

## Two ways to paint

- **The viewer's texture maker:** a small list of layers (glow, ring, star, streaks, smoke, slash, spark, flow). Good for simple shapes. `deno run -A viewer.js texture textures/x.tex.json`
- **A Python script** (numpy + Pillow): every pixel is a formula. Good for skins, winding arms and flipbooks. Example with all 16: `vfx-library/made/hollow-purple-copy/v2/art.py`

Painted textures are PNG files. The VFX Viewer plays them straight away. **Roblox needs them uploaded first,** and that needs the owner's OK.

## The four things everything is made of

1. **Distance from the middle.** Bright in the middle and soft at the edge = a glow. Bright at one distance = a ring.
2. **The angle.** Bright at some angles = rays. Angle plus distance = winding arms.
3. **Soft noise.** Big noise for patches, small noise for grain. Three to five sizes on top of each other look natural.
4. **A soft cut.** "Bright only where the noise is above this" gives torn edges, veins and holes.

## Recipes

### Soft ribbon, for streamers

Bright line in the middle, soft sides, noise stretched **a lot** along the length. First try had too many thin lines and looked like hair. Fewer, wider ones look like smoke.

### Skin for an energy ball
 
Big noise says **where** the spots gather, small noise makes the spots. Three colours: dark, middle, hot. Keep most of it dark. Make the noise repeat left to right, or you see a seam on the ball.

### Winding arms
 
`angle + 2.6 x log(distance)` bends straight rays into a spiral. Use 5 to 7 arms of different widths. A second picture with only the outer arms turns faster on top.

### Sun with crumbs

White middle, pink shell, thin blue edge, and small white noise dots near the middle.

### Torn pieces that rot (flipbook)
 
4x4 pictures. A wobbly square, then the noise cut climbs from picture to picture, so holes eat it. **Slow at the start, fast at the end.** Blur a copy behind it for the glow.

### Glass bubble

Thin rim with flat sides, almost clear inside, light on two opposite sides only. Light all the way round looks like a plastic ring.

### Light on the floor
 
Rays of random length, fading out from the middle, and broken rings that each go only part of the way round.

### Wind rings

15 thin circles, each only a piece of a circle, each with its own brightness. 26 full ones looked like a vinyl record.

### Star glint

A long flat ray, a short tall one, a hot dot. On for 0.16 s.

### Magic circle

Draw it as plain lines, twice as big as needed, then shrink it: clean edges. Blur a copy three times (small, middle, wide) and add it back for the glow. Rings that come in pairs, thick and thin, look expensive. The writing is random short strokes, not real letters. Too much glow fills it up, and then you only see a white plate.

### Chain, for a beam

One flat link and one link seen from the side. Top and bottom must fit together, because the beam repeats it.

### Cloud ceiling that turns

The picture is wrapped round the middle of the sky: left to right goes round, top to bottom goes outward. Noise stretched along the round way looks brushed in circles. Bright in the middle, almost black at the edge, so nobody sees where the sky ends. Put it on a flat mesh and turn it slowly.

### Fire ray

Noise with a hard cut, and the rows pushed left and right by a second, slow noise. Without that push it looks like straight hair. Beams with this picture rush outward from one spot.

### Soft glow

Distance from the middle, squared. The most used one of all.

## Tips that saved the effect

**Making the picture**
- Leave an empty edge. A picture that touches its border shows a square.
- Paint white when you can, and colour it in Studio: one picture, every colour.
- Paint the colours in only when the middle and the edge need **different** colours.
- Put all pictures on one sheet on a dark background and look at it before using them.

**Using it**
- White in the middle comes by itself when glowing layers stack up. If it gets too white, take layers away. Do not make the picture darker.
- A **Beam moves its picture by itself.** `TextureSpeed = 0` for a still picture.
- A **flat particle on the floor fades away,** because particles go soft near solid things. Use a flat Beam (`FaceCamera = false`).
- **See-through meshes hide particles.** A half see-through mesh in front or behind dims all of them. Swap one full picture for another in a flash instead.
- **A free edge colour:** turn the whole screen upside down (Contrast about -42) for 3 pictures. A yellow effect gets blue edges, a red one cyan. White gets nothing.
- Two copies turning against each other look like a living thing. One copy turning looks like a sticker.
- Two or three different pieces mixed look real. One piece repeated looks fake.

**Checking it**
- Put the reference **above** yours at the same moment, big. Small pictures hide what is missing.
- Write a list of everything missing first. Then fix all of it, then look again.
- A layer you cannot see may still be there. Turn it up very bright to find out if it is hidden, late or too dim.
- Things that must start in order need a list sorted by time. One late line held back all my bubbles.

See also [[Magic Circles]] · [[Perfect VFX]]
