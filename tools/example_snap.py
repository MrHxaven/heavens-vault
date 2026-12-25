"""Snap (free skill, plain R6), full clip: coil, high side kick (hit at 27), nothing happens, the same turn carries him round until his back is to them, he looks over his shoulder and snaps (76). Then it explodes. 60 fps, plays once.
The left foot holds him from the coil to the snap and only turns on the spot; the right leg hangs from the hip while it is off the floor.
v2: owner on v1's coil and kick: "I guess power? idk the name for it - too slow, feels soft", timing, no impact or weight. Now a deeper sink, floor to hit in 11 frames instead of 16, fastest right at the hit, hips first, the body drives into it and holds the blow. From the turn on it is v1, 8 frames earlier.
python tools/example_snap.py moves.json
blender -b tools/ClaudeR6.blend --python tools/moves_to_claude_rig.py -- moves.json Snap snap.blend"""
import json, os, sys
import numpy as np
from pose_kit import Sole, about, arm, body, floor, head, leg as limb, row, spin, support, unit
from flow_kit import checks, mix, run, sharp, shoulders
from idle_kit import Mid, Top, as_joints, quat, rot, place
R, L, Arms = "Right Leg", "Left Leg", ("Right Arm", "Left Arm")
coil, hit, snap, last = 13, 27, 76, 132
def moved(p, foot):  # the whole pose shifted so its left foot stands on the given spot
	d = np.array(foot) - (p[L] @ [-.5, 0, 0, 1])[:2]; q = {n: m.copy() for n, m in p.items()}
	for m in q.values(): m[:2, 3] += d
	return q
def bend(p, lean=0, turn=0, up=0):  # upper body round the hips; + = back, his left, up
	hips = (p["Torso"] @ [0, 0, 2, 1])[:3]; r = about((0, 0, 1), turn) @ about(unit(p["Torso"][:3, 0]), lean); q = {n: m.copy() for n, m in p.items()}
	for n in ("Torso", "Head", *Arms): q[n] = spin(p[n], hips, r); q[n][2, 3] += up
	return q
