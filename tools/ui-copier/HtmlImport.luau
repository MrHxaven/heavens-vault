--[[
	HtmlImport (tools/ui-copier/HtmlImport.luau; installed in Studio as ServerStorage.UITools.HtmlImport)
	The Studio half of the HTML -> Roblox Studio importer (owner 2026-11-27: "do the importer, and make so you can use it.
	Because the HTML ... still doesnt look like how it would in studio").

	Usage (Studio command bar or MCP execute_luau, Edit mode):
		local HtmlImport = require(game.ServerStorage.UITools.HtmlImport)
		local root, warnings = HtmlImport.Build(jsonFromExtractJs, parentInstance, { Name = "EventCard" })

	The JSON comes from tools/ui-copier/extract.js (what the browser actually rendered). Everything is built
	scale-based (owner rule "UI must scale"), relative to each element's parent; only the root keeps the mockup's pixel
	size, plus a UIAspectRatioConstraint, so it can be dropped into any frame and resized.

	How CSS becomes Studio:
		background-color          -> BackgroundColor3 / BackgroundTransparency
		linear-gradient layers    -> one child Frame per layer ("Layer1"...) with a UIGradient (Color + Transparency)
		border-radius             -> UICorner (scale of the shorter side)
		border                    -> UIStroke "Border", Outer, ScaledSize (scale of the shorter side; measured 2026-11-27)
		inset box-shadow ring     -> UIStroke "Ring", Inner (owner's two-ring style: black Outer + colour Inner)
		box-shadow glow           -> UIShadow (owner rule: glows are UIShadow); a hard 0-blur outline -> UIStroke Outer
		text                      -> TextLabel sized to the text's rendered box, TextScaled, mapped Roblox font
		-webkit-text-stroke       -> UIStroke on the TextLabel (ScaledSize: share of the font size)
		background-clip:text grad -> UIGradient on the TextLabel
		text-shadow               -> a copy of the TextLabel behind, offset ("<name>Shadow")
		opacity                   -> multiplied into every transparency
		transform rotate          -> Rotation (around the centre)
		overflow:hidden           -> ClipsDescendants
		data-rbx images           -> ImageLabel (ScaleType from data-rbx-scale)
]]

local HttpService = game:GetService("HttpService")

local HtmlImport = {}

local function rgb(c)
	return Color3.fromRGB(c[1], c[2], c[3])
end

-- 0..1 alpha (and the inherited opacity) -> Roblox transparency
local function transparencyOf(alpha, opacity)
	return 1 - math.clamp((alpha or 1) * (opacity or 1), 0, 1)
end

local function gradientFrom(grad, opacity)
	local g = Instance.new("UIGradient")
	g.Rotation = grad.rot
	local colors, alphas = {}, {}
	local stops = grad.stops
	-- Roblox needs keypoints at 0 and 1, in order
	if stops[1][1] > 0 then table.insert(stops, 1, { 0, stops[1][2], stops[1][3], stops[1][4], stops[1][5] }) end
	if stops[#stops][1] < 1 then local l = stops[#stops] table.insert(stops, { 1, l[2], l[3], l[4], l[5] }) end
	local last = -1
	for _, s in ipairs(stops) do
		local t = math.clamp(s[1], 0, 1)
		if t <= last then t = math.min(1, last + 0.0001) end
		last = t
		if #colors < 20 then
			table.insert(colors, ColorSequenceKeypoint.new(t, Color3.fromRGB(s[2], s[3], s[4])))
			table.insert(alphas, NumberSequenceKeypoint.new(t, transparencyOf(s[5], opacity)))
		end
	end
	g.Color = ColorSequence.new(colors)
	g.Transparency = NumberSequence.new(alphas)
	return g
end

local function corner(parent, radiusPx, w, h)
	if not radiusPx or radiusPx <= 0 then return end
	local c = Instance.new("UICorner")
	c.CornerRadius = UDim.new(math.min(0.5, radiusPx / math.min(w, h)), 0)
	c.Parent = parent
end

-- owner 2026-11-27: strokes must match the HTML ("way too big compared to the html"), so CSS px map 1:1.
-- Make a stroke thicker in the HTML, never here.

local function stroke(parent, name, color, alpha, px, base, position)
	local s = Instance.new("UIStroke")
	s.Name = name
	s.Color = color
	s.Transparency = 1 - alpha
	s.Thickness = px / base
	s.StrokeSizingMode = Enum.StrokeSizingMode.ScaledSize
	s.LineJoinMode = Enum.LineJoinMode.Round
	if position then
		s.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
		s.BorderStrokePosition = position
	end
	s.Parent = parent
	return s
end

local function fontOf(name)
	local ok, f = pcall(function() return Enum.Font[name] end)
	return ok and f or Enum.Font.FredokaOne
end

-- a rect (px, relative to the root) inside a parent rect -> scale Position/Size (rotated ones around their centre)
local function place(obj, r, parent, rot)
	if rot and rot ~= 0 then
		obj.AnchorPoint = Vector2.new(0.5, 0.5)
		obj.Position = UDim2.fromScale((r.x + r.w / 2 - parent.x) / parent.w, (r.y + r.h / 2 - parent.y) / parent.h)
		obj.Rotation = rot
	else
		obj.Position = UDim2.fromScale((r.x - parent.x) / parent.w, (r.y - parent.y) / parent.h)
	end
	obj.Size = UDim2.fromScale(r.w / parent.w, r.h / parent.h)
end

local function textLabel(node, rect, name, z)
	local t = node.text
	local label = Instance.new("TextLabel")
	label.Name = name
	label.BackgroundTransparency = 1
	label.Text = t.s
	label.Font = fontOf(t.font)
	-- CSS font-weight 600+ (Grenze Gotisch 700 in the mockups): the family's Bold cut, or the thin Regular shows
	-- never on FredokaOne: it has no bold cut, so Roblox fakes one (owner 2026-11-27: "some of the text look bold, remove that")
	if t.bold and t.font ~= "FredokaOne" then label.FontFace = Font.new(label.FontFace.Family, Enum.FontWeight.Bold) end
	-- TextWrapped FIRST: setting TextWrapped = false after TextScaled = true turns TextScaled off (found 2026-11-27)
	label.TextWrapped = (t.lines or 1) > 1
	label.TextScaled = true
	label.TextColor3 = rgb(t.c)
	label.TextTransparency = transparencyOf(t.c[4], node.op)
	label.TextXAlignment = Enum.TextXAlignment[t.align] or Enum.TextXAlignment.Left
	label.TextYAlignment = Enum.TextYAlignment.Center
	label.ZIndex = z
	-- the browser's text box is a whole line tall (1.2-1.5x the font size); TextScaled fills a box's height, so a single
	-- line gets a box exactly font-size tall (centred on the line) and a little extra width (Roblox fonts run wider)
	local box = { x = t.x, y = t.y, w = t.w, h = t.h }
	if (t.lines or 1) <= 1 and t.px then
		local cx, cy = t.x + t.w / 2, t.y + t.h / 2
		box.h = t.px
		box.y = cy - t.px / 2
		box.w = t.w * 1.08
		if t.align == "Center" then box.x = cx - box.w / 2 elseif t.align == "Right" then box.x = t.x + t.w - box.w end
		label:SetAttribute("HtmlFit", true)
	end
	place(label, box, rect)
	if t.stroke and t.stroke.px > 0 then
		stroke(label, "TextStroke", rgb(t.stroke.c), t.stroke.c[4], t.stroke.px, t.px)
	end
	if t.grad then gradientFrom(t.grad, node.op).Parent = label end
	return label
end

-- Build(json, parent, opts) -> root instance, { warnings }
--   opts.Name: the root's name; opts.Size: a UDim2 for the root (default: the mockup's pixel size);
--   opts.NoAspect: skip the root's UIAspectRatioConstraint
function HtmlImport.Build(json, parent, opts)
	opts = opts or {}
	local data = typeof(json) == "string" and HttpService:JSONDecode(json) or json
	local made = {} -- [node index] = { obj, rect }
	local zCount = {} -- [parent index] = next ZIndex
	local root

	for i, node in ipairs(data.nodes) do
		local index = i - 1 -- the JSON's parent indexes are 0-based
		local rect = { x = node.x, y = node.y, w = math.max(node.w, 0.01), h = math.max(node.h, 0.01) }
		local parentInfo = made[node.p]
		local isRoot = node.p == -1
		local z = 1
		if not isRoot then
			zCount[node.p] = (zCount[node.p] or 0) + 1
			z = zCount[node.p] + 1 -- 1 is kept for the parent's own background layers
		end
		local visual = node.bg or node.layers or node.border or node.rings or node.glows or node.img or node.clip or isRoot
		local obj
		if node.img then
			obj = Instance.new("ImageLabel")
			obj.Image = node.img.id
			obj.ScaleType = Enum.ScaleType[node.img.scale] or Enum.ScaleType.Fit
			obj.ImageTransparency = transparencyOf(1, node.op)
		elseif node.text and not visual and not (data.nodes[i + 1] and data.nodes[i + 1].p == index) then
			-- a plain text element: the TextLabel IS the node
			obj = textLabel(node, parentInfo.rect, node.n, z)
			obj.Parent = parentInfo.box
			made[index] = { obj = obj, box = obj, rect = { x = node.text.x, y = node.text.y, w = node.text.w, h = node.text.h } }
			if node.text.shadow then
				local sh = textLabel(node, parentInfo.rect, node.n .. "Shadow", z)
				sh.TextColor3 = rgb(node.text.shadow.c)
				sh.TextTransparency = transparencyOf(node.text.shadow.c[4], node.op)
				local g = sh:FindFirstChildOfClass("UIGradient") if g then g:Destroy() end
				sh.Position += UDim2.fromScale(node.text.shadow.dx / parentInfo.rect.w, node.text.shadow.dy / parentInfo.rect.h)
				zCount[node.p] += 1
				obj.ZIndex = z + 1
				sh.Parent = parentInfo.box
			end
			continue
		else
			obj = Instance.new("Frame")
		end
		obj.Name = isRoot and (opts.Name or node.n) or node.n
		obj.BorderSizePixel = 0
		obj.ZIndex = z
		obj.ClipsDescendants = node.clip == true
		if node.bg then
			obj.BackgroundColor3 = rgb(node.bg)
			obj.BackgroundTransparency = transparencyOf(node.bg[4], node.op)
		else
			obj.BackgroundTransparency = 1
		end
		if isRoot then
			obj.Size = opts.Size or UDim2.fromOffset(rect.w, rect.h)
			if not opts.NoAspect then
				local a = Instance.new("UIAspectRatioConstraint")
				a.AspectRatio = rect.w / rect.h
				a.Parent = obj
			end
			root = obj
		else
			place(obj, rect, parentInfo.rect, node.rot)
		end
		local base = math.min(rect.w, rect.h)
		corner(obj, node.rad, rect.w, rect.h)
		-- background layers, bottom first, under the children
		for li, layer in ipairs(node.layers or {}) do
			local f = Instance.new("Frame")
			f.Name = "Layer" .. li
			f.BorderSizePixel = 0
			f.Size = UDim2.fromScale(1, 1)
			f.ZIndex = 1
			if layer.grad then
				f.BackgroundColor3 = Color3.new(1, 1, 1)
				gradientFrom(layer.grad, node.op).Parent = f
			else
				f.BackgroundColor3 = rgb(layer.approx)
				f.BackgroundTransparency = transparencyOf(layer.approx[4], node.op)
			end
			corner(f, node.rad, rect.w, rect.h)
			f.Parent = obj
		end
		-- strokes, the owner's layered-frame method (2026-11-27): "make a frame the dark UI stroke, its own invisible frame
		-- 1,1, with the ui stroke over it. Then in an inner frame ... make the ui stroke white". The node's frame is the
		-- CSS border box.
		--   border  -> "Edge": an invisible 1x1 frame ON TOP of every child, black Inner stroke as wide as the border,
		--              so it cuts off whatever runs under the edge (art, a side bar) along the rounded corner
		--   ring    -> "RingFrame": an inner frame inset by the border width, Inner stroke; it sits just above the
		--              background layers and UNDER the children, like a CSS inset box-shadow (a child covers it)
		--   outline -> "OutlineFrame": its own 1x1 frame on top, Inner / Center / Outer as the CSS offset says
		-- one stroke per frame, so no two strokes ever share a side (two on one side hide each other)
		local bw = node.border and node.border.px or 0
		local function overlay(name, z, inset)
			local f = Instance.new("Frame")
			f.Name = name
			f.BackgroundTransparency = 1
			f.ZIndex = z
			if inset > 0 then
				f.AnchorPoint = Vector2.new(0.5, 0.5)
				f.Position = UDim2.fromScale(0.5, 0.5)
				f.Size = UDim2.fromScale(1 - 2 * inset / rect.w, 1 - 2 * inset / rect.h)
			else
				f.Size = UDim2.fromScale(1, 1)
			end
			corner(f, math.max(0, (node.rad or 0) - inset), rect.w - 2 * inset, rect.h - 2 * inset)
			f.Parent = obj
			return f
		end
		if node.rings and node.rings[1] then
			local r = node.rings[1]
			local f = overlay("RingFrame", 1, bw)
			stroke(f, "Ring", rgb(r.c), r.c[4], r.px, math.min(rect.w, rect.h) - 2 * bw, Enum.BorderStrokePosition.Inner)
		end
		if node.border and node.border.c and node.border.c[4] > 0 then
			local f = overlay("Edge", 1002, 0)
			stroke(f, "Border", rgb(node.border.c), node.border.c[4], bw, base, Enum.BorderStrokePosition.Inner)
		end
		if node.outline and node.outline.c and node.outline.c[4] > 0 then
			local f = overlay("OutlineFrame", 1001, 0)
			stroke(f, "Outline", rgb(node.outline.c), node.outline.c[4], node.outline.px, base,
				Enum.BorderStrokePosition[node.outline.pos] or Enum.BorderStrokePosition.Center)
		end
		for gi, glow in ipairs(node.glows or {}) do
			if glow.blur == 0 then
				if not node.border then stroke(obj, "Outline", rgb(glow.c), glow.c[4], glow.spread, base, Enum.BorderStrokePosition.Outer) end
			else
				local s = Instance.new("UIShadow")
				s.Name = "Glow" .. gi
				s.Color = rgb(glow.c)
				s.Transparency = transparencyOf(glow.c[4], node.op)
				s.BlurRadius = UDim.new(glow.blur / base, 0)
				s.Spread = UDim2.fromScale(glow.spread / rect.w, glow.spread / rect.h)
				s.Offset = UDim2.fromScale(glow.dx / rect.w, glow.dy / rect.h)
				s.ZIndex = -gi
				s.Parent = obj
			end
		end
		-- a clipped, rounded element: children go in a CanvasGroup with the same corner, because ClipsDescendants is
		-- square and ignores rotated children (a tilted emblem hanging off the edge)
		local box = obj
		if node.clip and (node.rad or 0) > 0 then
			obj.ClipsDescendants = false
			box = Instance.new("CanvasGroup")
			box.Name = "Clip"
			box.BackgroundTransparency = 1
			box.BorderSizePixel = 0
			box.Size = UDim2.fromScale(1, 1)
			box.ZIndex = 2
			corner(box, node.rad, rect.w, rect.h)
			box.Parent = obj
		end
		obj.Parent = isRoot and parent or parentInfo.box
		made[index] = { obj = obj, box = box, rect = rect }
		-- an element with its own box AND text: the text goes in a child label
		if node.text then
			zCount[index] = (zCount[index] or 0) + 1
			if node.text.shadow then
				local sh = textLabel(node, rect, "TextShadow", zCount[index] + 1)
				sh.TextColor3 = rgb(node.text.shadow.c)
				local g = sh:FindFirstChildOfClass("UIGradient") if g then g:Destroy() end
				sh.Position += UDim2.fromScale(node.text.shadow.dx / rect.w, node.text.shadow.dy / rect.h)
				sh.Parent = obj
				zCount[index] += 1
			end
			textLabel(node, rect, "Text", zCount[index] + 1).Parent = obj
		end
	end
	if root then root:SetAttribute("ImportedFrom", "tools/html-to-studio (HtmlImport)") end
	return root, data.warn or {}
end

-- Preview(json, opts) -> root, warnings: shows the import on a dark screen in StarterGui.MockupPreview (Sibling ZIndex,
-- like the game's UI) so it can be screenshotted and shown to the owner INSTEAD of the HTML. opts.Scale (default 1)
-- draws it bigger; opts.Keep = true adds to the screen instead of clearing it; opts.Position = a UDim2.
-- Delete StarterGui.MockupPreview afterwards (it's a preview, never part of the game).
function HtmlImport.Preview(json, opts)
	opts = opts or {}
	local StarterGui = game:GetService("StarterGui")
	local gui = StarterGui:FindFirstChild("MockupPreview")
	if gui and not opts.Keep then gui:Destroy() gui = nil end
	if not gui then
		gui = Instance.new("ScreenGui")
		gui.Name = "MockupPreview"
		gui.DisplayOrder = 999
		gui.IgnoreGuiInset = true
		gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling -- the game's UI uses Sibling; Global puts child text behind frames
		gui:SetAttribute("Notes", "HTML mockup preview (ServerStorage.UITools.HtmlImport). Delete it when done")
		local backdrop = Instance.new("Frame")
		backdrop.Name = "Backdrop"
		backdrop.Size = UDim2.fromScale(1, 1)
		backdrop.BackgroundColor3 = Color3.fromRGB(7, 6, 10)
		backdrop.BorderSizePixel = 0
		backdrop.Parent = gui
		gui.Parent = StarterGui
	end
	local data = typeof(json) == "string" and HttpService:JSONDecode(json) or json
	local scale = opts.Scale or 1
	local root, warnings = HtmlImport.Build(data, gui.Backdrop, { Name = opts.Name, Size = UDim2.fromOffset(data.w * scale, data.h * scale) })
	root.AnchorPoint = Vector2.new(0.5, 0.5)
	root.Position = opts.Position or UDim2.fromScale(0.5, 0.5)
	task.wait(0.3) -- TextBounds needs a layout pass
	HtmlImport.FitText(root)
	return root, warnings
end

-- FitText(root): some Roblox fonts draw smaller than the browser at the same box height (Grenze Gotisch ~70%), so each
-- single-line label grows until its text is as wide as it was in the browser (the label is 1.08x that width).
-- Needs the labels on screen (TextBounds); Preview calls it. Grows only, up to 1.6x, around the label's vertical centre.
function HtmlImport.FitText(root)
	for _, label in root:GetDescendants() do
		if label:IsA("TextLabel") and label:GetAttribute("HtmlFit") and label.TextBounds.X > 0 then
			local ratio = math.min(1.6, label.AbsoluteSize.X / 1.08 / label.TextBounds.X)
			if ratio > 1.05 then
				local size, pos = label.Size, label.Position
				local grow = size.Y.Scale * (ratio - 1)
				label.Size = UDim2.fromScale(size.X.Scale * ratio, size.Y.Scale * ratio)
				label.Position = UDim2.fromScale(pos.X.Scale, pos.Y.Scale - grow / 2)
			end
		end
	end
end

return HtmlImport
