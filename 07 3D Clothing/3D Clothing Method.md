---
tags: [3d-clothing, method]
---
# 3D Clothing Method

How we turn a unit's 2D clothing (classic Shirt + Pants) into 3D clothing. Researched by Claude and Codex together on 2026-12-16 from your reference files, Roblox's docs and the game itself. Nothing is built yet. **a unit is the first unit to try.**

## The short version
**Each limb wears its own rigid "shell" mesh, welded to that limb.** One shell each for the torso, both arms and both legs. Extra pieces (collar, coat tails, belt) are their own MeshParts, welded to whichever limb they ride on.

- R6 limbs are separate blocks moved by Motor6Ds. Nothing bends at the elbows or knees, so the clothing doesn't need to bend either.
- A welded shell follows its limb in **every existing animation**. No animation has to be redone.
- Every one of your references is built this way: Long Coat, Naruto, Armor, Dragon Haori, Bondrewd and Chara. None of them has bones or weights.

## Which system (and why not the others)
| Method | Works on R6? | Use it for |
|---|---|---|
| **Welded MeshPart shells** | Yes, perfectly | Unit outfits (the default) |
| Accessories (Handle + Attachment) | Yes | Swappable cosmetics, gear, hats |
| Skinned mesh + bones | Only with custom setup | A special piece that must bend (a long cape) |
| Layered Clothing (WrapLayer) | Only with custom cages | Skip it: it exists to fit many body shapes, and our units are fixed |

