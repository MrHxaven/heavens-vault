// The owner's Blender, live: Live Link (tools/blender/live_link) sends the frame and every joint. The program keeps the line open, the window draws the body.
import { meshFloats } from "./solids.js"

const address = "ws://127.0.0.1:44755/rglive"
// say("off") while Blender is not there, say({ frame, fps, bodies: [{ joint name: [x, y, z, qx, qy, qz, qw] }] }) on every change. Gives back how to stop
export function listen(say, url = address) {
	let socket, again, layout, stopped = false
	const dial = () => {
		socket = new WebSocket(url); layout = null
		socket.onmessage = ({ data }) => {
			const m = JSON.parse(data)
			if (m.t === "layout") layout = m
			else if (m.t === "pose" && m.L === layout?.L) say({ frame: m.f, fps: layout.fps, bodies: layout.rigs.flatMap(({ kind, j }, i) => kind === "character" && m.r[i] ? [Object.fromEntries(j.map((name, k) => [name, m.r[i].slice(k * 7, k * 7 + 7)]))] : []) })
		}
		socket.onclose = () => { if (stopped) return; say("off"); again = setTimeout(dial, 1500) }
		socket.onerror = () => {} // onclose follows
	}
	dial()
	return () => { stopped = true; clearTimeout(again); socket.close() }
}

// the standard R6 joints: how the joint is turned (rows), where it sits on the part before it and on its own part
const middle = [-1, 0, 0, 0, 0, 1, 0, 1, 0], right = [0, 0, 1, 0, 1, 0, -1, 0, 0], left = [0, 0, -1, 0, 1, 0, 1, 0, 0]
const orange = [0.86, 0.5, 0.2], blue = [0.2, 0.5, 0.8], grey = [0.62, 0.62, 0.64], dark = [0.08, 0.08, 0.1]
const Joints = {
	Torso: [middle, [0, 0, 0], [0, 0, 0], [[[0, 0, 0], [2, 2, 1], grey]]],
	Head: [middle, [0, 1, 0], [0, -0.5, 0], [[[0, 0.1, 0], [1.2, 1.2, 1.2], grey], [[-0.22, 0.2, -0.6], [0.14, 0.3, 0.04], dark], [[0.22, 0.2, -0.6], [0.14, 0.3, 0.04], dark]]],
	"Right Arm": [right, [1, 0.5, 0], [-0.5, 0.5, 0], [[[0, 0, 0], [1, 2, 1], orange]]], "Left Arm": [left, [-1, 0.5, 0], [0.5, 0.5, 0], [[[0, 0, 0], [1, 2, 1], blue]]],
	"Right Leg": [right, [1, -1, 0], [0.5, 1, 0], [[[0, 0, 0], [1, 2, 1], orange]]], "Left Leg": [left, [-1, -1, 0], [-0.5, 1, 0], [[[0, 0, 0], [1, 2, 1], blue]]],
}
const times = (a, b) => [0, 3, 6].flatMap((r) => [0, 1, 2].map((c) => a[r] * b[c] + a[r + 1] * b[c + 3] + a[r + 2] * b[c + 6]))
const turned = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2])
const plus = (a, b) => a.map((v, i) => v + b[i])
const flipped = (m) => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]
const turnOf = (x, y, z, w) => [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]

// where every body part is, seen from the root (its middle, 3 studs over the floor): as Roblox does it, Part0 * C0 * Transform * C1:Inverse()
export function partsOf(body) {
	const Out = {}
	for (const [name, [turn, on, own]] of Object.entries(Joints)) {
		const [x, y, z, ...q] = body[name] ?? [0, 0, 0, 0, 0, 0, 1], from = name === "Torso" ? { at: [0, 0, 0], turn: [1, 0, 0, 0, 1, 0, 0, 0, 1] } : Out.Torso
		const joint = times(from.turn, turn), spun = times(times(joint, turnOf(...q)), flipped(turn))
		Out[name] = { turn: spun, at: plus(plus(plus(from.at, turned(from.turn, on)), turned(joint, [x, y, z])), turned(spun, own).map((v) => -v)) }
	}
	return Out
}

const Faces = [0, 1, 2].flatMap((axis) => [1, -1].map((side) => [axis, side]))
// a plain body standing where the unit stands. foot: how far the unit's root is over its feet, so its size
export function drawBody(body, { foot = -3, stand: [x, z, fx, fz] = [0, 0, 0, 1] } = {}, ground = 0) {
	const size = foot < -0.9 ? -foot / 3 : 0.457 // a unit in a long dress has no feet to measure: the usual size then
	const n = Math.hypot(fx, fz) || 1, c = -fz / n, s = -fx / n, facing = [c, 0, s, 0, 1, 0, -s, 0, c], corners = [], rest = Array(meshFloats - 12).fill(0)
	for (const [name, { at, turn }] of Object.entries(partsOf(body))) for (const [off, box, paint] of Joints[name][3]) for (const [axis, side] of Faces) {
		const out = [0, 0, 0]; out[axis] = side
		const b = (axis + 1) % 3, d = (axis + 2) % 3, normal = turned(facing, turned(turn, out))
		for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
			const p = [0, 0, 0]; p[axis] = side * box[axis] / 2; p[b] = u * box[b] / 2; p[d] = v * box[d] / 2
			const [px, py, pz] = turned(facing, plus(at, turned(turn, plus(p, off))))
			corners.push(x + px * size, ground + (py + 3) * size, z + pz * size, 0.5, ...normal, 0.5, ...paint, 1, ...rest)
		}
	}
	return { kind: "mesh", texture: "clear", data: new Float32Array(corners), casts: true, keep: false, depth: 0, order: 0 }
}