side = {"Torso": body(82, 0, -34, (0, 0, 2))}
limb(side, "Left Leg", (-.35, 0, 2.05), (0.04, 0.06, -1), (-1, 0.2, 0)); limb(side, "Right Leg", (.55, 0, 2.3), (0, 1, 0.42), (-1, 0, 0))
head(side, 0, 0, -8); arm(side, "Right Arm", (0.15, -0.55, -0.82), (0, 0, 1)); arm(side, "Left Arm", (0.62, 0.78, -0.12), (0, 0, 1))
side = floor(side, "Left Leg")
A = {n: np.array(m) for n, m in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "coil-pose.json"))).items()}; spot = (A[L] @ [-.5, 0, 0, 1])[:2]
K1 = moved(side, spot); S = {"Torso": body(152, 15, 11, (0, 0, 1.93))}  # v3, owner: "a little fix on the pose to have more aura": one hip, a wide open stance instead of two straight legs side by side, one hand behind his back
limb(S, L, (-.42, 0, 2.05), (0.10, 0.04, -1), (-1, -0.45, 0)); limb(S, R, (.5, .05, 2.08), (-0.42, 0.36, -0.86), (-0.75, 0.45, 0)); head(S, 60, -16, 12)
arm(S, "Right Arm", (0.94, -0.10, 0.34), (0, 0, 1)); arm(S, "Left Arm", (0.42, -0.42, -0.80), (0, 1, 0)); S = moved(floor(S, L), spot)
begin = bend(A, 22, 26, 0.22); head(begin, 0, -6, 0)
sink = bend(A, -8, -14, -0.16); head(sink, 0, -8, 0)
K = {"Torso": body(90, 0, -43, (0, 0, 2))}; limb(K, L, (-.35, 0, 2.05), (0.04, -0.20, -1), (-1, 0.2, 0)); limb(K, R, (.6, 0, 2.3), (0, 1, 0.36), (-1, 0, 0)); head(K, 0, 0, -10)  # hips in front of the standing foot: his weight goes INTO the kick
arm(K, "Right Arm", (0.10, -0.75, -0.65), (0, 1, 0)); arm(K, "Left Arm", (0.30, 0.90, -0.30), (0, 0, 1)); K = moved(floor(K, L), spot)
press = bend(K, 0, 4, 0); press[R] = spin(press[R], (K[R] @ [.5, 0, 2, 1])[:3], np.eye(3)); press[R][:3, 3] += 0.14 * unit((K[R] @ [.5, 0, 0, 1])[:3] - (K[R] @ [.5, 0, 2, 1])[:3])
chamber = {"Torso": body(30, 4, -14, (0, 0, 2))}; limb(chamber, L, (-.4, 0, 2.05), (0.05, 0.02, -1), (-0.6, 1, 0)); limb(chamber, R, (.5, .1, 2.45), (0.30, 0.10, -0.95), (0, 1, 0.2)); head(chamber, 0, -4, 0)  # knee pulled in and up, so the kick has room to shoot out
arm(chamber, "Right Arm", (0.35, -0.45, -0.85), (0, 1, 0)); arm(chamber, "Left Arm", (0.62, 0.78, -0.05), (0, 0, 1)); chamber = moved(floor(chamber, L), spot)
deep = bend(K1, 0, 5, 0.02)
down = {"Torso": body(122, -9, -6, (0, 0, 1.86))}; limb(down, L, (-.4, 0, 2.05), (0.02, 0.02, -1), (-1, -0.3, 0)); limb(down, R, (.5, 0, 2.1), (0.30, 0.42, -0.86), (-0.8, 0.2, 0)); head(down, 40, -14, 0)
arm(down, "Right Arm", (0.30, 0.25, -0.92), (0, 1, 0)); arm(down, "Left Arm", (-0.30, -0.20, -0.93), (0, 1, 0)); down = moved(floor(down, L), spot)
ready = bend(S, 2, -5, -0.05); arm(ready, "Right Arm", (0.58, 0.78, 0.12), (0, 0, 1)); head(ready, 52, -16, 8)
flick = {n: m.copy() for n, m in S.items()}; arm(flick, "Right Arm", (0.90, -0.18, 0.50), (0, 0, 1))
rest = bend(S, 4, 7, -0.03); arm(rest, "Right Arm", (0.72, -0.18, -0.66), (0, 0, 1)); head(rest, 56, -14, 14)
def rows(p): return {"Torso": row(p["Torso"], (0, 0, 2)), **{n: row(np.linalg.inv(p["Torso"]) @ p[n], c) for n, c in (("Head", Top["Head"]), *((a, Mid[a]) for a in Arms))}, **{n: row(p[n], c) for n, c in Sole.items()}, "Hang": row(np.linalg.inv(p["Torso"]) @ p[R], (.5, 0, 2))}
h = hit; Plan = {"Torso": {0: begin, coil: A, 18: sink, 23: chamber, h: K, h + 4: press, h + 10: deep, h + 25: down, h + 45: ready, h + 53: S, last + 6: rest},
	"Head": {0: begin, coil + 1: A, 19: sink, 24: chamber, h: K, h + 5: press, h + 11: deep, h + 29: down, h + 43: ready, h + 55: S, last + 8: rest},
	"Right Arm": {0: begin, coil + 2: A, 19: sink, 24: chamber, h + 1: K, h + 5: press, h + 11: deep, h + 28: down, h + 45: ready, snap: flick, h + 57: S, last + 4: rest},
	"Left Arm": {0: begin, coil + 3: A, 19: sink, 25: chamber, h + 1: K, h + 6: press, h + 12: deep, h + 31: down, h + 49: ready, h + 61: S, last + 8: rest},
	L: {0: A, 17: A, 23: chamber, h: K, h + 6: K, h + 12: K1, h + 25: down, h + 39: S, last: S}, R: {0: A, 19: A, h + 25: S, last: S},
	"Hang": {0: A, 17: A, 24: chamber, h: K, h + 4: press, h + 10: deep, h + 19: down, h + 27: S, last: S}}
