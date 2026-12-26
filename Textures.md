# Textures

30 effect textures, yours to use in your own games. All of them were painted with code for this vault. They are in `02 VFX/Textures/`.

![[textures.jpg]]

## What is in the folder
| For | Files |
|---|---|
| **Hits and flashes** | `impact-flash` `burst` `torn-burst` `splinters` `star` `ray` `light-ray` |
| **Slashes** | `wisp-slash` `claw` |
| **Beams and trails** (they repeat) | `energy-flow` `beam-tears` `pool` `tail` `ribbon` `line` `soft` |
| **Meshes** (a tube or a cylinder) | `beam-skin` `beam-tears` `energy-flow` |
| **Smoke, fire, sparks** | `smoke` `smoke-burst` (4x4) `ink-flame` (4x4) `crackle` `ball-brush` (4x4) |
| **Rings and floor** | `shock-ring` `rim` `plate` `hub` `hub-dark` |
| **Glows and shadows** | `glow` `glass` `shade` |

- Most are white on clear: tint them with the Color of the emitter, beam or trail.
- `(4x4)` is a flipbook: set FlipbookLayout to Grid4x4.
- **Roblox needs a picture uploaded first.** Upload it on your own account (Asset Manager in Studio), then use your id. Claude asks before it uploads anything.

## Make your own
Claude draws new ones with the VFX Viewer: `tools/vfx-viewer/README.md`, the part about textures. A recipe is a small list of layers, and `tools/vfx-viewer/textures/` has ten to copy from. Say it like this:

> Make me a texture for a TRAIL: torn, thin at the end, white. Show it to me on a real trail in the VFX Viewer.

| Where it goes | How |
|---|---|
| **Particles** | one picture, or a flipbook of 2x2, 4x4 or 8x8 |
| **Beams and trails** | a strip that repeats without a seam (the shape `flow` or `strokes`) |
| **Meshes** | a picture on the MeshPart (`TextureID`), or a Decal when it should slide |
| **Editable Meshes** | a script paints the picture itself, see below |

## Editable Meshes and Editable Images
A script can build the shape and paint the picture while the game runs, without an upload.

```lua
local AssetService = game:GetService("AssetService")

-- a small picture, painted by the script: a soft white stripe
local size = 64
local image = AssetService:CreateEditableImage({ Size = Vector2.new(size, size) })
local pixels = buffer.create(size * size * 4)
for y = 0, size - 1 do
	for x = 0, size - 1 do
		local light = math.floor(255 * math.sin(math.pi * x / (size - 1)))
		buffer.writeu32(pixels, (y * size + x) * 4, bit32.bor(0xFF000000, light * 0x010101))
	end
end
image:WritePixelsBuffer(Vector2.zero, Vector2.new(size, size), pixels)

-- on any MeshPart that has UVs
meshPart.TextureContent = Content.fromObject(image)
```

- The shape: `AssetService:CreateEditableMesh()`, then `AddVertex`, `AddUV`, `AddTriangle` and `SetFaceUVs`. `CreateMeshPartAsync(Content.fromObject(mesh))` makes a MeshPart of it.
- Particles, beams and trails can't use an Editable Image. They need an uploaded picture.
- In a published game this must be allowed first: Game Settings, Security, "Allow Mesh / Image APIs". Roblox asks for a verified account.
- It costs memory. Paint small pictures, and paint them once.
- This part is **WIP**: Heaven used Editable Meshes and Editable Images in Studio, but this exact example was not run yet.
