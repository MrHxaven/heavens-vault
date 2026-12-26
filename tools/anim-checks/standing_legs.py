"""Standing still: is a leg bent backwards?"""
import json, sys
import numpy as np

def behind(F, k, wait=8, much=1.0):
    T = np.array([f[f'{k}:Torso'] for f in F], float)
    hip = T @ [0, 0, 2, 1]
    out = {}
    still = lambda p, v: np.r_[True, np.linalg.norm(np.diff(p[:, :2], axis=0), axis=1) < v]
    for n, s in (('Right Leg', 0.5), ('Left Leg', -0.5)):
        L = np.array([f[f'{k}:{n}'] for f in F], float)
        sole = L @ [s, 0, 0, 1]
        front = L[:, :2, 1]
        front = front / np.maximum(np.linalg.norm(front, axis=1), 1e-09)[:, None]
        way = -L[:, :3, 2]
        top = (L @ [s, 0, 2, 1])[:, :2] - (T @ [s, 0, 2, 1])[:, :2]
        knee = (top * front).sum(1)
        lean = np.degrees(np.arctan2((way[:, :2] * front).sum(1), -way[:, 2]))
        calm = still(sole, 0.006) & still(hip, 0.025) & (T[:, 2, 2] > 0.7)
        f = T[:, :2, 1] / np.maximum(np.linalg.norm(T[:, :2, 1], axis=1), 1e-09)[:, None]
        calm &= (T[:, :2, 2] * f).sum(1) > -0.2
        o, u = ('Left Leg', -0.5) if s > 0 else ('Right Leg', 0.5)
        O = np.array([f[f'{k}:{o}'] for f in F], float)
        a, b = (sole[:, :2], (O @ [u, 0, 0, 1])[:, :2])
        w = O[:, :2, 1] / np.maximum(np.linalg.norm(O[:, :2, 1], axis=1), 1e-09)[:, None]
        rooted = ((w * front).sum(1) > 0.4) & (((a - hip[:, :2]) * w).sum(1) < -0.4) & (((b - hip[:, :2]) * w).sum(1) > 0.3) & (O[:, 2, 2] > 0.94) & (lean > -45) & (lean < -8)
        for what, bad, much_ in (('foot behind knee', calm & ~rooted & (lean < -much), lean), ('knee behind hip', calm & ~(rooted & (knee > -0.45)) & (knee < -0.1), knee)):
            a = None
            for i, b in enumerate([*bad, False]):
                if b and a is None:
                    a = i
                if not b and a is not None:
                    if i - a >= wait:
                        out.setdefault(f'{n}, {what}', []).append((a, i - 1, round(float(much_[a:i].min()), 2)))
                    a = None
    return out

def slant(F, k):
    T = np.array([f[f'{k}:Torso'] for f in F], float)
    hip = (T @ [0, 0, 2, 1])[:, :2]
    calm = np.r_[False, np.linalg.norm(np.diff(hip, axis=0), axis=1) < 0.02]
    out = []
    for n, s in (('Right Leg', 0.5), ('Left Leg', -0.5)):
        L = np.array([f[f'{k}:{n}'] for f in F], float)
        sole = (L @ [s, 0, 0, 1])[:, :2]
        c = calm & np.r_[False, np.linalg.norm(np.diff(sole, axis=0), axis=1) < 0.006]
        right = T[:, :2, 0] / np.maximum(np.linalg.norm(T[:, :2, 0], axis=1), 1e-09)[:, None]
        out.append(round(float(np.median(np.degrees(np.arctan2((-L[:, :2, 2] * right).sum(1) * np.sign(s), L[:, 2, 2]))[c]))) if c.sum() > 12 else None)
    return out
if __name__ == '__main__':
    F = json.load(open(sys.argv[1]))['frames']
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        print('backwards leg while standing, fighter', k, behind(F, k) or 'never')
        v = slant(F, k)
        print('   legs lean out while standing, right and left:', v, '' if None in v else '(good)' if min(v) >= 2 else '(better: about 4 to 5 degrees each)')
