"""The Tokens Saved counter. Off until the person says yes. Counts by itself when Claude or Codex makes a picture sheet with this vault's tools.
python tools/tokens_saved.py on | off | show | test
It keeps two numbers per tool in My Work/tokens-saved.json: how many sheets, how many frames. Sends nothing. An estimate, never an exact number."""
import json, os, sys
from pathlib import Path
Here = Path(__file__).resolve().parent; Store = Here.parent / "My Work/tokens-saved.json"
Numbers = json.loads((Here / "tokens_numbers.json").read_text(encoding="utf-8"))
def who():  # nobody = the person ran it by hand, that costs no tokens
	return "claude" if os.environ.get("CLAUDECODE") else "codex" if any(k.startswith("CODEX_") for k in os.environ) else None
def load():
	try: return json.loads(Store.read_text(encoding="utf-8"))
	except (OSError, ValueError): return {}
def keep(d):
	Store.parent.mkdir(exist_ok=True); new = Store.with_suffix(".new"); new.write_text(json.dumps(d), encoding="utf-8"); new.replace(Store)
def count(kind, frames, ai=None):
	d, ai = load(), ai or who()
	if not d.get("on") or not ai: return
	row = d.setdefault(ai, {}).setdefault(kind, [0, 0]); row[0] += 1; row[1] += frames
	try: keep(d)
	except OSError: pass  # a counter must never stop the real work
def saved(d):
	total = 0
	for ai in ("claude", "codex"):
		for kind, (sheets, frames) in d.get(ai, {}).items(): fixed, each = Numbers[kind][ai]; total += frames * Numbers["studio"][ai] - sheets * fixed - frames * each
	return total
def test():
	assert saved({}) == 0 and saved({"claude": {"animation": [1, 8]}}) == 8 * 2540 - 755 - 8 * 190 == 18045 and saved({"claude": {"vfx": [1, 12]}, "codex": {"vfx": [1, 12]}}) == 25130 + 16262
	print("tokens good")
if __name__ == "__main__":
	what = (sys.argv[1:] or ["show"])[0]
	if what == "test": test()
	elif what in ("on", "off"): keep({**load(), "on": what == "on"}); print("Tokens Saved counter:", what)
	elif what == "show": d = load(); print(f"about {saved(d):,} tokens saved" if d.get("on") else "The Tokens Saved counter is off. Turn it on: python tools/tokens_saved.py on")
	else: sys.exit(__doc__)
