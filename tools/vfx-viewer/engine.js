// Turns an effect tree into draw lists for any moment. No stepping: every particle is worked out from its birth,
// so frame 1.37 s costs the same as frame 0. Every rule here was measured in Roblox Studio (see README, "What was measured").
// Forge timing (EmitDelay / EmitCount / EmitDuration) follows Forge's public docs. No Forge code is used: its licence forbids porting it.

import { openNiagara } from "./niagara.js"
import { bend, decalsOf, ease, meshFloats, meshUrl, mixPose, picOf, poseOf, reelOf, shapeOf, sizeOf, skinOf, tilesOf, triangles } from "./solids.js"
export { meshFloats }

const Normals = ["Right", "Top", "Back", "Left", "Bottom", "Front"]
export const Enums = {
	EmissionDirection: Normals,
	Orientation: ["FacingCamera", "FacingCameraWorldUp", "VelocityParallel", "VelocityPerpendicular"],
	Shape: ["Box", "Sphere", "Cylinder", "Disc"],
	ShapeStyle: ["Volume", "Surface"],
	ShapeInOut: ["Outward", "Inward", "InAndOut"],
	FlipbookLayout: ["None", "Grid2x2", "Grid4x4", "Grid8x8", "Custom"],
	FlipbookMode: ["Loop", "OneShot", "PingPong", "Random"],
	TextureMode: ["Stretch", "Wrap", "Static"],
}
const Directions = { Right: [1, 0, 0], Top: [0, 1, 0], Back: [0, 0, 1], Left: [-1, 0, 0], Bottom: [0, -1, 0], Front: [0, 0, -1] }

const ParticleDefaults = {
	Acceleration: [0, 0, 0], Brightness: 1, Color: [[0, [1, 1, 1]], [1, [1, 1, 1]]], Drag: 0, EmissionDirection: "Top", Enabled: true,
	FlipbookBlendFrames: false, FlipbookFramerate: [1, 1], FlipbookLayout: "None", FlipbookMode: "Loop", FlipbookSizeX: 1, FlipbookSizeY: 1, FlipbookStartRandom: false,
	Lifetime: [5, 10], LightEmission: 0, LightInfluence: 0, Orientation: "FacingCamera", Rate: 20, RotSpeed: [0, 0], Rotation: [0, 0],
	Shape: "Box", ShapeInOut: "Outward", ShapePartial: 1, ShapeStyle: "Volume", Size: [[0, 1, 0], [1, 1, 0]], Speed: [5, 5], SpreadAngle: [0, 0],
	Squash: [[0, 0, 0], [1, 0, 0]], Texture: "rbxasset://textures/particles/sparkles_main.dds", TimeScale: 1, Transparency: [[0, 0, 0], [1, 0, 0]], ZOffset: 0,
}
const BeamDefaults = {
	Brightness: 1, Color: [[0, [1, 1, 1]], [1, [1, 1, 1]]], CurveSize0: 0, CurveSize1: 0, Enabled: true, FaceCamera: false, LightEmission: 0, LightInfluence: 0,
	Segments: 10, Texture: "", TextureLength: 1, TextureMode: "Stretch", TextureSpeed: 1, Transparency: [[0, 0.5, 0], [1, 0.5, 0]], Width0: 1, Width1: 1, ZOffset: 0,
}

// ---------------------------------------------------------------- maths
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const len = (a) => Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
const unit = (a, fallback = [0, 1, 0]) => { const l = len(a); return l > 1e-9 ? mul(a, 1 / l) : fallback }
const lerp = (a, b, t) => a + (b - a) * t
const turn = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]]
const Identity = { position: [0, 0, 0], rotation: [1, 0, 0, 0, 1, 0, 0, 0, 1] }
function join(a, b) {
	const r = []
	for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(a.rotation[i * 3] * b.rotation[j] + a.rotation[i * 3 + 1] * b.rotation[j + 3] + a.rotation[i * 3 + 2] * b.rotation[j + 6])
	return { position: add(a.position, turn(a.rotation, b.position)), rotation: r }
}
// Studio's Orientation: turn about Y, then X, then Z, in degrees
function fromOrientation([x, y, z] = [0, 0, 0]) {
	const [cx, cy, cz] = [x, y, z].map((d) => Math.cos(d * Math.PI / 180)), [sx, sy, sz] = [x, y, z].map((d) => Math.sin(d * Math.PI / 180))
	return [cy * cz + sy * sx * sz, -cy * sz + sy * sx * cz, sy * cx, cx * sz, cx * cz, -sx, -sy * cz + cy * sx * sz, sy * sz + cy * sx * cz, cy * cx]
}
function random(seed) {
	let a = seed >>> 0
	return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
function hash(text) { let h = 2166136261; for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619); return h >>> 0 }

export function numberAt(seq, t, draw = 0) {
	let i = 1
	while (i < seq.length - 1 && seq[i][0] <= t) i++
	const a = seq[i - 1], b = seq[i], k = b[0] > a[0] ? Math.min(Math.max((t - a[0]) / (b[0] - a[0]), 0), 1) : 1
	return lerp(a[1], b[1], k) + draw * lerp(a[2] || 0, b[2] || 0, k)
}
export function colorAt(seq, t) {
	let i = 1
	while (i < seq.length - 1 && seq[i][0] <= t) i++
	const a = seq[i - 1], b = seq[i], k = b[0] > a[0] ? Math.min(Math.max((t - a[0]) / (b[0] - a[0]), 0), 1) : 1
	return [0, 1, 2].map((c) => lerp(a[1][c], b[1][c], k)) // Roblox mixes in display colours
}
const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)

// ---------------------------------------------------------------- reading values
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255)
function clean(props, defaults) {
	const out = { ...defaults }
	for (const [key, value] of Object.entries(props)) {
		const name = key === "TextureContent" ? "Texture" : key
		if (value === null || value === undefined) continue
		if (name === "Texture" && !value && props.Texture && key === "TextureContent") continue
		if (Enums[name]) out[name] = typeof value === "number" ? Enums[name][value] ?? defaults[name] : value
		else out[name] = value
	}
	const number = (v) => (typeof v === "number" ? [[0, v, 0], [1, v, 0]] : v)
	const color = (v) => (typeof v === "string" ? [[0, hex(v)], [1, hex(v)]] : v.map(([t, c]) => [t, typeof c === "string" ? hex(c) : c]))
	const range = (v) => (typeof v === "number" ? [v, v] : Array.isArray(v) ? v : [v.min, v.max])
	for (const k of ["Size", "Transparency", "Squash", "WidthScale"]) if (k in out) out[k] = number(out[k])
	for (const k of ["Lifetime", "Speed", "Rotation", "RotSpeed", "FlipbookFramerate"]) if (k in out) out[k] = range(out[k])
	out.Color = color(out.Color)
	return out
}
// Forge's EmitDelay may be a number or a { min, max } range, drawn once per emit
const drawn = (v, rng, fallback) => (v === undefined || v === null ? fallback : Array.isArray(v) ? lerp(v[0], v[1], rng()) : typeof v === "object" ? lerp(v.min, v.max, rng()) : Number(v))

