"""Is there a leg under his weight?"""
import json, sys
import numpy as np
Off, Long = (0.75, 6)

def off(T, R, L):
    at = lambda m, x, z: m[:, :3] @ np.array([x, 0, z, 1.0])
    hip, r, l = (at(T, 0, 2), at(R, 0.5, 0), at(L, -0.5, 0))
    d = (l - r)[:, :2]
    t = np.clip(((hip - r)[:, :2] * d).sum(1) / np.maximum((d * d).sum(1), 1e-09), 0, 1)
    low = np.minimum(r[:, 2], l[:, 2])
    return (np.linalg.norm(r[:, :2] + d * t[:, None] - hip[:, :2], axis=1), (abs(r[:, 2] - l[:, 2]) < 0.5) & (hip[:, 2] - low > 1.2) & (R[:, 2, 2] > 0.7) & (L[:, 2, 2] > 0.7))

def rows(bad, much):
    out, a = ([], None)
    for i, b in enumerate([*bad, False]):
        if b and a is None:
            a = i
        if not b and a is not None:
            out += [(a, i - 1, round(float(much[a:i].max()), 2))] if i - a >= Long else []
            a = None
    return out

def film(path):
    F = json.load(open(path, encoding='utf-8'))['frames']
    g = lambda n: np.array([f[n] for f in F], float)
    out = {}
    for w in sorted({k[:-5] for k in F[0] if k.endswith('Torso')}):
        o, s = off(*(g(w + n) for n in ('Torso', 'Right Leg', 'Left Leg')))
        out[w] = rows(s & (o > Off), o)
    return out
if __name__ == '__main__':
    a = sys.argv[1]
    for w, b in film(a).items():
        print(f"hips hang off the legs, fighter {w.rstrip(':') or 0}", b or 'never')
