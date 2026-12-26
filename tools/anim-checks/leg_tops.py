"""Do the tops of the legs stick out behind the back?"""
import json, sys
import numpy as np
Most = 0.05

def out(T, leg, s):
    p = np.linalg.inv(T) @ leg @ np.array([s * 0.5, -0.5, 2, 1])
    return np.where(leg[:, 2, 2] > 0.5, np.maximum(-p[:, 1] - 0.5, 0), 0)

def film(F, k):
    g = lambda n: np.array([f[f'{k}:{n}'] for f in F], float)
    return np.maximum(out(g('Torso'), g('Right Leg'), 1), out(g('Torso'), g('Left Leg'), -1))

def stretches(v):
    r, a = ([], None)
    for i, b in enumerate([*(v > Most), False]):
        if b and a is None:
            a = i
        if not b and a is not None:
            r.append((a, i - 1, round(float(v[a:i].max()), 2)))
            a = None
    return r
if __name__ == '__main__':
    F = json.load(open(sys.argv[1], encoding='utf-8'))['frames']
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        v = film(F, k)
        print('leg tops out of the back, fighter', k, stretches(v) or 'never', '| most', round(float(v.max()), 2))
