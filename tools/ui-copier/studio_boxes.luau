-- RefCompare: where UI pieces sit on screen, for refcompare.py compare --studio
-- Paste into execute_luau (Edit or Client), fill Targets, save the returned JSON to a file.
-- Paths start at game ("StarterGui.ShopGui.Main") or "PlayerGui." in a Client test.

local GuiService  = game:GetService("GuiService")
local HttpService = game:GetService("HttpService")
local Players     = game:GetService("Players")

-- name = path (or a list of names, for instances with dots in their name)
local Targets = {
	-- Panel = "StarterGui.ShopGui.Main",
}


local function find(path)
	local parts = type(path) == "table" and path or path:split(".")
	local node = game
	if parts[1] == "PlayerGui" then
		node = Players.LocalPlayer and Players.LocalPlayer:FindFirstChild("PlayerGui")
		table.remove(parts, 1)
	end
	for _, name in ipairs(parts) do
		node = node and node:FindFirstChild(name)
	end
	return node
end

local camera = workspace.CurrentCamera
local inset = GuiService:GetGuiInset()
local result = { viewport = { camera.ViewportSize.X, camera.ViewportSize.Y }, inset = { inset.X, inset.Y }, elements = {}, missing = {} }

for name, path in pairs(Targets) do
	local gui = find(path)
	if gui and gui:IsA("GuiObject") then
		-- AbsolutePosition starts under the top bar unless the ScreenGui ignores the inset
		local screen = gui:FindFirstAncestorWhichIsA("ScreenGui")
		local shift = (screen and not screen.IgnoreGuiInset) and inset or Vector2.zero
		local pos = gui.AbsolutePosition + shift
		result.elements[name] = { x = pos.X, y = pos.Y, w = gui.AbsoluteSize.X, h = gui.AbsoluteSize.Y }
	else
		table.insert(result.missing, name)
	end
end

return HttpService:JSONEncode(result)
