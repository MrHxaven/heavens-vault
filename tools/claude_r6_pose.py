"""Keying helpers for ClaudeR6.blend (Claude 2026-12-22). Used by the clip files that animate.py runs.
A pose is a dict: block name -> world 4x4 that moves the block from its rest place (torso centre z 3, floor z 0, facing +Y).
"""
import bpy, math
from mathutils import Euler, Matrix, Vector

rig, player, sc = bpy.data.objects["ClaudeR6"], bpy.data.objects["PlayerImport"], bpy.context.scene
Blocks = ("Torso", "Head", "Right Arm", "Left Arm", "Right Leg", "Left Leg")
Controls = {"Torso": "Body", "Head": "Gaze"}  # the limbs have the same name as their block
start = 1
Swap = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))  # Roblox (Y up, -Z ahead) -> Blender

def _joint(rows, a, b):
	r = Matrix(rows).to_4x4()
	return Matrix.Translation(a) @ r, (Matrix.Translation(b) @ r).inverted()
_mid, _right, _left = ((-1, 0, 0), (0, 0, 1), (0, 1, 0)), ((0, 0, 1), (0, 1, 0), (-1, 0, 0)), ((0, 0, -1), (0, 1, 0), (1, 0, 0))
Joints = {  # the standard R6 Motor6Ds: C0, C1 inverted
	"Torso": _joint(_mid, (0, 0, 0), (0, 0, 0)), "Head": _joint(_mid, (0, 1, 0), (0, -0.5, 0)),
	"Right Arm": _joint(_right, (1, 0.5, 0), (-0.5, 0.5, 0)), "Left Arm": _joint(_left, (-1, 0.5, 0), (0.5, 0.5, 0)),
	"Right Leg": _joint(_right, (1, -1, 0), (0.5, 1, 0)), "Left Leg": _joint(_left, (-1, -1, 0), (-0.5, 1, 0)),
}

def read_clip(path):  # one of the owner's Roblox clips (tsv: time part x y z rx ry rz) -> a pose per keyframe
	frames = {}
	for line in open(path, encoding="utf-8").read().splitlines()[1:]:
		c = line.split("\t")
		x, y, z, rx, ry, rz = map(float, c[2:8])
		frames.setdefault(float(c[0]), {})[c[1]] = Matrix.Translation((x, y, z)) @ Euler([math.radians(v) for v in (rx, ry, rz)], "ZXY").to_matrix().to_4x4()
	for n in Joints:  # a key may leave parts out: Roblox blends those between their own keys
		own = [t for t in sorted(frames) if n in frames[t]]
		for t in frames:
			if own and n not in frames[t]:
				before, after = max((k for k in own if k < t), default=own[0]), min((k for k in own if k > t), default=own[-1])
				frames[t][n] = frames[before][n].lerp(frames[after][n], (t - before) / (after - before) if after > before else 0)
	def place(transforms):
		out = {}
		for n, (c0, c1) in Joints.items():
			out[n] = (Matrix.Translation((0, 3, 0)) if n == "Torso" else out["Torso"]) @ c0 @ transforms.get(n, Matrix()) @ c1
		return out
	rest = place({})
	return [{n: Swap @ (m @ rest[n].inverted()) @ Swap.inverted() for n, m in place(frames[t]).items()} for t in sorted(frames)]

def begin(name):
	rig.animation_data_create()
	act = rig.animation_data.action = bpy.data.actions.new(name)
	act.use_fake_user = True
	return act

def put(pose, frame, only=Blocks):
	body = pose["Torso"]
	for n in only:
		name = Controls.get(n, n)
		pb, rest = rig.pose.bones[name], rig.data.bones[name].matrix_local
		if n in ("Torso", "Right Leg", "Left Leg"):
			basis = rest.inverted() @ pose[n] @ rest
		elif n == "Head":  # rides on the neck, turns in the world
			neck = body.inverted() @ pose[n] @ rest.translation
			basis = rest.inverted() @ (Matrix.Translation(neck - rest.translation) @ Matrix.Translation(rest.translation) @ pose[n].to_3x3().to_4x4() @ Matrix.Translation(-rest.translation)) @ rest
		else:
			basis = rest.inverted() @ body.inverted() @ pose[n] @ rest
		q = basis.to_quaternion()
		if q.dot(pb.rotation_quaternion) < 0:
			q.negate()
		pb.location, pb.rotation_quaternion = basis.translation, q
		pb.keyframe_insert("location", frame=start + frame)
		pb.keyframe_insert("rotation_quaternion", frame=start + frame)

def curves(act):
	return [fc for l in act.layers for st in l.strips for cb in st.channelbags for fc in cb.fcurves]

def finish(act, length, loop=True):
	turns = {}
	for fc in curves(act):
		ks = fc.keyframe_points
		assert round(ks[0].co.x) == start and round(ks[-1].co.x) == start + length, "needs a key at both ends: " + fc.data_path
		if loop:
			ks[-1].co.y = ks[0].co.y
		if fc.data_path.endswith("rotation_quaternion"):
			turns.setdefault(fc.data_path, {})[fc.array_index] = fc
	for part in turns.values():  # each turn takes the short way from the key before it; after a full spin the last key is the first one's negative: the same pose
		for i in range(1, len(part[0].keyframe_points)):
			if sum(part[j].keyframe_points[i].co.y * part[j].keyframe_points[i - 1].co.y for j in range(4)) < 0:
				for j in range(4):
					part[j].keyframe_points[i].co.y *= -1
	for fc in curves(act):
		if loop and not fc.modifiers:
			fc.modifiers.new("CYCLES")
		for k in fc.keyframe_points:
			k.interpolation = "BEZIER"
			k.handle_left_type = k.handle_right_type = "AUTO" if loop else "AUTO_CLAMPED"
		fc.update()
	sc.frame_start, sc.frame_end = start, start + length
	all_on()