function frameOf(node) {
	const p = node.props
	if (p.CFrame) return p.CFrame.rotation ? p.CFrame : { position: p.CFrame.position ?? [0, 0, 0], rotation: fromOrientation(p.CFrame.orientation) }
	return { position: p.Position ?? [0, 0, 0], rotation: fromOrientation(p.Orientation) }
}
const isPart = (n) => /Part$|^Union|Operation$|^SpawnLocation$/.test(n.class)

// every texture and mesh address the effect needs, to load before build
export function assetsOf(root, timeline) {
	const textures = new Set(), meshes = new Set()
	const walk = (n) => {
		reelOf(n)?.pictures.forEach((p) => textures.add(p))
		if (n.class === "ParticleEmitter") textures.add(clean(n.props, ParticleDefaults).Texture)
		if (n.class === "Beam" || n.class === "Trail") textures.add(tidy(n).Texture)
		if (isPart(n)) { decalsOf(n).forEach((d) => textures.add(picOf(d))); textures.add(skinOf(n)); meshes.add(meshUrl(n)) }
		n.children.forEach(walk)
	}
	walk(root)
	root.niagara?.emitters.forEach((e) => textures.add(e.look.texture))
	for (const n of timeline?.extra ?? []) if (!n.parent) walk(n)
	for (const mine of timeline?.tracks.values() ?? []) for (const [k, list] of Object.entries(mine)) for (const [, v] of list) if (typeof v === "string" && /^rbx|asset|\.(obj|skin|png)$/i.test(v)) (k === "MeshId" ? meshes : textures).add(v)
	return { textures: [...textures].filter(Boolean), meshes: [...meshes].filter(Boolean) }
}
// Forge's Mesh (legacy): a Model holding a Start and an End part
const tweenOf = (n) => { const start = n.children.find((c) => c.name === "Start" && isPart(c)), end = n.children.find((c) => c.name === "End" && isPart(c)); return start && end ? { start, end } : null }

// ---------------------------------------------------------------- the world at any moment
// Without a script nothing changes. With one, script.js gives a track per property: [[time, value], ...]
const Names = { size: "Size", Color3uint8: "Color", shape: "Shape", TextureContent: "Texture" }
// one spelling for each property, whichever file it came from
export function tidy(node) {
	if (node.class === "ParticleEmitter") return { ...ParticleDefaults, ...clean(node.props, ParticleDefaults) }
	if (node.class === "Beam") return clean(node.props, BeamDefaults)
	if (node.class === "Trail") return clean(node.props, TrailDefaults)
	const out = {}
	for (const [k, v] of Object.entries(node.props)) if (v !== null && v !== undefined && !(k === "TextureContent" && !v)) out[Names[k] ?? k] = typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? hex(v) : v
	if (isPart(node) || node.class === "Attachment") { out.CFrame = frameOf(node); delete out.Position; delete out.Orientation }
	return out
}
// A Forge Bezier: an Attachment with "Points" (1 and 2, each with a handle) and a Part that flies from 1 to 2. Worked out from the owner's files, not measured.
// shortcut: even speed, no mirroring and no random turning, read Easing_Curve and Mirror* once an effect needs them
const isBezier = (n) => n.class === "Attachment" && n.attributes?.Duration !== undefined && n.children.some((c) => c.name === "Points") && n.children.some(isPart)
function flightsOf(bezier, world, rng) {
	const points = bezier.children.find((c) => c.name === "Points"), part = bezier.children.find(isPart), [one, two] = ["1", "2"].map((name) => points.children.find((c) => c.name === name))
	if (!one || !two) return []
	const spot = (n) => world.frame(n, 0).position, home = world.frame(bezier, 0), path = [one, one.children[0] ?? one, two.children[0] ?? two, two].map((n) => sub(spot(n), home.position))
	const a = bezier.attributes, wait = drawn(a.EmitDelay, rng, 0), run = drawn(a.EmitDuration, rng, 0), starts = run > 0 && a.Rate ? steady(wait, wait + run, a.Rate) : []
	for (let i = 0; i < Math.round(a.EmitCount ?? (run > 0 ? 0 : 1)); i++) starts.push(wait)
	const wide = [].concat(a.SpreadAngle ?? [0, 0]).map((x) => Number(x) * Math.PI / 180)
	return starts.slice(0, 60).map((from) => {
		const lx = (rng() * 2 - 1) * wide[0] / 2, ly = (rng() * 2 - 1) * (wide[1] ?? 0) / 2, way = path.map((p) => lean(lean(p, 1, 0, lx), 1, 2, ly))
		const refs = new Map(), copy = (n, parent) => { const c = { ...n, props: { ...n.props }, parent, ref: {} }; refs.set(n.ref, c); c.children = n.children.map((x) => copy(x, c)); return c }
		const mine = copy(part, bezier), aim = (n) => { for (const k of ["Attachment0", "Attachment1"]) if (n.props[k]) n.props[k] = refs.get(n.props[k].ref) ?? n.props[k]; n.children.forEach(aim) }
		aim(mine)
		const till = from + Math.max(drawn(a.Duration, rng, 1), 1e-3)
		return { part: mine, from, till, at: (t) => { const k = Math.min(Math.max((t - from) / (till - from), 0), 1), j = 1 - k, w = [j ** 3, 3 * j * j * k, 3 * j * k * k, k ** 3]; return { position: add(home.position, way.reduce((s, p, i) => add(s, mul(p, w[i])), [0, 0, 0])), rotation: home.rotation } } }
	})
}
function worldOf(timeline, base) {
	const flights = new Map()
	const tracks = timeline?.tracks ?? new Map(), tidied = new Map()
	const at = (track, t) => { let lo = 0, hi = track.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (track[mid][0] <= t + 1e-6) lo = mid + 1; else hi = mid } return lo - 1 }
	const still = (n) => tidied.get(n) ?? tidied.set(n, tidy(n)).get(n)
	const cache = new Map()
	const props = (n, t) => {
		const mine = tracks.get(n)
		if (!mine) return still(n)
		let kept = cache.get(n)
		if (kept?.t === t) return kept.value // asked many times per moment
		if (!kept) cache.set(n, kept = { keys: Object.keys(mine).filter((k) => k !== "Parent" && k[0] !== "@") })
		const spots = kept.keys.map((k) => at(mine[k], t)), stamp = spots.join()
		if (kept.stamp !== stamp) {
			kept.value = { ...still(n) }
			kept.keys.forEach((k, i) => { if (spots[i] >= 0) kept.value[k] = mine[k][spots[i]][1] })
			kept.stamp = stamp
		}
		kept.t = t
		return kept.value
	}
	const parent = (n, t) => { const track = tracks.get(n)?.Parent, i = track ? at(track, t) : -1; return i >= 0 ? track[i][1] : n.madeByScript ? null : n.parent }
	const flying = (n) => { if (flights.size) for (; n; n = n.parent) if (flights.has(n)) return flights.get(n); return null }
	const alive = (n, t) => { const f = flying(n); if (f && (t < f.from - 1e-6 || t > f.till + 1e-6)) return false; while (n && !n.world && !(base.root.game && n.class === "Workspace")) { if (n === base.root && base.root.game) return false; if (n === base.root) return !tracks.get(n)?.Parent || !!parent(n, t); n = parent(n, t) } return !!n }
	const frame = (n, t) => {
		if (flights.has(n)) return flights.get(n).at(t)
		if (isPart(n)) return props(n, t).CFrame ?? Identity
		const up = n === base.root ? base.host : parent(n, t), outer = up && !up.world ? (up === base.host ? base.frame : frame(up, t)) : Identity
		return n.class === "Attachment" ? join(outer, props(n, t).CFrame ?? Identity) : outer
	}
	const attributes = (n, t) => { const mine = tracks.get(n), out = { ...n.attributes }; if (mine) for (const k in mine) if (k[0] === "@") { const i = at(mine[k], t); if (i >= 0) out[k.slice(1)] = mine[k][i][1] } return out }
	// a copy of a part as it is right now, for solids.js
	const view = (n, t) => ({ class: n.class, name: n.name, props: props(n, t), children: n.children.map((c) => ({ class: c.class, name: c.name, props: props(c, t), children: c.children, parent: c.parent })) })
	return { flights, flying, props, parent, alive, frame, attributes, view, moves: (n) => tracks.has(n), track: (n, key) => tracks.get(n)?.[key], scripted: !!timeline }
}

