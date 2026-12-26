"""A fight: does he stop, go, stop, go? python stop_go.py film.json"""
import json, sys
import numpy as np
from scipy.ndimage import gaussian_filter1d as soft
Points = ((0, (0, 0, 2)), (0, (0, 0, 4)), (1, (0, 0.6, 4.6)), (2, (1.5, 0, 2)), (3, (-1.5, 0, 2)))

def middle(M):
    P = np.stack([np.einsum('nij,j->ni', M[:, j], [*c, 1])[:, :3] for j, c in Points], 1)
    E = soft(np.linalg.norm(np.diff(P, axis=0), axis=2) * 60, 1.5, axis=0).mean(1)
    slow = E < 0.15 * np.percentile(E, 95)
    go = np.where(~slow)[0]
    if not len(go):
        return (0.0, [], 0.0)
    a, b = (go[0], go[-1] + 1)
    e = np.diff(np.r_[0, slow[a:b].astype(int), 0])
    rests = [(int(x + a), int(y + a)) for x, y in zip(np.where(e == 1)[0], np.where(e == -1)[0]) if y - x >= 6]
    return (100 * sum((y - x for x, y in rests)) / (b - a), rests, len(rests) * 60 / (b - a))

def fight(P):
    import fight_mode as fm
    if len(P) != 2:
        return False
    A = list(P.values())
    hits = 0
    for i in (0, 1):
        m = [None] + [x[1] for x in fm.read(A[i], A[1 - i])]
        hits += sum((b != a and (b in fm.Punches or b == 'Kick') for a, b in zip(m, m[1:])))
    return hits * 60 / len(A[0]) > 0.45
if __name__ == '__main__':
    import scores
    d = json.load(open(sys.argv[1], encoding='utf-8'))
    a, b = map(int, sys.argv[2:4]) if len(sys.argv) > 3 else (0, len(d['frames']))
    for k, M in scores.people(d).items():
        v = middle(M[a:b])
        print(f'fighter {k}: rests {v[0]:.0f}% of the middle, {v[2]:.1f} stops a second, at', [(x + a, y + a) for x, y in v[1]])
