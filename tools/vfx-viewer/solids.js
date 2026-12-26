// Parts, meshes and decals as triangles, and Forge's Mesh (legacy): a Model with Start and End parts that tweens from one to the other.
const Ease = {
	Linear: (t) => t, Sine: (t) => 1 - Math.cos(t * Math.PI / 2), Quad: (t) => t ** 2, Cubic: (t) => t ** 3, Quart: (t) => t ** 4, Quint: (t) => t ** 5,
	Exponential: (t) => (t <= 0 ? 0 : 2 ** (10 * t - 10)), Circular: (t) => 1 - Math.sqrt(1 - t * t), Back: (t) => 2.70158 * t ** 3 - 1.70158 * t * t,
	Bounce: (t) => { const u = 1 - t, n = 7.5625, d = 2.75, f = (x, a) => n * (x - a / d) ** 2; return 1 - (u < 1 / d ? n * u * u : u < 2 / d ? f(u, 1.5) + 0.75 : u < 2.5 / d ? f(u, 2.25) + 0.9375 : f(u, 2.625) + 0.984375) },
	Elastic: (t) => (t <= 0 || t >= 1 ? t : 2 ** (10 * t - 10) * Math.cos((1 - t) * 6.5 * Math.PI)),
}
export function ease(text, t) {
	const [style = "Linear", way = "Out"] = String(text ?? "").split(",").map((s) => s.trim()), f = Ease[style] ?? Ease.Linear
	if (way === "In") return f(t)
	if (way === "InOut") return t < 0.5 ? f(t * 2) / 2 : 1 - f(2 - t * 2) / 2
	return 1 - f(1 - t)
}