// ---------------------------------------------------------------- building the effect
export function build(root, { seed = 1, only, skip, meshes, timeline } = {}) {
	if (root.niagara) return buildNiagara(root, { seed, only, skip })
	const layers = [], notShown = {}, sizes = [], miss = (what) => (notShown[what] = (notShown[what] || 0) + 1)
	// a root attachment or emitter still needs the part it sits in
	let host = null
	for (let up = root.parent; up && !host; up = up.parent) if (isPart(up)) host = up
	const world = worldOf(timeline, { root, host, frame: host ? frameOf(host) : Identity })
	const byRef = new Map(), gather = (n) => { byRef.set(n.ref, n); n.children.forEach(gather) }
	gather(root)

	// when each node plays. No script: Forge emits everything at 0. With a script, only what it asks for.
	const plays = new Map(), play = (n, entry) => { (plays.get(n) ?? plays.set(n, []).get(n)).push(entry); if (entry.forge) n.children.forEach((c) => play(c, entry)) }
	if (timeline) for (const e of timeline.emits) play(e.node, e)
	else play(root, { t: 0, forge: true })

	let index = 0, ground = null
	const picks = (words, path) => words?.some((w) => (w.endsWith("#1") ? path.endsWith(w.slice(0, -2)) : path.includes(w)))
	const visit = (node, trail, twin = 1) => {
		const path = (trail ? `${trail}.${node.name}` : node.name) + (twin > 1 ? `#${twin}` : ""), setup = { node, path, world, plays: plays.get(node) ?? [], rng: random(hash(path) ^ (index * 7919) ^ (seed * 104729)), order: index, end: timeline?.end ?? 0, clears: timeline?.clears.get(node) ?? [] }
		// a game's own ground would cover the stage: leave it out and put the stage's floor at its height
		if (root.game && isPart(node) && !world.moves(node)) { const { Size } = tidy(node), at = world.frame(node, 0); if (Size && Math.min(Size[0], Size[2]) >= 100 && world.alive(node, 0)) { ground = Math.max(ground ?? -1e9, at.position[1] + Size[1] / 2); index++; node.children.forEach((c) => visit(c, path)); return } }
		if (isPart(node) && !(node.parent && tweenOf(node.parent)) && world.alive(node, 0)) sizes.push({ frame: world.frame(node, 0), size: sizeOf(world.view(node, 0)) })
		const flight = world.flying(node)
		if (flight) setup.end = flight.till
		if (!timeline && isBezier(node)) { // its Part is only a pattern: draw one copy for each flight
			index++
			flightsOf(node, world, setup.rng).forEach((f, i) => { world.flights.set(f.part, f); play(f.part, { t: f.from, forge: true }); gather(f.part); visit(f.part, path, i + 1) })
			return
		}
		if ((!only || picks(only, path)) && !picks(skip, path)) {
			if (node.class === "ParticleEmitter") layers.push(particleLayer(setup))
			else if (node.class === "Beam") { const l = beamLayer(setup, byRef); l ? layers.push(l) : miss("Beam without two attachments") }
			else if (node.class === "Trail") { if (timeline || flight) { const l = trailLayer(setup, byRef); l ? layers.push(l) : miss("Trail without two attachments") } else miss("Trail (needs a script that moves its part)") }
			else if (/Light$/.test(node.class)) miss(node.class)
			else if (/^(Shirt|Pants|CharacterMesh|SurfaceAppearance|BlockMesh|ParticleEmitter2D|Highlight)$/.test(node.class)) miss(node.class)
			else if ("EmitCount" in node.attributes && !tweenOf(node)) miss(`${node.class} with EmitCount (a Forge effect this viewer does not play)`)
			else if (/Script$/.test(node.class) && !timeline) miss(`${node.class} "${path}" (play it with --script ${node.name})`)
			const pair = tweenOf(node), part = pair?.start ?? (isPart(node) && !(node.parent && tweenOf(node.parent) && /^(Start|End)$/.test(node.name)) ? node : null)
			const seen = (n) => (n.props.Transparency ?? 0) < 1 || world.track(n, "Transparency")?.some(([, v]) => v < 1)
			if (part && (pair || seen(node) || decalsOf(node).some(seen))) {
				const shape = shapeOf(part.madeByScript ? world.view(part, 1e9) : part, meshes)
				if (typeof shape === "string") miss(shape)
				else { if (shape.rough) miss("wedge (drawn as a block)"); layers.push(solidLayer(setup, shape, part, pair)) }
			}
		}
		index++
		node.children.forEach((child, i) => visit(child, path, node.children.slice(0, i + 1).filter((c) => c.name === child.name).length))
	}
	visit(root, "")
	for (const n of timeline?.extra ?? []) if (!n.parent) visit(n, "")
	// a script often waits a while at the end before it cleans up: stop at the last thing that changes, unless something keeps going
	let busy = timeline?.end ?? 0
	if (timeline && !layers.some((l) => l.loops)) { busy = 0; for (const mine of timeline.tracks.values()) for (const list of Object.values(mine)) busy = Math.max(busy, list.at(-1)[0]) }
	const length = Math.max(0.1, busy, ...layers.map((l) => (l.loops ? 2 : l.end)))
	// a script's own camera and its ColorCorrection effects
	const extras = timeline?.extra ?? [], eye = extras.find((n) => n.class === "Camera" && world.track(n, "CameraType")?.some(([, v]) => v === "Scriptable") && world.track(n, "CFrame"))
	const grades = extras.filter((n) => n.class === "ColorCorrectionEffect")
	for (const n of extras) if (/^(BloomEffect|ImageLabel)$/.test(n.class)) miss(n.class)
	const blurs = extras.filter((n) => n.class === "BlurEffect")
	const screen = (t) => {
		const g = { contrast: 0, saturation: 0, brightness: 0, tint: [1, 1, 1], blur: 0 }
		for (const n of blurs) { const p = world.props(n, t); if (p.Enabled !== false && world.parent(n, t)?.class === "Lighting") g.blur = Math.max(g.blur, (p.Size ?? 24) / 1080) } // Size as pixels of a 1080 high screen: a guess, not measured
		for (const n of grades) {
			const p = world.props(n, t), up = world.parent(n, t)
			if (p.Enabled === false || up?.class !== "Lighting") continue
			g.contrast += p.Contrast ?? 0; g.saturation += p.Saturation ?? 0; // measured: several effects add up
			 g.brightness += p.Brightness ?? 0; g.tint = g.tint.map((v, i) => v * (p.TintColor ?? [1, 1, 1])[i])
		}
		return g
	}
	const eyeAt = eye && ((t) => { const { CFrame, FieldOfView } = world.props(eye, t); return CFrame && { frame: CFrame, fov: FieldOfView ?? 70 } })
	return { layers, notShown, length, screen, eyeAt, ground, parts: sizes, loops: layers.some((l) => l.loops) }
}
// an Unreal effect: every emitter is one layer, its particles come from the Rust in niagara/
function buildNiagara(root, { seed, only, skip }) {
	const play = openNiagara(root.niagara, { seed }), has = (words, path) => words?.some((w) => path.includes(w)), notShown = {}
	const layers = root.niagara.emitters.map((e, i) => {
		const [from, till] = play.spans[i], loops = play.loops && till > play.length - 0.1
		return { kind: "unreal", node: { name: e.name }, path: `${root.name}.${e.name}`, texture: e.look.texture, rows: (time, cam) => play.rows(i, time, cam), delay: Math.max(from, 0), duration: 0, end: Math.max(till, 0), loops, order: i, drawn: e.look.drawn !== false }
	}).filter((l) => l.drawn && (!only || has(only, l.path)) && !has(skip, l.path))
	for (const n of play.notes) notShown[n] = 1
	return { layers, notShown, length: play.loops ? 5 : play.length, screen: () => ({ contrast: 0, saturation: 0, brightness: 0, tint: [1, 1, 1], blur: 0 }), eyeAt: null, ground: root.niagara.ground ?? null, parts: [], loops: play.loops }
}
// the stretches of time when something is switched on by its Enabled property
function lit(world, node, end) {
	const out = []
	if (!world.track(node, "Enabled") && !world.props(node, 0).Enabled) return out
	let from = null
	for (let t = 0; t <= end + 1e-6; t += 1 / 60) { const on = world.props(node, t).Enabled && world.alive(node, t); if (on && from === null) from = t; if (!on && from !== null) { out.push([from, t]); from = null } }
	if (from !== null) out.push([from, end])
	return out
}

