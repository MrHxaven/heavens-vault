"""Body, forearm, shin and gaze for idles made from nothing (Unit C, Unit D). World as in idle_kit. Claude 2026-12-22."""
import numpy as np
from idle_kit import Limbs, Mid, Top, about, as_row, place, quat, swing, unit
def body(up=0, turn=0, lean=0, tip=0, side=0, on=0):  # bends at the hips; + = up, to her left, back, to her right
	r = about((0, 0, 1), turn) @ about((0, 1, 0), tip) @ about((1, 0, 0), lean); return np.array([*(np.array([side, on, 2 + up]) + r @ (0, 0, 1.0)), *quat(r)])
def forearm(hand, elbow, front=(0, 1, 0)):  # row round the arm's middle
	z = unit(np.array(elbow, float) - hand); y = np.array(front, float); y = unit(y - (y @ z) * z); return np.array([*(np.array(hand) + z), *quat(np.stack([np.cross(y, z), y, z], 1))])
def shin(m, x, foot, yaw=0, knee=0.5, lift=0):  # foot = where the sole is; the knee end goes forward when the hips sink
	foot = np.array([*foot, lift], float); hip = (m @ [x, 0, 2, 1])[:3]; h = min(np.linalg.norm(hip - foot), 2); r = about((0, 0, 1), yaw)
	z = unit(hip + r @ (0, 1, 0) * knee * np.sqrt(max(0, 4 - h * h)) - foot); t = np.eye(4); t[:3, :3] = swing((0, 0, 1), z) @ r; t[:3, 3] = foot - t[:3, :3] @ [x, 0, 0]
	t[2, 3] += max(0, lift - min((t @ [x + a, b, 0, 1])[2] for a in (-.5, .5) for b in (-.5, .5))); return t
def gaze(m, turn, chin, tip): return np.array([0, 0, 4, *quat(m[:3, :3].T @ about((0, 0, 1), turn) @ about((0, 1, 0), tip) @ about((1, 0, 0), chin))])  # where the face points, in the world; + = left, up, to her right
Half = {"Torso": (1, .5, 1), "Head": (.6, .6, .55), "Left Arm": (.5, .5, 1), "Right Arm": (.5, .5, 1), "Right Leg": (.5, .5, 1), "Left Leg": (.5, .5, 1)}
def into(p, n, pts): return (np.array(Half[n]) - np.abs((np.linalg.inv(p[n]) @ pts)[:3].T - Mid[n])).min(1).max()  # how deep world points are in a limb
grid = np.array([(x, y, z) for x in np.linspace(-1, 1, 5) for y in np.linspace(-1, 1, 5) for z in np.linspace(-1, 1, 9)])
def box(p, n): return p[n] @ np.hstack([grid * Half[n] + Mid[n], np.ones((len(grid), 1))]).T
def shoulder_gap(p, n):  # studs of air between the torso's shoulder corner and the arm (owner 2026-12-22: "do NOT put gaps here looks unrealistic"); keep it near 0
	s = 1 if n == "Right Arm" else -1; edge = p["Torso"] @ np.array([(s, y, z, 1) for y in (-.25, 0, .25) for z in (3.5, 3.75, 4)]).T
	q = np.abs((np.linalg.inv(p[n]) @ edge)[:3].T - Mid[n]) - Half[n]; return np.linalg.norm(np.maximum(q, 0), axis=1).min()
def report(frames, props, points):
	pairs = [("Right Arm", "Torso"), ("Left Arm", "Torso"), ("Right Arm", "Head"), ("Left Arm", "Head"), ("Left Arm", "Right Arm"), ("Head", "Torso"), ("Left Leg", "Torso"), ("Right Leg", "Torso"), ("Left Arm", "Left Leg")]
	print("inside each other:", "; ".join("%s/%s %.2f @%d" % (a, b, d.max(), 3 * d.argmax()) for a, b in pairs for d in [np.array([into(p, b, box(p, a)) for p in frames[::3]])]))
	for k, pts in points.items():
		w = [m @ pts for m in props[k]]; print(k, "deepest in", "; ".join("%s %.2f @%d" % (n, d.max(), 3 * d.argmax()) for n in Mid for d in [np.array([into(p, n, q) for p, q in zip(frames[::3], w[::3])])] if d.max() > 0), "| lowest %.2f @%d" % min((q[2].min(), i) for i, q in enumerate(w)))
	print("shoulder gaps (want 0):", "; ".join("%s %.2f @%d" % (n, max(g), int(np.argmax(g))) for n in ("Right Arm", "Left Arm") for g in [[shoulder_gap(p, n) for p in frames]]))
	print("arm ends off the shoulder:", "; ".join("%s %.2f" % (n, max(np.linalg.norm(((p[n] - p["Torso"]) @ [*Top[n], 1])[:3]) for p in frames)) for n in ("Right Arm", "Left Arm")))
