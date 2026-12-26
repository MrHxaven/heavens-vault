#!/usr/bin/env python3
# RefCompare: measure a UI reference screenshot, then compare a Studio capture against it.
# Commands: grid, detect, snap, compare (python refcompare.py <command> -h). Guide: README.md.
# Needs only Pillow + numpy.

import argparse
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont


# ============================================================
# SETTINGS
# ============================================================
workLongSide = 2000        # detect/snap shrink bigger images to this (speed); 1080p runs at full size for exact edges
flatThreshold = 14         # neighbour colour step below this counts as "flat" (same surface)
minAreaShare = 0.0004      # detect ignores regions under 0.04% of the image
minFill = 0.55             # region pixels / its box: lower = not a rectangle (scenery, text)
colourTolerance = 12       # compare: a colour channel may be this many steps (of 255) off
tolerance = 0.5            # compare: differences under this many % of the screen count as OK
reportSize = (1920, 1080)  # compare also gives px at this screen size
boxColours = [(255, 64, 160), (64, 220, 255), (255, 200, 0), (120, 255, 90), (190, 120, 255), (255, 120, 60)]
refColour, studioColour = (255, 40, 200), (60, 255, 90)


# ============================================================
# HELPERS
# ============================================================
def load(path):
	return Image.open(path).convert("RGB")


def font(size):
	for name in ("arialbd.ttf", "arial.ttf", "DejaVuSans-Bold.ttf"):
		try:
			return ImageFont.truetype(name, size)
		except OSError:
			continue
	return ImageFont.load_default()


def outDir(image, wanted):
	folder = Path(wanted) if wanted else Path(image).with_suffix("").parent / (Path(image).stem + ".refcompare")
	folder.mkdir(parents=True, exist_ok=True)
	return folder


def hexColour(rgb):
	return "#%02x%02x%02x" % tuple(int(round(c)) for c in rgb)


def label(draw, xy, text, fill, size=16):
	# text with a black outline so it reads on any background
	draw.text(xy, text, fill=fill, font=font(size), stroke_width=3, stroke_fill=(0, 0, 0))


def workCopy(img):
	w, h = img.size
	factor = min(1.0, workLongSide / max(w, h))
	if factor < 1.0:
		img = img.resize((max(1, round(w * factor)), max(1, round(h * factor))), Image.LANCZOS)
	return np.asarray(img).astype(np.int16)


def flatMask(arr):
	# True where a pixel matches all 4 neighbours closely (inside a surface, not on an edge)
	step = np.zeros(arr.shape[:2], np.int16)
	dx = np.abs(np.diff(arr, axis=1)).max(axis=2)
	dy = np.abs(np.diff(arr, axis=0)).max(axis=2)
	step[:, :-1] = np.maximum(step[:, :-1], dx)
	step[:, 1:] = np.maximum(step[:, 1:], dx)
	step[:-1, :] = np.maximum(step[:-1, :], dy)
	step[1:, :] = np.maximum(step[1:, :], dy)
	return step < flatThreshold


def parseBox(text, w, h):
	# "x,y,w,h" in scale (0-1) or percent ("12%,…") or px (any value > 1.5)
	parts = [p.strip() for p in text.split(",")]
	if len(parts) != 4:
		raise SystemExit("[RefCompare] a box is x,y,w,h")
	values = []
	for i, p in enumerate(parts):
		size = w if i % 2 == 0 else h
		if p.endswith("%"):
			values.append(float(p[:-1]) / 100)
		else:
			v = float(p)
			values.append(v / size if v > 1.5 else v)
	return values


def scaleBox(box):
	return [round(v, 4) for v in box]


def pct(v):
	return "%.2f%%" % (v * 100)