function solidLayer({ node, path, world, plays, rng, order }, shape, part, pair) {
	const runs = pair ? plays.map(({ t }) => { const a = world.attributes(node, t); return { delay: t + drawn(a.EmitDelay, rng, 0), duration: drawn(a.Duration, rng, 1), a } }) : null
	const first = runs?.[0]?.delay ?? 0
	return { kind: "solid", node, path, world, shape, part, pair, runs, delay: first, duration: runs?.[0]?.duration ?? 0, loops: false, order, end: runs ? Math.max(0, ...runs.map((r) => r.delay + r.duration)) : 0, p: { ZOffset: 0 } }
}
function solidAt(layer, time) {
	const { shape, part, pair, world, runs } = layer, out = [], face = (d) => (typeof d.props.Face === "string" ? Normals.indexOf(d.props.Face) : d.props.Face ?? 5)
	if (!world.alive(part, time)) return out
	const now = world.view(part, time), decals = decalsOf(now), tint = (d) => { const c = d.props.Color3 ?? [1, 1, 1]; return typeof c === "string" ? hex(c) : c }
	// a part that has not moved keeps the triangles of the last frame
	let slot = 0
	const mold = (pose, decal) => {
		const key = JSON.stringify([pose, decal]), at = slot++, old = (layer.molds ??= [])[at]
		return old?.key === key ? old.data : (layer.molds[at] = { key, data: triangles(shape.skin ? bend(shape, pose.moment ?? 0) : shape, pose, decal) }).data
	}
	const push = (kind, texture, data, pose, casts) => data.length && out.push({ kind, texture, data, origin: pose.frame.position, casts })
	// Measured: up to half see through a part still throws a full shadow, at 0.8 none
	const skin = (pose) => pose.alpha > 0 && push(pose.alpha < 1 ? "ghost" : "mesh", skinOf(now) || "clear", mold(pose), pose, pose.alpha >= 0.5 && now.props.CastShadow !== false)
	if (!pair) {
		const pose = poseOf(now, world.frame(part, time))
		if (shape.skin) pose.moment = world.attributes(part, time).Moment ?? 0
		skin(pose)
		for (const d of decals) { const alpha = 1 - (d.props.Transparency ?? 0); if (alpha > 0) push("ghost", picOf(d, time), mold(pose, { alpha, color: tint(d), face: face(d), tiles: tilesOf(d, pose.size), move: d.props.UVOffset, zoom: d.props.UVScale, oneSided: now.props.DoubleSided === false }), pose) }
		return out
	}
	const last = world.view(pair.end, time), from = poseOf(now, world.frame(part, time)), to = poseOf(last, world.frame(pair.end, time)), ends = decalsOf(last)
	for (const { delay, duration, a } of runs) {
		const t = (time - delay) / duration
		if (t < 0 || t >= 1) continue
		const pose = mixPose(from, to, ease(a.Part_TweenParams, t), ease(a.Mesh_TweenParams, t)), k = ease(a.Decal_TweenParams, t)
		skin(pose)
		// a tweened mesh is a see through part wearing a picture that goes from solid to gone
		if (k < 1) decals.forEach((d, i) => push("ghost", picOf(d, time), mold(pose, { alpha: 1 - k, color: tint(d).map((c, j) => lerp(c, tint(ends[i] ?? d)[j], k)), face: face(d) }), pose))
	}
	return out
}

