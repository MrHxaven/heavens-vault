"""Key poses into Blender, and back out after someone fixed them by hand. One pose every 20 frames, with a named marker.
blender -b tools/ClaudeR6.blend --python tools/key_poses.py -- write poses.json poses.blend
blender -b fixed.blend --python tools/key_poses.py -- read fixed.json        the markers say where the poses are"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from claude_r6_pose import *
job, *files = sys.argv[sys.argv.index("--") + 1:]
if job == "write":
	poses = json.load(open(files[0])); act = begin("KeyPoses"); last = len(poses["frames"]) - 1
	for i, p in enumerate(poses["frames"]): put({n: Matrix(m) for n, m in p.items()}, i * 20); sc.timeline_markers.new(poses["marks"][i], frame=start + i * 20)
	finish(act, last * 20, loop=False); sc.frame_set(start); bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(files[1])); print("WROTE", last + 1, "poses")
elif job == "read":
	marks = sorted(sc.timeline_markers, key=lambda m: m.frame); assert marks, "no markers: put one on every key pose"
	json.dump({"marks": [m.name for m in marks], "frames": [{n: [list(r) for r in m] for n, m in shown(mark.frame - start).items()} for mark in marks]}, open(files[0], "w")); print("READ", len(marks), "poses")
else: raise SystemExit("write or read?")