// ---------------------------------------------------------------- shapes, 1 stud big: [x, y, z, nx, ny, nz, u, v] per corner
const Sides = [ // NormalId order, with where the picture's right and up point
	[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
	[[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
]
const block = Sides.flatMap(([n, r, u]) => [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [...[0, 1, 2].map((i) => n[i] / 2 + r[i] * (a - 0.5) + u[i] * (b - 0.5)), ...n, a, 1 - b]))
// turned around Y from a list of [radius, height, normal out, normal up]
function lathe(rows, steps = 32) {
	const out = [], at = (row, k) => { const a = k / steps * Math.PI * 2, [r, y, no, ny] = row, c = Math.cos(a), s = Math.sin(a); return [c * r, y, s * r, c * no, ny, s * no, k / steps, 0.5 - y] }
	for (let i = 1; i < rows.length; i++) for (let k = 0; k < steps; k++) { const a = at(rows[i - 1], k), b = at(rows[i - 1], k + 1), c = at(rows[i], k), d = at(rows[i], k + 1); out.push(a, b, c, c, b, d) }
	return out
}
const ball = lathe(Array.from({ length: 17 }, (_, i) => { const a = (i / 16 - 0.5) * Math.PI; return [Math.cos(a) / 2, Math.sin(a) / 2, Math.cos(a), Math.sin(a)] }))
const upright = lathe([[0, -0.5, 0, -1], [0.5, -0.5, 0, -1], [0.5, -0.5, 1, 0], [0.5, 0.5, 1, 0], [0.5, 0.5, 0, 1], [0, 0.5, 0, 1]])
const cylinder = upright.map(([x, y, z, a, b, c, u, v]) => [y, -x, z, b, -a, c, u, v]) // Roblox cylinders lie along X
const head = lathe([[0, -0.5, 0, -1], [0.35, -0.5, 0, -1], [0.44, -0.46, 0.7, -0.7], [0.48, -0.36, 1, 0], [0.48, 0.36, 1, 0], [0.44, 0.46, 0.7, 0.7], [0.35, 0.5, 0, 1], [0, 0.5, 0, 1]])
const Primitives = { Ball: ball, Cylinder: cylinder, Block: block, Head: head }

const PartShapes = ["Ball", "Block", "Cylinder", "Wedge", "CornerWedge"], MeshTypes = ["Head", "Torso", "Wedge", "Sphere", "Cylinder", "FileMesh", "Brick"]
const nameOf = (list, v, fallback) => (typeof v === "number" ? list[v] : v) ?? fallback
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255)
export const sizeOf = (part) => part.props.size ?? part.props.Size ?? [4, 1.2, 2]
const meshChild = (part) => part.children.find((c) => c.class === "SpecialMesh")
export const meshUrl = (part) => (part.class === "MeshPart" ? part.props.MeshId || part.props.MeshContent : meshChild(part)?.props.MeshId || meshChild(part)?.props.MeshContent)

// what a part looks like, before size and place. A string back means it cannot be drawn, and why.
export function shapeOf(part, meshes) {
	const special = meshChild(part), type = special && nameOf(MeshTypes, special.props.MeshType, "Head"), url = meshUrl(part)
	if (part.class === "MeshPart" || type === "FileMesh") {
		const mesh = meshes?.get(url)
		if (!mesh) return "mesh without an id"
		if (mesh.missing) return `mesh ${/\d+/.exec(url)?.[0]} (${mesh.missing})`
		if (mesh.skin) return { tris: mesh.vertices, lo: mesh.lo, hi: mesh.hi, skin: mesh.skin, file: true, special }
		const lo = [0, 1, 2].map((c) => Math.min(...mesh.vertices.map((v) => v[c]).slice(0, 60000))), hi = [0, 1, 2].map((c) => Math.max(...mesh.vertices.map((v) => v[c]).slice(0, 60000)))
		return { tris: mesh.faces.map((i) => mesh.vertices[i]), lo, hi, file: true, special }
	}
	if (/^Union|Operation$/.test(part.class)) return "union"
	const shape = special ? { Head: "Head", Sphere: "Ball", Cylinder: "Cylinder" }[type] ?? "Block" : nameOf(PartShapes, part.props.shape ?? part.props.Shape, "Block")
	return { tris: Primitives[shape] ?? block, lo: [-0.5, -0.5, -0.5], hi: [0.5, 0.5, 0.5], special, head: shape === "Head", rough: !Primitives[shape] }
}
// a mesh with bones, at this moment (seconds) of its animation. Every bone pulls its corners along, like Roblox's own skinned meshes
const boned = new WeakMap() // the same lists as typed ones, and room to work in: made once per mesh
function readied(skin) {
	if (!boned.has(skin)) {
		const { at, corner, bone, pull, soft, move, bones } = skin
		boned.set(skin, { at: Float32Array.from(at), corner: Uint32Array.from(corner), bone: Uint16Array.from(bone), pull: Float32Array.from(pull), move: Float32Array.from(move), soft: soft && Uint32Array.from(soft), m: new Float32Array(bones * 12), spot: new Float32Array(at.length), sum: soft && new Float32Array((soft.reduce((a, b) => Math.max(a, b), 0) + 1) * 3) })
	}
	return boned.get(skin)
}
// runs for every corner of every frame: no small lists in here. The result is shape.flat: place, normal and picture spot, 8 numbers a corner
export function bend(shape, moment) {
	const { count, bones, fps } = shape.skin, { at, corner, bone, pull, move, soft, m, spot, sum } = readied(shape.skin), flat = shape.flat ??= Float32Array.from(shape.tris.flat())
	const f = Math.min(Math.max(moment * fps, 0), count - 1), a = Math.floor(f), k = f - a, from = a * bones * 12, to = Math.min(a + 1, count - 1) * bones * 12
	for (let i = 0; i < m.length; i++) m[i] = move[from + i] + (move[to + i] - move[from + i]) * k
	for (let i = 0, v = 0; i < at.length; i += 3, v += 4) {
		const x = at[i], y = at[i + 1], z = at[i + 2]
		let px = 0, py = 0, pz = 0
		for (let j = v; j < v + 4; j++) {
			const w = pull[j], b = bone[j] * 12
			if (!w) continue
			px += w * (m[b] * x + m[b + 1] * y + m[b + 2] * z + m[b + 3]); py += w * (m[b + 4] * x + m[b + 5] * y + m[b + 6] * z + m[b + 7]); pz += w * (m[b + 8] * x + m[b + 9] * y + m[b + 10] * z + m[b + 11])
		}
		spot[i] = px; spot[i + 1] = py; spot[i + 2] = pz
	}
	sum?.fill(0)
	for (let i = 0; i < corner.length; i += 3) {
		const p = corner[i] * 3, q = corner[i + 1] * 3, r = corner[i + 2] * 3
		const ux = spot[q] - spot[p], uy = spot[q + 1] - spot[p + 1], uz = spot[q + 2] - spot[p + 2], vx = spot[r] - spot[p], vy = spot[r + 1] - spot[p + 1], vz = spot[r + 2] - spot[p + 2]
		const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = soft ? 1 : Math.sqrt(nx * nx + ny * ny + nz * nz) || 1
		for (let j = 0; j < 3; j++) {
			const t = (i + j) * 8, s = corner[i + j] * 3
			flat[t] = spot[s]; flat[t + 1] = spot[s + 1]; flat[t + 2] = spot[s + 2]
			if (soft) { const g = soft[i + j] * 3; sum[g] += nx; sum[g + 1] += ny; sum[g + 2] += nz } else { flat[t + 3] = nx / l; flat[t + 4] = ny / l; flat[t + 5] = nz / l }
		}
	}
	// corners with the same number share one round normal, big triangles count more. triangles() makes it 1 long
	if (soft) for (let i = 0; i < soft.length; i++) {
		const g = soft[i] * 3, t = i * 8, l = Math.sqrt(sum[g] * sum[g] + sum[g + 1] * sum[g + 1] + sum[g + 2] * sum[g + 2]) || 1
		flat[t + 3] = sum[g] / l; flat[t + 4] = sum[g + 1] / l; flat[t + 5] = sum[g + 2] / l
	}
	return shape
}
function colorOf(part) {
	const c = part.props.Color3uint8 ?? part.props.Color ?? [0.639, 0.635, 0.647]
	return typeof c === "string" ? hex(c) : c
}
export const decalsOf = (part) => part.children.filter((c) => (c.class === "Decal" || c.class === "Texture") && (c.props.Texture || c.props.TextureContent))
// pictures that swap one by one: a folder of numbered Decals under a Decal ("Frames") or a Beam (Forge's "BeamFlipbooks")
export function reelOf(node) {
	const folder = node.children?.find((c) => c.class === "Folder" && /^(Frames|BeamFlipbooks)$/.test(c.name)), settings = node.parent?.children?.find((c) => c.name === "PlaybackSettings")?.attributes
	const number = (c) => Number(/\d+$/.exec(c.name)?.[0] ?? 0), pictures = (folder?.children ?? []).filter((c) => c.props.Texture || c.props.TextureContent).sort((a, b) => number(a) - number(b)).map((c) => c.props.Texture || c.props.TextureContent)
	// shortcut: 20 a second when the file names no speed (the water beams do not), change it once Studio's speed is measured
	return pictures.length ? { pictures, fps: settings?.FPS ?? 20, loops: settings?.IsLooped ?? true } : null
}
export function picOf(d, time = 0) {
	const reel = reelOf(d)
	if (!reel) return d.props.Texture || d.props.TextureContent
	const i = Math.floor(Math.max(time, 0) * reel.fps + 1e-6), n = reel.pictures.length
	return reel.pictures[reel.loops ? i % n : Math.min(i, n - 1)]
}
export const skinOf = (part) => (part.class === "MeshPart" ? part.props.TextureID || part.props.TextureContent : meshChild(part)?.props.TextureId || meshChild(part)?.props.TextureContent) || ""

// how big, where and how see through a part is right now
export function poseOf(part, frame) {
	const special = meshChild(part)
	return { frame, size: sizeOf(part), scale: special?.props.Scale ?? [1, 1, 1], offset: special?.props.Offset ?? [0, 0, 0], tint: special?.props.VertexColor ?? [1, 1, 1], color: colorOf(part), alpha: 1 - (part.props.Transparency ?? 0), neon: part.props.Material === 288 || part.props.Material === "Neon" }
}
function between(a, b, t) { return a.map((v, i) => v + (b[i] - v) * t) }
function turnBetween(a, b, t) {
	// the turn from a to b as one axis and angle, taken part of the way
	const r = []
	for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(a[i] * b[j] + a[i + 3] * b[j + 3] + a[i + 6] * b[j + 6])
	const angle = Math.acos(Math.min(Math.max((r[0] + r[4] + r[8] - 1) / 2, -1), 1))
	if (angle < 1e-5) return b
	let axis = [r[7] - r[5], r[2] - r[6], r[3] - r[1]], l = Math.hypot(...axis)
	if (l < 1e-5) { axis = [0, 4, 8].map((i) => Math.sqrt(Math.max((r[i] + 1) / 2, 0))); if (r[1] < 0) axis[1] *= -1; if (r[2] < 0) axis[2] *= -1; l = Math.hypot(...axis) }
	const [x, y, z] = axis.map((v) => v / l), c = Math.cos(angle * t), s = Math.sin(angle * t), k = 1 - c
	const m = [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k], out = []
	for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out.push(a[i * 3] * m[j] + a[i * 3 + 1] * m[j + 3] + a[i * 3 + 2] * m[j + 6])
	return out
}
export function mixPose(a, b, part, mesh) {
	return { ...a, frame: { position: between(a.frame.position, b.frame.position, part), rotation: turnBetween(a.frame.rotation, b.frame.rotation, part) }, size: between(a.size, b.size, part), color: between(a.color, b.color, part), scale: between(a.scale, b.scale, mesh), offset: between(a.offset, b.offset, mesh), tint: between(a.tint, b.tint, mesh) }
}

const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
export const meshFloats = 16
// a Texture repeats every StudsPerTile, a Decal fills the side once
export const tilesOf = (d, size) => { if (d.class !== "Texture") return undefined; const side = Sides[typeof d.props.Face === "string" ? ["Right", "Top", "Back", "Left", "Bottom", "Front"].indexOf(d.props.Face) : d.props.Face ?? 5], long = (way) => way.reduce((sum, v, i) => sum + Math.abs(v) * size[i], 0); return [long(side[1]) / (d.props.StudsPerTileU ?? 2), long(side[2]) / (d.props.StudsPerTileV ?? 2)] }
// decal: { color, alpha, face, tiles, move, zoom } puts a picture on it instead of the part's own surface. move and zoom: Decal.UVOffset and UVScale, spot * zoom + move (the docs' own words)
export function triangles(shape, pose, decal) {
	const { position: at, rotation: r } = pose.frame, wide = shape.hi.map((v, i) => Math.max(v - shape.lo[i], 1e-6)), mid = shape.lo.map((v, i) => (v + shape.hi[i]) / 2)
	const special = shape.file && shape.special, size = shape.head ? [pose.size[2], pose.size[1], pose.size[2]] : pose.size
	const k = special ? pose.scale : wide.map((w, i) => size[i] / w * (shape.special ? pose.scale[i] : 1))
	const color = (decal ? decal.color : pose.color.map((c, i) => (shape.special ? c * pose.tint[i] : c))).map(linear), alpha = decal ? decal.alpha : pose.alpha
	const side = decal && !shape.file ? Sides[decal.face] : null, [tu, tv] = decal?.tiles ?? [1, 1], [mu, mv] = decal?.move ?? [0, 0], [zu, zv] = decal?.zoom ?? [1, 1], out = new Float32Array(shape.tris.length * meshFloats)
	const [ax, ay, az] = at, [r0, r1, r2, r3, r4, r5, r6, r7, r8] = r, [kx, ky, kz] = k, [mx, my, mz] = special ? [0, 0, 0] : mid, [ox, oy, oz] = pose.offset, [red, green, blue] = color, neon = pose.neon && !decal ? 1 : 0, onTop = decal ? (decal.oneSided ? 2 : 1) : 0
	const ix = 1 / (kx || 1e-6), iy = 1 / (ky || 1e-6), iz = 1 / (kz || 1e-6)
	const flat = shape.flat ??= Float32Array.from(shape.tris.flat())
	let o = 0
	for (let i = 0; i < flat.length; i += 24) {
		if (side && [0, 8, 16].every((j) => flat[i + j + 3] * side[0][0] + flat[i + j + 4] * side[0][1] + flat[i + j + 5] * side[0][2] < 0.35)) continue
		for (let v = i; v < i + 24; v += 8) {
			const x0 = flat[v], y0 = flat[v + 1], z0 = flat[v + 2], x = (x0 - mx) * kx + ox, y = (y0 - my) * ky + oy, z = (z0 - mz) * kz + oz, nx = flat[v + 3] * ix, ny = flat[v + 4] * iy, nz = flat[v + 5] * iz, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1
			out[o] = ax + r0 * x + r1 * y + r2 * z; out[o + 1] = ay + r3 * x + r4 * y + r5 * z; out[o + 2] = az + r6 * x + r7 * y + r8 * z
			out[o + 3] = (side ? (0.5 + x0 * side[1][0] + y0 * side[1][1] + z0 * side[1][2]) * tu : flat[v + 6]) * zu + mu
			out[o + 4] = (r0 * nx + r1 * ny + r2 * nz) / l; out[o + 5] = (r3 * nx + r4 * ny + r5 * nz) / l; out[o + 6] = (r6 * nx + r7 * ny + r8 * nz) / l
			out[o + 7] = (side ? (0.5 - x0 * side[2][0] - y0 * side[2][1] - z0 * side[2][2]) * tv : flat[v + 7]) * zv + mv
			out[o + 8] = red; out[o + 9] = green; out[o + 10] = blue; out[o + 11] = alpha; out[o + 12] = neon; out[o + 13] = onTop
			o += meshFloats
		}
	}
	return out.subarray(0, o)
}