const Planes = { 0: [1, 2], 1: [2, 0], 2: [1, 0] } // which axes SpreadAngle X and Y lean toward, per emission axis
const cells = { None: [1, 1], Grid2x2: [2, 2], Grid4x4: [4, 4], Grid8x8: [8, 8] }

function particleLayer({ node, path, world, plays, rng, order, end, clears }) {
	const p = world.props(node, 0), births = [], hostOf = (t) => { const h = world.parent(node, t); return h && !h.world && isPart(h) ? h : null }
	let loops = false, delay = null, duration = 0
	for (const { t, forge, count } of plays) {
		if (!forge) { for (let i = 0; i < Math.round(count); i++) births.push(t); delay ??= t; continue }
		const a = world.attributes(node, t), q = world.props(node, t), wait = drawn(a.EmitDelay, rng, 0), run = drawn(a.EmitDuration, rng, 0), speed = Math.max(q.TimeScale, 1e-6)
		delay ??= t + wait; duration = run
		const counted = a.EmitCount !== undefined || a.EmitDuration !== undefined
		// Switched on: it runs all the time and is already full at time 0, like Forge's preview. With Emit attributes that only counts when the file itself says Enabled (every .rbxm does): then it runs and bursts, as in Studio.
		if (!world.scripted && !world.flying(node) && q.Enabled && (!counted || node.props?.Enabled === true)) { loops = true; births.push(...steady(-q.Lifetime[1] / speed, 30, q.Rate * speed)) }
		if (!counted && q.Enabled && !world.flying(node)) continue
		// EmitDuration 0 is one burst. Above 0 the emitter runs at Rate for that long.
		if (run > 0 && !loops) births.push(...steady(t + wait, t + wait + run, q.Rate * speed))
		for (let i = 0; i < Math.round(a.EmitCount ?? (run > 0 ? 0 : 1)); i++) births.push(t + wait)
	}
	if (world.scripted) for (const [from, to] of lit(world, node, end)) { delay ??= from; for (let t = from; t < to && births.length < 20000;) { births.push(t); const q = world.props(node, t); t += 1 / Math.max(q.Rate * q.TimeScale, 0.01) } }
	const grid = p.FlipbookLayout === "Custom" ? [p.FlipbookSizeX, p.FlipbookSizeY] : cells[p.FlipbookLayout] ?? [1, 1], total = grid[0] * grid[1]
	const particles = births.filter((t) => t < 0 || world.alive(node, t)).map((birth) => {
		const q = world.props(node, birth), between = ([lo, hi]) => lerp(lo, hi, rng()), host = hostOf(birth), frame = world.frame(node, birth), size = host ? sizeOf(world.view(host, birth)) : null
		const axis = Directions[q.EmissionDirection] ?? Directions.Top, main = axis.findIndex((v) => v !== 0), [leanX, leanY] = Planes[main]
		let at = [0, 0, 0], dir = [...axis]
		if (size) ({ at, dir } = spawn(q, size, axis, main, rng))
		const lx = (rng() * 2 - 1) * q.SpreadAngle[0] * Math.PI / 180, ly = (rng() * 2 - 1) * q.SpreadAngle[1] * Math.PI / 180
		dir = lean(lean(dir, main, leanY, ly), main, leanX, lx)
		let v = mul(turn(frame.rotation, dir), between(q.Speed))
		if (q.VelocityInheritance && world.scripted) v = add(v, mul(sub(frame.position, world.frame(node, birth - 1 / 60).position), 60 * q.VelocityInheritance))
		return {
			birth, life: between(q.Lifetime), at: add(frame.position, turn(frame.rotation, at)), v, frame,
			rot: between(q.Rotation), spin: between(q.RotSpeed), size: rng() * 2 - 1, fade: rng() * 2 - 1, squash: rng() * 2 - 1,
			fps: between(q.FlipbookFramerate), first: q.FlipbookMode === "Random" || q.FlipbookStartRandom ? Math.floor(rng() * total) : 0,
		}
	})
	const speed = Math.max(p.TimeScale, 1e-6), last = particles.reduce((m, q) => Math.max(m, q.birth), 0)
	let from = 1e9, till = -1e9 // nothing to draw outside of these
	for (const q of particles) { from = Math.min(from, q.birth); till = Math.max(till, q.birth + q.life / speed + 1e-6) }
	return { kind: "particle", node, path, world, p, particles, from, till, grid, total, speed, loops, order, clears, delay: delay ?? 0, duration, end: particles.length ? last + p.Lifetime[1] / speed : 0, texture: p.Texture }
}

function steady(from, to, rate) {
	if (rate <= 0) return []
	const out = []
	for (let t = from; t < to && out.length < 20000; t += 1 / rate) out.push(t)
	return out
}
function lean(v, main, side, angle) {
	if (!angle) return v
	const out = [...v], c = Math.cos(angle), s = Math.sin(angle)
	out[main] = v[main] * c - v[side] * s
	out[side] = v[side] * c + v[main] * s
	return out
}

