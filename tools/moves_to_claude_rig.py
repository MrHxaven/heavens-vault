"""Keys a moves.json (world move of every block per frame) on my own rig. Claude 2026-12-22.
blender -b ClaudeR6.blend --python-exit-code 1 --python moves_to_claude_rig.py -- <moves.json> <action name> <out.blend>"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from claude_r6_pose import *

clip, name, out = sys.argv[sys.argv.index("--") + 1:]
clip = json.load(open(clip))
plan = [{n: Matrix(m) for n, m in f.items()} for f in clip["frames"]]
length, act = len(plan) - 1, begin(name)
for f in sorted(set(range(0, length + 1, 3)) | set(clip.get("must", ())) | {length}):
	put(plan[f], f)
finish(act, length, loop=not clip.get("once"))  # "once": true = a skill, plays once
for text, frame in clip["marks"]:
	sc.timeline_markers.new(text, frame=frame)
sc.render.fps = clip["fps"]
print("RIG keys vs plan %.4f; your poses %.5f; loop %.5f" % (max(miss(shown(f), plan[f])[0] for f in range(0, length, 2)), max(miss(shown(f), plan[f])[0] for f in clip.get("must", (0,))), miss(shown(length), shown(0))[0]))
sc.frame_set(start)
bpy.ops.wm.save_as_mainfile(filepath=out)
