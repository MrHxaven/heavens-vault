# sfx-designer toolbox: study a silent VFX clip, render layered SFX from a JSON recipe,
# measure the result, find where a sound sits in a video, and put sound on video.
# Needs only Python 3 + ffmpeg/ffprobe on PATH. Run "python sfx.py -h".
import argparse, array, json, math, os, re, subprocess, sys

rate = 44100
envRate = 100  # loudness envelope samples per second


def run(args, binary=False):
	r = subprocess.run(args, capture_output=True)
	if r.returncode != 0:
		sys.exit("ffmpeg failed: " + r.stderr.decode(errors="replace")[-800:])
	return r.stdout if binary else r.stdout.decode(errors="replace") + r.stderr.decode(errors="replace")


def duration(path):
	return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).strip())


def envelope(path, start=None, length=None):
	"""RMS loudness per 10 ms (mono)."""
	cut = (["-ss", str(start)] if start is not None else []) + (["-t", str(length)] if length is not None else [])
	pcm = array.array("h", run(["ffmpeg", "-v", "error", *cut, "-i", path, "-vn", "-ac", "1", "-ar", "8000", "-f", "s16le", "-"], binary=True))
	step = 8000 // envRate
	return [math.sqrt(sum(x * x for x in pcm[i:i + step]) / step) / 32768 for i in range(0, len(pcm) - step + 1, step)]


def onsets(env, rise=2.0, floor=0.01, gap=8):
	"""Times (s) where loudness jumps: value > rise x the recent average and above floor."""
	found, last = [], -gap
	for i in range(len(env)):
		prev = sum(env[max(0, i - 5):i]) / 5  # silence before the file counts as quiet
		if env[i] > floor and env[i] > rise * max(prev, 1e-4) and i - last >= gap:
			found.append(round(i / envRate, 2)); last = i
	return found


# ---------- study: visual events in a (silent) clip ----------

