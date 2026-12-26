// Opens an effect as a tree of nodes: .rbxl / .rbxm (read only) or Forge's .fx.json. Writes .rbxmx for Studio.
import { find, pathOf, readRbx } from "./rbx.js"
import { Enums } from "./engine.js"

const Classes = { particle: "ParticleEmitter", beam: "Beam", trail: "Trail", particle_2d: "ParticleEmitter2D" }
const Rows = new Set(["EmitCount", "EmitDelay", "EmitDuration"])

const Curves = { linear: [0, 0, 1, 1], easeIn: [0.42, 0, 1, 1], easeOut: [0, 0, 0.58, 1], easeInOut: [0.42, 0, 0.58, 1] }
function bezier([x1, y1, x2, y2], x) {
	const at = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
	let lo = 0, hi = 1
	for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (at(x1, x2, mid) < x) lo = mid; else hi = mid }
	return at(y1, y2, (lo + hi) / 2)
}
// { curve, from, to } becomes plain keypoints, so Studio gets exactly what the viewer showed
function bake(value) {
	if (!value || typeof value !== "object" || Array.isArray(value) || !("curve" in value)) return value
	const shape = Curves[value.curve]
	if (!shape) throw new Error(`curve ${JSON.stringify(value.curve)}: use linear, easeIn, easeOut, easeInOut, or write [[time, value], ...]`)
	return Array.from({ length: 13 }, (_, i) => [i / 12, value.from + (value.to - value.from) * bezier(shape, i / 12), 0])
}

const parse = (text) => JSON.parse(text.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "$1").replace(/("(?:\\.|[^"\\])*")|,(?=\s*[\]}])/g, "$1"))

function readFx(file, warn, chain = []) {
	if (chain.includes(file)) throw new Error(`imports go round in a circle: ${[...chain, file].join(" > ")}`)
	const doc = parse(Deno.readTextFileSync(file))
	if (doc.niagara === 1) { // an Unreal effect (tools/engine-to-roblox/unreal.py makes these): niagara/ plays it, as one node
		const folder = file.replace(/[^/\\]*$/, "")
		for (const { look } of doc.emitters) if (look.texture) look.texture = folder + look.texture
		return { name: doc.name, class: "Niagara", props: {}, attributes: {}, children: [], parent: null, ref: {}, niagara: doc }
	}
	if (doc.vfxforge !== 1) throw new Error(`${file}: needs "vfxforge": 1`)
	const folder = file.replace(/[^/\\]*$/, "")
	const make = (raw, parent) => {
		if (raw.import) {
			// imports are named from the project folder, so look beside the file and then upward
			let base = folder, target
			while (!(target = [`${base}${raw.import}`].find((p) => { try { return Deno.statSync(p).isFile } catch { return false } }))) {
				const up = base.replace(/[^/\\]+[/\\]$/, "")
				if (up === base) throw new Error(`${raw.import}: not found (imported by ${file})`)
				base = up
			}
			const node = /\.rbxm$/i.test(target) ? readRbx(Deno.readFileSync(target)).roots.find((r) => r.name === raw.path) : readFx(target, warn, [...chain, file]) // a piece of a Roblox file: "path" is its name
			if (!node) throw new Error(`${raw.import}: no "${raw.path}" in it`)
			if (raw.name) node.name = raw.name
			if (raw.at) node.props.CFrame = raw.at
			node.parent = parent
			return node
		}
		if (!raw.name || !(raw.effect || raw.class)) throw new Error(`${file}: every node needs a name, and an effect or a class (${JSON.stringify(raw).slice(0, 80)})`)
		const node = { name: raw.name, class: raw.effect ? Classes[raw.effect] ?? raw.effect : raw.class, props: { ...raw.props }, attributes: { ...raw.attributes }, children: [], parent, ref: {} }
		for (const [key, value] of Object.entries(raw.values ?? {})) (Rows.has(key) ? node.attributes : node.props)[key] = bake(value)
		if (raw.modifiers && Object.keys(raw.modifiers).length) warn(`${raw.name}: modifiers are not played here`)
		if (raw.effect && !Classes[raw.effect]) warn(`${raw.name}: the ${raw.effect} effect is not played here`)
		node.children = (raw.children ?? []).map((c) => make(c, node))
		return node
	}
	const root = make(doc, null)
	const walk = (n, fn) => { fn(n); n.children.forEach((c) => walk(c, fn)) }
	walk(root, (n) => {
		// your own textures and models are named from the effect's folder
		for (const key of ["Texture", "TextureID", "TextureId", "MeshId"]) if (/\.(png|tex\.json|obj|skin)$/i.test(n.props[key] ?? "") && !/^(rbx|\w:|\/)/.test(n.props[key])) n.props[key] = folder + n.props[key]
		for (const key of ["Attachment0", "Attachment1"]) if (typeof n.props[key] === "string") {
			const [first, ...rest] = n.props[key].split(".")
			let at = first === root.name ? root : null
			for (const part of rest) { const [name, nth] = part.split("#"); at = at?.children.filter((c) => c.name === name)[(nth ?? 1) - 1] }
			if (!at) throw new Error(`${n.name}.${key}: nothing at "${n.props[key]}"`)
			n.props[key] = at
		}
	})
	return root
}

