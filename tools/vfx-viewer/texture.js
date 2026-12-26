// Draws a texture from a recipe: layers of glow, ring, star, streaks, smoke, slash, spark, flow. White on clear, ready to tint.
// Any number in a layer may be [first, last]: it moves across the flipbook's frames. See README, "Texture maker".
import { decodePng } from "./png.js"

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v), soft = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
function rolls(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const dice = (x, y, z, seed) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647) ^ Math.imul(seed, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 }
// smooth noise 0..1; wrap makes it repeat every `wrap` steps in x, for beams and trails
function noise(x, y, z, seed, wrap) {
	const x0 = Math.floor(x), y0 = Math.floor(y), z0 = Math.floor(z), f = (t) => t * t * (3 - 2 * t), u = f(x - x0), v = f(y - y0), w = f(z - z0), at = (i) => (wrap ? ((i % wrap) + wrap) % wrap : i)
	const a = at(x0), b = at(x0 + 1), mix = (p, q, t) => p + (q - p) * t
	const flat = (k) => mix(mix(dice(a, y0, k, seed), dice(b, y0, k, seed), u), mix(dice(a, y0 + 1, k, seed), dice(b, y0 + 1, k, seed), u), v)
	return w ? mix(flat(z0), flat(z0 + 1), w) : flat(z0)
}
function cloud(x, y, z, seed, detail, wrap) { let sum = 0, size = 1, all = 0; for (let i = 0; i < detail; i++) { sum += noise(x, y, z, seed + i, wrap) * size; all += size; size /= 2; x *= 2; y *= 2; z *= 1.4; if (wrap) wrap *= 2 } return sum / all }

