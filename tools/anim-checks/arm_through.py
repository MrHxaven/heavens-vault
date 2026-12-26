"""Does an arm go into the chest or the head and come out on the other side?"""
import json, sys
import numpy as np
from scipy.ndimage import label
Side = {'Right Arm': 1.5, 'Left Arm': -1.5}
Mid = {'Torso': (0, 0, 3), 'Head': (0, 0, 4.5)}
Half = {'Torso': (1, 0.5, 1), 'Head': (0.58, 0.58, 0.58)}
Least = 0.04
G = np.stack(np.meshgrid(np.linspace(-0.5, 0.5, 25), np.linspace(-0.5, 0.5, 25), np.linspace(-1, 1, 41), indexing='ij'), -1)
Corners = np.array([[x, y, z] for x in (-0.5, 0.5) for y in (-0.5, 0.5) for z in (-1, 1)])

def one_piece(arm, part, x, name):
    q = ((Corners + [x, 0, 3]) @ arm[:3, :3].T + arm[:3, 3] - part[:3, 3]) @ part[:3, :3] - Mid[name]
    far = np.c_[q - Half[name], -q - Half[name]]
    sides = [set(np.flatnonzero(far[:, i] > 1e-06 + 1e-09)) for i in range(6) if far[:, i].max() > 1e-06 - 1e-09]
    if not sides:
        return True
    piece = sides.pop()
    while (touch := [s for s in sides if s & piece]):
        piece = piece.union(*touch)
        sides = [s for s in sides if s not in touch]
    return not sides

def through(p):
    out = []
    for arm, x in Side.items():
        todo = [n for n in Mid if not one_piece(np.asarray(p[arm]), np.asarray(p[n]), x, n)]
        if not todo:
            continue
        w = (G + [x, 0, 3]) @ np.asarray(p[arm])[:3, :3].T + np.asarray(p[arm])[:3, 3]
        for part in todo:
            m = np.asarray(p[part])
            q = np.abs((w - m[:3, 3]) @ m[:3, :3] - Mid[part]) - Half[part]
            far = q.max(-1)
            piece, n = label(far > 1e-06)
            if n < 2:
                continue
            size = [(piece == k).sum() for k in range(1, n + 1)]
            main = int(np.argmax([(piece[:, :, 0] == k).sum() * 10000.0 + size[k - 1] for k in range(1, n + 1)])) + 1
            deep = max((float(far[piece == k].max()) for k in range(1, n + 1) if k != main))
            if deep > Least:
                out.append((arm, part, round(deep, 2)))
    return out

def film(path):
    bad = {}
    for f, F in enumerate(json.load(open(path))['frames']):
        for w in sorted({k[0] for k in F if k[1:2] == ':'}):
            for arm, part, deep in through({k[2:]: np.array(m) for k, m in F.items() if k.startswith(w + ':')}):
                bad.setdefault((w, arm, part), []).append((f, deep))
    return bad
if __name__ == '__main__':
    bad = film(sys.argv[1])
    [print(f'THROUGH fighter {w}: {arm} comes out of the {part}, frames {v[0][0]} to {v[-1][0]} ({len(v)}), up to {max((x[1] for x in v))} stud') for (w, arm, part), v in bad.items()]
    if not bad:
        print('no arm goes through')
