"""Does the torso touch the U on top of the legs?"""
import json, sys
import numpy as np
Q = np.array([(x, y, 2, 1.0) for x in np.linspace(-0.45, 0.45, 7) for y in np.linspace(-0.45, 0.45, 7)])

def seen(T, leg, s):
    p = np.einsum('nij,kj->nki', np.linalg.inv(T) @ leg, Q + [s * 0.5, 0, 0, 0])[..., :3]
    gap = np.maximum(np.abs(p - [0, 0, 3]) - [1, 0.5, 1], 0)
    return ((np.hypot(gap[..., 0], gap[..., 1]) > 0.02).mean(1), np.linalg.norm(gap[:, 24], axis=1))

def bend(T):
    return np.degrees(np.arccos(np.clip(T[:, 2, 2], -1, 1)))

def stands(T, a, b):
    hip = (T @ [0, 0, 2, 1])[:, 2] - np.minimum((a @ [0.5, 0, 0, 1])[:, 2], (b @ [-0.5, 0, 0, 1])[:, 2])
    return (bend(T) < 30) & (T[:, 2, 1] > -0.42) & (hip > 1.72) & (a[:, 2, 2] > 0.85) & (b[:, 2, 2] > 0.85)

def film(F, k):
    g = lambda n: np.array([f[f'{k}:{n}'] for f in F], float)
    T, a, b = (g('Torso'), g('Right Leg'), g('Left Leg'))
    return (stands(T, a, b), seen(T, a, 1), seen(T, b, -1))
Most, Off = (0.75, 0.25)
if __name__ == '__main__':
    F = json.load(open(sys.argv[1], encoding='utf-8'))['frames']
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        st, *legs = film(F, k)
        o, f = (np.max([x[i] for x in legs], 0) for i in (0, 1))
        bad = st & ((o > Most) | (f > Off))
        r, a = ([], None)
        for i, b in enumerate([*bad, False]):
            if b and a is None:
                a = i
            if not b and a is not None:
                r.append((a, i - 1, round(float(o[a:i].max()), 2)))
                a = None
        print('open U while standing, fighter', k, r or 'never', '| usually', round(float(np.median(o[st])), 2) if st.any() else '-', 'open, stands in', int(st.sum()), 'of', len(st), 'frames')
