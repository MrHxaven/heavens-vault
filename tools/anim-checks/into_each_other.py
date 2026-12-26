"""Are two people inside each other?"""
import json, sys
import numpy as np
d = json.load(open(sys.argv[1]))
B = {n: (np.array(b['size'], float) / 2, np.array(b['home'], float)) for n, b in d['boxes'].items() if n[1:2] == ':'}

def depth(a, ma, b, mb):
    X, Y = (ma[:3, :3].T, mb[:3, :3].T)
    t = mb[:3, 3] - ma[:3, 3]
    best = 9.0
    for v in [*X, *Y, *(np.cross(p, q) for p in X for q in Y)]:
        n = np.linalg.norm(v)
        if n > 1e-06:
            v = v / n
            best = min(best, a @ abs(X @ v) + b @ abs(Y @ v) - abs(t @ v))
    return max(0.0, best)
out = {}
for f in range(0, len(d['frames']), 2):
    F = d['frames'][f]
    M = {n: np.array(F[n], float) @ h for n, (_, h) in B.items()}
    for p in [n for n in B if n[0] == '0']:
        for q in [n for n in B if n[0] == '1']:
            if np.linalg.norm(M[p][:3, 3] - M[q][:3, 3]) < 2.6 and (v := depth(B[p][0], M[p], B[q][0], M[q])) > 0.02:
                out.setdefault((p, q), []).append((round(float(v), 2), f))
for (p, q), v in out.items():
    print(p, 'in', q, 'frames', v[0][1], 'to', v[-1][1], '| deepest', max(v))
if not out:
    print('nobody is inside anybody')