# ============================================================
# GRID
# ============================================================
def cmdGrid(args):
	img = load(args.image).convert("RGBA")
	w, h = img.size
	layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
	draw = ImageDraw.Draw(layer)
	fontSize = max(12, round(min(w, h) / 55))
	for p in range(0, 101, args.step):
		major = p % 10 == 0
		colour = (255, 255, 255, 170) if major else (255, 255, 255, 70)
		width = 2 if major else 1
		x, y = round(w * p / 100), round(h * p / 100)
		draw.line([(x, 0), (x, h)], fill=colour, width=width)
		draw.line([(0, y), (w, y)], fill=colour, width=width)
	out = Image.alpha_composite(img, layer)
	draw = ImageDraw.Draw(out)
	for p in range(0, 101, 10):
		x, y = round(w * p / 100), round(h * p / 100)
		label(draw, (min(x + 3, w - fontSize * 3), 2), "%d" % p, (255, 255, 0), fontSize)
		label(draw, (2, min(y + 2, h - fontSize - 2)), "%d" % p, (0, 255, 255), fontSize)
	path = outDir(args.image, args.out) / (Path(args.image).stem + ".grid.png")
	out.convert("RGB").save(path)
	print("[RefCompare] grid: %s (%dx%d, lines every %d%%; yellow = x%%, cyan = y%%)" % (path, w, h, args.step))


# ============================================================
# DETECT
# ============================================================
def labelRegions(mask, arr):
	# Connected regions of flat pixels, row runs + union-find (no scipy/opencv needed)
	h, w = mask.shape
	parent = []

	def find(i):
		while parent[i] != i:
			parent[i] = parent[parent[i]]
			i = parent[i]
		return i

	def union(a, b):
		ra, rb = find(a), find(b)
		if ra != rb:
			parent[max(ra, rb)] = min(ra, rb)

	runs = []
	prev = []
	for y in range(h):
		row = mask[y]
		edges = np.diff(np.concatenate(([0], row.astype(np.int8), [0])))
		starts, ends = np.flatnonzero(edges == 1), np.flatnonzero(edges == -1)
		if len(starts) == 0:
			prev = []
			continue
		cum = np.cumsum(arr[y], axis=0)
		cur = []
		j = 0
		for s, e in zip(starts.tolist(), ends.tolist()):
			lab = len(parent)
			parent.append(lab)
			while j < len(prev) and prev[j][1] <= s:
				j += 1
			k = j
			while k < len(prev) and prev[k][0] < e:
				union(lab, prev[k][2])
				k += 1
			total = cum[e - 1] - (cum[s - 1] if s > 0 else 0)
			cur.append((s, e, lab))
			runs.append((y, s, e, lab, total))
		prev = cur

	regions = {}
	for y, s, e, lab, total in runs:
		root = find(lab)
		r = regions.get(root)
		if r is None:
			regions[root] = r = {"x0": s, "x1": e, "y0": y, "y1": y + 1, "count": 0, "sum": np.zeros(3, np.int64)}
		r["x0"], r["x1"] = min(r["x0"], s), max(r["x1"], e)
		r["y0"], r["y1"] = min(r["y0"], y), max(r["y1"], y + 1)
		r["count"] += e - s
		r["sum"] += total
	return regions


def edgeColour(arr, box):
	# colour just outside the box: median of 2 px out at each side's middle
	h, w = arr.shape[:2]
	x0, y0, x1, y1 = box
	cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
	picks = []
	for px, py in ((x0 - 2, cy), (x1 + 1, cy), (cx, y0 - 2), (cx, y1 + 1)):
		if 0 <= px < w and 0 <= py < h:
			picks.append(arr[py, px])
	return hexColour(np.median(np.array(picks), axis=0)) if picks else None


def overlap(a, b):
	ax0, ay0, ax1, ay1 = a
	bx0, by0, bx1, by1 = b
	iw, ih = max(0, min(ax1, bx1) - max(ax0, bx0)), max(0, min(ay1, by1) - max(ay0, by0))
	inter = iw * ih
	union = (ax1 - ax0) * (ay1 - ay0) + (bx1 - bx0) * (by1 - by0) - inter
	return inter / union if union else 0