// every shape gets x, y in -1..1 (y up), r and angle (degrees, 0 = right, anticlockwise), its own numbers p, and what `ready` made
const Shapes = {
	glow: { size: 0.9, power: 2, draw: ({ r, p }) => clamp(1 - r / p.size) ** p.power },
	disc: { size: 0.7, edge: 0.05, draw: ({ r, p }) => 1 - soft(p.size - p.edge, p.size, r) },
	ring: { size: 0.75, width: 0.08, power: 1.5, draw: ({ r, p }) => clamp(1 - Math.abs(r - p.size) / p.width) ** p.power },
	star: { size: 0.9, points: 4, width: 0.05, power: 1.5, draw: ({ r, angle, p }) => { const step = 360 / p.points, off = Math.abs(((angle + step / 2) % step + step) % step - step / 2) * Math.PI / 180, side = r * Math.sin(Math.min(off, Math.PI / 2)), along = clamp(1 - r / p.size); return along ** p.power * clamp(1 - side / (p.width * along + 1e-4)) ** 1.3 } },
	streaks: { size: 0.95, inner: 0.15, count: 24, width: 3, uneven: 0.6, power: 1.2,
		ready: (p, roll) => Array.from({ length: Math.round(p.count) }, (_, i) => ({ at: (i + (roll() - 0.5) * p.uneven * 1.6) * 360 / p.count, long: 1 - roll() * p.uneven, wide: p.width * (1 - roll() * p.uneven), bright: 1 - roll() * p.uneven * 0.6 })),
		draw: ({ r, angle, p, made }) => { let best = 0; for (const s of made) { const far = p.size * s.long, t = (r - p.inner) / (far - p.inner); if (t <= 0 || t >= 1) continue; const off = Math.abs(((angle - s.at) % 360 + 540) % 360 - 180), wide = s.wide * (1 - t) * Math.min(1, t * 6); if (off < wide) best = Math.max(best, (1 - off / wide) * (1 - t) ** p.power * s.bright) } return best } },
	smoke: { size: 0.9, scale: 3, detail: 5, cut: 0.35, sharp: 2, drift: 0, draw: ({ x, y, r, p, seed }) => clamp((cloud(x * p.scale + 50, y * p.scale + 50, p.drift * 3 + 50, seed, p.detail) - p.cut - soft(p.size * 0.45, p.size, r) * 0.45) * p.sharp) * (1 - soft(p.size * 0.8, p.size, r)) },
	slash: { size: 0.85, width: 0.28, arc: 200, taper: 1, inside: 2.2, draw: ({ r, angle, p }) => { const t = Math.abs(((angle - 90) % 360 + 540) % 360 - 180) / (p.arc / 2); if (t >= 1) return 0; const wide = p.width * (1 - t ** 2) ** p.taper, d = (p.size - r) / wide; return d < 0 ? clamp(1 + d * wide / 0.012) : clamp(1 - d) ** p.inside } }, // bright outer edge, fades inward
	spark: { size: 0.95, width: 0.12, power: 1, draw: ({ x, y, p }) => { const along = clamp(1 - Math.abs(x) / p.size), wide = p.width * along ** 0.7; return wide > 0 ? clamp(1 - Math.abs(y) / wide) ** 1.5 * along ** p.power : 0 } },
	flow: { width: 0.8, scale: 3, stretch: 6, detail: 4, cut: 0.3, sharp: 2, drift: 0, draw: ({ x, y, p, seed }) => { const wrap = Math.max(1, Math.round(p.scale)); return clamp((cloud((x + 1) / 2 * wrap + p.drift * wrap, y * p.stretch + 50, 7, seed, p.detail, wrap) - p.cut) * p.sharp) * (1 - soft(p.width * 0.4, p.width, Math.abs(y))) } }, // repeats left to right: for beams and trails
	// torn comic burst: long spikes, short spikes, hair. More power = thinner spikes
	burst: { size: 0.95, inner: 0.17, spikes: 11, hair: 140, power: 3, draw: ({ r, angle, p, seed }) => { const t = angle / 360 + 0.5, n = (k, s) => { const c = Math.max(1, Math.round(k)); return noise(t * c, 0, 0, seed + s, c) }, reach = p.size * (p.inner + 0.3 * n(p.spikes, 0) + 0.5 * n(p.spikes * 3.4, 1) ** p.power + 0.28 * n(p.hair, 2) ** 2); return soft(-0.012, 0.012, reach - r) } },
	// brush strokes that repeat left to right and top to bottom: tears in a beam, speed lines, scratches. lean: how much they climb
	strokes: { count: 24, long: 0.9, width: 0.05, lean: 0.24, ragged: 0.3, edge: 0.02, uneven: 0.5,
		ready: (p, roll) => Array.from({ length: Math.round(p.count) }, (_, i) => ({ x: roll() * 2 - 1, y: (i + roll()) * 2 / p.count - 1, long: p.long * 2 * (1 - roll() * p.uneven), wide: p.width * (1 - roll() * p.uneven) })),
		draw: ({ x, y, p, made, seed }) => { let best = 0; const hair = p.ragged * (noise((x + 1) * 4, y * 60 + 90, 0, seed, 8) - 0.5); for (const s of made) { const dx = ((x - s.x) % 2 + 3) % 2 - 1, k = dx / s.long + 0.5; if (k <= 0 || k >= 1) continue; const dy = ((y - s.y - p.lean * dx) % 2 + 3) % 2 - 1, v = soft(0, p.edge, s.wide * (k ** 0.85 * (1 - k) ** 1.15 * 3.6 + hair * k * (1 - k) * 4) - Math.abs(dy)); if (v > best) best = v } return best } },
	ray: { size: 1, inner: 0.1, width: 0.2, power: 1, draw: ({ x, y, p }) => (x < p.inner || x > p.size ? 0 : soft(0.01, -0.01, Math.abs(y) - 0.03 - p.width * x) * clamp(1 - (x - p.inner) / (p.size - p.inner)) ** p.power) }, // one wedge of light from the middle to the right: a particle's Rotation points it
	image: { size: 1, draw: ({ x, y, p, made }) => { const u = (x / p.size + 1) / 2, v = (1 - y / p.size) / 2; if (u < 0 || v < 0 || u >= 1 || v >= 1) return 0; const i = (Math.floor(v * made.height) * made.width + Math.floor(u * made.width)) * 4; return made.data[i + 3] / 255 * Math.max(made.data[i], made.data[i + 1], made.data[i + 2]) / 255 } },
}
const Common = { alpha: 1, x: 0, y: 0, turn: 0, squash: 1, warp: 0, warpScale: 3, eat: 0, eatScale: 4, tear: 0, tearScale: 6, tone: 1 }
const Mixes = { add: (a, b) => a + b, max: Math.max, times: (a, b) => a * b, cut: (a, b) => a * (1 - clamp(b)) }

