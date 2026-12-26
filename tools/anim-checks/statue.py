"""Is he pushed along like a statue?"""
import json, sys
import numpy as np
from scipy.ndimage import uniform_filter1d

def turn(M):
    return np.degrees(np.arccos(np.clip((np.einsum('fij,fij->f', M[1:, :3, :3], M[:-1, :3, :3]) - 1) / 2, -1, 1)))

def statue(F, k):
    T = np.array([f[f'{k}:Torso'] for f in F], float)
    go = np.linalg.norm(np.diff((T @ [0, 0, 2, 1])[:, :2], axis=0), axis=1)
    own = np.mean([turn(np.linalg.inv(T) @ np.array([f[f'{k}:{n}'] for f in F], float)) for n in ('Head', 'Right Arm', 'Left Arm')], axis=0)
    b = (uniform_filter1d(go, 5) > 0.06) & (uniform_filter1d(own, 5) < 1.2)
    e = np.flatnonzero(np.diff(np.r_[0, b.astype(int), 0]))
    return [(int(a), int(z) - 1) for a, z in zip(e[::2], e[1::2]) if z - a >= 12]
if __name__ == '__main__':
    for p in sys.argv[1:]:
        F = json.load(open(p))['frames']
        for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
            print(p[-28:], k, statue(F, k) or 'no statue')