// "place" on the shelf: { "path.of.a.piece": [x, y, z] } moves a piece in the viewer only, the file stays as it is
export function put({ root }, place = {}) {
	for (const [path, position] of Object.entries(place)) {
		const node = find({ roots: [root] }, `${root.name}.${path}`)
		if (!node?.props.CFrame) throw new Error(`place: nothing at "${path}" in ${root.name}`)
		node.props.CFrame = { ...node.props.CFrame, position }
	}
}
export function openEffect(file, path, warn = () => {}, read) {
	if (/\.json$/i.test(file)) return { root: readFx(file.replace(/\\/g, "/"), warn), pathOf }
	const doc = read ?? readRbx(Deno.readFileSync(file))
	if (!path && doc.roots.length !== 1) {
		const root = { name: file.replace(/^.*[/\\]/, ""), class: "Folder", props: {}, attributes: {}, children: doc.roots, parent: null, game: doc.roots.some((r) => r.class === "Workspace") }
		if (!root.game) for (const r of doc.roots) r.parent = root // several things in one .rbxm
		return { doc, root, pathOf }
	}
	if (!path) return { doc, root: doc.roots[0], pathOf }
	const root = find(doc, path)
	if (!root) throw new Error(`nothing at "${path}" in ${file}. Use --list <word> to search`)
	return { doc, root, pathOf }
}

// ---------------------------------------------------------------- .rbxmx, to drag into Studio
const escape = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
const Kinds = {
	NumberSequence: ["Size", "Transparency", "Squash", "WidthScale"], NumberRange: ["Lifetime", "Speed", "Rotation", "RotSpeed", "FlipbookFramerate"],
	Vector2: ["SpreadAngle", "UVOffset", "UVScale"], Vector3: ["Acceleration", "Position", "Orientation", "Scale", "Offset", "VertexColor", "size"], Content: ["Texture", "MeshId", "TextureID", "TextureId"],
	int: ["Segments", "FlipbookSizeX", "FlipbookSizeY"],
}
// enums on parts, by their Studio number
const PartEnums = {
	Material: { Plastic: 256, SmoothPlastic: 272, Neon: 288, Glass: 1568, ForceField: 1584 }, Shape: { Ball: 0, Block: 1, Cylinder: 2 }, shape: { Ball: 0, Block: 1, Cylinder: 2 },
	MeshType: { Head: 0, Torso: 1, Wedge: 2, Sphere: 3, Cylinder: 4, FileMesh: 5, Brick: 6 }, Face: { Right: 0, Top: 1, Back: 2, Left: 3, Bottom: 4, Front: 5 },
}
const Effects = new Set(["ParticleEmitter", "Beam", "Trail"])
function kindOf(node, key, value) {
	if (Effects.has(node.class) && key === "Color") return "ColorSequence"
	if (Enums[key] && Effects.has(node.class)) return "token"
	if (key === "Size" && !Effects.has(node.class)) return "Vector3"
	if (key === "Transparency" && !Effects.has(node.class)) return "float"
	if (key === "Lifetime" && node.class === "Trail") return "float"
	for (const [kind, names] of Object.entries(Kinds)) if (names.includes(key)) return kind
	return { boolean: "bool", number: "float", string: "string" }[typeof value]
}
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255)
const pair = (v) => (typeof v === "number" ? [v, v] : Array.isArray(v) ? v : [v.min, v.max])
const axes = (v) => ["X", "Y", "Z"].slice(0, v.length).map((a, i) => `<${a}>${v[i]}</${a}>`).join("")