function spawn(p, size, axis, main, rng) {
	const half = mul(size, 0.5), r = () => rng() * 2 - 1, surface = p.ShapeStyle === "Surface"
	let at, dir = [...axis]
	if (p.Shape === "Sphere") {
		const z = r(), a = rng() * Math.PI * 2, q = Math.sqrt(1 - z * z)
		const k = surface ? 1 : rng()
		const n = [q * Math.cos(a), z, q * Math.sin(a)]
		if (p.ShapePartial < 1) n[main] = (axis[main] || 1) * Math.abs(n[main])
		at = n.map((v, i) => v * half[i] * k)
		dir = unit(at, n)
	} else if (p.Shape === "Cylinder" || p.Shape === "Disc") {
		const [i, j] = [0, 1, 2].filter((x) => x !== main), a = rng() * Math.PI * 2
		const edge = p.Shape === "Cylinder" && surface
		const k = edge ? 1 : lerp(1 - Math.min(p.ShapePartial, 1), 1, Math.sqrt(rng()))
		at = [0, 0, 0]
		at[i] = Math.cos(a) * k * half[i]
		at[j] = Math.sin(a) * k * half[j]
		at[main] = p.Shape === "Disc" && surface ? axis[main] * half[main] : r() * half[main]
		if (p.Shape === "Cylinder") dir = unit(at, axis)
	} else {
		at = [r() * half[0], r() * half[1], r() * half[2]]
		if (surface) at[main] = axis[main] * half[main]
	}
	if (p.ShapeInOut === "Inward" || (p.ShapeInOut === "InAndOut" && rng() < 0.5)) dir = mul(dir, -1)
	return { at, dir }
}

// the two attachments, which a script may swap
const ends = (node, world, byRef) => { const point = (v) => (v && typeof v === "object" ? byRef.get(v.ref) ?? v : null); return (t) => { const p = world.props(node, t); return [point(p.Attachment0), point(p.Attachment1)] } }
function beamLayer({ node, path, world, plays, rng, order, end }, byRef) {
	const points = ends(node, world, byRef), p = world.props(node, 0)
	if (points(world.scripted ? 1e9 : 0).some((x) => !x)) return null
	// [from, to] while it shows; with a duration of 0 it stays, like one switched on
	const spans = plays.filter((x) => x.forge).flatMap(({ t }) => { const a = world.attributes(node, t), wait = t + drawn(a.EmitDelay, rng, 0), run = drawn(a.EmitDuration, rng, 0); return a.EmitDelay === undefined && a.EmitDuration === undefined ? [] : [[wait, run > 0 ? wait + run : 1e9]] })
	const loops = !world.scripted && p.Enabled && !spans.length
	if (loops) spans.push([0, 1e9])
	if (world.scripted) spans.push(...lit(world, node, end).map(([a, b]) => [a, b >= end - 1e-6 ? 1e9 : b]))
	return { kind: "beam", node, path, world, points, p, spans, delay: spans[0]?.[0] ?? 0, duration: Math.min((spans[0]?.[1] ?? 0) - (spans[0]?.[0] ?? 0), 1e6), loops, order, end: Math.max(0, ...spans.map(([a, b]) => (b > 1e8 ? a + 0.1 : b))), texture: p.Texture }
}
const TrailDefaults = { Brightness: 1, Color: [[0, [1, 1, 1]], [1, [1, 1, 1]]], Enabled: true, FaceCamera: false, Lifetime: 2, LightEmission: 0, LightInfluence: 0, Texture: "", TextureLength: 1, TextureMode: "Stretch", Transparency: [[0, 0.5, 0], [1, 0.5, 0]], WidthScale: [[0, 1, 0], [1, 1, 0]] }
function trailLayer({ node, path, world, order, end }, byRef) {
	const points = ends(node, world, byRef), p = world.props(node, 0)
	if (points(1e9).some((x) => !x)) return null
	const spans = lit(world, node, end), life = Number([].concat(p.Lifetime)[0])
	return { kind: "trail", node, path, world, points, p: { ...p, ZOffset: 0 }, spans, life, delay: spans[0]?.[0] ?? 0, duration: 0, loops: false, order, end: Math.max(0, ...spans.map((s) => s[1])) + life, texture: p.Texture }
}
// the path both attachments drew over the last Lifetime seconds. Not measured in Studio (see README).
function trailAt(layer, time, cam) {
	const { world, points, spans, life } = layer, p = world.props(layer.node, time), out = []
	for (const [from, to] of spans) {
		const lo = Math.max(from, time - life), hi = Math.min(to, time)
		if (hi - lo < 1e-4) continue
		const steps = Math.max(1, Math.ceil((hi - lo) * 60)), rows = [], mids = [], halves = []
		let far = 0, last = null
		for (let i = 0; i <= steps; i++) {
			const t = hi - (hi - lo) * i / steps, age = Math.min((time - t) / life, 1), [a, b] = points(t).map((x) => world.frame(x, t).position), mid = mul(add(a, b), 0.5), half = mul(sub(b, a), numberAt(p.WidthScale, age) / 2)
			mids.push(mid), halves.push(half)
			if (last) far += len(sub(mid, last))
			last = mid
			const col = colorAt(p.Color, age).map((x) => linear(x) * p.Brightness), alpha = 1 - Math.min(Math.max(numberAt(p.Transparency, age), 0), 1), v = p.TextureMode === "Stretch" ? age : far / Math.max(p.TextureLength, 1e-3)
			rows.push([-1, 1].map((s) => [0, 0, 0, 0, (s + 1) / 2, v, ...col, alpha, p.LightEmission, p.LightInfluence]))
		}
		let across = null
		rows.forEach((row, i) => {
			if (p.FaceCamera) { // the docs: "always faces the CurrentCamera, regardless of its orientation". Only how far apart the attachments are counts
				const way = sub(mids[Math.max(i - 1, 0)], mids[Math.min(i + 1, steps)]), side = cross(way, sub(cam.eye, mids[i]))
				if (len(side) > 1e-6) across = unit(side)
				if (across) halves[i] = mul(across, len(halves[i]))
			}
			row.forEach((corner, e) => add(mids[i], mul(halves[i], e ? 1 : -1)).forEach((x, c) => corner[c] = x))
		})
		if (far > 0.01) for (let i = 0; i < steps; i++) out.push(...rows[i][0], ...rows[i][1], ...rows[i + 1][0], ...rows[i + 1][0], ...rows[i][1], ...rows[i + 1][1])
	}
	return out.length ? new Float32Array(out) : null
}