export function bakeTexture(recipe, folder = "") {
	const { size = 512, grid = 1, loop = false, layers, seed = 1, color = "#ffffff" } = recipe
	if (![128, 256, 512, 1024].includes(size)) throw new Error("size: 128, 256, 512 or 1024 (Roblox's largest)")
	if (![1, 2, 4, 8].includes(grid)) throw new Error("grid: 1, 2, 4 or 8 (Roblox flipbooks are 2x2, 4x4 or 8x8)")
	if (!layers?.length) throw new Error("a texture needs layers")
	const tint = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)), cell = size / grid, frames = grid * grid, data = new Uint8Array(size * size * 4), edge = frames > 1 ? 2 / cell : 0, pictures = {}
	for (let f = 0; f < frames; f++) {
		const when = loop ? f / frames : frames > 1 ? f / (frames - 1) : 0, sum = new Float32Array(cell * cell), light = new Float32Array(cell * cell).fill(1) // light: 1 the picture's colour, 0 black
		const lap = when * 2 * Math.PI, roundX = loop ? 0.35 * Math.cos(lap) : 0, roundY = loop ? 0.35 * Math.sin(lap) : 0, still = loop ? 0 : when // a loop walks its noise in a circle, so the last frame meets the first
		layers.forEach((layer, n) => {
			const { shape, mix = "add", file, seed: own = n * 37, ...numbers } = layer, kind = Shapes[shape]
			if (!kind) throw new Error(`shape "${shape}": use ${Object.keys(Shapes).join(", ")}`)
			if (!Mixes[mix]) throw new Error(`mix "${mix}": use ${Object.keys(Mixes).join(", ")}`)
			const { draw, ready, ...usual } = kind, p = { ...Common, ...usual }, polar = /angle/.test(draw.toString())
			for (const [k, v] of Object.entries(numbers)) {
				if (!(k in p)) throw new Error(`${shape} has no "${k}": use ${Object.keys(p).join(", ")}`)
				p[k] = Array.isArray(v) ? v[0] + (v[1] - v[0]) * when : v
			}
			const mine = seed * 1000 + own, made = shape === "image" ? (pictures[file] ??= decodePng(Deno.readFileSync(/^(\w:|\/)/.test(file) ? file : folder + file))) : ready?.(p, rolls(mine)), turn = p.turn * Math.PI / 180, c = Math.cos(turn), s = Math.sin(turn)
			for (let j = 0; j < cell; j++) for (let i = 0; i < cell; i++) {
				const px = (i + 0.5) / cell * 2 - 1 - p.x, py = 1 - (j + 0.5) / cell * 2 - p.y
				let x = px * c + py * s, y = (py * c - px * s) / p.squash
				if (p.warp) { const a = cloud((px + roundX) * p.warpScale + 9, (py + roundY) * p.warpScale + 9, still * 2, mine + 5, 3), b = cloud((px + roundX) * p.warpScale + 71, (py + roundY) * p.warpScale + 71, still * 2, mine + 6, 3); x += (a - 0.5) * p.warp; y += (b - 0.5) * p.warp }
				const r = Math.hypot(x, y)
				let v = draw({ x, y, r, angle: polar ? Math.atan2(y, x) * 180 / Math.PI : 0, p, made, seed: mine })
				if (p.tear && v) v = soft(-0.05, 0.05, v - 0.3 - p.tear * 0.6 * (cloud((x + roundX) * p.tearScale + 13, (y + roundY) * p.tearScale * 3 + 13, 0, mine + 11, 4) - 0.3)) // a soft shape becomes a torn, hard one
				if (p.eat && v) { const holes = cloud(px * p.eatScale + 31, py * p.eatScale + 31, when, mine + 9, 4) * 1.8 - 0.4; v *= soft(p.eat * 1.1 - 0.1, p.eat * 1.1 + 0.05, holes); if (p.eat >= 1) v = 0 } // 0 whole, 1 gone
				const at = j * cell + i
				if (p.tone !== 1 || light[at] !== 1) { const a = clamp(v * p.alpha), under = clamp(sum[at]) * (1 - a); if (mix !== "cut" && mix !== "times" && a + under > 0) light[at] = (p.tone * a + light[at] * under) / (a + under) }
				sum[at] = Mixes[mix](sum[at], v * p.alpha)
			}
		})
		const ox = (f % grid) * cell, oy = Math.floor(f / grid) * cell
		for (let j = 0; j < cell; j++) for (let i = 0; i < cell; i++) {
			let v = clamp(sum[j * cell + i])
			if (edge) v *= soft(0, edge * 2, Math.min(i + 0.5, cell - i - 0.5) / cell * 2) * soft(0, edge * 2, Math.min(j + 0.5, cell - j - 0.5) / cell * 2) // frames must not bleed into each other
			const o = ((oy + j) * size + ox + i) * 4, l = light[j * cell + i]
			data[o] = Math.round(tint[0] * l); data[o + 1] = Math.round(tint[1] * l); data[o + 2] = Math.round(tint[2] * l); data[o + 3] = Math.round(v * 255)
		}
	}
	return { width: size, height: size, data }
}

