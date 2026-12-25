// Reads .rbxl / .rbxm files without Studio. Gives a tree of { name, class, props, attributes, children }.
import { zstdDecompressSync } from "node:zlib"

function lz4(src, size) {
	const out = new Uint8Array(size)
	let i = 0, o = 0
	while (i < src.length) {
		const token = src[i++]
		let n = token >> 4
		if (n === 15) { let b; do { b = src[i++]; n += b } while (b === 255) }
		out.set(src.subarray(i, i + n), o)
		i += n; o += n
		if (i >= src.length) break
		const back = src[i] | (src[i + 1] << 8)
		i += 2
		n = (token & 15) + 4
		if ((token & 15) === 15) { let b; do { b = src[i++]; n += b } while (b === 255) }
		for (let k = 0; k < n; k++, o++) out[o] = out[o - back]
	}
	return out
}

const utf8 = new TextDecoder()

class Reader {
	constructor(bytes) {
		this.b = bytes
		this.v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
		this.p = 0
	}
	u8() { return this.b[this.p++] }
	u32() { this.p += 4; return this.v.getUint32(this.p - 4, true) }
	f32() { this.p += 4; return this.v.getFloat32(this.p - 4, true) }
	f64() { this.p += 8; return this.v.getFloat64(this.p - 8, true) }
	bytes() { const n = this.u32(); this.p += n; return this.b.subarray(this.p - n, this.p) }
	str() { return utf8.decode(this.bytes()) }
	// numbers are stored big endian with the first bytes of all of them together, then the second bytes...
	raw(n) {
		const out = new Uint32Array(n)
		for (let i = 0; i < n; i++) out[i] = ((this.b[this.p + i] << 24) | (this.b[this.p + n + i] << 16) | (this.b[this.p + 2 * n + i] << 8) | this.b[this.p + 3 * n + i]) >>> 0
		this.p += 4 * n
		return out
	}
	ints(n) { return Array.from(this.raw(n), (x) => (x >>> 1) ^ -(x & 1)) }
	floats(n) {
		const raw = this.raw(n)
		const bits = raw.map((x) => ((x >>> 1) | ((x & 1) << 31)) >>> 0)
		return Array.from(new Float32Array(bits.buffer))
	}
	refs(n) { let sum = 0; return this.ints(n).map((x) => (sum += x)) }
}

const zip = (...lists) => lists[0].map((_, i) => lists.map((l) => l[i]))
const times = (n, fn) => Array.from({ length: n }, fn)

// the 24 axis aligned rotations have a one byte id
const Axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]]
function idRotation(id) {
	const x = Axes[Math.floor((id - 1) / 6)], y = Axes[(id - 1) % 6]
	const z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]
	return [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]]
}

function cframes(r, n) {
	const rot = times(n, () => { const id = r.u8(); return id === 0 ? times(9, () => r.f32()) : idRotation(id) })
	const pos = zip(r.floats(n), r.floats(n), r.floats(n))
	return rot.map((m, i) => ({ position: pos[i], rotation: m }))
}

function content(r, n) {
	const kinds = r.ints(n)
	const uris = times(r.u32(), () => r.str())
	let k = 0
	return kinds.map((kind) => (kind === 1 ? uris[k++] : ""))
}

const Types = {
	0x01: (r, n) => times(n, () => r.bytes()),
	0x02: (r, n) => times(n, () => r.u8() === 1),
	0x03: (r, n) => r.ints(n),
	0x04: (r, n) => r.floats(n),
	0x05: (r, n) => times(n, () => r.f64()),
	0x0b: (r, n) => Array.from(r.raw(n)),
	0x0c: (r, n) => zip(r.floats(n), r.floats(n), r.floats(n)),
	0x0d: (r, n) => zip(r.floats(n), r.floats(n)),
	0x0e: (r, n) => zip(r.floats(n), r.floats(n), r.floats(n)),
	0x10: cframes,
	0x12: (r, n) => Array.from(r.raw(n)),
	0x13: (r, n) => r.refs(n).map((ref) => ({ ref })),
	0x15: (r, n) => times(n, () => times(r.u32(), () => [r.f32(), r.f32(), r.f32()])),
	0x16: (r, n) => times(n, () => times(r.u32(), () => { const k = [r.f32(), [r.f32(), r.f32(), r.f32()]]; r.f32(); return k })),
	0x17: (r, n) => times(n, () => [r.f32(), r.f32()]),
	0x1a: (r, n) => { const at = r.p; r.p += 3 * n; return times(n, (_, i) => [0, 1, 2].map((c) => r.b[at + c * n + i] / 255)) },
	0x22: content,
}

