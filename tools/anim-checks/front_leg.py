"""Does the front leg lean the wrong way in a hit?"""
import json, sys
import numpy as np

def leans(T, legs, much=20, wait=5):
    hip = T @ [0, 0, 2, 1]
    out = {}
    for n, (L, s) in legs.items():
        foot, top = (L @ [s, 0, 0, 1], L @ [s, 0, 2, 1])
        d = foot[:, :2] - hip[:, :2]
        long = np.linalg.norm(d, axis=1)
        way = d / np.maximum(long, 1e-06)[:, None]
        look = T[:, :2, 1] / np.maximum(np.linalg.norm(T[:, :2, 1], axis=1), 1e-06)[:, None]
        back = np.degrees(np.arctan2(((foot - top)[:, :2] * way).sum(1), (top - foot)[:, 2]))
        still = np.r_[True, np.linalg.norm(np.diff(foot[:, :3], axis=0), axis=1) < 0.03]
        low = np.minimum(foot[:, 2], 9) < 0.3
        bad = still & low & (long > 0.6) & (d[:, 1] * Forward > 0.5) & (back > much) & (np.degrees(np.arctan2(T[:, 1, 2] * Forward, T[:, 2, 2])) > 20)
        a = None
        for i, b in enumerate([*bad, False]):
            if b and a is None:
                a = i
            if not b and a is not None:
                if i - a >= wait:
                    out.setdefault(n, []).append((a, i - 1, int(back[a:i].max())))
                a = None
    return out
Forward = 1

def film(path):
    F = json.load(open(path))['frames']
    g = lambda n: np.array([f[n] for f in F], float)
    return {k: leans(g(f'{k}:Torso'), {n: (g(f'{k}:{n}'), s) for n, s in (('Right Leg', 0.5), ('Left Leg', -0.5))}) for k in sorted({n[0] for n in F[0] if n[1:2] == ':'})}
if __name__ == '__main__':
    for k, r in film(sys.argv[1]).items():
        print('front leg leans back, fighter', k, r or 'never')
