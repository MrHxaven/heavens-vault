"""How far the whole body goes in every hit. python exaggeration.py film.json"""
import json, sys
import numpy as np
import fight_mode as f, scores
Say = ('turn', 'tip', 'sink', 'travel', 'fist', 'speed', 'load', 'after', 'still')

def one(B, k, a, b):
    n = len(B.M)
    x, y = (max(0, b - 22), min(n - 1, b + 14))
    w = slice(x, y + 1)
    lean = np.degrees(np.arcsin(np.clip((B.M[w, 0, :3, 2] * B.way[b]).sum(1), -1, 1)))
    p = B.hand[k][w] if k < 4 else B.foot[k][w]
    yaw = B.yaw[w]
    s = 1 if k in (2, 4) else -1
    wound = int(np.argmax(s * yaw[:b - x + 1]))
    turn = float(np.ptp(yaw))
    v = np.linalg.norm(np.diff(p, axis=0), axis=1)
    h = B.hip[w]
    g = np.linalg.norm(np.diff(h, axis=0), axis=1) * 60
    r = np.abs(np.diff(yaw)) * 60
    return [turn, float(np.ptp(lean)), float(np.ptp(h[:, 2])), float(np.linalg.norm(np.ptp(h[:, :2], 0))), float(v.sum()), float(v.max()), b - x - wound, float(abs(yaw[-1 if b - x + 8 >= len(yaw) else b - x + 8] - yaw[b - x]) / max(turn, 1)), int(((g[b - x:] < 1) & (r[b - x:] < 30)).sum())]

def hits(P):
    K = list(P)
    out = []
    for i, k in enumerate(K):
        B = f.Body(P[k], P[K[1 - i]] if len(K) == 2 else None)
        out += [(name, *one(B, j, a, b)) for j in (2, 3, 4, 5) for a, b, name in f.swings(B, j) if b < len(P[k]) - 6]
    return out

def between(P):
    out = []
    for i, k in enumerate(P):
        B = f.Body(P[k], P[list(P)[1 - i]] if len(P) == 2 else None)
        L = sorted(((b, j) for j in (2, 3, 4, 5) for a, b, _ in f.swings(B, j)))
        h = np.linalg.norm(np.diff(B.chest, axis=0), axis=1) * 60
        r = np.abs(np.diff(B.yaw)) * 60
        for (a, j), (b, q) in zip(L, L[1:]):
            if not 8 <= b - a <= 70:
                continue
            s = 1 if q in (2, 4) else -1
            y = s * B.yaw
            wound = float(y[a:b].max())
            done = (y[min(a + 6, b)] - y[b]) / max(wound - y[b], 1)
            w = slice(a + 2, b - 1)
            out.append((b - a, float(np.clip(done, 0, 1)), float(np.percentile(h[w], 10)), float(((h[w] < 1) & (r[w] < 30)).mean())))
    return out

def joins(rows):
    if not rows:
        return 'no two hits in a row'
    X = np.array(rows, float)
    return '  '.join((f'{s} {np.percentile(X[:, i], 50):.2f} ({np.percentile(X[:, i], 25):.2f}-{np.percentile(X[:, i], 75):.2f})' for i, s in enumerate(('frames apart', 'wind-up already done', 'slowest chest', 'standing still')))) if len(X) else 'no two hits in a row'

def table(rows):
    if not rows:
        return 'no hits in this film'
    X = np.array([r[1:] for r in rows], float)
    return '  '.join((f'{s} {np.percentile(X[:, i], 50):.1f} ({np.percentile(X[:, i], 25):.1f}-{np.percentile(X[:, i], 75):.1f})' for i, s in enumerate(Say)))
if __name__ == '__main__':
    load = lambda p: scores.people(json.load(open(p, encoding='utf-8')))
    r = hits(load(sys.argv[1]))
    print(len(r), 'in', sys.argv[1].split('/')[-1], '\n ', table(r))
    print('  from hit to hit:', joins(between(load(sys.argv[1]))))