// what the eye misses: empty frames, shapes cut off by the picture's edge, strips with a seam. Says them in words
export function faults({ grid = 1, loop, layers }, { width: size, data }) {
	const cell = size / grid, out = [], at = (f, x, y) => data[((Math.floor(f / grid) * cell + y) * size + (f % grid) * cell + x) * 4 + 3], strip = layers.every((l) => l.shape === "flow" || l.shape === "strokes")
	for (let f = 0; f < grid * grid; f++) {
		let most = 0, rim = 0, seam = 0, usual = 0
		for (let y = 0; y < cell; y++) for (let x = 0; x < cell; x++) { const v = at(f, x, y); if (v > most) most = v; if (Math.min(x, y, cell - 1 - x, cell - 1 - y) < 3 && v > rim) rim = v }
		for (let y = 0; y < cell; y++) { seam += Math.abs(at(f, 0, y) - at(f, cell - 1, y)); usual += Math.abs(at(f, cell >> 1, y) - at(f, (cell >> 1) + 1, y)) }
		const name = grid > 1 ? `frame ${f + 1}` : "the picture"
		if (!most && (loop || f < grid * grid - 1)) out.push(`${name} is empty`)
		if (!strip && grid === 1 && rim > 13) out.push(`${name} is cut off at its edge`)
		if (strip && seam > 3 * usual + cell) out.push(`${name} has a seam where it repeats`)
	}
	return out
}

// a .tex.json recipe or a .png on this computer
export function localTexture(file) {
	if (/\.png$/i.test(file)) return decodePng(Deno.readFileSync(file))
	const baked = file.replace(/\.tex\.json$/i, ".png"), time = (f) => { try { return Deno.statSync(f).mtime } catch { return 0 } }
	if (time(baked) > time(file)) return decodePng(Deno.readFileSync(baked)) // shortcut: a changed "image" layer is not noticed, save the recipe again
	return bakeTexture(readRecipe(file), file.replace(/[^/\\]*$/, ""))
}
export const readRecipe = (file) => { try { return JSON.parse(Deno.readTextFileSync(file).replace(/^\s*\/\/.*$/gm, "")) } catch (e) { throw new Error(`${file}: ${e.message}`) } }
