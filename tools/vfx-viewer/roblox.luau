-- The part of Roblox a VFX script needs, for the viewer. Time is pretend: 60 steps a second, as fast as the computer can go.
-- Every change is printed as a line, and engine.js plays those lines back. viewer code only: never put this in Studio.
local Tree, Source, scriptName, maxTime, seed, isGame, mainId, presses, floorY = ...
local now, step = 0, 1 / 60
local realPrint = print

local function out(...) realPrint("@@" .. table.concat({ ... }, "\t")) end
local function fail(what) error(what .. " is not in the viewer's Luau (tools/vfx-viewer/README.md, Scripts)", 3) end

-- ============ values ============
local Kinds = {}
local function kindOf(v)
	local m = type(v) == "table" and getmetatable(v)
	return m and Kinds[m] or type(v)
end
local function class(name, methods, getters)
	local meta = {}
	meta.__index = function(self, key)
		if methods[key] then return methods[key] end
		if getters and getters[key] then return getters[key](self) end
		error(`{key} is not a member of {name}`, 2)
	end
	Kinds[meta] = name
	return meta
end

local Vector3, CFrame = {}, {}
local V, C
local function v3(x, y, z) return setmetatable({ X = x, Y = y, Z = z }, V) end
local vectorMethods = {}
V = class("Vector3", vectorMethods, {
	Magnitude = function(a) return math.sqrt(a.X * a.X + a.Y * a.Y + a.Z * a.Z) end,
	Unit = function(a) local m = math.sqrt(a.X * a.X + a.Y * a.Y + a.Z * a.Z) return v3(a.X / m, a.Y / m, a.Z / m) end,
	x = function(a) return a.X end, y = function(a) return a.Y end, z = function(a) return a.Z end,
})
V.__add = function(a, b) return v3(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
V.__sub = function(a, b) return v3(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
V.__unm = function(a) return v3(-a.X, -a.Y, -a.Z) end
V.__mul = function(a, b)
	if type(a) == "number" then return v3(a * b.X, a * b.Y, a * b.Z) end
	if type(b) == "number" then return v3(a.X * b, a.Y * b, a.Z * b) end
	return v3(a.X * b.X, a.Y * b.Y, a.Z * b.Z)
end
V.__div = function(a, b)
	if type(a) == "number" then return v3(a / b.X, a / b.Y, a / b.Z) end
	if type(b) == "number" then return v3(a.X / b, a.Y / b, a.Z / b) end
	return v3(a.X / b.X, a.Y / b.Y, a.Z / b.Z)
end
V.__idiv = function(a, b) return type(b) == "number" and v3(a.X // b, a.Y // b, a.Z // b) or v3(a.X // b.X, a.Y // b.Y, a.Z // b.Z) end
V.__eq = function(a, b) return a.X == b.X and a.Y == b.Y and a.Z == b.Z end
V.__tostring = function(a) return `{a.X}, {a.Y}, {a.Z}` end
function vectorMethods.Dot(a, b) return a.X * b.X + a.Y * b.Y + a.Z * b.Z end
function vectorMethods.Cross(a, b) return v3(a.Y * b.Z - a.Z * b.Y, a.Z * b.X - a.X * b.Z, a.X * b.Y - a.Y * b.X) end
function vectorMethods.Lerp(a, b, t) return a + (b - a) * t end
function vectorMethods.FuzzyEq(a, b, e) return (a - b).Magnitude <= (e or 1e-5) end
function vectorMethods.Abs(a) return v3(math.abs(a.X), math.abs(a.Y), math.abs(a.Z)) end
function vectorMethods.Max(a, b) return v3(math.max(a.X, b.X), math.max(a.Y, b.Y), math.max(a.Z, b.Z)) end
function vectorMethods.Min(a, b) return v3(math.min(a.X, b.X), math.min(a.Y, b.Y), math.min(a.Z, b.Z)) end
function Vector3.new(x, y, z) return v3(x or 0, y or 0, z or 0) end
Vector3.zero, Vector3.one = v3(0, 0, 0), v3(1, 1, 1)
Vector3.xAxis, Vector3.yAxis, Vector3.zAxis = v3(1, 0, 0), v3(0, 1, 0), v3(0, 0, 1)

local Vector2, V2 = {}, nil
V2 = class("Vector2", { Lerp = function(a, b, t) return a + (b - a) * t end }, { Magnitude = function(a) return math.sqrt(a.X * a.X + a.Y * a.Y) end })
function Vector2.new(x, y) return setmetatable({ X = x or 0, Y = y or 0 }, V2) end
V2.__add = function(a, b) return Vector2.new(a.X + b.X, a.Y + b.Y) end
V2.__sub = function(a, b) return Vector2.new(a.X - b.X, a.Y - b.Y) end
V2.__mul = function(a, b) if type(a) == "number" then a, b = b, a end return Vector2.new(a.X * b, a.Y * b) end
V2.__div = function(a, b) return type(b) == "number" and Vector2.new(a.X / b, a.Y / b) or Vector2.new(a.X / b.X, a.Y / b.Y) end
V2.__unm = function(a) return Vector2.new(-a.X, -a.Y) end
V2.__eq = function(a, b) return a.X == b.X and a.Y == b.Y end
Vector2.zero, Vector2.one = Vector2.new(), Vector2.new(1, 1)

-- a CFrame is { p = Vector3, m = nine numbers, row by row }
local function cf(p, m) return setmetatable({ p = p, m = m }, C) end
local function spin(m, v) return v3(m[1] * v.X + m[2] * v.Y + m[3] * v.Z, m[4] * v.X + m[5] * v.Y + m[6] * v.Z, m[7] * v.X + m[8] * v.Y + m[9] * v.Z) end
local function joined(a, b)
	local m = table.create(9)
	for i = 0, 2 do for j = 1, 3 do m[i * 3 + j] = a[i * 3 + 1] * b[j] + a[i * 3 + 2] * b[j + 3] + a[i * 3 + 3] * b[j + 6] end end
	return m
end
local function flipped(m) return { m[1], m[4], m[7], m[2], m[5], m[8], m[3], m[6], m[9] } end
local function turn(axis, angle)
	local u = axis.Unit
	local x, y, z, c, s = u.X, u.Y, u.Z, math.cos(angle), math.sin(angle)
	local k = 1 - c
	return { c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k }
end
local function axisAngle(m)
	local angle = math.acos(math.clamp((m[1] + m[5] + m[9] - 1) / 2, -1, 1))
	if angle < 1e-6 then return Vector3.yAxis, 0 end
	local axis = v3(m[8] - m[6], m[3] - m[7], m[4] - m[2])
	if axis.Magnitude < 1e-6 then
		axis = v3(math.sqrt(math.max((m[1] + 1) / 2, 0)), math.sqrt(math.max((m[5] + 1) / 2, 0)) * (m[2] < 0 and -1 or 1), math.sqrt(math.max((m[9] + 1) / 2, 0)) * (m[3] < 0 and -1 or 1))
	end
	return axis.Unit, angle
end
local frameMethods = {}
C = class("CFrame", frameMethods, {
	Position = function(a) return a.p end, X = function(a) return a.p.X end, Y = function(a) return a.p.Y end, Z = function(a) return a.p.Z end,
	Rotation = function(a) return cf(v3(0, 0, 0), a.m) end,
	RightVector = function(a) return v3(a.m[1], a.m[4], a.m[7]) end, UpVector = function(a) return v3(a.m[2], a.m[5], a.m[8]) end, LookVector = function(a) return v3(-a.m[3], -a.m[6], -a.m[9]) end,
	XVector = function(a) return v3(a.m[1], a.m[4], a.m[7]) end, YVector = function(a) return v3(a.m[2], a.m[5], a.m[8]) end, ZVector = function(a) return v3(a.m[3], a.m[6], a.m[9]) end,
})
C.__mul = function(a, b)
	if kindOf(b) == "Vector3" then return a.p + spin(a.m, b) end
	return cf(a.p + spin(a.m, b.p), joined(a.m, b.m))
end
C.__add = function(a, b) return cf(a.p + b, a.m) end
C.__sub = function(a, b) return cf(a.p - b, a.m) end
C.__eq = function(a, b) if a.p ~= b.p then return false end for i = 1, 9 do if a.m[i] ~= b.m[i] then return false end end return true end
C.__tostring = function(a) return `{a.p}, {table.concat(a.m, ", ")}` end
function frameMethods.Inverse(a) local m = flipped(a.m) return cf(-spin(m, a.p), m) end
function frameMethods.ToWorldSpace(a, b) return a * b end
function frameMethods.ToObjectSpace(a, b) return a:Inverse() * b end
function frameMethods.PointToWorldSpace(a, v) return a * v end
function frameMethods.PointToObjectSpace(a, v) return a:Inverse() * v end
function frameMethods.VectorToWorldSpace(a, v) return spin(a.m, v) end
function frameMethods.VectorToObjectSpace(a, v) return spin(flipped(a.m), v) end
function frameMethods.Lerp(a, b, t)
	local axis, angle = axisAngle(joined(flipped(a.m), b.m))
	return cf(a.p + (b.p - a.p) * t, angle == 0 and b.m or joined(a.m, turn(axis, angle * t)))
end
function frameMethods.ToAxisAngle(a) return axisAngle(a.m) end
function frameMethods.Orthonormalize(a) return a end
function frameMethods.GetComponents(a) return a.p.X, a.p.Y, a.p.Z, table.unpack(a.m) end
function frameMethods.ToOrientation(a) return math.asin(math.clamp(-a.m[6], -1, 1)), math.atan2(a.m[3], a.m[9]), math.atan2(a.m[4], a.m[5]) end
frameMethods.components = frameMethods.GetComponents
frameMethods.ToEulerAnglesYXZ = frameMethods.ToOrientation
function frameMethods.ToEulerAnglesXYZ(a) return math.atan2(-a.m[6], a.m[9]), math.asin(math.clamp(a.m[3], -1, 1)), math.atan2(-a.m[2], a.m[1]) end
local still = { 1, 0, 0, 0, 1, 0, 0, 0, 1 }
function CFrame.lookAlong(at, look, up)
	local back = -(look.Unit)
	up = up or Vector3.yAxis
	if up:Cross(back).Magnitude < 1e-5 then up = Vector3.xAxis end
	local right = up:Cross(back).Unit
	local top = back:Cross(right)
	return cf(at, { right.X, top.X, back.X, right.Y, top.Y, back.Y, right.Z, top.Z, back.Z })
end
function CFrame.lookAt(at, target, up) if (target - at).Magnitude < 1e-9 then return cf(at, still) end return CFrame.lookAlong(at, target - at, up) end
function CFrame.new(x, y, z, ...)
	if kindOf(x) == "Vector3" then return y and CFrame.lookAt(x, y) or cf(x, still) end
	local more = { ... }
	if #more == 9 then return cf(v3(x, y, z), more) end
	if #more == 4 then
		local a, b, c, w = more[1], more[2], more[3], more[4]
		local n = math.sqrt(a * a + b * b + c * c + w * w)
		a, b, c, w = a / n, b / n, c / n, w / n
		return cf(v3(x, y, z), { 1 - 2 * (b * b + c * c), 2 * (a * b - c * w), 2 * (a * c + b * w), 2 * (a * b + c * w), 1 - 2 * (a * a + c * c), 2 * (b * c - a * w), 2 * (a * c - b * w), 2 * (b * c + a * w), 1 - 2 * (a * a + b * b) })
	end
	return cf(v3(x or 0, y or 0, z or 0), still)
end
local function about(axis, angle) return cf(v3(0, 0, 0), turn(axis, angle)) end
function CFrame.Angles(x, y, z) return about(Vector3.xAxis, x) * about(Vector3.yAxis, y) * about(Vector3.zAxis, z) end
CFrame.fromEulerAnglesXYZ = CFrame.Angles
function CFrame.fromOrientation(x, y, z) return about(Vector3.yAxis, y) * about(Vector3.xAxis, x) * about(Vector3.zAxis, z) end
CFrame.fromEulerAnglesYXZ = CFrame.fromOrientation
function CFrame.fromAxisAngle(axis, angle) return about(axis, angle) end
function CFrame.fromMatrix(p, x, y, z) z = z or x:Cross(y).Unit return cf(p, { x.X, y.X, z.X, x.Y, y.Y, z.Y, x.Z, y.Z, z.Z }) end
CFrame.identity = cf(v3(0, 0, 0), still)

local Color3, K = {}, nil
K = class("Color3", {
	Lerp = function(a, b, t) return Color3.new(a.R + (b.R - a.R) * t, a.G + (b.G - a.G) * t, a.B + (b.B - a.B) * t) end,
	ToHex = function(a) return string.format("%02x%02x%02x", math.round(a.R * 255), math.round(a.G * 255), math.round(a.B * 255)) end,
	ToHSV = function(a)
		local hi, lo = math.max(a.R, a.G, a.B), math.min(a.R, a.G, a.B)
		local d = hi - lo
		local h = d == 0 and 0 or hi == a.R and ((a.G - a.B) / d) % 6 or hi == a.G and (a.B - a.R) / d + 2 or (a.R - a.G) / d + 4
		return h / 6, hi == 0 and 0 or d / hi, hi
	end,
})
K.__eq = function(a, b) return a.R == b.R and a.G == b.G and a.B == b.B end
function Color3.new(r, g, b) return setmetatable({ R = r or 0, G = g or 0, B = b or 0 }, K) end
function Color3.fromRGB(r, g, b) return Color3.new((r or 0) / 255, (g or 0) / 255, (b or 0) / 255) end
function Color3.fromHex(s) s = s:gsub("#", "") return Color3.fromRGB(tonumber(s:sub(1, 2), 16), tonumber(s:sub(3, 4), 16), tonumber(s:sub(5, 6), 16)) end
function Color3.fromHSV(h, s, v)
	local function f(n) local k = (n + h * 6) % 6 return v - v * s * math.max(0, math.min(k, 4 - k, 1)) end
	return Color3.new(f(5), f(3), f(1))
end

local NumberSequenceKeypoint, ColorSequenceKeypoint, NumberSequence, ColorSequence, NumberRange = {}, {}, {}, {}, {}
local NP, CP, NS, CS, NR = class("NumberSequenceKeypoint", {}), class("ColorSequenceKeypoint", {}), class("NumberSequence", {}), class("ColorSequence", {}), class("NumberRange", {})
function NumberSequenceKeypoint.new(t, v, e) return setmetatable({ Time = t, Value = v, Envelope = e or 0 }, NP) end
function ColorSequenceKeypoint.new(t, v) return setmetatable({ Time = t, Value = v }, CP) end
local function keys(list, what)
	if #list < 2 or list[1].Time ~= 0 or list[#list].Time ~= 1 then error(`{what} needs its first key at time 0 and its last at 1`, 3) end
	for i = 2, #list do if list[i].Time < list[i - 1].Time then error(`{what} keys must be in time order`, 3) end end
	return list
end
function NumberSequence.new(a, b)
	if type(a) == "table" then return setmetatable({ Keypoints = keys(a, "NumberSequence") }, NS) end
	return setmetatable({ Keypoints = { NumberSequenceKeypoint.new(0, a), NumberSequenceKeypoint.new(1, b or a) } }, NS)
end
function ColorSequence.new(a, b)
	if kindOf(a) == "table" then return setmetatable({ Keypoints = keys(a, "ColorSequence") }, CS) end
	return setmetatable({ Keypoints = { ColorSequenceKeypoint.new(0, a), ColorSequenceKeypoint.new(1, b or a) } }, CS)
end
function NumberRange.new(a, b) return setmetatable({ Min = a, Max = b or a }, NR) end

local Priority = { First = 0, Input = 100, Camera = 200, Character = 300, Last = 2000 }
local EnumItem = class("EnumItem", {}, { Value = function(a) return tostring(a.EnumType) == "RenderPriority" and Priority[a.Name] or fail(`Enum.{a.EnumType}.{a.Name}.Value`) end })
EnumItem.__tostring = function(a) return `Enum.{a.EnumType}.{a.Name}` end
local Enum = setmetatable({}, { __index = function(all, kind)
	local list = setmetatable({}, { __index = function(items, name)
		local item = setmetatable({ Name = name, EnumType = kind }, EnumItem)
		rawset(items, name, item)
		return item
	end })
	rawset(all, kind, list)
	return list
end })

local function lerp(a, b, t)
	local kind = kindOf(a)
	if kind == "number" then return a + (b - a) * t end
	if kind == "boolean" then return t >= 1 and b or a end
	if kind == "Vector3" or kind == "Vector2" or kind == "CFrame" or kind == "Color3" then return a:Lerp(b, t) end
	error(`a tween cannot move a {kind}`, 3)
end

-- ============ json, one line per change ============
local function json(v)
	local kind = kindOf(v)
	if kind == "nil" then return "null" end
	if kind == "number" then return (v ~= v or math.abs(v) == math.huge) and "0" or string.format("%.7g", v) end
	if kind == "boolean" then return tostring(v) end
	if kind == "string" then return '"' .. v:gsub('[%c"\\]', function(c) return string.format("\\u%04x", c:byte()) end) .. '"' end
	if kind == "Vector3" then return `[{json(v.X)},{json(v.Y)},{json(v.Z)}]` end
	if kind == "Vector2" then return `[{json(v.X)},{json(v.Y)}]` end
	if kind == "Color3" then return `[{json(v.R)},{json(v.G)},{json(v.B)}]` end
	if kind == "NumberRange" then return `[{json(v.Min)},{json(v.Max)}]` end
	if kind == "EnumItem" then return `"{v.Name}"` end
	if kind == "Instance" then return `\{"node":{v:_id()}}` end
	local list = {}
	if kind == "CFrame" then for i, n in v.m do list[i] = json(n) end return `\{"position":{json(v.p)},"rotation":[{table.concat(list, ",")}]}` end
	if kind == "NumberSequence" then for i, k in v.Keypoints do list[i] = `[{json(k.Time)},{json(k.Value)},{json(k.Envelope)}]` end return `[{table.concat(list, ",")}]` end
	if kind == "ColorSequence" then for i, k in v.Keypoints do list[i] = `[{json(k.Time)},{json(k.Value)}]` end return `[{table.concat(list, ",")}]` end
	return "null"
end

-- ============ time ============
local waiting, frameSignals, tweens = {}, {}, {}
local function run(thread, ...)
	if coroutine.status(thread) ~= "suspended" then return end
	local ok, problem = coroutine.resume(thread, ...)
	if not ok then out("E", (debug.traceback(thread, tostring(problem)):gsub("[\n\t]", " | "))) end
end
local task = {}
local function threadOf(f) return type(f) == "thread" and f or coroutine.create(f) end
function task.spawn(f, ...) local t = threadOf(f) run(t, ...) return t end
function task.delay(seconds, f, ...) local t = threadOf(f) table.insert(waiting, { at = now + math.max(seconds or 0, 0), from = now, thread = t, args = table.pack(...) }) return t end
function task.defer(f, ...) return task.delay(0, f, ...) end
function task.wait(seconds) table.insert(waiting, { at = now + math.max(seconds or 0, step), from = now, thread = coroutine.running(), wait = true }) return coroutine.yield() end
function task.cancel(t) for i = #waiting, 1, -1 do if waiting[i].thread == t then table.remove(waiting, i) end end if coroutine.status(t) == "suspended" then coroutine.close(t) end end

local function signal()
	local s, list = {}, {}
	local function link(f, once)
		local c = { Connected = true }
		function c.Disconnect() c.Connected = false local i = table.find(list, c) if i then table.remove(list, i) end end
		c.fire = function(...) if once then c:Disconnect() end task.spawn(f, ...) end
		table.insert(list, c)
		return c
	end
	function s.Connect(_, f) return link(f) end
	function s.Once(_, f) return link(f, true) end
	function s.Wait() local t = coroutine.running() link(function(...) run(t, ...) end, true) return coroutine.yield() end
	function s.fire(...) for _, c in table.clone(list) do if c.Connected then c.fire(...) end end end
	function s.busy() return #list > 0 end
	return s
end
for _, name in { "Heartbeat", "RenderStepped", "Stepped", "PreRender", "PreSimulation", "PostSimulation", "PreAnimation" } do frameSignals[name] = signal() end

-- ============ instances ============
local Families = {
	Part = "BasePart", MeshPart = "BasePart", UnionOperation = "BasePart", WedgePart = "BasePart", SpawnLocation = "Part", CornerWedgePart = "BasePart", Model = "PVInstance", BasePart = "PVInstance", WorldRoot = "Model", Workspace = "WorldRoot",
	PointLight = "Light", SpotLight = "Light", SurfaceLight = "Light", SpecialMesh = "FileMesh", FileMesh = "DataModelMesh", BlockMesh = "DataModelMesh", Script = "BaseScript", LocalScript = "Script", BaseScript = "LuaSourceContainer", ModuleScript = "LuaSourceContainer", Texture = "Decal",
	ManualWeld = "Weld", NumberValue = "ValueBase", CFrameValue = "ValueBase", Vector3Value = "ValueBase", Color3Value = "ValueBase", BoolValue = "ValueBase", IntValue = "ValueBase", StringValue = "ValueBase", ObjectValue = "ValueBase",
}
local function isA(class, want) while class do if class == want then return true end class = Families[class] end return want == "Instance" end
local NewProps = {
	BasePart = { Size = v3(4, 1.2, 2), Color = Color3.fromRGB(163, 162, 165), Transparency = 0, Anchored = false, CanCollide = true, CanTouch = true, CanQuery = true, CastShadow = true, Massless = false, Material = Enum.Material.Plastic },
	SpecialMesh = { Scale = Vector3.one, Offset = Vector3.zero, VertexColor = Vector3.one, MeshType = Enum.MeshType.Head, MeshId = "", TextureId = "" }, Decal = { Transparency = 0, Color3 = Color3.new(1, 1, 1), Face = Enum.NormalId.Front, Texture = "", UVOffset = Vector2.zero, UVScale = Vector2.one },
	ParticleEmitter = { Enabled = true, Rate = 20, Size = NumberSequence.new(1), Transparency = NumberSequence.new(0), Color = ColorSequence.new(Color3.new(1, 1, 1)), Lifetime = NumberRange.new(5, 10), Speed = NumberRange.new(5), TimeScale = 1, Brightness = 1, LightEmission = 0, LightInfluence = 0, ZOffset = 0, Drag = 0, Acceleration = Vector3.zero, Rotation = NumberRange.new(0), RotSpeed = NumberRange.new(0), SpreadAngle = Vector2.zero, LockedToPart = false, VelocityInheritance = 0 },
	Beam = { Enabled = true, Width0 = 1, Width1 = 1, CurveSize0 = 0, CurveSize1 = 0, Transparency = NumberSequence.new(0.5), Color = ColorSequence.new(Color3.new(1, 1, 1)), Brightness = 1, LightEmission = 0, LightInfluence = 0, TextureLength = 1, TextureSpeed = 1, ZOffset = 0, Segments = 10, FaceCamera = false },
	Trail = { Enabled = true, Lifetime = 2, WidthScale = NumberSequence.new(1), Transparency = NumberSequence.new(0.5), Color = ColorSequence.new(Color3.new(1, 1, 1)), Brightness = 1, LightEmission = 0, LightInfluence = 0 },
	ColorCorrectionEffect = { Enabled = true, Brightness = 0, Contrast = 0, Saturation = 0, TintColor = Color3.new(1, 1, 1) }, BlurEffect = { Enabled = true, Size = 24 }, BloomEffect = { Enabled = true, Intensity = 1, Size = 24, Threshold = 2 },
	DepthOfFieldEffect = { Enabled = true, FarIntensity = 0.1, FocusDistance = 50, InFocusRadius = 30, NearIntensity = 0.75 }, Highlight = { Enabled = true, FillColor = Color3.new(1, 0, 0), FillTransparency = 0.5, OutlineColor = Color3.new(1, 1, 1), OutlineTransparency = 0 },
	ImageLabel = { Visible = true, ImageColor3 = Color3.new(1, 1, 1), ImageTransparency = 0 }, Sound = { Volume = 0.5, PlaybackSpeed = 1, Playing = false, PlayOnRemove = false, TimeLength = 1 }, WeldConstraint = { Enabled = true }, Camera = { FieldOfView = 70, CFrame = CFrame.new(0, 12, 40), CameraType = Enum.CameraType.Custom },
	Light = { Enabled = true, Brightness = 1, Range = 8, Color = Color3.new(1, 1, 1), Shadows = false }, NumberValue = { Value = 0 }, IntValue = { Value = 0 }, BoolValue = { Value = false }, StringValue = { Value = "" }, CFrameValue = { Value = CFrame.identity }, Vector3Value = { Value = Vector3.zero }, Color3Value = { Value = Color3.new() }, Attachment = { Visible = false },
}
local function starting(class, key) while class do local p = NewProps[class] if p and p[key] ~= nil then return p[key] end class = Families[class] end return nil end

local Only = { Emit = "ParticleEmitter", Clear = "ParticleEmitter", Play = "Sound", Stop = "Sound", FireServer = "RemoteEvent", FireClient = "RemoteEvent", FireAllClients = "RemoteEvent", Fire = "BindableEvent", ScaleTo = "Model", GetScale = "Model" } -- anywhere else these are names of children
local Signals = { OnClientEvent = true, OnServerEvent = true, Event = true, Touched = true, ChildAdded = true, DescendantAdded = true }
local inside = setmetatable({}, { __mode = "k" })
local I = {}
Kinds[I] = "Instance"
local count = 0
local methods = {}
local function raw(x) return inside[x] end
local function make(class, name, id)
	local self = setmetatable({}, I)
	if not id then count += 1 id = -count end
	inside[self] = { id = id, class = class, name = name or class, props = {}, attributes = {}, children = {}, changed = {}, signals = {} }
	return self
end
local function record(self, key, value) out("P", raw(self).id, string.format("%.4f", now), key, json(value)) end
local function frame(self)
	local d = raw(self)
	if isA(d.class, "BasePart") then return d.props.CFrame or CFrame.identity end
	if d.class == "Attachment" then return d.parent and isA(raw(d.parent).class, "BasePart") and frame(d.parent) * (d.props.CFrame or CFrame.identity) or d.props.CFrame or CFrame.identity end
	return CFrame.identity
end
-- welds: a part that is not anchored follows what it is welded to
local welds = setmetatable({}, { __mode = "k" })
local function weld(self, key, part) if (key == "Part0" or key == "Part1") and part then welds[part] = welds[part] or {} table.insert(welds[part], self) end end
local function carry(part, from, to, seen) -- seen: parts that must not be moved
	if not welds[part] or from == to then return end
	seen = seen or {}
	seen[part] = true
	local todo = { part }
	while #todo > 0 do
		for _, w in welds[table.remove(todo)] or {} do
			for _, key in { "Part0", "Part1" } do
				local other = raw(w).props[key]
				if raw(w).parent and other and not seen[other] and not raw(other).props.Anchored then
					seen[other] = true
					table.insert(todo, other)
					raw(other).props.CFrame = to * from:Inverse() * (raw(other).props.CFrame or CFrame.identity)
					record(other, "CFrame", raw(other).props.CFrame)
				end
			end
		end
	end
end
local function setParent(self, parent)
	local d = raw(self)
	if d.gone and parent then error(`{d.name} was destroyed, its Parent is locked`, 3) end
	if d.parent then local list = raw(d.parent).children local i = table.find(list, self) if i then table.remove(list, i) end end
	d.parent = parent
	if d.moved then d.moved.fire(self, parent) end
	if parent then table.insert(raw(parent).children, self) end
	record(self, "Parent", parent)
end
local falling = {} -- parts a script gave a speed: they fly, fall and bounce off the floor
local angles = function(c) local x, y, z = c:ToOrientation() return v3(math.deg(x), math.deg(y), math.deg(z)) end
local fromAngles = function(v) return CFrame.fromOrientation(math.rad(v.X), math.rad(v.Y), math.rad(v.Z)) end
I.__tostring = function(self) return raw(self).name end
I.__index = function(self, key)
	local d = raw(self)
	if methods[key] and (not Only[key] or isA(d.class, Only[key])) then return methods[key] end
	if key == "Name" then return d.name elseif key == "ClassName" then return d.class elseif key == "Parent" then return d.parent end
	if key == "AncestryChanged" or key == "Destroying" then d.moved = d.moved or signal() return d.moved end
	if d.signals and Signals[key] then d.signals[key] = d.signals[key] or signal() return d.signals[key] end
	if key == "Changed" then return self:GetPropertyChangedSignal(isA(d.class, "ValueBase") and "Value" or "*") end
	if isA(d.class, "BasePart") or d.class == "Attachment" then
		if key == "CFrame" then return d.props.CFrame or CFrame.identity elseif key == "Position" then return (d.props.CFrame or CFrame.identity).Position
		elseif key == "Orientation" or key == "Rotation" then return angles(d.props.CFrame or CFrame.identity)
		elseif key == "WorldCFrame" then return frame(self) elseif key == "WorldPosition" then return frame(self).Position elseif key == "AssemblyLinearVelocity" then return falling[self] and falling[self].speed or Vector3.zero end
	end
	if d.props[key] ~= nil then return d.props[key] end
	local child = self:FindFirstChild(key)
	if child then return child end
	local usual = starting(d.class, key)
	if usual ~= nil then return usual end
	if d.special and d.special[key] then return d.special[key] end
	if d.class == "Workspace" or d.class == "PlayerGui" then -- a folder the effect file did not bring along
		out("L", `made an empty {d.name}.{key}`)
		local x = make(d.class == "PlayerGui" and "ScreenGui" or "Folder", key)
		raw(x).parent = self
		table.insert(d.children, x)
		out("N", raw(x).id, raw(x).class, json(key))
		record(x, "Parent", self)
		return x
	end
	if NewProps[d.class] or isA(d.class, "BasePart") then if key == "PrimaryPart" or key:match("^Texture") or key:match("^Mesh") or key:match("^Attachment") then return nil end end
	error(`{key} is not a member of {d.class} "{d.name}" (or the viewer does not know it)`, 2)
end
I.__newindex = function(self, key, value)
	local d = raw(self)
	if key == "Parent" then setParent(self, value) return elseif key == "Name" then d.name = value return end
	if isA(d.class, "BasePart") or d.class == "Attachment" then
		if key == "AssemblyLinearVelocity" then falling[self] = { speed = value, spin = v3(value.Z, value.X * 0.4, -value.X) * 0.25 } return end
		local c = d.props.CFrame or CFrame.identity
		if key == "Position" then key, value = "CFrame", cf(value, c.m)
		elseif key == "Orientation" or key == "Rotation" then key, value = "CFrame", fromAngles(value) + c.Position
		elseif key == "WorldCFrame" then key, value = "CFrame", frame(d.parent):Inverse() * value
		elseif key == "WorldPosition" then key, value = "CFrame", cf((frame(d.parent):Inverse() * value), c.m)
		elseif key == "BrickColor" then fail("BrickColor (use Color)") end
	end
	local was = d.props[key]
	if was == nil then was = starting(d.class, key) end
	if was ~= nil and value ~= nil and kindOf(was) ~= kindOf(value) and kindOf(was) ~= "EnumItem" then error(`{d.class}.{key} takes a {kindOf(was)}, not a {kindOf(value)}`, 2) end
	d.props[key] = value
	weld(self, key, value)
	record(self, key, value)
	if key == "CFrame" then carry(self, was or CFrame.identity, value) end
	if d.changed[key] then d.changed[key].fire(key == "Value" and value or nil) end
	if d.changed["*"] then d.changed["*"].fire(key) end
end
function methods._id(self) return raw(self).id end
function methods.IsA(self, want) return isA(raw(self).class, want) end
function methods.GetChildren(self) return table.clone(raw(self).children) end
function methods.GetDescendants(self) local list = {} local function walk(x) for _, c in raw(x).children do table.insert(list, c) walk(c) end end walk(self) return list end
function methods.FindFirstChild(self, name, deep) for _, c in (deep and self:GetDescendants() or raw(self).children) do if raw(c).name == name then return c end end return nil end
function methods.WaitForChild(self, name) return self:FindFirstChild(name) or (raw(self).class == "Workspace" or raw(self).class == "PlayerGui") and self[name] or error(`{raw(self).name} has no child "{name}": in Roblox this would wait forever`, 2) end
function methods.FindFirstChildOfClass(self, class) for _, c in raw(self).children do if raw(c).class == class then return c end end return nil end
function methods.FindFirstChildWhichIsA(self, class, deep) for _, c in (deep and self:GetDescendants() or raw(self).children) do if c:IsA(class) then return c end end return nil end
function methods.FindFirstAncestorWhichIsA(self, class) local p = raw(self).parent while p and not p:IsA(class) do p = raw(p).parent end return p end
function methods.IsDescendantOf(self, other) local p = raw(self).parent while p do if p == other then return true end p = raw(p).parent end return false end
function methods.GetFullName(self) local d = raw(self) return d.parent and `{d.parent:GetFullName()}.{d.name}` or d.name end
function methods.GetAttribute(self, name) return raw(self).attributes[name] end
function methods.GetAttributes(self) return table.clone(raw(self).attributes) end
function methods.SetAttribute(self, name, value) raw(self).attributes[name] = value record(self, "@" .. name, value) end
function methods.GetPropertyChangedSignal(self, key) local d = raw(self) d.changed[key] = d.changed[key] or signal() return d.changed[key] end
function methods.Destroy(self) for _, c in self:GetChildren() do c:Destroy() end if not raw(self).gone then setParent(self, nil) raw(self).gone = true end end
methods.Remove = methods.Destroy
function methods.ClearAllChildren(self) for _, c in self:GetChildren() do c:Destroy() end end
function methods.Clone(self)
	local pairsMade = {}
	local function copy(x)
		local d = raw(x)
		local new = make(d.class, d.name)
		pairsMade[x] = new
		out("N", raw(new).id, d.class, json(d.name), d.id)
		for k, v in d.props do raw(new).props[k] = v end
		for k, v in d.attributes do raw(new).attributes[k] = v end
		for _, c in d.children do local kid = copy(c) raw(kid).parent = new table.insert(raw(new).children, kid) record(kid, "Parent", new) end
		return new
	end
	local top = copy(self)
	for old, new in pairsMade do
		local d = raw(new)
		for k, v in d.props do if kindOf(v) == "Instance" and pairsMade[v] then d.props[k] = pairsMade[v] end weld(new, k, d.props[k]) record(new, k, d.props[k]) end
		for k, v in d.attributes do record(new, "@" .. k, v) end
	end
	return top
end
function methods.Emit(self, n) if raw(self).class ~= "ParticleEmitter" then error(`Emit is not a member of {raw(self).class}`, 2) end out("B", raw(self).id, string.format("%.4f", now), tostring(n or 16)) end
function methods.Clear(self) out("C", raw(self).id, string.format("%.4f", now)) end
function methods.GetPivot(self)
	if self:IsA("BasePart") then return self.CFrame end
	local main = raw(self).props.PrimaryPart or self:FindFirstChildWhichIsA("BasePart", true)
	return main and main.CFrame or CFrame.identity
end
function methods.PivotTo(self, to)
	if self:IsA("BasePart") then self.CFrame = to return end
	local move = to * self:GetPivot():Inverse()
	local from, seen = {}, {} -- all its parts move once, together; only parts outside the model that are welded to them follow
	for _, x in self:GetDescendants() do if x:IsA("BasePart") then from[x], seen[x] = x.CFrame, true end end
	for x, was in from do
		raw(x).props.CFrame = move * was
		record(x, "CFrame", move * was)
	end
	for x, was in from do carry(x, was, move * was, seen) end
end
function methods.Play() end -- sounds and animations are not heard or seen here
methods.Stop = methods.Play
function methods.FireServer(self, ...) self.OnServerEvent.fire(...) end
function methods.FireClient(self, _, ...) self.OnClientEvent.fire(...) end
function methods.FireAllClients(self, ...) self.OnClientEvent.fire(...) end
function methods.Fire(self, ...) self.Event.fire(...) end
function methods.HasTag() return false end
function methods.AddTag() end
function methods.QueryDescendants(self, query)
	local list = {}
	for _, x in self:GetDescendants() do
		for part in query:gmatch("[^,]+") do
			part = part:match("^%s*(.-)%s*$")
			local class, name = part:match("^([%w]*)#?([^%.%[%$:> ]*)$")
			if not class then fail(`QueryDescendants("{query}")`) end
			if (class == "" or x:IsA(class)) and (name == "" or raw(x).name == name) then table.insert(list, x) break end
		end
	end
	return list
end
local function times(seq, k) local list = {} for i, p in seq.Keypoints do list[i] = NumberSequenceKeypoint.new(p.Time, p.Value * k, p.Envelope * k) end return NumberSequence.new(list) end
function methods.GetScale(self) return raw(self).scale or 1 end
function methods.ScaleTo(self, to)
	local k, pivot = to / self:GetScale(), self:GetPivot()
	raw(self).scale = to
	for _, x in self:GetDescendants() do
		local function grow(keys) for _, key in keys do x[key] = kindOf(x[key]) == "NumberSequence" and times(x[key], k) or kindOf(x[key]) == "NumberRange" and NumberRange.new(x[key].Min * k, x[key].Max * k) or x[key] * k end end
		if x:IsA("BasePart") then local at = pivot:ToObjectSpace(x.CFrame) raw(x).props.CFrame = pivot * cf(at.p * k, at.m) record(x, "CFrame", x.CFrame) x.Size *= k
		elseif x:IsA("Attachment") then x.Position *= k
		elseif x:IsA("ParticleEmitter") then grow({ "Size", "Speed", "Acceleration" })
		elseif x:IsA("Beam") then grow({ "Width0", "Width1", "CurveSize0", "CurveSize1" })
		elseif x:IsA("Light") then grow({ "Range" }) end
	end
end

local Instance = {}
function Instance.new(class, parent)
	local x = make(class)
	out("N", raw(x).id, class, json(class))
	if parent then x.Parent = parent end
	return x
end

-- ============ tweens ============
local TweenInfo, TI = {}, class("TweenInfo", {})
function TweenInfo.new(t, style, way, repeats, back, delayed) return setmetatable({ Time = t or 1, EasingStyle = style or Enum.EasingStyle.Quad, EasingDirection = way or Enum.EasingDirection.Out, RepeatCount = repeats or 0, Reverses = back or false, DelayTime = delayed or 0 }, TI) end
local function bounce(u) local n, d = 7.5625, 2.75 if u < 1 / d then return n * u * u elseif u < 2 / d then u -= 1.5 / d return n * u * u + 0.75 elseif u < 2.5 / d then u -= 2.25 / d return n * u * u + 0.9375 end u -= 2.625 / d return n * u * u + 0.984375 end
local Ease = {
	Linear = function(t) return t end, Sine = function(t) return 1 - math.cos(t * math.pi / 2) end, Quad = function(t) return t ^ 2 end, Cubic = function(t) return t ^ 3 end, Quart = function(t) return t ^ 4 end, Quint = function(t) return t ^ 5 end,
	Exponential = function(t) return t <= 0 and 0 or 2 ^ (10 * t - 10) end, Circular = function(t) return 1 - math.sqrt(1 - t * t) end, Back = function(t) return 2.70158 * t ^ 3 - 1.70158 * t * t end, Bounce = function(t) return 1 - bounce(1 - t) end,
	Elastic = function(t) return (t <= 0 or t >= 1) and t or 2 ^ (10 * t - 10) * math.cos((1 - t) * 6.5 * math.pi) end,
}
local TweenService = make("TweenService")
raw(TweenService).special = {}
local function eased(_, t, style, way)
	local f = Ease[style.Name] or fail(`EasingStyle.{style.Name}`)
	if way.Name == "In" then return f(t) elseif way.Name == "Out" then return 1 - f(1 - t) end
	return t < 0.5 and f(t * 2) / 2 or 1 - f(2 - t * 2) / 2
end
raw(TweenService).special.GetValue = eased
raw(TweenService).special.Create = function(_, target, info, goals)
	local tween = { Completed = signal(), Changed = signal(), PlaybackState = Enum.PlaybackState.Begin, Instance = target, TweenInfo = info }
	for key, goal in goals do local was = target[key] if kindOf(was) ~= kindOf(goal) then error(`tween of {target}.{key}: it is a {kindOf(was)}, the goal is a {kindOf(goal)}`, 2) end end
	local function become(state) tween.PlaybackState = Enum.PlaybackState[state] tween.Changed.fire("PlaybackState") end
	function tween.Play()
		if table.find(tweens, tween) then return end
		tween.from, tween.start = nil, now + info.DelayTime
		table.insert(tweens, tween)
		become("Playing")
	end
	local function leave(state) local i = table.find(tweens, tween) if i then table.remove(tweens, i) become(state) tween.Completed.fire(Enum.PlaybackState[state]) end end
	function tween.Cancel() leave("Cancelled") end
	function tween.Pause() leave("Paused") end
	function tween.Destroy() end
	function tween.step()
		if now < tween.start then return end
		if not tween.from then
			tween.from = {}
			for key in goals do
				tween.from[key] = target[key]
				for _, other in tweens do if other ~= tween and other.Instance == target and other.owns and other.owns[key] then other.owns[key] = nil end end -- the newest tween of a property wins
			end
			tween.owns = {}
			for key in goals do tween.owns[key] = true end
		end
		local lap = math.max(info.Time, 1e-6) * (info.Reverses and 2 or 1)
		local t, ended = now - tween.start, false
		if info.RepeatCount >= 0 and t >= lap * (info.RepeatCount + 1) - 1e-6 then ended = true t = info.Reverses and 0 or info.Time else t = t % lap end
		if t > info.Time then t = lap - t end
		local k = eased(nil, math.clamp(t / math.max(info.Time, 1e-6), 0, 1), info.EasingStyle, info.EasingDirection)
		for key in tween.owns do target[key] = if ended and not info.Reverses then goals[key] else lerp(tween.from[key], goals[key], k) end
		if ended then leave("Completed") end
	end
	return tween
end

-- ============ game ============
local nodes, Services = {}, {}
local game = make("DataModel", "game", isGame and 1 or nil)
local workspaceNode
for _, n in Tree do nodes[n.id] = isGame and n.id == 1 and game or make(n.class, n.name, n.id) if isGame and n.parent == 1 then Services[n.class] = nodes[n.id] end end
workspaceNode = Services.Workspace or make("Workspace", "Workspace", 0)
Services.Workspace = workspaceNode
for _, n in Tree do
	local self = nodes[n.id]
	if self == game then continue end
	local parent = n.parent and nodes[n.parent] or workspaceNode
	raw(self).parent = parent
	table.insert(raw(parent).children, self)
	for k, v in n.props(Vector3, Vector2, Color3, CFrame, NumberSequence, NumberSequenceKeypoint, ColorSequence, ColorSequenceKeypoint, NumberRange, Enum, nodes) do raw(self).props[k] = v weld(self, k, v) end
	for k, v in n.attributes(NumberRange, Vector3, Color3) do raw(self).attributes[k] = v end
end
local root = nodes[1]
local function shown(class, name) local x = make(class, name) out("N", raw(x).id, class, json(name or class)) return x end -- the viewer has to know about it
local camera = shown("Camera")
raw(camera).parent = workspaceNode
raw(workspaceNode).special = { CurrentCamera = camera, Gravity = 196.2, Terrain = make("Terrain") }

local plate = make("Part", "Baseplate")
raw(plate).props = { Size = v3(2048, 1, 2048), CFrame = CFrame.new(0, floorY - 0.5, 0), Anchored = true, Color = Color3.fromRGB(91, 91, 91) }
-- parts count as boxes; under everything lies the stage floor
raw(workspaceNode).special.Raycast = function(_, from, way, params)
	local best, hit = 1, nil
	local names = params and params.FilterDescendantsInstances or {}
	local only = params and params.FilterType.Name == "Include"
	local function test(part)
		local f = part.CFrame
		local a, d, half = f:PointToObjectSpace(from), f:VectorToObjectSpace(way), part.Size / 2
		local enter, leave, normal = -1e-3, 1, nil -- a ray may start right on the surface, not inside
		for _, axis in { "X", "Y", "Z" } do
			if math.abs(d[axis]) < 1e-9 then if math.abs(a[axis]) > half[axis] then return end continue end
			local t0, t1 = (-half[axis] - a[axis]) / d[axis], (half[axis] - a[axis]) / d[axis]
			if t0 > t1 then t0, t1 = t1, t0 end
			if t0 > enter then enter, normal = t0, axis end
			leave = math.min(leave, t1)
		end
		if normal and enter <= leave and enter < best then best = enter hit = { Instance = part, Position = from + way * enter, Distance = way.Magnitude * enter, Material = part.Material, Normal = f:VectorToWorldSpace(Vector3[normal:lower() .. "Axis"] * -math.sign(d[normal])) } end
	end
	for _, x in workspaceNode:GetDescendants() do
		if not x:IsA("BasePart") or not x.CanQuery then continue end
		local listed = false
		for _, y in names do if x == y or x:IsDescendantOf(y) then listed = true break end end
		if listed == (only or false) then test(x) end
	end
	test(plate)
	return hit
end

local RunService, Debris = make("RunService"), make("Debris")
raw(RunService).special = table.clone(frameSignals)
for name, answer in { IsClient = true, IsServer = false, IsStudio = true, IsRunning = true } do raw(RunService).special[name] = function() return answer end end
local bound = {}
raw(RunService).special.BindToRenderStep = function(_, name, order, f) table.insert(bound, { name = name, order = order, f = f }) table.sort(bound, function(a, b) return a.order < b.order end) end
raw(RunService).special.UnbindFromRenderStep = function(_, name) for i = #bound, 1, -1 do if bound[i].name == name then table.remove(bound, i) end end end
raw(Debris).special = { AddItem = function(_, x, seconds) task.delay(seconds or 10, function() x:Destroy() end) end }
Services.TweenService, Services.RunService, Services.Debris = TweenService, RunService, Debris
raw(TweenService).special.TweenService = nil
Services.Lighting = Services.Lighting or shown("Lighting")
local function inLighting(class, name) if not Services.Lighting:FindFirstChildOfClass(class) then local x = shown(class, name) x.Parent = Services.Lighting end end
inLighting("DepthOfFieldEffect", "DepthOfField")

local keys = make("UserInputService")
Services.UserInputService = keys
raw(keys).special = { InputBegan = signal(), InputEnded = signal(), InputChanged = signal(), MouseEnabled = true, KeyboardEnabled = true, TouchEnabled = false, MouseIconEnabled = true, GetFocusedTextBox = function() return nil end, IsKeyDown = function() return false end, GetMouseLocation = function() return Vector2.new(480, 270) end }
for _, p in presses do
	task.delay(p.at, function()
		local mouse = p.key == "Click"
		local input = { KeyCode = mouse and Enum.KeyCode.Unknown or Enum.KeyCode[p.key], UserInputType = mouse and Enum.UserInputType.MouseButton1 or Enum.UserInputType.Keyboard, UserInputState = Enum.UserInputState.Begin, Position = Vector3.zero }
		raw(keys).special.InputBegan.fire(input, false)
		task.wait(0.1)
		raw(keys).special.InputEnded.fire(input, false)
	end)
end

-- the player: the file's own StarterCharacter, or a plain grey R6 body, standing on the floor at 0, 0
local player, body = make("Player", "LocalPlayer"), nil
local function character()
	if body then return body end
	local own = Services.StarterPlayer and Services.StarterPlayer:FindFirstChild("StarterCharacter")
	if own then body = own:Clone()
	else
		body = shown("Model", "Character")
		for name, x in { HumanoidRootPart = { 0, 3, 2, 2 }, Torso = { 0, 3, 2, 2 }, Head = { 0, 4.5, 1, 1 }, ["Left Arm"] = { -1.5, 3, 1, 2 }, ["Right Arm"] = { 1.5, 3, 1, 2 }, ["Left Leg"] = { -0.5, 1, 1, 2 }, ["Right Leg"] = { 0.5, 1, 1, 2 } } do
			local part = shown("Part", name)
			part.Size, part.CFrame, part.Transparency, part.Anchored, part.Parent = v3(x[3], x[4], 1), CFrame.new(x[1], x[2], 0), name == "HumanoidRootPart" and 1 or 0, true, body
		end
		shown("Humanoid").Parent = body
	end
	local main = body:FindFirstChild("HumanoidRootPart")
	body.PrimaryPart = main
	local spawn = workspaceNode:FindFirstChildWhichIsA("SpawnLocation", true)
	if main then body:PivotTo(main.CFrame.Rotation + (spawn and spawn.Position + v3(0, spawn.Size.Y / 2 + 3, 0) or v3(0, floorY + 3, 0))) end
	body.Parent = workspaceNode
	return body
end
local added = signal()
added.Wait = function() return character() end
raw(player).special = setmetatable({ PlayerGui = make("PlayerGui"), CharacterAdded = added, UserId = 1, GetMouse = function() return { Hit = CFrame.new(0, floorY, -30), Target = plate, X = 480, Y = 270 } end }, { __index = function(_, key) return key == "Character" and character() or nil end })
Services.Players = Services.Players or make("Players")
raw(Services.Players).special = { LocalPlayer = player, GetPlayers = function() return { player } end, GetPlayerFromCharacter = function(_, x) return x == body and player or nil end }
raw(game).special = { Workspace = workspaceNode, GetService = function(_, name) Services[name] = Services[name] or make(name) return Services[name] end, IsLoaded = function() return true end }
if not isGame then for name, x in { Players = Services.Players, Lighting = Services.Lighting } do raw(game).special[name] = x end end

-- Forge's player: the same .emit(...) the game calls
local forge = setmetatable({}, { __index = function(_, key) fail(`Forge's .{tostring(key)} (only .emit works here)`) end })
function forge.init() end
function forge.emit(...) for _, x in { ... } do out("F", raw(x).id, string.format("%.4f", now)) end end

local Random = {}
function Random.new(s)
	local a = (s or seed) % 4294967296
	local self = {}
	local function roll() a = bit32.band(a + 0x6d2b79f5, 0xffffffff) local t = bit32.bxor(a, bit32.rshift(a, 15)) t = (t * bit32.bor(1, bit32.band(a, 0xffff))) % 4294967296 t = bit32.bxor(t, bit32.rshift(t, 14)) return t / 4294967296 end
	function self.NextNumber(_, lo, hi) lo, hi = lo or 0, hi or 1 return lo + (hi - lo) * roll() end
	function self.NextInteger(_, lo, hi) return math.min(lo + math.floor(roll() * (hi - lo + 1)), hi) end
	function self.NextUnitVector() local z, turnBy = roll() * 2 - 1, roll() * math.pi * 2 local r = math.sqrt(1 - z * z) return v3(r * math.cos(turnBy), z, r * math.sin(turnBy)) end
	return self
end
math.randomseed(seed)

local function say(kind) return function(...) local list = {} for i, v in { ... } do list[i] = tostring(v) end out(kind, (table.concat(list, " "):gsub("[\n\t]", " "))) end end
local scriptNode = mainId and nodes[mainId] or make("ModuleScript", scriptName)
if not mainId then raw(scriptNode).parent = root end
local fakes, loaded = {}, {}
local env
local function start(node, source)
	local chunk, problem = loadstring(source, "=" .. raw(node).name)
	if not chunk then error(problem, 0) end
	setfenv(chunk, setmetatable({ script = node }, { __index = env }))
	return chunk
end
local owned
local function use(what)
	if what == forge or kindOf(what) ~= "Instance" then return forge end
	if fakes[what] ~= nil then return fakes[what] end
	local d = raw(what)
	if loaded[what] == nil then
		if not d.props.Source and Modules[d.name] then loaded[what] = table.pack(start(owned(d.name), Modules[d.name])()) return loaded[what][1] end
		if not d.props.Source or d.name:lower():find("forge") then return forge end -- Forge itself is never run here, its licence forbids it
		loaded[what] = table.pack(start(what, d.props.Source)())
	end
	return loaded[what][1]
end
-- shortcut: only the floor stops a flying part, not other parts. Enough for rubble
local function fall()
	for part, move in falling do
		if raw(part).gone or part.Anchored then falling[part] = nil continue end
		if not raw(part).parent then continue end
		move.speed -= v3(0, 196.2 * step, 0)
		local c, half = part.CFrame, part.Size / 2
		local at = c.Position + move.speed * step
		local turned = CFrame.Angles(move.spin.X * step, move.spin.Y * step, move.spin.Z * step) * c.Rotation
		local low = math.abs(turned:VectorToWorldSpace(Vector3.xAxis).Y) * half.X + math.abs(turned:VectorToWorldSpace(Vector3.yAxis).Y) * half.Y + math.abs(turned:VectorToWorldSpace(Vector3.zAxis).Y) * half.Z
		if part.CanCollide and at.Y < floorY + low * 0.8 then
			at = v3(at.X, floorY + low * 0.8, at.Z)
			move.speed = v3(move.speed.X * 0.55, move.speed.Y < -25 and -move.speed.Y * 0.28 or 0, move.speed.Z * 0.55)
			move.spin *= 0.5
		end
		if move.speed.Magnitude > 0.5 or part.CFrame.Position ~= at then part.CFrame = turned + at end
	end
end
-- the owner's two rock meshes, exported from Studio
function owned(name)
	local node = make("ModuleScript", name)
	if name == "RockModule" then
		for _, rock in { "RockType1", "RockType2" } do
			local mesh = shown("MeshPart", rock)
			mesh.MeshId, mesh.Size, mesh.Parent = `{modulesAt}{rock}.obj`, Vector3.one, node
		end
		for _, want in { "Map", "Visuals" } do
			local world = workspaceNode:FindFirstChild("World") or shown("Folder", "World")
			if not raw(world).parent then world.Parent = workspaceNode end
			if not world:FindFirstChild(want) then shown("Folder", want).Parent = world end
		end
	end
	return node
end
local params = class("RaycastParams", {})
params.__index = { FilterDescendantsInstances = {}, FilterType = Enum.RaycastFilterType.Exclude, IgnoreWater = false, RespectCanCollide = false, CollisionGroup = "Default" }
Kinds[params] = "RaycastParams"
env = {
	Vector3 = Vector3, Vector2 = Vector2, CFrame = CFrame, Color3 = Color3, NumberSequence = NumberSequence, NumberSequenceKeypoint = NumberSequenceKeypoint, ColorSequence = ColorSequence, ColorSequenceKeypoint = ColorSequenceKeypoint, NumberRange = NumberRange,
	Enum = Enum, Instance = Instance, TweenInfo = TweenInfo, Random = Random, task = task, wait = task.wait, spawn = task.spawn, delay = task.delay, game = game, workspace = workspaceNode, print = say("L"), warn = say("L"),
	tick = function() return now end, time = function() return now end, os = { clock = function() return now end, time = os.time }, typeof = kindOf, type = function(v) local k = type(v) return kindOf(v) ~= "table" and k == "table" and "userdata" or k end,
	require = use, RaycastParams = { new = function() return setmetatable({}, params) end },
	viewer = { fake = function(module, value) fakes[module] = value end, floor = floorY },
	math = math, string = string, table = table, coroutine = coroutine, bit32 = bit32, buffer = buffer, utf8 = utf8, pairs = pairs, ipairs = ipairs, next = next, select = select, unpack = table.unpack, pcall = pcall, xpcall = xpcall, error = error, assert = assert, tostring = tostring, tonumber = tonumber, setmetatable = setmetatable, getmetatable = getmetatable, rawget = rawget, rawset = rawset, rawequal = rawequal, _VERSION = _VERSION,
}
env._G, env.shared, env.debug = {}, {}, { traceback = debug.traceback, info = debug.info, profilebegin = function() end, profileend = function() end, setmemorycategory = function() end }
-- known in Roblox, not here: only using one is an error, so a library may still mention it
for _, name in { "DateTime", "Ray", "OverlapParams", "UDim2", "UDim", "BrickColor", "PhysicalProperties", "Region3", "Region3int16", "Vector2int16", "Vector3int16", "Rect", "Font", "Axes", "Faces", "PathWaypoint", "RotationCurveKey", "FloatCurveKey", "DockWidgetPluginGuiInfo" } do
	env[name] = setmetatable({}, { __index = function(_, key) return function() fail(`{name}.{key}`) end end })
end
env.vector = { create = Vector3.new, zero = Vector3.zero, one = Vector3.one }
setmetatable(env, { __index = function(_, key) if key == "plugin" or key == "Forge" then return nil end error(`"{key}" is nothing: a spelling mistake?`, 2) end })
-- services an effect may look through for Forge's module: any name answers, and require() gives Forge
for _, name in { "ReplicatedStorage", "ReplicatedFirst", "ServerStorage" } do
	if Services[name] then continue end
	local function anything(path) local x = make("Folder", path) raw(x).special = setmetatable({}, { __index = function(_, key) return anything(key) end }) return x end
	local service = anything(name)
	Services[name] = service
end
local oldWait = methods.WaitForChild
function methods.WaitForChild(self, name) local d = raw(self) if d.special and d.class == "Folder" then return d.special[name] end return oldWait(self, name) end

task.spawn(function() local answer = start(scriptNode, Source)() if type(answer) == "function" then out("M") answer(root) elseif type(answer) == "table" then out("M") local play = answer.Play or answer.play or answer.Emit or answer.emit if type(play) == "function" then play(root) end end end)

local busySignals = function() for _, s in frameSignals do if s.busy() then return true end end return false end
while now < maxTime and (#waiting > 0 or #tweens > 0 or busySignals()) do
	now += step
	if camera.CameraType.Name ~= "Scriptable" then raw(camera).props.CFrame = nil end -- Roblox's own camera script puts it back every frame
	for _, b in table.clone(bound) do task.spawn(b.f, step) end
	for _, name in { "PreRender", "RenderStepped", "PreAnimation", "PreSimulation" } do frameSignals[name].fire(step) end
	frameSignals.Stepped.fire(now, step)
	fall()
	for _, t in table.clone(tweens) do if table.find(tweens, t) then t.step() end end
	local due = {}
	for i = #waiting, 1, -1 do if waiting[i].at <= now + 1e-6 then table.insert(due, 1, table.remove(waiting, i)) end end
	for _, w in due do if w.wait then run(w.thread, now - w.from) else run(w.thread, table.unpack(w.args, 1, w.args.n)) end end
	frameSignals.PostSimulation.fire(step)
	frameSignals.Heartbeat.fire(step)
end
if #presses == 0 and raw(keys).special.InputBegan.busy() then out("L", "this script waits for a key: add --press E (or its own key)") end
out("T", string.format("%.4f", now))
if now >= maxTime then out("X") end
