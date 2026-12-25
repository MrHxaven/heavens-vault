---
tags: [3d-clothing, references]
---
# 3D Clothing References

The files you gave on 2026-12-16 (in `Downloads`), opened in Blender and measured. Pictures are quick Blender renders. Pink means the texture wasn't loaded in the render, not the real colour.

## Long Coat R6 (`Long_Coat_R6.blend`)

- Pieces: Coat_Torso, Coat_SleeveLeft/Right, **Coat_TailLeft/Right** (one per leg), Coat_Collar, Coat_LapelLeft/Right, on an R6 dummy.
- About 2,000-4,000 tris per piece (about 16k total). One 1024 colour texture, painted wrinkles and dashed stitching.
- Shows: tails split per leg, a separate thin lapel layer on top of the torso, cuffs as a raised band.

## Naruto (`narutomodel.blend`)

- Very light: 300-1,600 tris per piece. Unlit (Emission) materials, the flat anime look.
- A separate **"black outlines"** mesh (inverted hull) made with Geometry Nodes + Mirror.
- Shows: how little geometry a strong toon look needs.

## Armor (`armor.blend`, `ar2.blend` + `texture.zip`)


- Substance Painter PBR sets (base colour, normal, metal, roughness, height, AO), Mirror + Solidify + Geometry Nodes.
- One piece in `armor.blend` is **43k tris**, too heavy for a match. It would need to be remade lighter, with the detail baked into the normal map.
- Shows: layered plates, bead trim on the arms, folded fabric on the legs.

## Dragon Haori (`DragonHaori.zip`)

- Hand-sculpted haori with torn hems, rope belt and tassels; 1,000-6,500 tris per piece; image textures (the dragon print).
- Shows: cloth that hangs past the limb (sleeves draping off the arms, torn front panels), a belt as its own piece.

## Bondrewd (`Bondrewd 1.0.fbx`)

- Open-sourced by Skull face (@Real_Skull_face), who shares a standard version and a flat-shaded version. Pieces: Coat, Helmet, Torso, Left/Right Arm, Left/Right Leg, each 2-3k tris.
- Shows: a coat that hangs as one piece from the torso, chest armour panels, a full helmet replacing the head.

## Chara (`Chara r6.rbxm`) and Frisk (screenshot)
- Chara is the finished Roblox version of this method: an R6 rig with **TorsoShell, LeftArmShell, RightArmShell, LeftLegShell, RightLegShell** MeshParts, a "Continuous auburn bob" hair mesh, 7 WeldConstraints and a SurfaceAppearance.
- The Frisk screenshot: a sweater with knit texture and folds, the purple stripes following the folds, puffed sleeves, shorts, socks and boots, all as shells.

## Your screenshots
- The navy Long Coat on a white R6, and the Dragon Haori in Blender: shown above.
- A Codex chat building Frisk: it rigged the shells from six R6 weight groups and checked stripe alignment, gaps at the shorts and the collar height in renders.

Back to [[3D Clothing Start Here]]
