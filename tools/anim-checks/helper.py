"""One Python that stays on, so a check does not have to start Python and load numpy and scipy again every time.
It starts by itself with the first check, works one job at a time and below everything else, and stops after 15 minutes without work. It only listens on this computer, with a new secret key each time. Without it every check still runs, only slower.
python helper.py status | stop | test
A script or a file it read was changed? Then it is loaded fresh before the next job."""
import hashlib, json, os, subprocess, sys, tempfile, threading, time
from multiprocessing.connection import Client, Listener
from pathlib import Path
Here = Path(__file__).resolve().parent; Home = Here.parents[1]; Info = Path(tempfile.gettempdir()) / f"claude-checks-helper-{hashlib.md5(str(Here).lower().encode()).hexdigest()[:8]}.json"; Idle, Longest = 15 * 60, 300  # seconds
inside = False  # True in the helper itself
Env = {"PYTHONIOENCODING": "utf-8", "OMP_NUM_THREADS": "1", "OPENBLAS_NUM_THREADS": "1", "MKL_NUM_THREADS": "1"}
def alone(script, args, cwd=None):  # the old way: a new Python for this one job
	r = subprocess.run([sys.executable, str(Here / script), *map(str, args)], cwd=cwd or Here, capture_output=True, text=True, encoding="utf-8", errors="replace", stdin=subprocess.DEVNULL, env={**os.environ, "PYTHONIOENCODING": "utf-8", "NO_CHECKS_HELPER": "1"}); return r.stdout, r.stderr, r.returncode
def call(job):
	d = json.loads(Info.read_text(encoding="utf-8")); c = Client(("127.0.0.1", d["port"]), authkey=bytes.fromhex(d["key"]))
	try:
		c.send(job)
		if not c.poll(Longest): raise TimeoutError
		return c.recv()
	finally: c.close()
def start():
	flags = getattr(subprocess, "DETACHED_PROCESS", 0) | getattr(subprocess, "CREATE_NO_WINDOW", 0) | getattr(subprocess, "BELOW_NORMAL_PRIORITY_CLASS", 0); old = Info.read_text(encoding="utf-8") if Info.exists() else ""
	subprocess.Popen([sys.executable, str(Path(__file__).resolve()), "serve"], cwd=Here, env={**os.environ, **Env}, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, creationflags=flags, close_fds=True)
	for _ in range(200):
		time.sleep(.05)
		if Info.exists() and Info.read_text(encoding="utf-8") not in ("", old): return True
	return False
Gone = (OSError, ValueError, KeyError, EOFError, TimeoutError)  # it is not there, or it stopped halfway
def run(script, args=(), cwd=None):  # -> what it printed, its errors, its exit code
	job = (script, [str(a) for a in args], str(cwd or Here))
	if inside: return work(*job)
	if os.environ.get("NO_CHECKS_HELPER"): return alone(*job)
	for again in (True, False):
		try: return call(job)
		except TimeoutError: break
		except Gone:
			if again and not start(): break
	return alone(*job)
def hand_over(file):  # first line of a big script's main: let the helper do it. Returns when there is none, then the script just runs here
	if inside or os.environ.get("NO_CHECKS_HELPER"): return
	out, err, code = run(Path(file).name, sys.argv[1:], os.getcwd()); sys.stdout.reconfigure(encoding="utf-8"); sys.stdout.write(out); sys.stderr.write(err); sys.stdout.flush(); os._exit(code)
# the helper itself
read = {}  # every file and folder of the project that code or data came from -> how it looked then
mine = lambda p: str(p).lower().startswith(str(Home).lower())
def look(p):
	try: s = os.stat(p); return s.st_mtime_ns, s.st_size
	except OSError: return None
def watch(event, args):
	if event in ("open", "os.listdir", "os.scandir") and args and isinstance(args[0], (str, os.PathLike)):
		if event == "open" and isinstance(args[1], str) and set(args[1]) & set("wax+"): return
		p = os.path.abspath(args[0])
		if mine(p) and "__pycache__" not in p and p not in read: read[p] = look(p)
