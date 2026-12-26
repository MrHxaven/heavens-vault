"""Puts an animation from this kit in the Animation Viewer. With the window open it shows up by itself.
python tools/to_viewer.py moves.json "My Move"     -> tools/anim-viewer/live/My Move.json
moves.json = {"frames": [{"Torso": 4x4, "Head": ..., "Right Arm": ..., "Left Arm": ..., "Right Leg": ..., "Left Leg": ...}, ...], "marks": [["1 Coils", 1], ...]}, what example_snap.py writes. 60 frames a second."""
import json, re, sys
from pathlib import Path
Blocks = {"Torso": ((2, 1, 2), (0, 0, 3)), "Head": ((1.2, 1.2, 1.1), (0, 0, 4.5)), "Right Arm": ((1, 1, 2), (1.5, 0, 3)), "Left Arm": ((1, 1, 2), (-1.5, 0, 3)), "Right Leg": ((1, 1, 2), (.5, 0, 1)), "Left Leg": ((1, 1, 2), (-.5, 0, 1))}  # size and place of every block when he stands still
def film(moves):
	assert moves.get("frames") and all(n in moves["frames"][0] for n in Blocks), "no frames with the six R6 parts in this file"
	home = lambda at: [[1, 0, 0, at[0]], [0, 1, 0, at[1]], [0, 0, 1, at[2]], [0, 0, 0, 1]]
	return dict(fps=60, once=bool(moves.get("once")), marks=[m[:2] for m in moves.get("marks", [])] or [["Start", 1]], boxes={f"0:{n}": dict(size=list(size), home=home(at)) for n, (size, at) in Blocks.items()}, frames=[{f"0:{n}": f[n] for n in Blocks} for f in moves["frames"]])
if __name__ == "__main__":
	if len(sys.argv) < 3: sys.exit(__doc__)
	name = re.sub(r'[<>:"/\\|?*]', "-", sys.argv[2]); out = Path(__file__).resolve().parent / "anim-viewer/live" / f"{name}.json"; out.parent.mkdir(parents=True, exist_ok=True)
	new = out.with_suffix(".new"); new.write_text(json.dumps(film(json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))))); new.replace(out); print("in the viewer:", out.name)
