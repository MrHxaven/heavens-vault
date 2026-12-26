"""Does the head turn too far away from the chest?"""
import json, sys
import numpy as np
Most = 100

def turned(F, k):
    T, H = (np.array([f[f'{k}:{n}'] for f in F], float)[:, :3, :3] for n in ('Torso', 'Head'))
    d = np.einsum('nji,nj->ni', T, H[:, :, 1])
    return np.abs(np.degrees(np.arctan2(d[:, 0], d[:, 1])))

def stretches(a):
    out, s = ([], None)
    for i, b in enumerate([*(a > Most + 0.5), False]):
        if b and s is None:
            s = i
        if not b and s is not None:
            out.append((s, i - 1, round(float(a[s:i].max()))))
            s = None
    return out
if __name__ == '__main__':
    F = json.load(open(sys.argv[1], encoding='utf-8'))['frames']
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        a = turned(F, k)
        print('head turned too far, fighter', k, stretches(a) or 'never', '| most', round(float(a.max())))
