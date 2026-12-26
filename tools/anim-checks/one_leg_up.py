"""Somebody who floats: is one leg up?"""
import json, sys
import numpy as np

def film(F, k):
    g = lambda n: np.array([f[f'{k}:{n}' if k else n] for f in F], float)
    T, r, l = (g('Torso'), g('Right Leg'), g('Left Leg'))
    I = np.linalg.inv(T)
    top = [np.einsum('nij,njk,k->ni', I, m, [s, 0, 2, 1]) for m, s in ((r, 0.5), (l, -0.5))]
    foot = [(m @ [s, 0, 0, 1])[:, 2] for m, s in ((r, 0.5), (l, -0.5))]
    ahead, higher = (top[1][:, 1] - top[0][:, 1], foot[1] - foot[0])
    up = lambda a, h: (a > 0.4) & (h > 0.15) | (a > 0.5) & (h > 0) | (h > 0.8)
    return (np.minimum(*foot) > 0.3, up(ahead, higher) | up(-ahead, -higher), np.abs(higher))
if __name__ == '__main__':
    F = json.load(open(sys.argv[1], encoding='utf-8'))['frames']
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        air, up, high = film(F, k)
        r, a = ([], None)
        for i, b in enumerate([*air & ~up, False]):
            if b and a is None:
                a = i
            if not b and a is not None:
                r.append((a, i - 1))
                a = None
        print('floats with both legs down, fighter', k, r or 'never', '| in the air', int(air.sum()), 'frames, one foot higher by', round(float(np.median(high[air])), 2) if air.any() else '-')
