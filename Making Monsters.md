---
tags: [monsters, start]
---
# Making Monsters

Heaven and Claude made world bosses with a second form this way, and a cute bouncing slime. From a picture to a creature that moves in Roblox: Claude leads, Codex paints and models, Blender builds.

> [!warning] You need a picture first
> For the best results, **always start from an image reference**. One of these two:
> 1. **You have a picture:** a drawing, concept art or a screenshot of the look you want. Send it to Claude.
> 2. **You don't:** let **Codex paint one** ([[Claude And Codex]]) (or another image generator), and pick the version you like.
>
> Only words, no picture? Claude then guesses the shape, and it shows: stubby legs, a boxy head, a toy look.

> [!important] The order matters
> Picture, skeleton, body, moves, effects, game. Every step gets a look and a yes before the next one starts.

## Two kinds
| | **Boss** | **Small enemy** (the slime) |
|---|---|---|
| Look | realistic-anime: real anatomy, painted materials, round shading | round, glossy, a soft gradient, tiny dot eyes |
| Triangles | under 19,500 per mesh. Bigger? Split it: head, body, wings, metal | 2,000 to 6,000 |
| Skeleton | 60 to 100 bones | 4 bones up the body, plus ears, tail and cheeks |
| Height | as big as the fight needs | 4 to 5 studs |
| Moves | entrance, idle, basic attack, 4 skills, ultimate, change of form | idle, hop, attack |

## 1. The idea
- **Boss: what must the players overcome?** Decide that first (good range, lasting long, hitting many targets at once), and let every skill serve it. A second boss tests something else.
- One line about who it is. How does it move when nobody watches?
- Ask for **three different pictures** and pick one.

## 2. The picture
**Don't skip this one.** Your own picture or one that Codex painted, but there has to be one before anybody models.

One picture with the creature from the **front, side, back and three-quarter**, in the same pose, plus a close-up of the head, on a plain light background. Lengths come from the side, widths from the front, so nothing at the back is guessed.
- Original design. Nothing copied from a game or show.
- Also paint materials that repeat: scales, leather, metal, horn.

## 3. The skeleton comes first
Claude makes the bones before there is a body: name, parent, start and end. Then the moves can be tried on a **stick figure** in seconds, and a new body fits the same moves.
- **A second form keeps the bones of the first**, and only gets extra ones (wings, more arms). Then every old move still works.
- Long bodies (snakes, tails, necks): a chain of 20 to 30 bones. The head leads and the rest follows the same line.

## 4. The body
Give this to Codex, or let Claude build it with Blender or Sculta. The parts that made the difference:
- "Build the body **around** these bones. Do not move, rename or add any."
- **Head first.** It is what people judge. Then the outline, then thin parts like wings, then the texture.
- Fine detail belongs in the **texture**: make a detailed version, and bake its colour, shadows and light into one picture for the simple version.
- **At most 4 bones pull on one point.** Teeth, armour and horns are stiff, on one bone.
- Thin skin needs two sides, a hair apart, or it disappears from behind.
- No glowing Neon material on the body: it hides the detail.
- **"Look at your own pictures next to the reference, be harsh, fix the worst thing, at least 4 times."** The first try is never good enough. For the bosses the second or third body was the one we kept.
- A check script at the end: triangles, bone names, weights, no holes.

## 5. Make it feel alive
- **The whole action, not a loop.** Swoop, brake, attack, rear up. A flap that repeats while the body slides along a line looks very bad.
- **The head leads. Tail, ears, wing tips and hanging parts arrive late.**
- **It watches somebody.** Between attacks the head looks down at a player or a unit, and then at another one.
- **Small habits** between the big moves: sniff, snort, shake, a threat. Pick them at random, never the same one twice in a row.
- **It travels:** slow, fast, slow, and it leans into the turn. Never slide it to a new place. Further away takes longer.
- **Going through the floor or water?** Something must happen exactly there, every time: water, dust, foam. Otherwise it looks like clipping.
- Blend about 0.3 seconds between two moves on a long body. Shorter looks like a jump.

### A slime has no legs
- It moves by **hopping:** flat before the jump, tall in the air, flat when it lands. Ears flop, the tail trails behind.
- Idle: breathing by getting a little flatter and taller, one ear twitch, a sway of the tail.
- Attack: the cheeks puff up, it leans back, lunges, and spits. Mark the frame where the glob leaves the mouth.
- **The face keeps its shape.** Eyes, blush and mouth hang on **one** bone together, or they stretch when the body squashes. For an open mouth, swap the picture for a moment.

## 6. Effects
- A roar or breath needs something that really **leaves the mouth**.
- Effects follow a bone, not a spot in the air. Moved the head? Check them again.
- All the rules in [[VFX Rules]] still count. Try it in the VFX Viewer first.

## 7. Into Roblox
1. Export `.fbx` with the bones, and the colour picture. No lights in it.
2. Uploading puts it on your Roblox account, so **Claude asks first**.
3. Put it next to a player and check the size. Then check: which way it faces, whether the skin tears, whether it plays every move.
4. **After importing, look at the heights.** Studio can lift everything a few studs, and then effects float in the air.
5. Test it with real targets. Without them a boss often plays only its first attack.
6. Watch the speed of the game with the biggest attack running.

## What to type
**With your own picture**
> Make a monster from this picture: PICTURE. It feels LIKE THIS. Read Making Monsters first. Tell me which sides you can't see before you start.

**Without a picture**
> Make a monster with me: WHAT IT IS, and it feels LIKE THIS. Read Making Monsters first. Let Codex paint three different pictures and let me pick.

**Something small**
> Make a small cute enemy: A ROUND SLIME WITH SOMETHING ON ITS HEAD. No legs, it hops. Let Codex paint it first, then show me the idle.

## Good to know
- It takes several rounds. Bosses are the biggest job in this vault.
- **No example monster is in this vault**, because Heaven's are part of the game. This page is the method.
- A human character on R6 follows the same steps, but Heaven has tried that less.
