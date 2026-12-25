"""Heaven's pose library: real R6 poses, some Heaven's own and some from free-licence open sources, to start from instead of guessing.
python tools/pose_library.py                         the clips, with how many frames each has
python tools/pose_library.py find "chest < -40 and lean > 10 and right_arm_up > .3" out.png   poses described in numbers, as numbered pictures
python tools/pose_library.py near my-pose.json out.png                                        the real poses closest to yours
python tools/pose_library.py show "Uppercut:20" "Dash 1:8" out.png                            these poses, front and side
From a script: get("Uppercut:20") -> {block: 4x4}, standing at 0,0 and looking along +y. flip=True mirrors it. The same kind of pose pose_kit.py makes.
Words for find: chest (degrees, + = turned to his left), lean (+ = forward), side (+ = to his right), hips (height over the lower foot),
right_foot / left_foot (height of that foot), and for right_arm, left_arm, right_leg, left_leg: _right, _front, _up = where it points (1 = fully).
Use a WHOLE pose with its own legs. Never put pieces of different poses together: that looks like a gingerbread man."""
import json, sys
from pathlib import Path
import numpy as np
Order = ["Torso", "Head", "Right Arm", "Left Arm", "Right Leg", "Left Leg"]; Swap = [0, 1, 3, 2, 5, 4]; Flip = np.diag([-1., 1, 1, 1])
Size = {"Torso": (2, 1, 2), "Head": (1.2, 1.2, 1.2)}; Mid = [(0, 0, 3), (0, 0, 4.6), (1.5, 0, 3), (-1.5, 0, 3), (.5, 0, 1), (-.5, 0, 1)]
Home = [np.array([[1, 0, 0, x], [0, 1, 0, y], [0, 0, 1, z], [0, 0, 0, 1]], float) for x, y, z in Mid]
Boxes = {n: {"size": Size.get(n, (1, 1, 2)), "home": h.tolist()} for n, h in zip(Order, Home)}
_store = np.load(Path(__file__).with_name("poses.npz")); Name, Frame = _store["name"], _store["frame"]
M = np.zeros((len(Name), 6, 4, 4)); M[:, :, :3] = _store["M"]; M[:, :, 3, 3] = 1

def straight(m):  # stands at 0,0 and looks along +y
	v = m[1, :2, 1] if np.linalg.norm(m[1, :2, 1]) > .35 else m[0, :2, 1]; a = np.arctan2(v[0], v[1]); c, s = np.cos(a), np.sin(a)
	r = np.eye(4); r[:2, :2] = [[c, -s], [s, c]]; hip = r @ m[0] @ [0, 0, 2, 1]; r[:2, 3] = -hip[:2]; return r @ m
def mirror(m): return np.stack([Flip @ m[i] @ Flip for i in Swap])
def soles(m): return [min((m[i] @ [x * .5 + a, b, 0, 1])[2] for a in (-.5, .5) for b in (-.5, .5)) for i, x in ((4, 1), (5, -1))]
def clip(word):  # the shortest name that has the word
	hit = [n for n in sorted({str(n) for n in Name}, key=len) if word.lower() == n.lower()] or [n for n in sorted({str(n) for n in Name}, key=len) if word.lower() in n.lower()]
	if not hit: sys.exit(f'No clip called "{word}". Run it without words for the list.')
	return hit[0]
def spot(ref):  # "Uppercut:20" -> the row with the nearest frame
	word, _, at = ref.rpartition(":"); rows = np.flatnonzero(Name == clip(word or ref)); return rows[np.abs(Frame[rows] - int(at if word else 0)).argmin()]
