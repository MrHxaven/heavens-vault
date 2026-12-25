"""What did they change? My key poses next to the ones they fixed. Write it down in My Corrections as "I did / they did".
python tools/compare_poses.py poses.json fixed.json"""
import json, sys
import numpy as np
from idle_kit import Mid
from pose_kit import support
from standing import Half, box, shoulder_gap
def facts(p):
	T = p["Torso"]; R, face, B = T[:3, :3], p["Head"][:3, 1], np.linalg.inv(T); hips, up = (T @ [0, 0, 2, 1])[:3], R[:, 2]; ahead = R[:, 1] * (1, 1, 0); ahead = ahead / max(np.linalg.norm(ahead), 1e-6); right = np.cross(ahead, (0, 0, 1))
	out = {"hips height": hips[2], "body turned left": np.degrees(np.arctan2(-R[0, 1], R[1, 1])), "body leans forward": np.degrees(np.arctan2(up @ ahead, up[2])), "body tips right": np.degrees(np.arctan2(up @ right, up[2])),
		"head turned left": np.degrees(np.arctan2(-face[0], face[1])), "face up": np.degrees(np.arcsin(np.clip(face[2], -1, 1))), "foot under the weight": support(p)}
	for n, s in (("Right Arm", 1), ("Left Arm", -1)): hand = (B @ p[n] @ [s * 1.5, 0, 2, 1])[:3]; out.update({n + ": hand out": hand[0] * s, n + ": hand forward": hand[1], n + ": hand height": hand[2], n + ": shoulder gap": shoulder_gap(p, n)})
	for n, x in (("Right Leg", .5), ("Left Leg", -.5)): foot = (p[n] @ [x, 0, 0, 1])[:3] - hips; out.update({n + ": foot ahead of the hips": foot @ ahead, n + ": foot to the right": foot @ right, n + ": lowest point": box(p, n)[2].min(), n + ": shin tilt": np.degrees(np.arccos(np.clip(p[n][2, 2], -1, 1)))})
	return out
Angles = ("turned", "leans", "tips", "face", "tilt")
mine, theirs = (json.load(open(f)) for f in sys.argv[1:3]); names = {m: i for i, m in enumerate(mine["marks"])}
for name, q in zip(theirs["marks"], theirs["frames"]):
	if name not in names: print("\n##", name, "| a new pose they added"); continue
	a, b = ({n: np.array(m, float) for n, m in f.items()} for f in (mine["frames"][names.pop(name)], q))
	moved = {n: max(np.linalg.norm(((a[n] - b[n]) @ [*(np.array(Mid[n]) + np.array(d) * Half[n]), 1])[:3]) for d in np.ndindex(2, 2, 2)) for n in Mid}
	print("\n##", name, "|", "moved: " + ", ".join("%s %.2f" % (n, v) for n, v in moved.items() if v > 0.03) if max(moved.values()) > 0.03 else "they left it alone")
	A, B = facts(a), facts(b)
	for k in A:
		angle = any(w in k for w in Angles); d = B[k] - A[k]; d = (d + 180) % 360 - 180 if angle else d
		if abs(d) > (3 if angle else 0.08): print(("  %s: %.0f -> %.0f degrees" if angle else "  %s: %.2f -> %.2f studs") % (k, A[k], B[k]))
for name in names: print("\n##", name, "| they removed it")
