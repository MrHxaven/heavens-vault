// An opened effect, ready to draw at any moment. Runs in the command line and in the window alike, so it may not touch files.
import { drawBody } from "./blender.js"
import { boundsOf, build, drawAt } from "./engine.js"
import { cameraFrom } from "./gpu.js"
import { meshFloats } from "./solids.js"

const waist = 2.6
// [when, landX, landZ, how high, seconds]: it flies there, tumbles backwards once and a quarter, and lies on its back
function thrownBy([when, toX, toZ, high, seconds], body, x, z, ground, t) {
	if (t <= when) return body
	const k = Math.min((t - when) / seconds, 1), go = [toX - x, toZ - z], far = Math.hypot(...go) || 1, dx = go[0] / far, dz = go[1] / far
	const a = -2.5 * Math.PI * k, c = Math.cos(a), s = Math.sin(a), mx = x + go[0] * k, mz = z + go[1] * k, my = ground + waist + 4 * high * k * (1 - k) - (waist - 0.55) * k
	const data = new Float32Array(body.data)
	for (let o = 0; o < data.length; o += meshFloats) for (const [i, ox, oy, oz, nx, ny, nz] of [[o, x, ground + waist, z, mx, my, mz], [o + 4, 0, 0, 0, 0, 0, 0]]) {
		// turns in the plane of the flight, round the waist; what is beside that plane stays there
		const px = data[i] - ox, py = data[i + 1] - oy, pz = data[i + 2] - oz, along = px * dx + pz * dz, beside = pz * dx - px * dz, f = along * c - py * s, u = along * s + py * c
		data[i] = nx + f * dx - beside * dz; data[i + 1] = ny + u; data[i + 2] = nz + f * dz + beside * dx
	}
	return { ...body, data, keep: false }
}

// a unit or an enemy, standing still where stand.json says, turned to where it faces (its front is -Z)
function standIn({ foot, pieces, stand: [x, z, fx, fz] }, ground) {
	const n = Math.hypot(fx, fz) || 1, c = -fz / n, s = -fx / n
	return pieces.map(({ skin, paint, corners }) => {
		const v = new Float32Array(Uint8Array.from(atob(corners), (ch) => ch.charCodeAt(0)).buffer), data = new Float32Array(v.length / 8 * meshFloats)
		for (let i = 0, o = 0; i < v.length; i += 8, o += meshFloats) data.set([x + c * v[i] + s * v[i + 2], ground + v[i + 1] - foot, z - s * v[i] + c * v[i + 2], v[i + 6], c * v[i + 3] + s * v[i + 5], v[i + 4], c * v[i + 5] - s * v[i + 3], v[i + 7], ...paint, 1], o)
		return { kind: "mesh", texture: skin || "clear", data, casts: true, keep: true, depth: 0, order: 0 }
	})
}

const bytesOf = (text) => Uint8Array.from(atob(text), (ch) => ch.charCodeAt(0))
// the caster with its skill animation (moves.py): every corner follows its own body part. Gives back the bodies at any second of the animation
function mover({ foot, pieces, stand: [x, z, fx, fz], move: { scale, at, more, limbs, frames } }, ground) {
	const n = Math.hypot(fx, fz) || 1, c = -fz / n, s = -fx / n, M = new Float32Array(bytesOf(frames).buffer), each = 72, last = M.length / each - 1, still = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], P = new Float32Array(each + more.length * 12)
	const bodies = pieces.map(({ skin, paint, corners }, i) => {
		const v = new Float32Array(bytesOf(corners).buffer), data = new Float32Array(v.length / 8 * meshFloats)
		for (let k = 0, o = 0; k < v.length; k += 8, o += meshFloats) data.set([0, 0, 0, v[k + 6], 0, 0, 0, v[k + 7], ...paint, 1], o)
		return { v, limb: bytesOf(limbs[i]), draw: { kind: "mesh", texture: skin || "clear", data, casts: true, keep: false, depth: 0, order: 0 } }
	})
	let was = -1, kept
	return (t) => {
		const f = Math.min(Math.max(t * 60, 0), last)
		if (f === was) return kept // nothing moved: the same triangles again
		was = f
		const a = Math.floor(f), b = Math.min(a + 1, last), far = Math.hypot(M[b * each + 3] - M[a * each + 3], M[b * each + 11] - M[a * each + 11]), k = far > 1.5 ? 0 : f - a // a teleport is not blended
		for (let i = 0; i < each; i++) P[i] = M[a * each + i] * (1 - k) + M[b * each + i] * k
		more.forEach(([limb, ...by], j) => {
			const m = by.length === 3 ? [1, 0, 0, by[0], 0, 1, 0, by[1], 0, 0, 1, by[2]] : by // 3 numbers: moved, 12: moved and turned
			for (let i = 0; i < 12; i++) { const r = limb * 12 + i - i % 4, c = i % 4; P[each + j * 12 + i] = limb < 0 ? still[i] : P[r] * m[c] + P[r + 1] * m[4 + c] + P[r + 2] * m[8 + c] + (c === 3 ? P[r + 3] : 0) }
		})
		return kept = bodies.map(({ v, limb, draw }) => {
			const data = new Float32Array(draw.data) // the frames of a video are drawn while the next one is made
			for (let i = 0, o = 0, j = 0; i < v.length; i += 8, o += meshFloats, j++) {
				const m = limb[j] * 12, px = v[i] - at[0], py = v[i + 1] - at[1], pz = v[i + 2] - at[2], nx = v[i + 3], ny = v[i + 4], nz = v[i + 5]
				const X = P[m] * px + P[m + 1] * py + P[m + 2] * pz + P[m + 3] * scale, Y = P[m + 4] * px + P[m + 5] * py + P[m + 6] * pz + P[m + 7] * scale, Z = P[m + 8] * px + P[m + 9] * py + P[m + 10] * pz + P[m + 11] * scale
				const A = P[m] * nx + P[m + 1] * ny + P[m + 2] * nz, C = P[m + 8] * nx + P[m + 9] * ny + P[m + 10] * nz
				data[o] = x + c * X + s * Z; data[o + 1] = ground + Y + 3 * scale; data[o + 2] = z - s * X + c * Z
				data[o + 4] = c * A + s * C; data[o + 5] = P[m + 4] * nx + P[m + 5] * ny + P[m + 6] * nz; data[o + 6] = c * C - s * A
			}
			return { ...draw, data }
		})
	}
}

