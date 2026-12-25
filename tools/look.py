"""Pictures or a video of an animation, so Claude (and you) can check it. The marker's name and the frame are written on it.
blender -b snap.blend --python tools/look.py -- pictures [frame ...]     front, side and back; no frames = every marker
blender -b snap.blend --python tools/look.py -- snap.mp4 [degrees]       a video; 25 = front, 90 = his right side, 205 = back"""
import bpy, math, os, sys
from mathutils import Vector
out, *more = sys.argv[sys.argv.index("--") + 1:]; sc = bpy.context.scene; r = sc.render
cam = bpy.data.objects.new("LookCam", bpy.data.cameras.new("LookCam")); sc.collection.objects.link(cam); sc.camera = cam
r.engine = "BLENDER_WORKBENCH"; sc.display.shading.light = "STUDIO"; sc.display.shading.color_type = "MATERIAL"; sc.display.shading.show_cavity = True
r.resolution_x = r.resolution_y = 480; r.resolution_percentage = 100
for p in r.bl_rna.properties:
	if p.identifier.startswith("use_stamp"): setattr(r, p.identifier, p.identifier in ("use_stamp", "use_stamp_marker", "use_stamp_frame"))
r.stamp_font_size = 22
def aim(degrees): a = math.radians(degrees); cam.location = Vector((math.sin(a) * 14, math.cos(a) * 14, 4.5)); cam.rotation_euler = (Vector((0, 0.5, 2.6)) - cam.location).to_track_quat("-Z", "Y").to_euler()
if out.endswith(".mp4"):
	aim(float(more[0]) if more else 25)
	if hasattr(r.image_settings, "media_type"): r.image_settings.media_type = "VIDEO"  # Blender 5
	r.image_settings.file_format = "FFMPEG"; r.ffmpeg.format = "MPEG4"; r.ffmpeg.codec = "H264"; r.ffmpeg.constant_rate_factor = "HIGH"; r.use_file_extension = False
	r.filepath = os.path.abspath(out); bpy.ops.render.render(animation=True); print("VIDEO", out)
else:
	frames = [int(f) for f in more] or sorted(m.frame for m in sc.timeline_markers); os.makedirs(out, exist_ok=True); r.image_settings.file_format = "PNG"
	for name, degrees in (("front", 25), ("side", 90), ("back", 205)):
		aim(degrees)
		for f in frames: sc.frame_set(f); r.filepath = os.path.abspath(os.path.join(out, f"{f:03d}-{name}.png")); bpy.ops.render.render(write_still=True)
	print("PICTURES", len(frames) * 3, out)
