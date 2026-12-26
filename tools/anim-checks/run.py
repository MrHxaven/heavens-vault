"""Heaven's animation checks, all at once.
python run.py film.json [24,50]   every check on one film. 24,50 = the frames of the hits: a blow is meant to be sudden
python run.py viewer              fills the Scores and Fighting mode boxes of the Animation Viewer, for every film in it
python run.py off                 empties them again: the simple viewer is back
A film is what tools/to_viewer.py writes into tools/anim-viewer/live."""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
Here = Path(__file__).resolve().parent; Vault = Here.parents[1]; Viewer = Vault / "tools/anim-viewer"; Boxes = Viewer / "scores.json", Viewer / "fight-mode.json"
# check: what it prints when all is well. Anything else is a finding
Clean = {
	'always_moving': 'Torso +[\\d.]+, still +\\d% .*Head +[\\d.]+, still +\\d% ',
	'arm_through': 'no arm goes through',
	'back_leg': 'never$',
	'crossed_legs': 'never$',
	'front_leg': 'never$',
	'head_turn': 'never',
	'high_elbows': 'elbows good',
	'into_each_other': 'nobody is inside',
	'invisible_wall': 'never$|\\[\\]$',
	'leg_tops': 'never',
	'loose_legs': 'never$',
	'pace': 'pace good',
	'motion_alerts': 'no motion alert',
	'never_zero': 'all under \\.5: \\[\\]',
	'one_leg_up': 'never',
	'open_u': 'never',
	'pose_alerts': '^no alert$',
	'pops': '^\\d+ jumps$',
	'snaps': 'turns \\[\\] \\| moves \\[\\] \\| rolls seen \\[\\]| never',
	'under_him': 'never$',
	'spikes': 'never$|\\{\\}$',
	'standing_legs': 'never$|\\(good\\)$',
	'statue': 'no statue',
}
def run(tool, film, hits):
	r = subprocess.run([sys.executable, f"{tool}.py", str(film), *(["0", ",".join(map(str, hits))] if tool == "invisible_wall" and hits else [])], cwd=Here, capture_output=True, text=True, encoding="utf-8", errors="replace", stdin=subprocess.DEVNULL, env={**os.environ, "PYTHONIOENCODING": "utf-8", "PYTHONDONTWRITEBYTECODE": "1"}); lines = [x.rstrip() for x in r.stdout.splitlines() if x.strip()]
	if r.returncode or not lines: return [f"DID NOT RUN: {(r.stderr or 'printed nothing')[-300:].strip()}"]
	bad = [x for x in lines if not re.search(Clean[tool], x)]
	if tool in ("pops", "snaps") and hits:
		at = lambda x: [int(x.split()[0])] if tool == "pops" else [int(f) for f in re.findall(r"\((\d+),", x)]; meant = [x for x in bad if at(x) and all(any(-7 <= f - h <= 9 for h in hits) for f in at(x))]; bad = [x for x in bad if x not in meant]
		if meant: print(f"{tool}: {len(meant)} lines belong to a hit, meant to be sudden")
	return bad
def check(film, hits=()):
	film = Path(film).resolve()
	with ThreadPoolExecutor(4) as ex: jobs = {t: ex.submit(run, t, film, hits) for t in Clean}; found = {t: j.result() for t, j in jobs.items()}
	for t, lines in found.items():
		if lines: print(f"## {t}"); [print("  ", x) for x in lines]
	broken = [t for t, x in found.items() if any("DID NOT RUN" in y for y in x)]; print(f"{len(Clean)} checks, {sum(map(bool, found.values()))} with a finding" + (f", {len(broken)} DID NOT RUN: {', '.join(broken)}" if broken else "") + ". A finding = look there. No finding does not mean it is good."); return found
def write(file, d): new = file.with_suffix(".new"); new.write_text(json.dumps(d), encoding="utf-8"); os.replace(new, file)
def viewer():
	import fight_mode, scores
	S, F = {}, {}
	for folder in ("tools/anim-viewer/live", "tools/anim-viewer/examples", "My Work"):
		for p in sorted((Vault / folder).rglob("*.json")):
			try: s, f = scores.film(p), fight_mode.film(p)
			except (ValueError, KeyError, TypeError, IndexError): continue  # not a film
			n, t = p.relative_to(Vault).as_posix(), int(p.stat().st_mtime); S[n] = {"time": t, "clips": s}; F[n] = {"time": t, "who": f}
	write(Boxes[0], {"yours": json.loads((Here / "heaven-average.json").read_text(encoding="utf-8")), "films": S}); write(Boxes[1], {"films": F}); print(len(S), "films. Close the viewer and open it again. Run this again after every change. Too much on the screen? python run.py off")
if __name__ == "__main__":
	sys.dont_write_bytecode = True; a = sys.argv[1:]
	if not a: print(__doc__)
	elif a[0] == "viewer": viewer()
	elif a[0] == "off": [f.unlink(missing_ok=True) for f in Boxes]; print("off: open the viewer again")
	else: check(a[0], [int(x) for x in a[1].split(",")] if a[1:] else ())