def study(a):
	fps, w, h = 30, 64, 36
	cut = (["-ss", str(a.start)] if a.start else []) + (["-t", str(a.end - (a.start or 0))] if a.end else [])
	raw = run(["ffmpeg", "-v", "error", *cut, "-i", a.video, "-vf", f"fps={fps},scale={w}:{h},format=gray", "-f", "rawvideo", "-"], binary=True)
	size = w * h
	frames = [raw[i:i + size] for i in range(0, len(raw) - size + 1, size)]
	motion = [0.0] + [sum(abs(x - y) for x, y in zip(frames[i], frames[i - 1])) / size for i in range(1, len(frames))]
	bright = [sum(f) / size for f in frames]
	base = sorted(motion)[len(motion) // 2] or 0.5
	events, last = [], -999
	for i in range(2, len(motion) - 1):
		# an event = motion spikes well above the clip's normal level and is a local peak
		if motion[i] > max(4 * base, 2.0) and motion[i] >= max(motion[i - 2:i + 3]) and i - last > fps // 5:
			onset = i
			while onset > 0 and motion[onset - 1] > 0.5 * motion[i]:
				onset -= 1
			events.append({"t": round((a.start or 0) + onset / fps, 3), "peak": round((a.start or 0) + i / fps, 3), "strength": round(motion[i] / base, 1),
				"flash": round(bright[i] - bright[max(0, onset - 3)], 1)})
			last = i
	os.makedirs(a.out, exist_ok=True)
	stem = os.path.splitext(os.path.basename(a.video))[0]
	sheet = os.path.join(a.out, stem + "_sheet.png")
	# contact sheet, 4 frames a second with timestamps, so a person or Claude can name each event
	run(["ffmpeg", "-v", "error", "-y", *cut, "-i", a.video, "-vf",
		"fps=4,scale=240:-1,drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='%{pts\\:hms}':x=4:y=4:fontsize=16:fontcolor=white:borderw=2,tile=8x6",
		"-frames:v", "1", sheet])
	result = {"video": a.video, "events": sorted(events, key=lambda e: -e["strength"])[:12], "sheet": sheet}
	result["events"].sort(key=lambda e: e["t"])
	json.dump(result, open(os.path.join(a.out, stem + "_events.json"), "w"), indent=1)
	print(json.dumps(result, indent=1))


# ---------- render: JSON recipe -> audio ----------

def chainFilters(layer):
	f = []
	if layer.get("pitch", 1) != 1:
		f.append(f"asetrate={rate}*{layer['pitch']},aresample={rate}")
	for op in layer.get("chain", []):
		k = op["op"]
		if k == "highpass": f.append(f"highpass=f={op['freq']}")
		elif k == "lowpass": f.append(f"lowpass=f={op['freq']}")
		elif k == "bandpass": f.append(f"bandpass=f={op['freq']}:width_type=o:w={op.get('width_oct', 1)}")
		elif k == "bass": f.append(f"bass=g={op['gain_db']}:f={op.get('freq', 100)}")
		elif k == "treble": f.append(f"treble=g={op['gain_db']}:f={op.get('freq', 4000)}")
		elif k == "distort":
			d = op.get("drive_db", 12)
			f.append(f"volume={d}dB,asoftclip=type=tanh,volume={-d * 0.7:.1f}dB")
		elif k == "compress": f.append(f"acompressor=threshold={op.get('threshold', 0.1)}:ratio={op.get('ratio', 4)}:attack={op.get('attack_ms', 5)}:release={op.get('release_ms', 120)}")
		elif k == "reverb":
			taps = op.get("taps_ms", [43, 97, 161, 233])
			decay = op.get("decay", 0.45)
			f.append(f"apad=pad_dur={op.get('tail', 0.6)},aecho=0.9:0.8:{'|'.join(map(str, taps))}:{'|'.join(f'{decay * 0.8 ** i:.2f}' for i in range(len(taps)))}")
		elif k == "reverse": f.append("areverse")
		elif k == "fade_in": f.append(f"afade=t=in:d={op['d']}")
		else: sys.exit(f"unknown op {k}")
	return f


def render(recipe, dest, root="."):
	layers = recipe["layers"]
	args, parts = [], []
	for i, L in enumerate(layers):
		src = L["src"] if os.path.isabs(L["src"]) else os.path.join(root, L["src"])
		assert os.path.exists(src), f"missing source {src}"
		args += ["-i", src]
		dur, fade = L.get("dur", 2.5), L.get("fade_out", 0.25)
		f = [f"atrim={L.get('start', 0)}:{L.get('start', 0) + dur}", "asetpts=PTS-STARTPTS", f"aresample={rate}", "aformat=channel_layouts=stereo"]
		f += chainFilters(L)
		f.append(f"afade=t=out:st={max(0, dur / L.get('pitch', 1) - fade)}:d={fade}")
		f.append(f"volume={L.get('gain_db', 0)}dB")
		ms = int(L["at"] * 1000)
		f.append(f"adelay={ms}|{ms}")
		parts.append(f"[{i}]" + ",".join(f) + f"[a{i}]")
	m = recipe.get("master", {})
	bus = f"amix=inputs={len(layers)}:normalize=0"
	if m.get("glue", True):
		bus += ",acompressor=threshold=0.25:ratio=2.5:attack=8:release=150"
	bus += f",loudnorm=I={m.get('lufs', -14)}:TP=-1"
	if m.get("boost_db"):
		bus += f",volume={m['boost_db']}dB"  # spiky hits: loudnorm stops at the peak, so push into the limiter
	bus += ",alimiter=limit=0.84:level=false,areverse,silenceremove=start_periods=1:start_threshold=-60dB,areverse"
	graph = ";".join(parts) + ";" + "".join(f"[a{i}]" for i in range(len(layers))) + bus
	codec = ["-c:a", "libvorbis", "-q:a", "6"] if dest.endswith(".ogg") else []
	run(["ffmpeg", "-v", "error", "-y", *args, "-filter_complex", graph, "-ar", str(rate), *codec, dest])
	return dest


def renderCmd(a):
	recipe = json.load(open(a.recipe))
	print(render(recipe, a.out, os.path.dirname(os.path.abspath(a.recipe))))
	if a.measure:
		measure(argparse.Namespace(audio=a.out, events=None, at=0, spectrogram=None))


# ---------- measure ----------

def measure(a):
	text = run(["ffmpeg", "-hide_banner", "-i", a.audio, "-af", "ebur128=peak=true", "-f", "null", "-"])
	lufs = re.findall(r"I:\s+(-?[\d.]+) LUFS", text)
	peak = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", text)
	bands = {}
	for name, flt in (("low <150Hz", "lowpass=f=150"), ("mid 150-2k", "highpass=f=150,lowpass=f=2000"), ("high >2k", "highpass=f=2000")):
		t = run(["ffmpeg", "-hide_banner", "-i", a.audio, "-af", flt + ",astats=measure_overall=RMS_level:measure_perchannel=0", "-f", "null", "-"])
		v = re.findall(r"RMS level dB:\s+(-?[\d.]+|-inf)", t)
		bands[name] = float(v[-1]) if v and v[-1] != "-inf" else -99.0
	env = envelope(a.audio)
	hits = onsets(env)
	report = {"file": a.audio, "length_s": round(duration(a.audio), 2), "lufs": float(lufs[-1]) if lufs else None,
		"true_peak_db": float(peak[-1]) if peak else None, "bands_rms_db": bands, "onsets_s": hits,
		"silent_start_s": next((round(i / envRate, 2) for i, v in enumerate(env) if v > 0.01), None)}
	warn = []
	if report["true_peak_db"] is not None and report["true_peak_db"] > -1.0: warn.append("true peak above -1 dBTP (GANG limit)")
	if report["lufs"] is not None and report["lufs"] < -22: warn.append("very quiet")
	top = max(bands.values())
	for k, v in bands.items():
		if v < top - 18: warn.append(f"thin in {k} ({v} dB vs {top} dB)")
	if a.events:
		ev = [e["t"] - a.at for e in json.load(open(a.events))["events"]]
		report["sync"] = [{"sound": h, "nearest_visual": round(min(ev, key=lambda e: abs(e - h)), 2), "off_ms": int(1000 * (h - min(ev, key=lambda e: abs(e - h))))} for h in hits] if ev else []
		warn += [f"sound at {s['sound']}s is {s['off_ms']} ms off the nearest visual event" for s in report["sync"] if abs(s["off_ms"]) > 80]
	report["warnings"] = warn
	if a.spectrogram:
		run(["ffmpeg", "-v", "error", "-y", "-i", a.audio, "-lavfi", "showspectrumpic=s=800x300:legend=1", a.spectrogram])
		report["spectrogram"] = a.spectrogram
	print(json.dumps(report, indent=1))
	return report


# ---------- align: where does a known clip start inside a video's audio ----------

def align(a):
	big = envelope(a.video, a.start, a.length)
	small = envelope(a.clip)
	first = next((i for i, v in enumerate(small) if v > 0.01), 0)
	small = small[first:first + 150]  # the first 1.5 s of sound is enough to match
	best, bestScore = 0, -1.0
	nb = math.sqrt(sum(x * x for x in small)) or 1
	for i in range(len(big) - len(small) + 1):
		seg = big[i:i + len(small)]
		score = sum(x * y for x, y in zip(seg, small)) / ((math.sqrt(sum(x * x for x in seg)) or 1) * nb)
		if score > bestScore:
			best, bestScore = i, score
	# clip time 0 sits "first" envelope steps before its first sound
	t0 = (a.start or 0) + (best - first) / envRate
	print(json.dumps({"clip_starts_at_s": round(t0, 2), "match": round(bestScore, 3)}))
	return t0, bestScore


# ---------- mux ----------

def mux(a):
	ms = int(a.at * 1000)
	if a.keep > 0:
		graph = f"[1]adelay={ms}|{ms}[n];[0:a]volume={a.keep}[o];[o][n]amix=inputs=2:normalize=0:duration=first[out]"
	else:
		graph = f"[1]adelay={ms}|{ms},apad[out]"
	run(["ffmpeg", "-v", "error", "-y", "-i", a.video, "-i", a.audio, "-filter_complex", graph, "-map", "0:v", "-map", "[out]",
		"-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", a.out])
	print(a.out)


def selfTest():
	"""Renders a two-layer recipe from generated tones and checks measure/align find it."""
	import tempfile
	d = tempfile.mkdtemp()
	tone = os.path.join(d, "t.wav")
	run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "sine=f=220:d=0.4", tone])
	out = os.path.join(d, "o.wav")
	render({"layers": [{"src": tone, "at": 0.0, "dur": 0.4}, {"src": tone, "at": 0.5, "dur": 0.4, "pitch": 1.5, "chain": [{"op": "distort"}, {"op": "reverb"}]}]}, out)
	env = envelope(out)
	hits = onsets(env)
	assert hits and abs(hits[0]) < 0.05 and any(abs(h - 0.5) < 0.06 for h in hits), hits
	t0, score = align(argparse.Namespace(video=out, clip=out, start=None, length=None))
	assert abs(t0) < 0.03 and score > 0.99, (t0, score)
	print("self-test ok")


