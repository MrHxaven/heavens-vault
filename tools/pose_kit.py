"""Pose helpers for R6: legs, arms, head and body from plain directions, and the check that one foot is under the weight. x right, y forward, z up; floor 0, hips 2, head 4."""
import numpy as np
from flow_kit import _close
from idle_kit import Mid, Top, about, place, quat, unit
from standing import box, gaze, into, shoulder_gap
def spin(m, at, r): t = np.eye(4); t[:3, :3] = r; t[:3, 3] = np.array(at) - r @ at; return t @ m  # turn round a point in the world
def head(p, turn, chin, tip): p["Head"] = p["Torso"] @ place(gaze(p["Torso"], turn, chin, tip), Top["Head"])
def arm(p, n, way, front):  # way = where the forearm runs, seen from the chest (right, forward, up); its top stays in the shoulder
	s = 1 if n == "Right Arm" else -1; z = -unit(np.array(way, float)); y = np.array(front, float); y = unit(y - (y @ z) * z); m = np.eye(4); m[:3, :3] = np.stack([np.cross(y, z), y, z], 1); m[:3, 3] = np.array([s * 1.28, 0, 3.72]) - z * 0.72 - m[:3, :3] @ Mid[n]
	p[n] = p["Torso"] @ m; p[n][:3, 3] += _close(p, n)
def body(turn, back, side, hips):  # hips = middle of the waist in the world
	r = about((0, 0, 1), turn) @ about((0, 1, 0), side) @ about((1, 0, 0), back); m = np.eye(4); m[:3, :3] = r; m[:3, 3] = np.array(hips) - r @ (0, 0, 2); return m
def leg(p, n, top, way, front):  # top = where the leg starts on the torso (chest space), way = where the shin runs in the world
	x = .5 if n == "Right Leg" else -.5; z = -unit(np.array(way, float)); y = np.array(front, float); y = unit(y - (y @ z) * z); m = np.eye(4); m[:3, :3] = np.stack([np.cross(y, z), y, z], 1)
	m[:3, 3] = (p["Torso"] @ [*top, 1])[:3] - m[:3, :3] @ (x, 0, 2); p[n] = m
def floor(p, n): p_low = box(p, n)[2].min(); return {k: np.block([[m[:3, :3], (m[:3, 3] - (0, 0, p_low))[:, None]], [np.zeros((1, 3)), 1]]) for k, m in p.items()}
def zero(c): return (place(np.array([0, 0, 0, *quat(np.eye(3))]), c) @ [*c, 1])[:3]
def row(m, c): return np.r_[(m @ [*c, 1])[:3] - zero(c), quat(m[:3, :3])]  # the opposite of place()
Sole = {"Right Leg": (0.5, 0, 0), "Left Leg": (-0.5, 0, 0)}
def support(p):  # how far the nearer foot is behind (-) or ahead (+) of her weight, along her lean. Owner: "Once again the legs are behind"
	T = p["Torso"]; lean = (T[:3, :3] @ [0, 0, 1])[:2]; lean = lean if np.linalg.norm(lean) > 0.12 else (T[:3, :3] @ [0, 1, 0])[:2]; lean = lean / np.linalg.norm(lean)
	parts = (("Torso", (0, 0, 3), 2), ("Head", (0, 0, 4.5), .7), ("Right Arm", (1.5, 0, 3), 1), ("Left Arm", (-1.5, 0, 3), 1), ("Right Leg", (.5, 0, 1), 1), ("Left Leg", (-.5, 0, 1), 1))
	weight = sum(w * (p[n] @ [*c, 1])[:2] for n, c, w in parts) / sum(w for *_, w in parts)
	return max(float(((p[n] @ [x, 0, 0, 1])[:2] - weight) @ lean) for n, x in (("Right Leg", .5), ("Left Leg", -.5)))
