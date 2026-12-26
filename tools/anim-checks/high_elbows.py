"""Does an arm rest with the elbow above the shoulder?"""
import json, sys
import numpy as np
from scipy.ndimage import uniform_filter1d
Calm = 0.06
High = 0.45

def arm(torso, block, s):
    sh, el, fi = ((torso @ np.array([s * 1.28, 0, 3.72, 1]))[..., :3], (block @ np.array([s * 1.5, 0, 4, 1]))[..., :3], (block @ np.array([s * 1.5, 0, 2, 1]))[..., :3])
    up = el - sh
    return (np.degrees(np.arctan2(up[..., 2], np.linalg.norm(up[..., :2], axis=-1))), (el - sh)[..., 2], (fi - el)[..., 2], fi)

def resting(T, A, s):
    _, high, drop, fist = arm(T, A, s)
    v = np.r_[0, np.linalg.norm(np.diff(fist, axis=0), axis=1)]
    return ((uniform_filter1d(v, 20) < Calm) & (high > High) & (drop < -1) & (fist[:, 2] > 0.6), high)

def spans(bad):
    e = np.flatnonzero(np.diff(np.r_[0, bad.astype(int), 0]))
    return [(int(a), int(b - 1)) for a, b in zip(e[::2], e[1::2]) if b - a >= 6]
if __name__ == '__main__':
    for path in sys.argv[1:]:
        d = json.load(open(path))
        F = d['frames']
        F = F if ':' in ' '.join(F[0]) else [{f'0:{n}': m for n, m in f.items()} for f in F]
        any_ = False
        for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
            for n, s in (('Right Arm', 1), ('Left Arm', -1)):
                bad, high = resting(np.array([f[f'{k}:Torso'] for f in F], float), np.array([f[f'{k}:{n}'] for f in F], float), s)
                for a, b in spans(bad):
                    any_ = True
                    print(f"TOO HIGH  {(d.get('names') or {}) and d['names'][int(k)] or k} {n}, frames {a} to {b}: elbow {high[a:b + 1].max():.2f} stud above the shoulder")
        if not any_:
            print('elbows good:', path.replace('\\', '/').split('/')[-1])