export function playShow({ root, timeline, meshes, cast = [], seed = 1, only, skip, length, floor }) {
	const effect = build(root, { seed, only, skip, meshes, timeline })
	const caster = cast.find((u) => u.move && u.start === undefined), crowd = cast.filter((u) => u.start !== undefined)
	if (!effect.layers.length && !caster) throw new Error("this effect has nothing the viewer can draw" + (only || skip ? " (check --only and --skip)" : "") + (timeline?.log ?? []).filter((x) => x.startsWith("ERROR")).map((x) => `\nscript says: ${x}`).join(""))
	const { lo, hi } = effect.layers.length ? boundsOf(effect) : { lo: [-3, 0, -3], hi: [3, 4, 3] }, low = effect.parts.map(({ frame, size }) => frame.position[1] - [3, 4, 5].reduce((sum, i) => sum + Math.abs(frame.rotation[i]) * size[i - 3], 0) / 2)
	const ground = floor === "none" ? -1e5 : floor !== undefined ? Number(floor) : effect.ground ?? (cast.length ? 0 : Math.min(...low, ...(low.length ? [] : [lo[1]]))) // a skill is made for a floor at 0, and hides its spare parts far below it
	const acts = caster && mover(caster, ground), lead = caster ? caster.move.cast / 60 : 0 // the effect starts on the animation's cast frame
	const others = crowd.map((u) => { const act = mover(u, ground + u.up); return (t) => act(t - u.start) })
	const people = cast.filter((u) => u !== caster && !crowd.includes(u)).flatMap((u) => standIn(u, ground).map((body) => ({ body, u })))
	return {
		effect, lead, length: length ?? Math.max(Math.min(effect.length, 12) + lead, caster ? atob(caster.move.frames).length / 288 / 60 : 0),
		middle: lo.map((v, i) => (v + hi[i]) / 2),
		// how far back the camera stands to see all of it
		distance: (aspect, fov) => Math.max((hi[1] - lo[1]) / 2, Math.hypot(hi[0] - lo[0], hi[2] - lo[2]) / 2 / aspect, 1) * 1.15 / Math.tan(fov * Math.PI / 360) + Math.hypot(hi[0] - lo[0], hi[2] - lo[2]) / 4,
		floor: ground,
		scriptCamera: (t) => { const e = effect.eyeAt?.(Math.max(t - lead, 0)); return e && cameraFrom(e.frame, e.fov) },
		people: people.length + crowd.length + (caster ? 1 : 0),
		// bodies: posed by the owner in Blender, in the caster's place
		shot: (time, cam, layers, standing = true, bodies) => {
			const t = bodies ? time : time - lead, draws = t < 0 ? [] : drawAt(layers ? { ...effect, layers } : effect, t, cam) // Blender's own frame box lines its body up
			if (standing) draws.unshift(...people.filter(({ u }) => !bodies || u.thrown).map(({ body, u }) => u.thrown?.length ? thrownBy(u.thrown, body, u.stand[0], u.stand[1], ground, t) : body))
			if (standing && !bodies) draws.unshift(...others.flatMap((act) => act(time)))
			if (standing && acts && !bodies) draws.unshift(...acts(time))
			if (bodies) draws.unshift(...bodies.map((body) => drawBody(body, cast.find((u) => !u.thrown), ground)))
			return { cam, draws, grade: effect.screen(Math.max(t, 0)) }
		},
	}
}