def cmdDetect(args):
	img = load(args.image)
	W, H = img.size
	arr = workCopy(img)
	h, w = arr.shape[:2]
	regions = labelRegions(flatMask(arr), arr)

	found = []
	for r in regions.values():
		bw, bh = r["x1"] - r["x0"], r["y1"] - r["y0"]
		if r["count"] < minAreaShare * w * h or bw < 4 or bh < 4:
			continue
		if bw > 0.985 * w and bh > 0.985 * h:
			continue
		fill = r["count"] / (bw * bh)
		if fill < args.min_fill:
			continue
		# the flat region sits 1 px inside each edge (edge pixels aren't flat), so grow it back by 1
		box = (max(0, r["x0"] - 1), max(0, r["y0"] - 1), min(w, r["x1"] + 1), min(h, r["y1"] + 1))
		found.append({"box": box, "area": (box[2] - box[0]) * (box[3] - box[1]), "fill": fill, "colour": r["sum"] / r["count"]})

	# same box twice (a panel + its inner fill): keep the bigger
	found.sort(key=lambda f: -f["area"])
	kept = []
	for f in found:
		if all(overlap(f["box"], k["box"]) < 0.92 for k in kept):
			kept.append(f)
	kept = kept[: args.max]

	results = []
	for i, f in enumerate(kept, 1):
		x0, y0, x1, y1 = f["box"]
		box = [x0 / w, y0 / h, (x1 - x0) / w, (y1 - y0) / h]
		results.append({
			"id": i,
			"box": scaleBox(box),
			"px": [round(box[0] * W), round(box[1] * H), round(box[2] * W), round(box[3] * H)],
			"fill": hexColour(f["colour"]),
			"edge": edgeColour(arr, f["box"]),
			"areaPct": round(box[2] * box[3] * 100, 2),
			"rectness": round(f["fill"], 2),
		})

	folder = outDir(args.image, args.out)
	stem = Path(args.image).stem
	(folder / (stem + ".boxes.json")).write_text(json.dumps({"image": str(Path(args.image).resolve()), "size": [W, H], "boxes": results}, indent=1))

	shown = img.copy()
	draw = ImageDraw.Draw(shown)
	fontSize = max(12, round(min(W, H) / 60))
	for r in results:
		x, y, bw, bh = r["px"]
		colour = boxColours[(r["id"] - 1) % len(boxColours)]
		draw.rectangle([x, y, x + bw - 1, y + bh - 1], outline=colour, width=2)
		label(draw, (x + 3, y + 2), str(r["id"]), colour, fontSize)
	shown.save(folder / (stem + ".boxes.png"))

	print("[RefCompare] detect: %d boxes in %s (%dx%d)" % (len(results), stem, W, H))
	print("  id   x%      y%      w%      h%      fill     edge     area%")
	for r in results:
		b = r["box"]
		print("  %-4d %-7s %-7s %-7s %-7s %-8s %-8s %s" % (r["id"], pct(b[0]), pct(b[1]), pct(b[2]), pct(b[3]), r["fill"], r["edge"] or "-", r["areaPct"]))
	print("  -> %s\n  -> %s" % (folder / (stem + ".boxes.png"), folder / (stem + ".boxes.json")))


# ============================================================
# SNAP
# ============================================================
def strongestEdge(arr, axis, lo, hi, a0, a1):
	# the column (axis=x) or row (axis=y) in [lo, hi) with the biggest colour step, over span [a0, a1)
	best, bestAt = -1.0, None
	for c in range(max(1, lo), hi):
		if axis == "x":
			if c >= arr.shape[1]:
				break
			strength = np.abs(arr[a0:a1, c] - arr[a0:a1, c - 1]).max(axis=1).mean()
		else:
			if c >= arr.shape[0]:
				break
			strength = np.abs(arr[c, a0:a1] - arr[c - 1, a0:a1]).max(axis=1).mean()
		if strength > best:
			best, bestAt = strength, c
	return bestAt, best


