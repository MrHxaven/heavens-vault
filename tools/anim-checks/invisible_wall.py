"""Does he suddenly stop as if he hit a wall?"""
import json, sys
import numpy as np
Points = {'Torso': [0, 0, 3, 1], 'Head': [0, 0.5, 4.6, 1], 'Right Arm': [1.5, 0, 2, 1], 'Left Arm': [-1.5, 0, 2, 1]}
Still = dict(zip(Points, (0.25, 0.45, 0.6, 0.6)))

def speeds(way):
    return np.stack([np.linalg.norm(np.diff((way(n) @ p)[:, :3], axis=0), axis=1) * 60 for n, p in Points.items()])

def walls(v, real=()):
    n = v.shape[1]
    frozen = np.all([v[i] < s for i, s in enumerate(Still.values())], axis=0)
    out, a = ([], None)
    for i, b in enumerate([*frozen, False]):
        if b and a is None:
            a = i
        if not b and a is not None:
            if i - a >= 3 and v[:, max(0, a - 25):a].max(initial=0) > 4:
                out.append((a, i - 1, 'everything stands still'))
            a = None
    for i in range(6, n - 6):
        t, h = (v[0], v[1])
        near = lambda x, s: x[max(0, i - 14):i].max() if s < 0 else x[i + 1:i + 15].max()
        if t[i] == t[max(0, i - 5):i + 6].min() and min(near(t, -1), near(t, 1)) > 3 and (t[i] < 0.2 * min(near(t, -1), near(t, 1))) and (h[max(0, i - 4):i + 3].min() < 0.35 * min(near(h, -1), near(h, 1))) and (not any((x[0] - 6 <= i <= x[1] + 6 for x in out))):
            out.append((i, i, 'brakes halfway and starts again'))
    return sorted((x for x in out if not any((x[0] - 12 <= r <= x[1] + 3 for r in real))))

def film(F, k, real=()):
    return walls(speeds(lambda n: np.array([f[f'{k}:{n}'] for f in F], float)), real)
if __name__ == '__main__':
    k = sys.argv[2] if len(sys.argv) > 2 else '0'
    w = film(json.load(open(sys.argv[1], encoding='utf-8'))['frames'], k, tuple(map(int, sys.argv[3].split(','))) if len(sys.argv) > 3 else ())
    print('invisible walls, fighter', k, w or 'never')
