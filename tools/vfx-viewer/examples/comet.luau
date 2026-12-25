-- The same script runs in the viewer and in Studio: require(comet.comet)(comet)
local TweenService = game:GetService("TweenService")
local Debris = game:GetService("Debris")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local flyTime = 0.55

return function(effect)
	local Forge = require(ReplicatedStorage:WaitForChild("ForgeVFX"))
	local head = effect.Head
	local hit = effect.Hit

	local fly = TweenService:Create(head, TweenInfo.new(flyTime, Enum.EasingStyle.Quad, Enum.EasingDirection.In), {
		CFrame = CFrame.lookAt(hit.Position, hit.Position + Vector3.xAxis),
	})
	fly:Play()
	fly.Completed:Wait()

	head.Transparency = 1
	for _, item in head:GetDescendants() do
		if item:IsA("ParticleEmitter") or item:IsA("Trail") then
			item.Enabled = false
		end
	end
	Forge.emit(hit)

	for index = 1, 3 do
		local ring = Instance.new("Part")
		ring.Shape = Enum.PartType.Cylinder
		ring.Material = Enum.Material.Neon
		ring.Color = Color3.fromRGB(255, 150, 60):Lerp(Color3.new(1, 1, 1), index / 6)
		ring.Size = Vector3.new(0.2, 2, 2)
		ring.CFrame = CFrame.new(hit.Position + Vector3.new(0, index * 0.15 - 0.6, 0)) * CFrame.Angles(0, 0, math.rad(90))
		ring.Transparency = 0.3
		ring.Anchored = true
		ring.Parent = effect
		TweenService:Create(ring, TweenInfo.new(0.5, Enum.EasingStyle.Quint, Enum.EasingDirection.Out), { Size = Vector3.new(0.05, 9 * index, 9 * index), Transparency = 1 }):Play()
		Debris:AddItem(ring, 0.6)
		task.wait(0.07)
	end
	print("done at", string.format("%.2f", os.clock()))
end