def cmdSnap(args):
	img = load(args.image)
	W, H = img.size
	arr = workCopy(img)
	h, w = arr.shape[:2]
	for text in args.box:
		bx, by, bw, bh = parseBox(text, W, H)
		x0, y0, x1, y1 = round(bx * w), round(by * h), round((bx + bw) * w), round((by + bh) * h)
		rx, ry = max(2, round(args.reach / 100 * w)), max(2, round(args.reach / 100 * h))
		# side spans: the middle 70% of the side, so corners and neighbours don't win
		vy0, vy1 = y0 + (y1 - y0) * 15 // 100, max(y0 + (y1 - y0) * 85 // 100, y0 + 2)
		hx0, hx1 = x0 + (x1 - x0) * 15 // 100, max(x0 + (x1 - x0) * 85 // 100, x0 + 2)
		left, sl = strongestEdge(arr, "x", x0 - rx, x0 + rx + 1, vy0, vy1)
		right, sr = strongestEdge(arr, "x", x1 - rx, x1 + rx + 1, vy0, vy1)
		top, st = strongestEdge(arr, "y", y0 - ry, y0 + ry + 1, hx0, hx1)
		bottom, sb = strongestEdge(arr, "y", y1 - ry, y1 + ry + 1, hx0, hx1)
		box = [left / w, top / h, (right - left) / w, (bottom - top) / h]
		inside = arr[top + 2:bottom - 2, left + 2:right - 2].reshape(-1, 3)
		fill = hexColour(np.median(inside, axis=0)) if len(inside) else "-"
		weak = min(sl, sr, st, sb) < 20
		print("[RefCompare] snap %s -> x %s y %s w %s h %s | px %d,%d,%d,%d | fill %s%s" % (
			text, pct(box[0]), pct(box[1]), pct(box[2]), pct(box[3]),
			round(box[0] * W), round(box[1] * H), round(box[2] * W), round(box[3] * H), fill,
			"  (a side had no clear edge, check it on the grid)" if weak else ""))
		print("  box: %s" % json.dumps(scaleBox(box)))


