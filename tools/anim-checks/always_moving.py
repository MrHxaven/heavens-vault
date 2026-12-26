"""Does he always move a little, or does he freeze?"""
import json, sys
import numpy as np
from scipy.ndimage import uniform_filter1d
Points = {'Torso': (0, 0, 3.8, 1), 'Head': (0, 0, 5, 1), 'Right Arm': (1.5, 0, 2, 1), 'Left Arm': (-1.5, 0, 2, 1)}
Still = 0.0015

def speeds(M, p):
    P = (M @ np.array(p))[:, :3]
    return uniform_filter1d(np.linalg.norm(np.diff(P, axis=0), axis=1), 5)

def longest(b):
    e = np.flatnonzero(np.diff(np.r_[0, b.astype(int), 0]))
    return int((e[1::2] - e[::2]).max()) if len(e) else 0

def look(F, names, label=''):
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        o = []
        for n, p in Points.items():
            v = speeds(np.array([f[f'{k}:{n}'] for f in F], float), p)
            b = v < Still
            o.append(f'{n[:6]} {1000 * np.median(v):4.1f}, still {100 * b.mean():2.0f}% (longest {longest(b)})')
        print(f'{label}{(names[int(k)] if names else k)[:11]:11} ' + ' | '.join(o))
if __name__ == '__main__':
    for path in sys.argv[1:]:
        d = json.load(open(path))
        F = d['frames']
        F = F if ':' in ' '.join(F[0]) else [{f'0:{n}': m for n, m in f.items()} for f in F]
        look(F, d.get('names'))
