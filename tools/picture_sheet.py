"""One picture with many frames of an animation, for Claude or Codex to look at. No Blender, no Studio, and far fewer tokens than a screenshot per frame.
python tools/picture_sheet.py moves.json sheet.png [frames, like 0,10,20] [degrees]     no frames = 8 across the whole move; 25 = front, 90 = his right side, 205 = back"""
import json, math, sys
import numpy as np
from quick_look import draw, label, look, sheet
from to_viewer import film
from tokens_saved import count
if __name__ == "__main__":
	if len(sys.argv) < 3: sys.exit(__doc__)
	d = film(json.load(open(sys.argv[1], encoding="utf-8"))); F = d["frames"]; turn = math.radians(float(sys.argv[4]) if len(sys.argv) > 4 else 25)
	at = [int(f) for f in sys.argv[3].split(",")] if len(sys.argv) > 3 else sorted({round(i * (len(F) - 1) / 7) for i in range(8)})
	def picture(f):
		mid = (np.array(F[f]["0:Torso"]) @ [0, 0, 2.8, 1])[:3]; return label(draw(F[f], d["boxes"], look(mid + [math.sin(turn) * 12, math.cos(turn) * 12, 1.5], mid), 32), str(f), 13)
	sheet([picture(f) for f in at], min(len(at), 4)).save(sys.argv[2]); count("animation", len(at)); print(sys.argv[2], len(at), "frames")
