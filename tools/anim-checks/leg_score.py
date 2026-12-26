"""How good the legs and the whole body look, in %. A hint, never a judge."""
import json, re, sys
from pathlib import Path
import numpy as np
Here = Path(__file__).parent
Store = Here / 'leg-score.json'
Parts = ('Torso', 'Head', 'Right Arm', 'Left Arm', 'Right Leg', 'Left Leg')

def where(M):
    T, legs = (M[0], ((M[4], 1), (M[5], -1)))
    inv = np.linalg.inv(T)
    at = lambda m, *q: (m @ [*q, 1])[:3]
    hip = at(T, 0, 0, 2)
    f = T[:2, 1] / max(np.linalg.norm(T[:2, 1]), 1e-09)
    r = np.array([f[1], -f[0]])
    r = r if r @ T[:2, 0] >= 0 else -r
    out = []
    for m, s in legs:
        top = (inv @ [*at(m, 0.5 * s, 0, 2), 1])[:3]
        foot = (at(m, 0.5 * s, 0, 0) - hip)[:2]
        out.append([top[1], top[0] * s, top[2] - 2, foot @ f, foot @ r * s, np.degrees(np.arctan2(m[:2, 2] @ f, m[2, 2]))])
    low = min((at(m, 0.5 * s + x, y, z)[2] for m, s in legs for x in (-0.5, 0.5) for y in (-0.5, 0.5) for z in (0, 2)))
    front = int(out[1][3] > out[0][3])
    return np.array([*out[front], *out[1 - front], hip[2] - low, np.linalg.norm(at(M[4], 0.5, 0, 2) - at(M[5], -0.5, 0, 2))])

def whole(M):
    T, H = (M[0], M[1])
    inv = np.linalg.inv(T)
    at = lambda m, *q: (m @ [*q, 1])[:3]
    own = lambda v: (inv @ [*v, 1])[:3]
    arms = []
    for m, s in ((M[2], 1), (M[3], -1)):
        top, hand = (own(at(m, 1.5 * s, 0, 4)), own(at(m, 1.5 * s, 0, 2)))
        arms.append([top[0] * s, top[1], top[2] - 4, hand[0] * s, hand[1], hand[2] - 3])
    if arms[1][5] > arms[0][5]:
        arms = arms[::-1]
    hr, hl = (at(M[2], 1.5, 0, 2), at(M[3], -1.5, 0, 2))
    skull = at(H, 0, 0, 4.5)
    look = (inv @ H)[:3, 1]
    f = T[:2, 1] / max(np.linalg.norm(T[:2, 1]), 1e-09)
    hip = at(T, 0, 0, 2)
    a, b, c, d = ((p - hip)[:2] @ f for p in (hr, hl, at(M[4], 0.5, 0, 0), at(M[5], -0.5, 0, 0)))
    deg = lambda x: np.degrees(np.arcsin(np.clip(x, -1, 1)))
    return np.array([*where(M), *arms[0], *arms[1], np.linalg.norm(hr - hl), min(np.linalg.norm(hr - skull), np.linalg.norm(hl - skull)), deg(-T[2, 1]), abs(deg(T[2, 0])), abs(np.degrees(np.arctan2(look[0], look[1]))), look[2], a + b, (a - b) * np.sign(c - d), abs(c - d), (a + b - c - d) / 2])

def raw(x, W):
    z = np.clip((x - W['mean']) / W['wide'], -3, 3)
    return W['start'] + z @ W['line'] + z ** 2 @ W['bend']

def load(what='legs'):
    return {k: np.array(v) for k, v in json.loads(Store.read_text())[what].items()}

def percent(M, W=None):
    W = W or load()
    return float(np.clip(100 - 60 * (raw(where(M) if len(W['mean']) == 14 else whole(M), W) - W['good']) / (W['odd'] - W['good']), 0, 100))

def viewer():
    import os
    p = Here.parents[1] / 'anim-viewer/app.html'
    t = p.read_bytes().decode('utf-8')
    new, n = re.subn('const LegWeights = \\{.*', lambda _: 'const LegWeights = ' + Store.read_text(), t)
    assert n == 1
    Path(f'{p}.new').write_bytes(new.encode('utf-8'))
    os.replace(f'{p}.new', p)
    print('numbers in the viewer')
if __name__ == '__main__':
    F = json.load(open(sys.argv[1], encoding='utf-8'))['frames']
    for k, what in ((k, x) for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}) for x in ('legs', 'body')):
        W = load(what)
        v = np.array([percent([np.array(f[f'{k}:{p}'], float) for p in Parts], W) for f in F])
        print(f'{what}, fighter {k}: average {v.mean():.0f}%, worst {v.min():.0f}% at frame {v.argmin()}, under 40% in {np.sum(v < 40)} of {len(v)} frames')
