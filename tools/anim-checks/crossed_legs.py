"""Is a leg on the other leg's side?"""
import json, sys
import numpy as np

def crossed(F, k, much=0.05, wait=2):
    T, R, L = (np.array([f[f'{k}:{n}'] for f in F], float) for n in ('Torso', 'Right Leg', 'Left Leg'))
    face = T[:, :2, 1].copy()
    face /= np.maximum(np.linalg.norm(face, axis=1), 1e-09)[:, None]
    right = np.stack([face[:, 1], -face[:, 0]], 1)
    side = lambda z: ((R @ [0.5, 0, z, 1] - L @ [-0.5, 0, z, 1])[:, :2] * right).sum(1)
    foot, knee = (side(0), side(2))
    bad = (foot < -much) & (knee < 0) & (T[:, 2, 2] > 0.5)
    out, a = ([], None)
    for i, b in enumerate([*bad, False]):
        if b and a is None:
            a = i
        if not b and a is not None:
            if i - a >= wait:
                out.append((a, i - 1, round(float(foot[a:i].min()), 2)))
            a = None
    return out
if __name__ == '__main__':
    F = json.load(open(sys.argv[1]))['frames']
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        print('crossed legs, fighter', k, crossed(F, k) or 'never')
