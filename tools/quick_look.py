"""Pictures of block bodies in a blink, without Blender: for storyboards, comparing poses, checking a camera. Claude 2026-12-23.
draw(frame, boxes, cam, zoom) -> picture. frame = {name: 4x4 world move}, boxes = {name: {size, home}}, cam = 4x4 (right, up, back, place), zoom = vertical degrees. All as in the moves json. A box may also have tip = how thick its far end (+y) still is, and color = 0 to 1 (pointer.py uses both)."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
Limb = {"Head": (205, 205, 212), "Torso": (150, 152, 160), "Right Arm": (232, 145, 40), "Left Arm": (50, 130, 200), "Right Leg": (205, 62, 62), "Left Leg": (45, 145, 80)}; Second = (222, 168, 176); Thing = (235, 238, 245)
Sun = np.array([.45, -.55, .75]) / np.linalg.norm([.45, -.55, .75]); Faces = np.array([[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]); Corner = np.array([[a, b, c] for a in (-.5, .5) for b in (-.5, .5) for c in (-.5, .5)])
# Heaven's R6 template (2026-12-24: "put this texture on ur rigs"), Roblox's own shirt picture folded round the blocks: a box with skin = "Right Arm" wears it, pale = 0 to 1. Red front, blue back, green his right, yellow his left, light blue up, orange down = hand and sole. An arm only shows its elbow (U) and its hand (D), its sides are plain (Heaven, 2026-12-26). The same in anim-viewer/app.html
Picture = None  # the shirt picture for a box with a skin is not in this kit, plain colours are
_One, _Two = dict(R=(151, 355), B=(85, 355), L=(19, 355), F=(217, 355), U=(217, 289), D=(217, 485)), dict(F=(308, 355), L=(374, 355), B=(440, 355), R=(506, 355), U=(308, 289), D=(308, 485)); _Bare = {k: (0, 559) for k in "FBLR"}; Skins = {"Torso": dict(F=(231, 74), R=(165, 74), L=(361, 74), B=(427, 74), U=(231, 8), D=(231, 204)), "Right Arm": {**_One, **_Bare}, "Right Leg": _One, "Left Arm": {**_Two, **_Bare}, "Left Leg": _Two}
def cloth(skin, size, q, n):  # q = spots on the block seen from its middle, n = which way that side looks
	i = int(np.argmax(np.abs(n))); k = ("RL", "FB", "UD")[i][int(n[i] < 0)]; s = np.sign(n[i]); a = np.zeros(3); a[i] = s; u = np.array([0, 0, 1.]) if i < 2 else np.array([0, -s, 0]); e = np.cross(u, a); w, h = np.abs(e) @ size, np.abs(u) @ size; x, y = Skins[skin][k]
	return Picture[np.clip(y + (.5 - q @ u / h) * round(h) * 64, y, y + round(h) * 64 - 1).astype(int), np.clip(x + (.5 + q @ e / w) * round(w) * 64, x, x + round(w) * 64 - 1).astype(int)]
def color(name):
	who, _, part = name.rpartition(":"); part = part.split("#")[0]; return Second if who == "1" and part in Limb else Limb.get(part, Thing)
def look(eye, at, tilt=0.):
	back = np.array(eye, float) - at; back /= np.linalg.norm(back); right = np.cross((0, 0, 1.), back); right /= np.linalg.norm(right); m = np.eye(4); c, s = np.cos(np.radians(tilt)), np.sin(np.radians(tilt)); m[:3, :3] = np.stack([right, np.cross(back, right), back], 1) @ np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]]); m[:3, 3] = eye; return m
def draw(frame, boxes, cam, zoom, w=480, h=270, colors=None, sky=(58, 62, 74), ground=((66, 70, 82), (74, 79, 92)), skip=()):
	cam = np.array(cam, float); R, eye = cam[:3, :3], cam[:3, 3]; f = h / 2 / np.tan(np.radians(zoom) / 2); xs, ys = np.meshgrid(np.arange(w) + .5 - w / 2, h / 2 - np.arange(h) - .5); rays = np.stack([xs / f, ys / f, -np.ones_like(xs)], -1) @ R.T
	pic = np.empty((h, w, 3)); pic[:] = sky; deep = np.full((h, w), 1e9); t = np.where(rays[..., 2] < -1e-6, -eye[2] / np.where(rays[..., 2] < -1e-6, rays[..., 2], -1), 1e9); on = (t > 0) & (t < 1e8)
	p = eye[None, None, :2] + rays[..., :2] * np.where(on, t, 0)[..., None]; tile = (np.floor(p[..., 0] / 2) + np.floor(p[..., 1] / 2)) % 2; fade = np.clip(t / 90, 0, 1)[..., None]; base = np.where(tile[..., None] > 0, ground[0], ground[1]) * (1 - fade) + np.array(sky) * fade; pic[on] = base[on]; deep[on] = t[on]
	for n, m in frame.items():
		if n not in boxes or any(s in n for s in skip): continue
		home = np.array(boxes[n]["home"], float); M = np.array(m, float) @ home; c = Corner * np.array(boxes[n]["size"], float) * np.where(Corner[:, 1:2] > 0, [[boxes[n].get("tip", 1), 1, boxes[n].get("tip", 1)]], 1); P = c @ M[:3, :3].T + M[:3, 3]; V = (P - eye) @ R; tint = np.array((colors or {}).get(n) or (colors or {}).get(n.split(":")[0] + ":") or [255 * v for v in boxes[n].get("color", ())] or color(n), float); mid = P.mean(0)
		for face in Faces:
			q = V[face]; N = np.cross(P[face[1]] - P[face[0]], P[face[2]] - P[face[0]]); N /= np.linalg.norm(N) + 1e-12; N = N if N @ (P[face].mean(0) - mid) > 0 else -N
			if N @ (P[face].mean(0) - eye) >= 0 or (q[:, 2] > -.05).any(): continue  # shortcut: a face that crosses the lens is left out, fine for checking
			u = q[:, 0] / -q[:, 2] * f + w / 2; v = h / 2 - q[:, 1] / -q[:, 2] * f; x0, x1, y0, y1 = max(int(u.min()), 0), min(int(u.max()) + 2, w), max(int(v.min()), 0), min(int(v.max()) + 2, h)
			if x0 >= x1 or y0 >= y1: continue
			gx, gy = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); e = [(u[(i + 1) % 4] - u[i]) * (gy - v[i]) - (v[(i + 1) % 4] - v[i]) * (gx - u[i]) for i in range(4)]; inside = np.all([a >= 0 for a in e], 0) | np.all([a <= 0 for a in e], 0)
			ray = rays[y0:y1, x0:x1]; down = ray @ N; t = ((P[face[0]] - eye) @ N) / np.where(np.abs(down) < 1e-9, 1e-9, down); hit = inside & (t < deep[y0:y1, x0:x1]) & (t > 0); shade = tint * (.55 + .45 * max(N @ Sun, 0) + .12 * N[2])
			
			if "skin" in boxes[n]: c_ = cloth(boxes[n]["skin"], np.array(boxes[n]["size"], float), (eye + ray[hit] * t[hit][:, None] - M[:3, 3]) @ M[:3, :3], N @ M[:3, :3]); pale = boxes[n].get("pale", 0); shade = (c_ * (1 - pale) + np.array([255, 204, 219]) * pale) * (.62 + .45 * max(N @ Sun, 0))
			pic[y0:y1, x0:x1][hit] = shade; deep[y0:y1, x0:x1][hit] = t[hit]
	return Image.fromarray(np.clip(pic, 0, 255).astype("uint8"))
def label(pic, text, size=15, color_=(255, 230, 120)):
	d = ImageDraw.Draw(pic); font = ImageFont.truetype("arialbd.ttf", size); d.rectangle((0, 0, d.textlength(text, font) + 8, size + 5), fill=(12, 12, 16)); d.text((4, 1), text, fill=color_, font=font); return pic
def sheet(pics, cols, gap=5, back=(14, 14, 18)):
	w, h = pics[0].size; rows = -(-len(pics) // cols); s = Image.new("RGB", (cols * (w + gap) + gap, rows * (h + gap) + gap), back)
	for i, p in enumerate(pics): s.paste(p, (gap + i % cols * (w + gap), gap + i // cols * (h + gap)))
	return s