# ============================================================
# COMPARE
# ============================================================
def fitPair(ref, cap, mode):
	# Bring both to one canvas. "crop" centre-crops the wider/taller one to the other's aspect,
	# which matches centred UI held by a UIAspectRatioConstraint (this game's Containers).
	rw, rh = ref.size
	cw, ch = cap.size
	ra, ca = rw / rh, cw / ch
	refCrop, capCrop = (0, 0, rw, rh), (0, 0, cw, ch)
	note = None
	if abs(ra - ca) / ra > 0.015:
		note = "aspect differs: reference %.3f, capture %.3f" % (ra, ca)
		if mode == "crop":
			if ca > ra:
				nw = round(ch * ra)
				capCrop = ((cw - nw) // 2, 0, (cw - nw) // 2 + nw, ch)
			else:
				nh = round(cw / ra)
				capCrop = (0, (ch - nh) // 2, cw, (ch - nh) // 2 + nh)
			note += " -> capture centre-cropped to %dx%d" % (capCrop[2] - capCrop[0], capCrop[3] - capCrop[1])
		else:
			note += " -> stretched (edge-anchored UI will look off)"
	capFit = cap.crop(capCrop).resize((rw, rh), Image.LANCZOS)
	return ref.crop(refCrop), capFit, capCrop, note


def toCanvas(box, size, crop):
	# a scale box of the full image -> scale box of the cropped canvas
	w, h = size
	cx0, cy0, cx1, cy1 = crop
	x, y, bw, bh = box[0] * w, box[1] * h, box[2] * w, box[3] * h
	return [(x - cx0) / (cx1 - cx0), (y - cy0) / (cy1 - cy0), bw / (cx1 - cx0), bh / (cy1 - cy0)]


def describe(name, ref, got):
	dx, dy = got[0] - ref[0], got[1] - ref[1]
	dw, dh = got[2] - ref[2], got[3] - ref[3]
	t = tolerance / 100
	notes = []
	if abs(dw) > t:
		notes.append("%s too %s" % (pct(abs(dw)), "wide" if dw > 0 else "narrow"))
	if abs(dh) > t:
		notes.append("%s too %s" % (pct(abs(dh)), "tall" if dh > 0 else "short"))
	if abs(dx) > t:
		notes.append("left edge %s too far %s" % (pct(abs(dx)), "right" if dx > 0 else "left"))
	if abs(dy) > t:
		notes.append("top edge %s too %s" % (pct(abs(dy)), "low" if dy > 0 else "high"))
	return notes, (dx, dy, dw, dh)


def middleColour(arr, box):
	# the usual colour inside a piece (median), away from its edges
	h, w = arr.shape[:2]
	x, y, bw, bh = box[0] * w, box[1] * h, box[2] * w, box[3] * h
	part = arr[max(0, round(y + bh * 0.1)):round(y + bh * 0.9), max(0, round(x + bw * 0.1)):round(x + bw * 0.9)].reshape(-1, 3)
	return np.median(part, axis=0) if len(part) else None


def cmdCompare(args):
	global tolerance
	tolerance = args.tol
	ref, cap = load(args.ref), load(args.cap)
	refFit, capFit, capCrop, note = fitPair(ref, cap, args.fit)
	W, H = refFit.size
	folder = outDir(args.cap, args.out)
	stem = Path(args.cap).stem

	# 1. overlay + diff + side by side
	overlay = Image.blend(refFit, capFit, args.alpha)
	a, b = np.asarray(refFit).astype(np.int16), np.asarray(capFit).astype(np.int16)
	delta = np.abs(a - b).max(axis=2)
	grey = np.asarray(refFit.convert("L")).astype(np.float32) * 0.35
	heat = np.stack([np.clip(grey + delta * 2.2, 0, 255), grey, grey], axis=2).astype(np.uint8)
	diff = Image.fromarray(heat)
	sbs = Image.new("RGB", (W * 2 + 8, H), (20, 20, 20))
	sbs.paste(refFit, (0, 0))
	sbs.paste(capFit, (W + 8, 0))
	d = ImageDraw.Draw(sbs)
	label(d, (10, 8), "Reference", (255, 255, 255), max(14, H // 40))
	label(d, (W + 18, 8), "Studio", (255, 255, 255), max(14, H // 40))
	changed = float((delta > 40).mean() * 100)

	# 2. named boxes: spec (reference) vs studio (AbsolutePosition dump)
	rows = []
	if args.spec and args.studio:
		spec = json.loads(Path(args.spec).read_text())
		studio = json.loads(Path(args.studio).read_text())
		vw, vh = studio["viewport"]
		refSize = ref.size
		# studio boxes are px of the viewport; the capture shows that same viewport
		d = ImageDraw.Draw(overlay)
		fontSize = max(12, H // 55)
		for name, item in spec.get("elements", {}).items():
			got = studio.get("elements", {}).get(name)
			refBox = toCanvas(item["box"], (1, 1), (0, 0, 1, 1))
			if not got:
				rows.append((name, None, None, ["not found in Studio dump"]))
				continue
			gotScale = [got["x"] / vw, got["y"] / vh, got["w"] / vw, got["h"] / vh]
			gotBox = toCanvas(gotScale, cap.size, capCrop)
			notes, deltas = describe(name, refBox, gotBox)
			want, have = middleColour(a, refBox), middleColour(b, gotBox)
			if want is not None and have is not None and np.abs(want - have).max() > colourTolerance:
				notes.append("colour %s, should be %s" % (hexColour(have), hexColour(want)))
			rows.append((name, refBox, gotBox, notes or ["OK"]))
			for box, colour in ((refBox, refColour), (gotBox, studioColour)):
				x, y, bw, bh = box[0] * W, box[1] * H, box[2] * W, box[3] * H
				d.rectangle([x, y, x + bw, y + bh], outline=colour, width=2)
			label(d, (refBox[0] * W + 3, refBox[1] * H + 2), name, refColour, fontSize)
		label(d, (8, H - fontSize * 2 - 6), "pink = reference   green = Studio", (255, 255, 255), fontSize)

	paths = {}
	for key, image in (("overlay", overlay), ("diff", diff), ("sidebyside", sbs)):
		paths[key] = folder / ("%s.%s.png" % (stem, key))
		image.save(paths[key])

	print("[RefCompare] compare: %s vs %s" % (Path(args.ref).name, Path(args.cap).name))
	if note:
		print("  ⚠️ " + note)
	print("  pixels that differ a lot: %.1f%% of the screen" % changed)
	if rows:
		sx, sy = reportSize
		bad = 0
		for name, refBox, gotBox, notes in rows:
			if refBox is None:
				print("  ❌ %s: %s" % (name, notes[0]))
				bad += 1
				continue
			ok = notes == ["OK"]
			bad += 0 if ok else 1
			print("  %s %s: %s" % ("✅" if ok else "❌", name, "; ".join(notes)))
			print("      ref    x %s y %s w %s h %s" % (pct(refBox[0]), pct(refBox[1]), pct(refBox[2]), pct(refBox[3])))
			print("      studio x %s y %s w %s h %s  (at %dx%d: %+d, %+d px, size %+d x %+d px)" % (
				pct(gotBox[0]), pct(gotBox[1]), pct(gotBox[2]), pct(gotBox[3]), sx, sy,
				round((gotBox[0] - refBox[0]) * sx), round((gotBox[1] - refBox[1]) * sy),
				round((gotBox[2] - refBox[2]) * sx), round((gotBox[3] - refBox[3]) * sy)))
		print("  %d of %d elements off by more than %.2f%%" % (bad, len(rows), tolerance))
	for key, path in paths.items():
		print("  -> %s: %s" % (key, path))


# ============================================================
# MAIN
# ============================================================
def main():
	parser = argparse.ArgumentParser(description="Measure UI reference screenshots and compare Studio captures against them.")
	sub = parser.add_subparsers(dest="command", required=True)

	p = sub.add_parser("grid", help="draw a % ruler over an image")
	p.add_argument("image")
	p.add_argument("--step", type=int, default=5, help="line every N %% (default 5)")
	p.add_argument("--out")
	p.set_defaults(run=cmdGrid)

	p = sub.add_parser("detect", help="find panels/buttons/bars and measure them")
	p.add_argument("image")
	p.add_argument("--max", type=int, default=60)
	p.add_argument("--min-fill", type=float, default=minFill)
	p.add_argument("--out")
	p.set_defaults(run=cmdDetect)

	p = sub.add_parser("snap", help="tighten rough boxes onto the real edges")
	p.add_argument("image")
	p.add_argument("box", nargs="+", help="x,y,w,h in scale (0.1), percent (10%%) or px")
	p.add_argument("--reach", type=float, default=2.0, help="search this many %% either side (default 2)")
	p.set_defaults(run=cmdSnap)

	p = sub.add_parser("compare", help="overlay a Studio capture on the reference and list differences")
	p.add_argument("--ref", required=True)
	p.add_argument("--cap", required=True)
	p.add_argument("--spec", help="JSON: named reference boxes (see README)")
	p.add_argument("--studio", help="JSON from studio_boxes.luau")
	p.add_argument("--fit", choices=["crop", "stretch"], default="crop")
	p.add_argument("--alpha", type=float, default=0.5)
	p.add_argument("--tol", type=float, default=tolerance, help="OK below this many %% (default 0.5)")
	p.add_argument("--out")
	p.set_defaults(run=cmdCompare)

	args = parser.parse_args()
	sys.stdout.reconfigure(encoding="utf-8")
	args.run(args)


if __name__ == "__main__":
	main()
