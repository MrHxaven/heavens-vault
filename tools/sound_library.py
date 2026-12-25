"""Search your own sounds: python tools/sound_library.py index "D:/My Sounds"     then     python tools/sound_library.py find "metal hit"
index makes a list of a folder with sounds (the sounds stay where they are). find shows the ones whose name or folder has all the words.
Every folder you add stays on the list; run index again after you add sounds to it. The list is My Work/sounds.json."""
import json, os, sys
from pathlib import Path
Kinds = (".wav", ".mp3", ".ogg", ".flac", ".aif", ".aiff", ".m4a"); store = Path(__file__).resolve().parents[1] / "My Work/sounds.json"
Folders = json.loads(store.read_text(encoding="utf-8")) if store.exists() else {}
say = sys.argv[1:]
if len(say) == 2 and say[0] == "index":
	top = Path(say[1]).resolve()
	if not top.is_dir(): sys.exit(f"There is no folder {top}")
	Folders[str(top)] = sorted(str((Path(at) / f).relative_to(top)).replace("\\", "/") for at, _, names in os.walk(top) for f in names if f.lower().endswith(Kinds))
	store.parent.mkdir(exist_ok=True); store.write_text(json.dumps(Folders, ensure_ascii=False), encoding="utf-8"); print(len(Folders[str(top)]), "sounds in", top)
elif len(say) == 2 and say[0] == "find":
	words = say[1].lower().split(); hit = [f"{top}/{f}".replace("\\", "/") for top, names in Folders.items() for f in names if all(w in f.lower().replace("_", " ").replace("-", " ") for w in words)]
	print(*hit[:60], f"{len(hit)} found" + (", the first 60 shown" if len(hit) > 60 else ""), sep="\n")
else: sys.exit(__doc__)