const AttributeTypes = {
	0x02: (r) => r.str(),
	0x03: (r) => r.u8() === 1,
	0x05: (r) => r.f32(),
	0x06: (r) => r.f64(),
	0x09: (r) => [r.f32(), r.u32() | 0],
	0x0a: (r) => [r.f32(), r.u32() | 0, r.f32(), r.u32() | 0],
	0x0e: (r) => r.u32(),
	0x0f: (r) => [r.f32(), r.f32(), r.f32()],
	0x10: (r) => [r.f32(), r.f32()],
	0x11: (r) => [r.f32(), r.f32(), r.f32()],
	0x14: (r) => { const position = [r.f32(), r.f32(), r.f32()]; const id = r.u8(); return { position, rotation: id === 0 ? times(9, () => r.f32()) : idRotation(id) } },
	0x15: (r) => { r.str(); return r.u32() },
	0x17: (r) => times(r.u32(), () => { const e = r.f32(); return [r.f32(), r.f32(), e] }),
	0x19: (r) => times(r.u32(), () => { r.f32(); return [r.f32(), [r.f32(), r.f32(), r.f32()]] }),
	0x1b: (r) => [r.f32(), r.f32()],
}

function attributes(bytes) {
	const out = {}
	if (!bytes || bytes.length < 4) return out
	const r = new Reader(bytes)
	const count = r.u32()
	for (let i = 0; i < count; i++) {
		const name = r.str(), read = AttributeTypes[r.u8()]
		if (!read) { out.__unread = count - i; break } // unknown type: the length is unknown too, so stop here
		out[name] = read(r)
	}
	return out
}

const BinaryNames = new Set(["AttributesSerialize", "Tags"])

export function readRbx(bytes) {
	if (utf8.decode(bytes.subarray(0, 8)) !== "<roblox!") throw new Error("not a binary Roblox file (.rbxl or .rbxm)")
	const file = new Reader(bytes)
	file.p = 32
	const classes = new Map(), nodes = new Map(), roots = [], skipped = {}
	while (file.p < bytes.length) {
		const name = utf8.decode(bytes.subarray(file.p, file.p + 4))
		file.p += 4
		const packed = file.u32(), size = file.u32()
		file.p += 4
		const body = bytes.subarray(file.p, file.p + (packed || size))
		file.p += packed || size
		if (name === "END\0") break
		if (!/^(INST|PROP|PRNT)/.test(name)) continue
		const zstd = body[0] === 0x28 && body[1] === 0xb5 && body[2] === 0x2f && body[3] === 0xfd
		const r = new Reader(!packed ? body : zstd ? new Uint8Array(zstdDecompressSync(body)) : lz4(body, size))
		if (name === "INST") {
			const id = r.u32(), cls = r.str()
			r.u8()
			const list = r.refs(r.u32()).map((ref) => {
				const node = { name: cls, class: cls, ref, props: {}, attributes: {}, children: [] }
				nodes.set(ref, node)
				return node
			})
			classes.set(id, list)
		} else if (name === "PROP") {
			const list = classes.get(r.u32()), prop = r.str(), type = r.u8(), read = Types[type]
			if (!read) { skipped[type] = (skipped[type] || 0) + 1; continue }
			read(r, list.length).forEach((value, i) => {
				if (prop === "AttributesSerialize") list[i].attributes = attributes(value)
				else if (value instanceof Uint8Array) {
					if (BinaryNames.has(prop) || (value.length > 4000 && prop !== "Source")) return
					const text = utf8.decode(value)
					if (prop === "Name") list[i].name = text
					else list[i].props[prop] = text
				} else list[i].props[prop] = value
			})
		} else {
			r.u8()
			const n = r.u32(), child = r.refs(n), parent = r.refs(n)
			child.forEach((ref, i) => {
				const node = nodes.get(ref), up = nodes.get(parent[i])
				if (up) { up.children.push(node); node.parent = up } else roots.push(node)
			})
		}
	}
	return { roots, nodes, skipped }
}

export function pathOf(node) {
	const parts = []
	for (let n = node; n; n = n.parent) parts.unshift(n.name)
	return parts.join(".")
}

export function find(file, path) {
	const want = path.replace(/^game\./, "").split(".")
	const walk = (list, i) => {
		for (const node of list) {
			// names may hold dots, so try every length
			for (let k = 1; k <= want.length - i; k++) {
				if (want.slice(i, i + k).join(".") !== node.name) continue
				if (i + k === want.length) return node
				const hit = walk(node.children, i + k)
				if (hit) return hit
			}
		}
	}
	return walk(file.roots, 0)
}