## Things that cross joints
| Piece | How to build it |
|---|---|
| Shirt, vest, lapels, collar | On the torso shell |
| Sleeves | One shell per arm. Push the top slightly into the torso and round the shoulder cap, so nothing gaps when the arm swings. |
| Trousers, shoes | One shell per leg, tucked under the torso's waistband |
| Short skirt | On the torso, flared at the hem |
| Long coat tails | Split left/right, **each welded to its own leg** (that's how Long_Coat_R6 does it), or on the torso if they're short |
| Cape | On the torso. It can get its own Motor6D later if you want it to sway |

**Rule:** never weld one rigid piece to two limbs. Keep the 2D Shirt/Pants underneath, so any small gap shows cloth instead of skin. Check the most extreme attack pose of the unit before calling a piece done.

## Size: model at normal R6, then scale
Our units are **not** standard size. a unit's torso is 0.935 studs (a normal R6 torso is 2), so he's about 47% scale. Most units sit at 0.91-0.94; a few are 0.72, 1.12 or 2.
- Model every outfit around a normal **2-stud R6 dummy** (1 Blender unit = 1 stud, the same as your references).
- Studio scales the MeshParts to the unit when they're fitted, so one outfit works at any unit size.

## Budgets (starting numbers, to be checked on a phone)
| What | Target |
|---|---:|
| Clothing on one match unit | 2,000-5,000 triangles |
| Whole match unit | 5,000-10,000 triangles |
| Showcase-only detail version | 12,000-18,000 triangles |
| Clothing pieces per unit | 3-6 MeshParts |
| Texture | one 512 atlas (1024 for a hero unit) |
| Hard limit per mesh | 20,000 triangles (Roblox) |

30 units on the field × 10k = 300k triangles before enemies, the map and effects. Of your references, `armor.blend` has one 43k piece, so it would need to be rebuilt lighter before it could go in a match. Clones that share the same MeshId and texture are cheap: every a unit on the field reuses one upload.

## The look
- **Painted texture + SmoothPlastic** is the default. Paint the folds, seams, hard toon shadows and highlights into the texture. Model only what changes the silhouette: collars, cuffs, belts, hems, torn edges.
- **Reuse your 2D shirt art.** UV the shell faces onto the same areas of the classic Shirt/Pants template, so the existing design carries over. Then paint the new surfaces (collar underside, hems) by hand.
- SurfaceAppearance (PBR: normal, metal, roughness) costs more memory. Keep it for armour and metal, as on `armor.blend`.
- Outlines: try painting dark edges first. An inverted-hull outline (the separate "black outlines" mesh in `narutomodel.blend`) looks the most anime but doubles the triangles of whatever it outlines. Roblox Highlight only outlines the whole character.
- Blender Emission (unlit) materials, like the Naruto file's, don't carry over to Roblox. Bake the colour into the texture instead.

## Blender → Studio steps
1. Export the unit (its normal-size R6 version) as the fitting dummy.
2. Model or sculpt the clothing around it. Duplicating the limb surface, pushing it outward and shaping it from there is the quickest start.
3. Apply Mirror/Solidify/Geometry Nodes modifiers. Delete faces nobody can see, check the normals, triangulate.
4. UV unwrap, then paint or bake one atlas texture.
5. Name the pieces `TorsoShell`, `LeftArmShell`, `RightArmShell`, `LeftLegShell`, `RightLegShell` (plus `Collar`, `CoatTailLeft`, ...).
6. Apply rotation and scale. Each piece's origin sits on its limb's centre.
7. Export FBX: scale 1, -Z forward, Y up, no animation. OBJ works too for rigid pieces.
8. Import into Studio as separate MeshParts, check them against the limbs, then weld each one in the rest pose.

MeshPart settings for every clothing piece:
```lua
Anchored = false
Massless = true
CanCollide = false
CanTouch = false
CanQuery = false
CastShadow = false
CollisionFidelity = Enum.CollisionFidelity.Box
```

## Fitting it into the game
- The pieces go into each unit's template in `ReplicatedStorage.UnitModels`, in a `Clothing3D` folder. Limb names, joints, attachments and HumanoidRootPart stay as they are.
- `UnitModels` is a **package**: test on a copy first, then publish (only with your OK).
- Things to check on every converted unit:
  - placing, and hits, since the pieces don't collide or block queries
  - the locked-feature black silhouettes, which come from Highlight
  - gear, auras and evolutions
  - the inventory preview, the lobby showcase and followers
  - Settings > Graphics "plain units" mode, which should hide or simplify the clothing
- Meshes and textures are uploaded on your account, so they belong to the experience.

## Pilot plan: a unit
a unit has a Shirt, Pants, boxing gloves, headgear, Grandpa hair and the Hellzone Champion aura. First his torso shell and his shorts. Keep his existing accessories. Then compare him with the old a unit in idle, attacks, the lobby showcase and a 30-unit stress test.

Sources: Roblox Creator docs (WeldConstraint, Accessory, character appearance, mesh specifications, export requirements, performance design, classic clothing templates); [[3D Clothing References]]. Back to [[3D Clothing Start Here]]

## Our tools (built 2026-12-16)
- `tools/clothing3d/make_shells.py`: builds the shells in Blender from a unit folder `art/3d-clothing/<unit>/shells.json`. It reads the unit's own Shirt/Pants templates (Roblox thumbnails) and maps that art onto the shells using the classic template layout. One run writes every variant into `out/`: FBX, .blend, a 1024 atlas, a json with each piece's limb and offset, and front/back previews.
  - Variants: blocky, round + outline (inverted hull in the same mesh), and sculpted (folds + painted shadows + outline).
  - Transparent parts of the template show the unit's skin colour.
- `tools/clothing3d/sheet_to_templates.py`: turns a front/side/back drawing (like Codex's reference sheets) into Shirt/Pants templates, so a redesign goes through the same pipeline. Those templates also work as 2D clothing.
- a unit's first pass: `art/3d-clothing/a-unit/` (faithful: 1.5k / 5.9k / 14.5k tris; redesign: 13.6k tris). Codex drew `a-unit.png` and `a-unit.png`.

## The look the owner wants (video, 2026-12-16)
The owner pointed at "Anime Character Modeling Tutorial Part 1" by PyroDev (https://www.youtube.com/watch?v=eGcDXeACMls, 55 min, Blender 4.2). He models an anime tower-defense outfit on an R6 dummy. That is the target style, not tight realistic clothes. What makes it work:
- **Box modelling, low poly.** Each piece starts as a cube with a Mirror modifier and a few loop cuts. The whole finished outfit is about 7,400 tris. Some pieces get one level of Subdivision.
- **Shade smooth, then Mark Sharp** on the edges that should stay crisp (hems, fold ridges). Roblox can't do flat shading, so sharp edges carry the look.
- **Exaggerated, chunky shapes.** A big collar standing up and flaring out around the head, a deep V. Sleeves are loose and much wider than the arm with a thick hem band. Panels overlap at the waist, and the trousers are baggy and bunch above thick cuff bands. Thick rope belts are made from a curve with bulbous segments.
- **Folds are modelled, not painted.** He says flat painted folds "don't do it anymore" in tower-defense games. A fold is a cut or two, with a vertex pulled out and the edge marked sharp: big, faceted, few.
- **Texturing comes after the shape** (part 2). He keeps it simple, and hair is flat-shaded.
- What my v2 got wrong against this: it was tight-fitting, realistic and thin, with sine-wave noise folds and painted wrinkles.
