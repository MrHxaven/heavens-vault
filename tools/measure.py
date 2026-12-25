"""Measures a whole move: is the hit the fastest moment, does it ever stop, is a foot under the weight, does anything clip?
python tools/measure.py moves.json      good numbers do not prove it looks good, they only catch mistakes"""
import json, sys
import numpy as np
from flow_kit import checks
from pose_kit import support
End = {"Torso": (0, 0, 4), "Head": (0, 0, 5), "Right Arm": (1.5, 0, 2), "Left Arm": (-1.5, 0, 2), "Right Leg": (.5, 0, 0), "Left Leg": (-.5, 0, 0)}  # shoulders' height, top of the head, hands, feet
clip = json.load(open(sys.argv[1])); frames = [{n: np.array(m, float) for n, m in f.items()} for f in clip["frames"]]; fps = clip.get("fps", 60)
speed = {n: np.linalg.norm(np.diff([(p[n] @ [*e, 1])[:3] for p in frames], axis=0), axis=1) for n, e in End.items()}; body = np.max(list(speed.values()), 0)
print("%d frames, %.1f s. Key poses:" % (len(frames), len(frames) / fps), ", ".join("%s @%d" % (n, f) for n, f in clip.get("marks", ())))
for n, v in speed.items(): print("%-9s fastest %.2f studs a frame, going into frame %d" % (n, v.max(), v.argmax() + 2))  # frames counted from 1, as in Blender
still = body < 0.012; longest = run = 0
for q in still: run = run + 1 if q else 0; longest = max(longest, run)
print("whole body still: %.0f%% of the time, longest %d frames (Heaven's clips: about 1%%)" % (100 * still.mean(), longest))
behind = [i + 1 for i, p in enumerate(frames) if support(p) < -0.35]; print("both legs behind the weight:", behind or "never")
checks(frames)