Hits_ = {"Torso": ((24, h + 3, 2),), "Hang": ((24, h + 3, 2),), "Head": ((24, h + 3, 2),), "Right Arm": ((24, h + 4, 2), (snap - 3, snap + 1, 3)), "Left Arm": ((24, h + 4, 2),), L: ((24, h + 3, 2),)}
Row = {n: sharp({f: rows(p)[n] for f, p in keys.items()}, last, Hits_[n]) if n in Hits_ else run({f: rows(p)[n] for f, p in keys.items()}, last) for n, keys in Plan.items()}
def ease(u): u = np.clip(u, 0, 1); return u * u * (3 - 2 * u)
frames = []
for i in range(last + 1):
	t = 2 * np.pi * (i + 8) / 50; much = np.interp(i, [0, 13, 18, h + 25, h + 57], [0.8, 0.5, 0.2, 0.3, 1.4]); b, late, later = (np.sin(t - d) * much for d in (0, 0.6, 1.1)); shift = np.sin(t / 2 + 0.5) * much
	r = Row["Torso"][i].copy(); r[:3] += [0.04 * shift, 0.02 * b, 0.035 * b]; r[3:] = quat(about((0, 0, 1), 2.5 * shift) @ rot(r[3:]) @ about((0, 1, 0), 1.3 * shift) @ about((1, 0, 0), 2.0 * b)); m = place(r, (0, 0, 2)); p = {"Torso": m}
	k = Row["Head"][i].copy(); k[3:] = quat(rot(k[3:]) @ about((0, 0, 1), -2 * shift) @ about((1, 0, 0), -2.2 * late)); p["Head"] = m @ place(k, Top["Head"])
	for n, s in (("Right Arm", 1), ("Left Arm", -1)): a = Row[n][i].copy(); a[2] += 0.03 * late; a[3:] = quat(about((0, 1, 0), s * -2 * later) @ about((1, 0, 0), 2.5 * later) @ rot(a[3:])); p[n] = m @ place(a, Mid[n])
	p[L] = place(Row[L][i], Sole[L]); free = ease((i - 16) / 7) * (1 - ease((i - h - 19) / 8))  # 1 = the right leg hangs from the hip, 0 = it stands on the floor
	stand, hang = place(Row[R][i], Sole[R]), m @ place(Row["Hang"][i], (.5, 0, 2)); p[R] = place(mix(row(stand, Sole[R]), row(hang, Sole[R]), free), Sole[R]); q = p[R]; q[:3, :3] /= np.linalg.norm(q[:3, :3], axis=0)
	frames.append(p)
shoulders(frames)
if __name__ == "__main__":
	checks(frames); foot = np.array([(p[L] @ [-.5, 0, 0, 1])[:3] for p in frames]); toe = np.array([(p[R] @ [.5, 0, 0, 1])[:3] for p in frames])
	print("left foot wanders %.2f, height %.2f to %.2f" % (np.linalg.norm(foot[:, :2] - spot, axis=1).max(), foot[:, 2].min(), foot[:, 2].max()), "| right foot at the hit", toe[hit].round(2), "| fastest", np.linalg.norm(np.diff(toe, axis=0), axis=1).argmax())
	Marks = {0: "1 Begins", coil: "2 Coils", 23: "3 Knee up", hit: "4 KICK", h + 25: "5 Foot down, turning", h + 45: "6 Arm ready", snap: "7 SNAP", last: "8 End"}
	json.dump({"fps": 60, "once": True, "marks": [[v, f + 1] for f, v in Marks.items()], "must": list(range(last + 1)), "frames": [{n: q.tolist() for n, q in p.items()} for p in frames], "props": {}}, open(sys.argv[1], "w"))
	bad = [i for i, p in enumerate(frames) if support(p) < -0.35]; print("frames with both legs behind (want none):", bad)