def get(ref, flip=False): m = M[spot(ref)]; return dict(zip(Order, straight(mirror(m)) if flip else m.copy()))
def feature(m):
	r, l = soles(m); z = min(r, l); hip = (m[0] @ [0, 0, 2, 1])[:3]; feet = [(m[i] @ [x * .5, 0, 0, 1])[:3] - [hip[0], hip[1], z] for i, x in ((4, 1), (5, -1))]
	return np.r_[m[0][:3, 2] * 1.6, m[0][:3, 1] * 1.6, m[1][:3, 1] * .7, m[2][:3, 2], m[3][:3, 2], m[4][:3, 2] * 1.2, m[5][:3, 2] * 1.2, (hip[2] - z) * .9, feet[0] * .28, feet[1] * .28]
def apart(rows, many, gap=16):  # each from another moment
	out = []
	for i, flip, off in rows:
		if any(Name[i] == Name[j] and abs(int(Frame[i]) - int(Frame[j])) < gap for j, *_ in out): continue
		out.append((i, flip, off))
		if len(out) == many: break
	return out
def near(pose, many=8):
	q = feature(straight(np.stack([np.array(pose[n], float) for n in Order]))); both = np.array([[feature(m), feature(straight(mirror(m)))] for m in M]); d = np.linalg.norm(both - q, axis=2)
	return apart(((i, bool(d[i].argmin()), float(d[i].min())) for i in d.min(1).argsort()), many)
def find(test, many=12):
	T, deg = M[:, 0], np.degrees; feet = np.array([soles(m) for m in M]); low = feet.min(1)
	Words = dict(chest=deg(np.arctan2(-T[:, 0, 1], T[:, 1, 1])), lean=deg(np.arctan2(T[:, 1, 2], T[:, 2, 2])), side=deg(np.arctan2(T[:, 0, 2], T[:, 2, 2])), hips=(T @ [0, 0, 2, 1])[:, 2] - low, right_foot=feet[:, 0] - low, left_foot=feet[:, 1] - low)
	for n, i in (("right_arm", 2), ("left_arm", 3), ("right_leg", 4), ("left_leg", 5)): Words.update({f"{n}_{w}": -M[:, i, j, 2] for j, w in enumerate(("right", "front", "up"))})
	ok = np.ones(len(M), bool)
	for part in test.split(" and "):  # "word < number" or "word > number"
		word, sign, number = part.split()
		if word not in Words or sign not in "<>": sys.exit(f'I don\'t know "{part}". Words: ' + ", ".join(Words))
		ok &= Words[word] < float(number) if sign == "<" else Words[word] > float(number)
	return apart(((i, False, 0.) for i in np.flatnonzero(ok)), many)
def picture(rows, out):
	from quick_look import draw, label, look, sheet
	pics = []
	for k, (i, flip, _) in enumerate(rows):
		pose = straight(mirror(M[i])) if flip else M[i]; body = dict(zip(Order, pose)); z = min(soles(pose)); body = {n: np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, -z], [0, 0, 0, 1]]) @ m for n, m in body.items()}
		for eye, side in (((2.5, 11, 4), "front"), ((11, 1, 3.6), "side")): pics.append(label(draw(body, Boxes, look(eye, (0, 0, 2.6)), 34, 300, 300), f"{k + 1}  {Name[i]}:{Frame[i]}{' mirrored' if flip else ''}  {side}", 13))
	sheet(pics, 4).save(out); print(f"{len(rows)} poses, front and side: {out}")
if __name__ == "__main__":
	say = sys.argv[1:]
	if not say:
		for n in np.unique(Name):
			if not n.startswith("Fixed"): print(f"{n}: 0 to {Frame[Name == n].max()}")
		print(f'Fixed by hand 1 to {sum(str(n).startswith("Fixed") for n in Name)}: single key poses that Heaven corrected'); print(len(M), "poses")
	elif len(say) < 3 or say[0] not in ("find", "near", "show"): sys.exit(__doc__)
	else:
		rows = find(say[1]) if say[0] == "find" else near(json.load(open(say[1]))) if say[0] == "near" else [(spot(r), False, 0.) for r in say[1:-1]]
		if not rows: sys.exit("No pose fits all of that. Ask for a little less.")
		picture(rows, say[-1])
