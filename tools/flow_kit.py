"""The layers every skill is built from: knowledge/MAKE_EVERYTHING_FLOW.md. Taken from the approved kneel_flow.py (a skill v6). World as in idle_kit; clips here do not loop. Claude 2026-12-22."""
import numpy as np
from idle_kit import Mid, about, place, quat, rot, swing, track, unit
from standing import Half, box, into, shoulder_gap
pad = 60
def run(keys, last, melt=4.5):  # a soft curve through the keys; rows of 7 are place + turn and go the short way round
	rows = {f + pad: np.array(r, float) for f, r in keys.items()}; rows = {0: rows[min(rows)], **rows, last + 2 * pad - 1: rows[max(rows)]}
	if len(rows[0]) == 7:
		before = None
		for f in sorted(rows):
			if before is not None and before[3:] @ rows[f][3:] < 0: rows[f] = np.r_[rows[f][:3], -rows[f][3:]]
			before = rows[f]
	return track(rows, last + 2 * pad, melt)[pad:pad + last + 1]
def sharp(keys, last, hits, melt=4.5):  # soft everywhere, crisp only at the blow. hits: (first frame, last frame, fade)
	a, b = run(keys, last, melt), run(keys, last, 0.8); i = np.arange(last + 1); w = np.max([np.clip(1 - np.maximum(np.maximum(lo - i, i - hi), 0) / fade, 0, 1) for lo, hi, fade in hits], 0); w = (w * w * (3 - 2 * w))[:, None]
	if a.shape[1] == 7: b[:, 3:] *= np.where((a[:, 3:] * b[:, 3:]).sum(1) < 0, -1, 1)[:, None]
	out = a + (b - a) * w
	if a.shape[1] == 7: out[:, 3:] /= np.linalg.norm(out[:, 3:], axis=1)[:, None]
	return out
def mix(a, b, w): b = np.r_[b[:3], b[3:] * (1 if a[3:] @ b[3:] >= 0 else -1)]; return a + (b - a) * w
def steps(spots, last):  # (frame, (x, y, toes)) ...: a foot is down, or on its way to the next spot -> x, y, lift, toes
	out = np.zeros((last + 1, 4))
	for (a, p), (b, q) in zip(spots, spots[1:]):
		p, q = np.array(p, float), np.array(q, float); far = np.hypot(*(q - p)[:2])
		for i in range(a, b + 1): u = (i - a) / (b - a); e = u * u * u * (10 - 15 * u + 6 * u * u); x, y, toes = p + (q - p) * e; out[i] = [x, y, min(0.22 * far, 0.24) * np.sin(np.pi * u) ** 2, toes]
	return out
def leg(foot, top, n):  # the sole stands where the foot is, the shin follows the hip
	x, y, lift, toes = foot; d = unit(np.array(top) - [x, y, 0]); lean = np.sqrt(max(0, 1 - d[2] ** 2)); A = swing((0, 0, 1), d) @ about((0, 0, 1), toes)
	low = min((A @ (a, c, 0))[2] for a in (-.5, .5) for c in (-.5, .5)); return place(np.array([x, y, lift - low - 0.04 - 0.16 * lean, *quat(A)]), (Mid[n][0], 0, 0))
def _close(p, n):  # how far the arm has to move so its top touches the shoulder
	s = 1 if n == "Right Arm" else -1; edge = p["Torso"] @ np.array([(s, y, z, 1) for y in (-.25, 0, .25) for z in (3.5, 3.75, 4)]).T; q = (np.linalg.inv(p[n]) @ edge)[:3].T - Mid[n]; o = q - np.clip(q, -np.array(Half[n]), Half[n]); return p[n][:3, :3] @ o[np.linalg.norm(o, axis=1).argmin()]
def shoulders(frames):  # no gap at the shoulder, ever, and no jump while closing it
	for n in ("Right Arm", "Left Arm"):
		for soft in (2.5, 1.2, 0.5, 0.3):
			d = np.array([_close(p, n) for p in frames]); g = np.exp(-0.5 * (np.arange(-8, 9) / soft) ** 2); g /= g.sum(); d = np.stack([np.convolve(np.pad(d[:, k], 8, "edge"), g, "valid") for k in range(3)], 1)
			for p, v in zip(frames, d): p[n][:3, 3] += v
def checks(frames):
	print("shoulder gap at most:", {n: "%.2f @%d" % max((shoulder_gap(p, n), i) for i, p in enumerate(frames)) for n in ("Right Arm", "Left Arm")})
	for a, b in (("Right Arm", "Head"), ("Left Arm", "Head"), ("Right Arm", "Torso"), ("Left Arm", "Torso"), ("Right Arm", "Left Arm"), ("Right Arm", "Right Leg"), ("Left Arm", "Left Leg"), ("Right Leg", "Left Leg"), ("Right Leg", "Torso"), ("Left Leg", "Torso")): d = np.array([into(p, b, box(p, a)) for p in frames]); print("%s in %s %.2f @%d" % (a, b, d.max(), d.argmax()), end=" | ")
	low = np.array([min(box(p, n)[2].min() for n in Mid) for p in frames]); print("\nlowest corner %.2f @%d" % (low.min(), low.argmin()), "| least contact %.2f @%d" % (low.max(), low.argmax()))
	print("leg top off the hip:", {n: "%.2f @%d" % max((np.linalg.norm(((p[n] - p["Torso"]) @ [x, 0, 2, 1])[:3]), i) for i, p in enumerate(frames)) for n, x in (("Right Leg", .5), ("Left Leg", -.5))})
