"""Shared pieces for the idles built on the owner's own idle (first used by Hero.py; Hero.py still has its own copy).
World: faces +Y, the character's right = +X, floor 0. A row = the place of a limb's hinge point + its turn (quaternion)."""
import numpy as np
Limbs = ["Head", "Right Arm", "Left Arm", "Right Leg", "Left Leg"]
Mid = {"Torso": (0, 0, 3), "Head": (0, 0, 4.5), "Right Arm": (1.5, 0, 3), "Left Arm": (-1.5, 0, 3), "Right Leg": (0.5, 0, 1), "Left Leg": (-0.5, 0, 1)}
Top = {"Head": (0, 0, 4), "Right Arm": (1.5, 0, 4), "Left Arm": (-1.5, 0, 4), "Right Leg": (0.5, 0, 2), "Left Leg": (-0.5, 0, 2)}
def unit(v): return np.array(v, float) / np.linalg.norm(v)
def rot(q):
	x, y, z, w = q / np.linalg.norm(q)
	return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
def quat(m):
	w = np.linalg.eigh(np.array([
		[m[0, 0] - m[1, 1] - m[2, 2], m[0, 1] + m[1, 0], m[0, 2] + m[2, 0], m[2, 1] - m[1, 2]],
		[m[0, 1] + m[1, 0], m[1, 1] - m[0, 0] - m[2, 2], m[1, 2] + m[2, 1], m[0, 2] - m[2, 0]],
		[m[0, 2] + m[2, 0], m[1, 2] + m[2, 1], m[2, 2] - m[0, 0] - m[1, 1], m[1, 0] - m[0, 1]],
		[m[2, 1] - m[1, 2], m[0, 2] - m[2, 0], m[1, 0] - m[0, 1], m[0, 0] + m[1, 1] + m[2, 2]]]) / 3)
	return w[1][:, -1]
def about(axis, deg):
	a = np.radians(deg) / 2
	return rot(np.array([*(np.sin(a) * np.array(axis, float)), np.cos(a)]))
def swing(a, b):  # the least turn that brings direction a onto b
	a, b = unit(a), unit(b); axis = np.cross(a, b); size = np.linalg.norm(axis)
	return np.eye(3) if size < 1e-6 else about(axis / size, np.degrees(np.arctan2(size, a @ b)))
def as_row(m, hinge): return np.array([*(m @ [*hinge, 1])[:3], *quat(m[:3, :3])])
def place(row, hinge):
	m = np.eye(4); m[:3, :3] = rot(row[3:]); m[:3, 3] = row[:3] - m[:3, :3] @ np.array(hinge, float); return m
def mix(a, b, w): return a * (1 - w) + (b if a[3:] @ b[3:] > 0 else np.array([*b[:3], *-b[3:]])) * w
def track(keys, length, melt=4.5):  # monotone cubic through the keys, then the corners melted; periodic. Turns must be on the same side of the ball: see sides()
	at = sorted(keys); rows = np.array([keys[f] for f in at], float)
	at, rows = np.array([at[-1] - length, *at, at[0] + length], float), np.vstack([rows[-1], rows, rows[0]])
	h = np.diff(at)[:, None]; step = np.diff(rows, axis=0) / h; slope = np.zeros_like(rows)
	a, b, p, q = step[:-1], step[1:], h[:-1], h[1:]
	with np.errstate(divide="ignore", invalid="ignore"): slope[1:-1] = np.where(a * b > 0, 3 * (p + q) / ((2 * q + p) / a + (q + 2 * p) / b), 0)
	f = np.arange(length); i = np.searchsorted(at, f, "right") - 1; w = h[i]; t = ((f - at[i]) / w[:, 0])[:, None]
	out = rows[i] * (2 * t**3 - 3 * t**2 + 1) + rows[i + 1] * (3 * t**2 - 2 * t**3) + w * (slope[i] * (t**3 - 2 * t**2 + t) + slope[i + 1] * (t**3 - t**2))
	g = np.exp(-0.5 * (np.arange(-18, 19) / melt) ** 2); g /= g.sum()
	return sum(k * np.roll(out, j, axis=0) for j, k in zip(range(-18, 19), g))
def sides(keys, name=""):
	last = None
	for f in sorted(keys):
		r = np.array(keys[f], float)
		if last is not None and r[3:] @ last[3:] < 0: r[3:] *= -1
		keys[f] = last = r
	assert last[3:] @ keys[min(keys)][3:] > 0, name + " would go round the long way"
	return keys
C = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0.]])
j0, jr, jl = np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0.]]), np.array([[0, 0, 1], [0, 1, 0], [-1, 0, 0.]]), np.array([[0, 0, -1], [0, 1, 0], [1, 0, 0.]])
J = {"Torso": (j0, (0, 0, 0), (0, 0, 0)), "Head": (j0, (0, 1, 0), (0, -.5, 0)), "Right Arm": (jr, (1, .5, 0), (-.5, .5, 0)), "Left Arm": (jl, (-1, .5, 0), (.5, .5, 0)), "Right Leg": (jr, (1, -1, 0), (.5, 1, 0)), "Left Leg": (jl, (-1, -1, 0), (-.5, 1, 0))}
def as_joints(p):  # one frame's world matrices -> the game's joint turns, for the dressed preview
	g = {n: (C @ ((p[n] @ [*Mid[n], 1])[:3] - [0, 0, 3]), C @ p[n][:3, :3] @ C.T) for n in Mid}; row = {}
	for n, (j, on, own) in J.items():
		a, A = (np.zeros(3), np.eye(3)) if n == "Torso" else g["Torso"]; c, Q = g[n]; W = A @ j
		row[n] = [float(v) for v in [*(W.T @ (c + Q @ np.array(own) - a - A @ np.array(on))), *quat(W.T @ Q @ j)]]
	return row
