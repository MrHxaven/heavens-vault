"""Three rough key poses to show before building anything: wind-up, hit, ending. Copy this file and change the numbers.
python tools/rough_poses.py poses.json
Turn + = to his left, back + = leaning back, side + = to his right; studs and degrees. Directions are (right, forward, up): for legs in the world, for arms seen from his chest."""
import json, sys
import numpy as np
from pose_kit import arm, body, floor, head, leg, shoulder_gap, support
R, L = "Right Leg", "Left Leg"
def pose(hips, stand, left_leg, right_leg, right_arm, left_arm, look):  # stand = the leg that is on the floor
	p = {"Torso": body(*hips)}; leg(p, L, *left_leg); leg(p, R, *right_leg); head(p, *look)
	arm(p, "Right Arm", *right_arm); arm(p, "Left Arm", *left_arm); return floor(p, stand)
Poses = {  # from "Snap": hips (turn, back, side, where), legs (top, way the shin runs, way the foot points), arms (way the forearm runs, way its front looks), look (turn, chin, tip)
	"1 Knee up": pose((30, 4, -14, (0, 0, 2)), L, ((-.4, 0, 2.05), (0.05, 0.02, -1), (-0.6, 1, 0)), ((.5, .1, 2.45), (0.30, 0.10, -0.95), (0, 1, 0.2)), ((0.35, -0.45, -0.85), (0, 1, 0)), ((0.62, 0.78, -0.05), (0, 0, 1)), (0, -4, 0)),
	"2 KICK": pose((90, 0, -43, (0, 0, 2)), L, ((-.35, 0, 2.05), (0.04, -0.20, -1), (-1, 0.2, 0)), ((.6, 0, 2.3), (0, 1, 0.36), (-1, 0, 0)), ((0.10, -0.75, -0.65), (0, 1, 0)), ((0.30, 0.90, -0.30), (0, 0, 1)), (0, 0, -10)),
	"3 Snap": pose((152, 15, 11, (0, 0, 1.93)), L, ((-.42, 0, 2.05), (0.10, 0.04, -1), (-1, -0.45, 0)), ((.5, .05, 2.08), (-0.42, 0.36, -0.86), (-0.75, 0.45, 0)), ((0.94, -0.10, 0.34), (0, 0, 1)), ((0.42, -0.42, -0.80), (0, 1, 0)), (60, -16, 12)),
}
for name, p in Poses.items():
	s = support(p); print(name, "| foot under the weight %.2f%s" % (s, "  <-- BOTH LEGS BEHIND, fix it" if s < -0.35 else ""), "| shoulder gaps", *("%.2f" % shoulder_gap(p, n) for n in ("Right Arm", "Left Arm")))
json.dump({"marks": list(Poses), "frames": [{n: m.tolist() for n, m in p.items()} for p in Poses.values()]}, open(sys.argv[1], "w"))