def fresh():  # something changed since it was read: forget everything of this project, numpy and scipy stay
	for m in list(sys.modules.values()):
		if (f := getattr(m, "__file__", None)) and mine(f) and m is not sys.modules["__main__"] and "__pycache__" not in f: read.setdefault(os.path.abspath(f), look(f))
	if all(look(p) == was for p, was in read.items()): return False
	for n, m in list(sys.modules.items()):
		if n not in ("__main__", "helper") and (f := getattr(m, "__file__", None)) and mine(f): del sys.modules[n]
	read.clear(); return True
depth = 0
def work(script, args, cwd):
	global depth
	import contextlib, importlib, io, runpy, traceback
	file = Here / script; out, err = (io.TextIOWrapper(io.BytesIO(), encoding="utf-8", errors="replace", newline="\n", write_through=True) for _ in range(2)); code = 0; argv, path, at = sys.argv, list(sys.path), os.getcwd()
	if file.parent != Here or file.suffix != ".py" or not file.exists(): return "", f"Traceback: no script {script} here", 1
	if not depth: fresh(); importlib.invalidate_caches()
	depth += 1; sys.argv = [str(file), *args]; sys.path[:0] = [str(Here)]
	try:
		os.chdir(cwd)
		with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err): runpy.run_path(str(file), run_name="__main__")
	except SystemExit as e: code = e.code if isinstance(e.code, int) else 0 if e.code is None else (err.write(f"{e.code}\n"), 1)[1]
	except BaseException: err.write(traceback.format_exc()); code = 1
	finally: sys.argv, sys.path[:] = argv, path; os.chdir(at); depth -= 1
	return *(x.buffer.getvalue().decode("utf-8", "replace") for x in (out, err)), code
def serve():
	global inside
	inside = True; sys.modules["helper"] = sys.modules["__main__"]
	for n in ("numpy", "scipy.ndimage", "scipy.optimize", "scipy.signal", "scipy.spatial.transform"): __import__(n)
	sys.addaudithook(watch); key = os.urandom(24); last = [time.monotonic(), False]
	def bored():
		while True:
			time.sleep(20)
			if not last[1] and time.monotonic() - last[0] > Idle: os._exit(0)
	threading.Thread(target=bored, daemon=True).start()
	with Listener(("127.0.0.1", 0), authkey=key) as door:
		new = Info.with_suffix(f".{os.getpid()}"); new.write_text(json.dumps({"port": door.address[1], "key": key.hex(), "pid": os.getpid()}), encoding="utf-8"); os.replace(new, Info)
		while True:
			try:
				with door.accept() as c:
					job = c.recv(); last[1] = True
					if job == "stop": c.send("bye"); os._exit(0)
					c.send({"pid": os.getpid(), "files": len(read)} if job == "status" else work(*job))
			except Exception: pass  # that caller went away: the next one still gets an answer
			finally: last[:] = [time.monotonic(), False]
def test():
	f = Here / "_helper_test.py"
	try:
		f.write_text("import sys\nprint('one', sys.argv[1:])\nsys.exit(3)\n"); assert run(f.name, ["a b"]) == ("one ['a b']\n", "", 3), run(f.name, ["a b"])
		f.write_text("print('two')\n"); assert run(f.name)[0] == "two\n", "an old script answered"
		m = Here / "_helper_part.py"; m.write_text("X = 1\n"); f.write_text("import _helper_part\nprint(_helper_part.X)\n"); assert run(f.name)[0] == "1\n"
		m.write_text("X = 22\n"); assert run(f.name)[0] == "22\n", "an old module answered"
		f.write_text("import sys\nsys.stdout.reconfigure(encoding='utf-8')\nprint(chr(233))\n", encoding="utf-8"); assert run(f.name)[0] == chr(233) + "\n"
		f.write_text("1 / 0\n"); assert "ZeroDivisionError" in run(f.name)[1] and run(f.name)[2] == 1; assert run("../to_viewer.py")[2] == 1, "ran something outside this folder"
		pid = call("status")["pid"]; call("stop"); f.write_text("print('back')\n"); assert run(f.name)[0] == "back\n" and call("status")["pid"] != pid; print("helper good")
	finally: f.unlink(missing_ok=True); (Here / "_helper_part.py").unlink(missing_ok=True)
if __name__ == "__main__":
	a = sys.argv[1:]
	if a == ["serve"]: serve()
	elif a == ["test"]: test()
	elif a in (["status"], ["stop"]):
		try: print(call(a[0]))
		except Gone: print("not on")
	elif a: sys.argv = a; hand_over(a[0])
	else: print(__doc__)
