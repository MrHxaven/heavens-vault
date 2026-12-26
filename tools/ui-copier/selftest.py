#!/usr/bin/env python3
# RefCompare self-test: draws a reference + two "Studio captures" with KNOWN differences,
# runs detect / snap / compare on them and checks the numbers. Run: python selftest.py
# Writes into ./selftest-out (safe to delete).

import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

sys.stdout.reconfigure(encoding="utf-8")
here = Path(__file__).parent
out = here / "selftest-out"
out.mkdir(exist_ok=True)
tool = [sys.executable, str(here / "refcompare.py")]

# name -> (x, y, w, h) in scale of the 16:9 UI area, fill colour, stroke px
Layout = {
	"Panel": ((0.30, 0.20, 0.40, 0.55), (40, 40, 48), 3),
	"Button": ((0.42, 0.65, 0.16, 0.07), (255, 170, 0), 2),
	"Bar": ((0.05, 0.90, 0.50, 0.03), (60, 200, 90), 0),
	"Badge": ((0.80, 0.10, 0.10, 0.10), "gradient", 2),
}
# the "Studio build" gets these known mistakes
Mistakes = {
	"Button": (0.03, 0.0, 0.02, 0.0),   # 3% too far right, 2% too wide
	"Badge": (0.0, 0.02, 0.0, 0.0),     # 2% too low
}


WrongColour = {"Badge": (90, 60, 220)}  # and this wrong colour


def world(size, seed):
	# noisy "3D scene" behind the UI, so detect has to ignore scenery
	rng = np.random.default_rng(seed)
	noise = rng.integers(60, 200, (size[1] // 8, size[0] // 8, 3), dtype=np.uint8)
	return Image.fromarray(noise).resize(size, Image.NEAREST).filter(ImageFilter.GaussianBlur(1.2))


def draw(size, uiArea, mistakes, seed):
	img = world(size, seed)
	d = ImageDraw.Draw(img)
	ax, ay, aw, ah = uiArea
	boxes = {}
	for name, (box, fill, stroke) in Layout.items():
		x, y, w, h = box
		mx, my, mw, mh = mistakes.get(name, (0, 0, 0, 0))
		x, y, w, h = x + mx, y + my, w + mw, h + mh
		px0, py0 = ax + x * aw, ay + y * ah
		px1, py1 = px0 + w * aw, py0 + h * ah
		if stroke:
			d.rectangle([px0 - stroke, py0 - stroke, px1 + stroke - 1, py1 + stroke - 1], fill=(0, 0, 0))
		fill = WrongColour.get(name, fill) if mistakes else fill
		if fill == "gradient":
			for row in range(round(py0), round(py1)):
				t = (row - py0) / max(1, py1 - py0)
				d.line([(px0, row), (px1 - 1, row)], fill=(round(150 + 60 * t), round(60 + 40 * t), 220))
		else:
			d.rectangle([px0, py0, px1 - 1, py1 - 1], fill=fill)
		if name == "Button":
			d.text((px0 + (px1 - px0) * 0.35, py0 + (py1 - py0) * 0.3), "PLAY", fill=(255, 255, 255))
		boxes[name] = {"x": px0, "y": py0, "w": px1 - px0, "h": py1 - py0}
	return img, boxes


def run(args):
	r = subprocess.run(tool + args, capture_output=True, text=True, encoding="utf-8")
	if r.returncode != 0:
		print(r.stdout, r.stderr)
		raise SystemExit("[SelfTest] command failed: %s" % " ".join(args))
	return r.stdout


fails = []


def check(what, ok):
	print(("  ✅ " if ok else "  ❌ ") + what)
	if not ok:
		fails.append(what)


# 1. reference (1920x1080) + a same-size capture with the known mistakes
ref, refBoxes = draw((1920, 1080), (0, 0, 1920, 1080), {}, 1)
ref.save(out / "ref.png")
cap, capBoxes = draw((1920, 1080), (0, 0, 1920, 1080), Mistakes, 2)
cap.save(out / "cap.png")
(out / "cap.studio.json").write_text(json.dumps({"viewport": [1920, 1080], "elements": capBoxes}))

# 2. a WIDER capture (2400x1080): the UI sits in a centred 16:9 area, like an aspect-constrained Container
wide, wideBoxes = draw((2400, 1080), (240, 0, 1920, 1080), Mistakes, 3)
wide.save(out / "cap_wide.png")
(out / "cap_wide.studio.json").write_text(json.dumps({"viewport": [2400, 1080], "elements": wideBoxes}))

print("[SelfTest] detect on the reference")
run(["detect", str(out / "ref.png"), "--out", str(out)])
found = json.loads((out / "ref.boxes.json").read_text())["boxes"]


def nearest(box):
	return min(found, key=lambda f: sum(abs(a - b) for a, b in zip(f["box"], box)))


spec = {"elements": {}}
for name, (box, fill, stroke) in Layout.items():
	f = nearest(box)
	err = max(abs(a - b) for a, b in zip(f["box"], box))
	check("%s found as box %d, worst side off by %.3f%%" % (name, f["id"], err * 100), err < 0.003)
	spec["elements"][name] = {"box": f["box"]}
(out / "spec.json").write_text(json.dumps(spec, indent=1))

print("[SelfTest] snap a rough Button box")
text = run(["snap", str(out / "ref.png"), "0.425,0.655,0.15,0.06"])
snapped = json.loads(text.split("box: ")[1].splitlines()[0])
err = max(abs(a - b) for a, b in zip(snapped, Layout["Button"][0]))
check("snap lands within 0.2%% of the real Button (off by %.3f%%)" % (err * 100), err < 0.002)

for capName in ("cap", "cap_wide"):
	print("[SelfTest] compare %s" % capName)
	text = run(["compare", "--ref", str(out / "ref.png"), "--cap", str(out / (capName + ".png")),
		"--spec", str(out / "spec.json"), "--studio", str(out / (capName + ".studio.json")), "--out", str(out)])
	def number(pattern):
		m = re.search(pattern, text)
		return float(m.group(1)) if m else None

	wider = number(r"Button: ([\d.]+)% too wide")
	right = number(r"Button: [^\n]*left edge ([\d.]+)% too far right")
	lower = number(r"Badge: [^\n]*top edge ([\d.]+)% too low")
	check("Button reported %s%% too wide (true 2%%)" % wider, wider is not None and abs(wider - 2) < 0.2)
	check("Button reported %s%% too far right (true 3%%)" % right, right is not None and abs(right - 3) < 0.2)
	check("Badge reported %s%% too low (true 2%%)" % lower, lower is not None and abs(lower - 2) < 0.2)
	check("Badge's wrong colour is reported", re.search(r"Badge: [^\n]*colour #5a3cdc, should be #", text) is not None)
	check("Panel OK", "✅ Panel: OK" in text)
	check("Bar OK", "✅ Bar: OK" in text)
	if capName == "cap_wide":
		check("wide capture was centre-cropped", "centre-cropped" in text)

print("[SelfTest] %s" % ("ALL PASSED" if not fails else "%d FAILED" % len(fails)))
sys.exit(1 if fails else 0)