if __name__ == "__main__":
	p = argparse.ArgumentParser(description=__doc__)
	sub = p.add_subparsers(dest="cmd", required=True)
	s = sub.add_parser("study", help="find visual events + contact sheet"); s.add_argument("video"); s.add_argument("--start", type=float); s.add_argument("--end", type=float); s.add_argument("--out", default="study")
	s = sub.add_parser("render", help="JSON recipe -> audio"); s.add_argument("recipe"); s.add_argument("out"); s.add_argument("--measure", action="store_true")
	s = sub.add_parser("measure", help="loudness, peak, bands, onsets, sync"); s.add_argument("audio"); s.add_argument("--events"); s.add_argument("--at", type=float, default=0); s.add_argument("--spectrogram")
	s = sub.add_parser("align", help="find where a clip plays inside a video"); s.add_argument("video"); s.add_argument("clip"); s.add_argument("--start", type=float); s.add_argument("--length", type=float)
	s = sub.add_parser("mux", help="put a sound on a video"); s.add_argument("video"); s.add_argument("audio"); s.add_argument("out"); s.add_argument("--at", type=float, default=0); s.add_argument("--keep", type=float, default=0, help="keep original audio at this volume (0-1)")
	sub.add_parser("selftest")
	a = p.parse_args()
	{"study": study, "render": renderCmd, "measure": measure, "align": align, "mux": mux, "selftest": lambda _: selfTest()}[a.cmd](a)