// ---------------------------------------------------------------- one moment
// cam: { eye, right, up, back }   back points from the scene to the camera
export function drawAt(effect, time, cam) {
	const draws = []
	for (const layer of effect.layers) {
		if (layer.kind === "solid") {
			for (const s of solidAt(layer, time)) draws.push({ ...s, depth: dot(sub(s.origin, cam.eye), cam.back), order: layer.order, layer })
			continue
		}
		if (layer.kind === "unreal") {
			const data = layer.rows(time, cam)
			if (data.length) draws.push({ kind: "particle", texture: layer.texture || "white", data, depth: dot(sub([0, 0, 0], cam.eye), cam.back), order: layer.order, layer })
			continue
		}
		if (time < layer.from || time >= layer.till || !layer.world.alive(layer.node, time)) continue
		const data = (layer.kind === "beam" ? beamAt : layer.kind === "trail" ? trailAt : particlesAt)(layer, time, cam)
		if (!data) continue
		// Measured: whole emitters are sorted by where they sit plus ZOffset. At the same spot, the one whose
		// particles reach least far toward the camera (size included) lands on top.
		let reach = -1e9
		if (layer.kind === "particle") { const [ex, ey, ez] = cam.eye, [bx, by, bz] = cam.back; for (let j = 0; j < data.length; j += particleFloats) reach = Math.max(reach, (data[j] - ex) * bx + (data[j + 1] - ey) * by + (data[j + 2] - ez) * bz + data[j + 7] * 1.05) }
		const { world, node, points } = layer, [a, b] = points ? points(time).map((x) => world.frame(x, time).position) : [], origin = points ? mul(add(a, b), 0.5) : world.frame(node, time).position
		draws.push({ kind: layer.kind === "trail" ? "beam" : layer.kind, texture: (layer.kind === "beam" && reelOf(node) ? picOf(node, time - layer.delay) : layer.texture) || "white", data, depth: dot(sub(origin, cam.eye), cam.back) + (world.props(node, time).ZOffset ?? 0), reach, order: layer.order, layer })
	}
	return draws.sort((a, b) => (Math.abs(a.depth - b.depth) > 1e-4 ? a.depth - b.depth : (b.reach ?? 0) - (a.reach ?? 0) || b.order - a.order))
}

// The two loops below run for every particle and every piece of a beam, 60 times a second: they write straight into one
// shared list and make no small arrays. That is four times faster than the readable way.
let sheet = new Float32Array(1 << 16)
const room = (floats) => { if (sheet.length < floats) sheet = new Float32Array(floats * 2) }

export const particleFloats = 24
function particlesAt(layer, time, cam) {
	const { grid, total, world, node, clears, particles, speed } = layer, p = world.props(node, time), follow = p.LockedToPart && world.scripted ? world.frame(node, time) : null
	const k = Math.LN2 * p.Drag, [ax, ay, az] = p.Acceleration, { Size, Transparency, Squash, Color, Orientation, FlipbookMode: mode } = p
	const worldUp = Orientation === "FacingCameraWorldUp", along = Orientation === "VelocityParallel", across = Orientation === "VelocityPerpendicular"
	const [rx, ry, rz] = worldUp ? unit(cross([0, 1, 0], cam.back), cam.right) : cam.right, [ux, uy, uz] = worldUp ? [0, 1, 0] : cam.up
	const pick = (q, i) => {
		if (mode === "Random") return q.first
		if (mode === "OneShot") return Math.min(i, total - 1)
		if (mode === "PingPong") { const m = (i + q.first) % Math.max(2 * total - 2, 1); return m < total ? m : 2 * total - 2 - m }
		return (i + q.first) % total
	}
	room(particles.length * particleFloats)
	let o = 0
	for (let i = 0; i < particles.length; i++) {
		const q = particles[i], age = (time - q.birth) * speed
		if (age < 0 || age >= q.life || (clears.length && clears.some((c) => c > q.birth && c <= time))) continue
		const t = age / q.life
		const half = numberAt(Size, t, q.size), alpha = 1 - Math.min(Math.max(numberAt(Transparency, t, q.fade), 0), 1)
		if (half <= 0 || alpha <= 0) continue
		const [vx, vy, vz] = q.v
		let px = q.at[0], py = q.at[1], pz = q.at[2], sx, sy, sz
		if (k > 0) {
			const lx = ax / k, ly = ay / k, lz = az / k, m = Math.exp(-k * age), g = (1 - m) / k
			px += lx * age + (vx - lx) * g; py += ly * age + (vy - ly) * g; pz += lz * age + (vz - lz) * g
			sx = lx + (vx - lx) * m; sy = ly + (vy - ly) * m; sz = lz + (vz - lz) * m
		} else {
			const g = age * age / 2
			px += vx * age + ax * g; py += vy * age + ay * g; pz += vz * age + az * g
			sx = vx + ax * age; sy = vy + ay * age; sz = vz + az * age
		}
		if (follow) {
			// locked particles ride along with their part
			const { rotation: a, position: from } = q.frame, b = follow.rotation, x = px - from[0], y = py - from[1], z = pz - from[2]
			const lx = a[0] * x + a[3] * y + a[6] * z, ly = a[1] * x + a[4] * y + a[7] * z, lz = a[2] * x + a[5] * y + a[8] * z
			const mx = a[0] * sx + a[3] * sy + a[6] * sz, my = a[1] * sx + a[4] * sy + a[7] * sz, mz = a[2] * sx + a[5] * sy + a[8] * sz
			px = follow.position[0] + b[0] * lx + b[1] * ly + b[2] * lz; py = follow.position[1] + b[3] * lx + b[4] * ly + b[5] * lz; pz = follow.position[2] + b[6] * lx + b[7] * ly + b[8] * lz
			sx = b[0] * mx + b[1] * my + b[2] * mz; sy = b[3] * mx + b[4] * my + b[5] * mz; sz = b[6] * mx + b[7] * my + b[8] * mz
		}
		let ix = rx, iy = ry, iz = rz, jx = ux, jy = uy, jz = uz // the picture's right and up
		if (along || across) {
			const vel = [sx, sy, sz]
			if (len(vel) < 1e-6) continue // Roblox draws nothing without speed
			const v = unit(vel), side = along ? v : Math.abs(v[1]) > 0.999 ? [1, 0, 0] : unit(cross(v, [0, 1, 0]))
			;[ix, iy, iz] = side; [jx, jy, jz] = along ? unit(cross(v, cam.back), cam.up) : unit(cross(side, v)) // along: mirrored, as Roblox does
		}
		const s = numberAt(Squash, t, q.squash), w = s >= 0 ? half / (1 + s) : half * (1 - s), h = s >= 0 ? half * (1 + s) : half / (1 - s)
		const angle = (q.rot + q.spin * (q.life - age)) * Math.PI / 180 // yes: time left, measured
		const c = Math.cos(angle), n = Math.sin(angle)
		let f0 = 0, f1 = 0, mix = 0
		if (total > 1) {
			const phase = mode === "OneShot" ? t * total : age * q.fps
			f0 = pick(q, Math.floor(phase)); f1 = pick(q, Math.floor(phase) + 1)
			mix = p.FlipbookBlendFrames ? phase % 1 : 0
		}
		sheet[o] = px; sheet[o + 1] = py; sheet[o + 2] = pz; sheet[o + 3] = p.ZOffset
		sheet[o + 4] = (ix * c + jx * n) * w; sheet[o + 5] = (iy * c + jy * n) * w; sheet[o + 6] = (iz * c + jz * n) * w; sheet[o + 7] = half
		sheet[o + 8] = (jx * c - ix * n) * h; sheet[o + 9] = (jy * c - iy * n) * h; sheet[o + 10] = (jz * c - iz * n) * h; sheet[o + 11] = p.LightInfluence
		paint(Color, t, p.Brightness, o + 12); sheet[o + 15] = alpha
		sheet[o + 16] = p.LightEmission; sheet[o + 17] = f0; sheet[o + 18] = f1; sheet[o + 19] = mix; sheet[o + 20] = grid[0]; sheet[o + 21] = grid[1]; sheet[o + 22] = 0; sheet[o + 23] = 0
		o += particleFloats
	}
	return o ? sheet.slice(0, o) : null
}
// colorAt, straight into the list, as light
function paint(seq, t, bright, o) {
	let i = 1
	while (i < seq.length - 1 && seq[i][0] <= t) i++
	const a = seq[i - 1], b = seq[i], k = b[0] > a[0] ? Math.min(Math.max((t - a[0]) / (b[0] - a[0]), 0), 1) : 1
	for (let c = 0; c < 3; c++) sheet[o + c] = linear(lerp(a[1][c], b[1][c], k)) * bright
}