def all_on():  # the file opens in Pose mode with every control selected and every key showing (owner, 2026-12-22)
	bpy.context.view_layer.objects.active = rig
	rig.select_set(True)
	bpy.ops.object.mode_set(mode="POSE")
	rig.show_in_front = True
	keyed = {fc.data_path.split('"')[1] for fc in curves(rig.animation_data.action)}
	for b in rig.pose.bones:
		b.select = b.name in keyed
	for screen in bpy.data.screens:
		for area in screen.areas:
			for space in area.spaces:
				if space.type == "DOPESHEET_EDITOR":
					space.dopesheet.show_only_selected = False
				elif space.type == "VIEW_3D":
					space.overlay.show_overlays = space.overlay.show_bones = True

def shown(frame):  # where the export rig really has the blocks
	sc.frame_set(start + frame)
	return {n: player.pose.bones[n].matrix @ player.data.bones[n].matrix_local.inverted() for n in Blocks}

Corners = {n: [Vector((x + i, j / 2, z + k)) for i in (-w, w) for j in (-1, 1) for k in (-h, h)] for n, x, z, w, h in (
	("Torso", 0, 3, 1, 1), ("Head", 0, 4.6, 0.6, 0.6), ("Right Arm", 1.5, 3, 0.5, 1), ("Left Arm", -1.5, 3, 0.5, 1),
	("Right Leg", 0.5, 1, 0.5, 1), ("Left Leg", -0.5, 1, 0.5, 1))}
def miss(a, b):  # the worst block corner between two poses, and whose it is
	return max(((a[n] @ c - b[n] @ c).length, n) for n in Blocks for c in Corners[n])

def trace(name, poses, tolerance=0.08, loop=True):  # few keys: add the frame that is furthest off until all fit
	length, keys = len(poses) - 1, [0, len(poses) - 1]
	keys.insert(1, length // 2)
	while True:
		act = begin(name)
		for f in sorted(keys):
			put(poses[f], f)
		finish(act, length, loop)
		worst, f, n = max((miss(shown(f), poses[f])[0], f, miss(shown(f), poses[f])[1]) for f in range(length + 1))
		if worst < tolerance or len(keys) > length // 3:
			print("TRACED %s: %d keys %s, worst corner off by %.3f (%s, frame %d)" % (name, len(keys), sorted(keys), worst, n, f))
			return act
		assert f not in keys, ("a keyed frame is wrong", f, n, worst)
		bpy.data.actions.remove(act)
		keys.append(f)

def stance(at, lean, side, turn, look, right, left, rightArm, leftArm):
	"""A pose from scratch. World space, degrees: lean + = forward, side + = to the right, turn + = to the left.
	look = (turn, up). Legs = (x, y, lift, foot turn, knee bend);
	a 6th value makes a weight-bearing post: that many degrees forward, never sideways, whatever the hips do. Arms = (elbow offset from the shoulder, forearm direction)."""
	deg, p = math.radians, {}
	turned = lambda a, axis: Matrix.Rotation(deg(a), 4, axis)
	body = p["Torso"] = Matrix.Translation(at) @ turned(-lean, "X") @ turned(side, "Y") @ turned(turn, "Z") @ Matrix.Translation((0, 0, -3))
	p["Head"] = Matrix.Translation(body @ Vector((0, 0, 4))) @ turned(look[0], "Z") @ turned(look[1], "X") @ Matrix.Translation((0, 0, -4))
	for n, x, (fx, fy, lift, yaw, bend, *post) in (("Right Leg", 0.5, right), ("Left Leg", -0.5, left)):
		facing = turned(yaw, "Z")
		knee = body @ Vector((x, 0, 2)) + facing @ Vector((0, bend, 0)) - Vector((fx, fy, lift))
		tilt = Vector((0, 0, 1)).rotation_difference(facing.inverted() @ knee).to_matrix().to_4x4() if not post else turned(-post[0], "X")
		m = Matrix.Translation((fx, fy, 0)) @ facing @ tilt @ Matrix.Translation((-x, 0, 0))
		p[n] = Matrix.Translation((0, 0, lift - 0.1 - min((m @ c).z for c in Corners[n]))) @ m  # lowest edge 0.1 into the floor
	for n, s, (elbow, along) in (("Right Arm", 1, rightArm), ("Left Arm", -1, leftArm)):
		turnOf = body.to_3x3()
		swing = turnOf @ Vector((0, 0, -1)).rotation_difference(turnOf.inverted() @ Vector(along)).to_matrix()
		p[n] = Matrix.Translation(body @ Vector((s * 1.1, 0, 3.7)) + Vector(elbow)) @ swing.to_4x4() @ Matrix.Translation((s * -1.5, 0, -4))
	return p
