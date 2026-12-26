"""Does a leg hang loose from the body?"""
import json, sys
import numpy as np
from scipy.optimize import lsq_linear

def gap(T, L, s):
    A = np.hstack([T[:3, :3], -L[:3, :3]])
    b = (L @ [s * 0.5, 0, 1, 1])[:3] - (T @ [0, 0, 3, 1])[:3]
    h = np.array([1, 0.5, 1, 0.5, 0.5, 1])
    return float(np.sqrt(2 * lsq_linear(A, b, (-h, h)).cost))

def loose(F, k):
    return [(f, round(g, 2)) for f, x in enumerate(F) if (g := max((gap(np.array(x[f'{k}:Torso'], float), np.array(x[f'{k}:{n} Leg'], float), s) for n, s in (('Right', 1), ('Left', -1))))) > 0.08]
if __name__ == '__main__':
    F = json.load(open(sys.argv[1]))['frames']
    for k in '0123456789':
        if f'{k}:Torso' in F[0]:
            print('loose legs, fighter', k, loose(F, k) or 'never')