export const ribbonFloats = 12
function beamAt(layer, time, cam) {
	const { world } = layer, p = world.props(layer.node, time), span = layer.spans.find(([from, to]) => time >= from && time < to)
	if (!span) return null
	const [f0, f1] = layer.points(time).map((x) => world.frame(x, time))
	const a = f0.position, d = f1.position, axis0 = turn(f0.rotation, [1, 0, 0]), axis1 = turn(f1.rotation, [1, 0, 0])
	const b = add(a, mul(axis0, p.CurveSize0)), c = sub(d, mul(axis1, p.CurveSize1)), n = Math.max(1, Math.round(p.Segments))
	const at = new Float64Array((n + 1) * 3)
	let total = 0
	for (let i = 0; i <= n; i++) {
		const t = i / n, u = 1 - t, k0 = u * u * u, k1 = 3 * u * u * t, k2 = 3 * u * t * t, k3 = t * t * t
		for (let x = 0; x < 3; x++) at[i * 3 + x] = a[x] * k0 + b[x] * k1 + c[x] * k2 + d[x] * k3
		if (i) total += gap(at, i)
	}
	if (total < 1e-6) return null
	const age = time - span[0], [ex, ey, ez] = cam.eye, up0 = turn(f0.rotation, [0, 1, 0]), up1 = turn(f1.rotation, [0, 1, 0]), R = ribbonFloats, last = n * 6 * R
	room(last + (n + 1) * 2 * R)
	let far = 0 // measured: colour, width and transparency follow the length along the beam, not the curve's own 0 to 1
	for (let i = 0; i <= n; i++) {
		if (i) far += gap(at, i)
		const t = far / total, x = at[i * 3], y = at[i * 3 + 1], z = at[i * 3 + 2]
		let across
		if (p.FaceCamera) {
			const g = Math.min(i + 1, n) * 3, h = Math.max(i - 1, 0) * 3, tangent = unit([at[g] - at[h], at[g + 1] - at[h + 1], at[g + 2] - at[h + 2]], axis0)
			across = unit(cross(tangent, unit([ex - x, ey - y, ez - z])), cam.up)
		} else across = mul(unit(add(mul(up0, 1 - t), mul(up1, t))), -1)
		const w = lerp(p.Width0, p.Width1, t) / 2
		const v = (p.TextureMode === "Stretch" ? t * p.TextureLength : far / Math.max(p.TextureLength, 1e-3)) - age * p.TextureSpeed
		const alpha = 1 - Math.min(Math.max(numberAt(p.Transparency, t), 0), 1)
		for (let e = 0; e < 2; e++) { // the two edges, kept behind the finished triangles
			const o = last + (i * 2 + e) * R, s = e ? w : -w
			sheet[o] = x + across[0] * s; sheet[o + 1] = y + across[1] * s; sheet[o + 2] = z + across[2] * s; sheet[o + 3] = p.ZOffset; sheet[o + 4] = e; sheet[o + 5] = v
			paint(p.Color, t, p.Brightness, o + 6); sheet[o + 9] = alpha; sheet[o + 10] = p.LightEmission; sheet[o + 11] = p.LightInfluence
		}
	}
	for (let i = 0, o = 0; i < n; i++) for (const corner of Corners) { const from = last + (i * 2 + corner) * R; sheet.copyWithin(o, from, from + R); o += R }
	return sheet.slice(0, last)
}
const Corners = [0, 1, 2, 2, 1, 3]
const gap = (at, i) => { const x = at[i * 3] - at[i * 3 - 3], y = at[i * 3 + 1] - at[i * 3 - 2], z = at[i * 3 + 2] - at[i * 3 - 1]; return Math.sqrt(x * x + y * y + z * z) }

// ---------------------------------------------------------------- framing
export function boundsOf(effect) {
	const cam = { eye: [0, 0, 1e6], right: [1, 0, 0], up: [0, 1, 0], back: [0, 0, 1] }, lows = [[], [], []], highs = [[], [], []]
	const spot = (list, j, r) => { for (let c = 0; c < 3; c++) { lows[c].push(list[j + c] - r); highs[c].push(list[j + c] + r) } }
	for (let i = 0; i <= 12; i++) for (const { kind, data } of drawAt(effect, (effect.length * i) / 12, cam)) {
		if (kind === "mesh" || kind === "ghost") {
			// two corners, so a detailed mesh counts no more than a few particles
			const low = [1e9, 1e9, 1e9], high = [-1e9, -1e9, -1e9]
			for (let j = 0; j < data.length; j += meshFloats) for (let c = 0; c < 3; c++) { low[c] = Math.min(low[c], data[j + c]); high[c] = Math.max(high[c], data[j + c]) }
			spot(low, 0, 0); spot(high, 0, 0)
		} else if (kind === "beam") for (let j = 0; j < data.length; j += ribbonFloats) spot(data, j, 0)
		else for (let j = 0; j < data.length; j += particleFloats) if (data[j + 15] > 0.05) spot(data, j, data[j + 7] * 0.7) // most textures leave a margin
	}
	// the outer 2% are stray sparks: do not zoom out for them
	const lo = lows.map((l) => Float64Array.from(l).sort()[Math.floor(l.length * 0.02)] ?? -5), hi = highs.map((h) => Float64Array.from(h).sort()[Math.ceil(h.length * 0.98) - 1] ?? 5)
	return { lo, hi }
}
export const vec = { add, sub, mul, dot, cross, len, unit, turn, fromOrientation }