// leaves out what the script made while it ran
export function toRbxmx(root, code) {
	const ids = new Map(), left = new Set()
	const id = (node) => ids.get(node) ?? (ids.set(node, `RBX${ids.size}`), ids.get(node))
	const property = (node, key, value) => {
		if (value === null || value === undefined) return ""
		if (key === "Attachment0" || key === "Attachment1") return `<Ref name="${key}">${id(value)}</Ref>`
		if (key === "TextureContent") key = "Texture"
		if (key === "CFrame") {
			const m = value.rotation ?? fromOrientation(value.orientation)
			return `<CoordinateFrame name="CFrame">${axes(value.position ?? [0, 0, 0])}${m.map((x, i) => `<R${Math.floor(i / 3)}${i % 3}>${x}</R${Math.floor(i / 3)}${i % 3}>`).join("")}</CoordinateFrame>`
		}
		if (key === "Color" && typeof value === "string" && !Effects.has(node.class)) { const [r, g, b] = hex(value).map((c) => Math.round(c * 255)); return `<Color3uint8 name="Color3uint8">${(0xff000000 + r * 65536 + g * 256 + b) >>> 0}</Color3uint8>` }
		if (PartEnums[key] && !Effects.has(node.class)) {
			const n = typeof value === "number" ? value : PartEnums[key][value]
			if (n === undefined) throw new Error(`${node.name}.${key}: "${value}" is not one of ${Object.keys(PartEnums[key]).join(", ")}`)
			return `<token name="${key === "Shape" ? "shape" : key}">${n}</token>`
		}
		if (key === "Color3" || key === "Color3uint8") {
			const c = typeof value === "string" ? hex(value) : value
			return key === "Color3" ? `<Color3 name="Color3"><R>${c[0]}</R><G>${c[1]}</G><B>${c[2]}</B></Color3>` : `<Color3uint8 name="Color3uint8">${(0xff000000 + Math.round(c[0] * 255) * 65536 + Math.round(c[1] * 255) * 256 + Math.round(c[2] * 255)) >>> 0}</Color3uint8>`
		}
		const kind = kindOf(node, key, value)
		const body = {
			NumberSequence: () => (typeof value === "number" ? [[0, value], [1, value]] : value).map(([t, v, e]) => `${t} ${v} ${e ?? 0} `).join(""), // Studio drops the whole curve without the last space
			ColorSequence: () => (typeof value === "string" ? [[0, value], [1, value]] : value).map(([t, c]) => `${t} ${(typeof c === "string" ? hex(c) : c).join(" ")} 0 `).join(""),
			NumberRange: () => pair(value).join(" "), Vector2: () => axes(value), Vector3: () => axes(value), Content: () => (value ? `<url>${escape(value)}</url>` : "<null></null>"),
			token: () => (typeof value === "number" ? value : Enums[key].indexOf(value)), bool: () => value, float: () => value, int: () => value, string: () => escape(value),
		}[kind]
		if (!body || (kind === "string" && /[\0-\x1f]/.test(value))) { left.add(`${node.class}.${key}`); return "" }
		if (kind === "token" && body() < 0) throw new Error(`${node.name}.${key}: "${value}" is not one of ${Enums[key].join(", ")}`)
		return `<${kind} name="${key === "Size" && !Effects.has(node.class) ? "size" : key}">${body()}</${kind}>`
	}
	const attributes = (list) => {
		const entries = Object.entries(list).filter(([k, v]) => ["number", "boolean", "string"].includes(typeof v) || (Array.isArray(v) && (v.length === 2 || v.length === 3)) || left.add(`attribute ${k}`) === null)
		if (!entries.length) return ""
		const text = new TextEncoder(), bytes = [], u32 = (n) => bytes.push(...new Uint8Array(new Uint32Array([n]).buffer)), str = (s) => { const b = text.encode(s); u32(b.length); bytes.push(...b) }
		u32(entries.length)
		for (const [k, v] of entries) {
			str(k)
			if (typeof v === "number") bytes.push(6, ...new Uint8Array(new Float64Array([v]).buffer))
			else if (typeof v === "boolean") bytes.push(3, v ? 1 : 0)
			else if (typeof v === "string") { bytes.push(2); str(v) }
			else bytes.push(v.length === 3 ? 0x11 : 0x1b, ...new Uint8Array(new Float32Array(v).buffer))
		}
		return `<BinaryString name="AttributesSerialize">${btoa(String.fromCharCode(...bytes))}</BinaryString>`
	}
	// Studio only reads a CFrame from a file, not Position and Orientation
	const placed = ({ class: kind, props: { Position, Orientation, ...rest } }) => (Position || Orientation) && (kind === "Attachment" || /Part$/.test(kind)) ? { ...rest, CFrame: { position: Position ?? rest.CFrame?.position ?? [0, 0, 0], ...(Orientation ? { orientation: Orientation } : { rotation: rest.CFrame?.rotation, orientation: rest.CFrame?.orientation ?? [0, 0, 0] }) } } : { ...rest, ...(Position && { Position }), ...(Orientation && { Orientation }) }
	const item = (node) => `<Item class="${node.class}" referent="${id(node)}"><Properties><string name="Name">${escape(node.name)}</string>${attributes(node.attributes)}${Object.entries(placed(node)).map(([k, v]) => property(node, k, v)).join("")}</Properties>${node.children.filter((c) => !c.madeByScript).map(item).join("")}${node === root && code ? script : ""}</Item>`
	// a script that gives back a function becomes a ModuleScript: require(effect.Play)(effect). Any other becomes a client Script that plays by itself.
	const script = code && `<Item class="${code.module ? "ModuleScript" : "Script"}" referent="RBXCODE"><Properties><string name="Name">${escape(code.name)}</string>${code.module ? "" : '<token name="RunContext">2</token>'}<ProtectedString name="Source">${escape(code.source)}</ProtectedString></Properties></Item>`
	return { text: `<roblox version="4">${item(root)}</roblox>`, left: [...left] }
}
function fromOrientation([x, y, z] = [0, 0, 0]) {
	const [cx, cy, cz] = [x, y, z].map((d) => Math.cos(d * Math.PI / 180)), [sx, sy, sz] = [x, y, z].map((d) => Math.sin(d * Math.PI / 180))
	return [cy * cz + sy * sx * sz, -cy * sz + sy * sx * cz, sy * cx, cx * sz, cx * cz, -sx, -sy * cz + cy * sx * sz, sy * sz + cy * sx * cz, cy * cx]
}
