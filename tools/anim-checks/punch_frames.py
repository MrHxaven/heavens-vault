"""Wind-up, strike and carry-on of a hit, in frames. python punch_frames.py film.json 24:0:left"""
import json, sys
import numpy as np
from scipy.ndimage import gaussian_filter1d as soft
import fight_mode as f
Limb = {'right': 2, 'left': 3, 'kick': 4}

def one(M, limb, t):
    B = f.Body(M)
    p = B.hand[limb] if limb < 4 else B.foot[limb]
    v = np.r_[0, np.linalg.norm(np.diff(p - B.hip, axis=0), axis=1)]
    v = soft(v, 0.7)
    a0 = max(0, t - 12)
    top = a0 + int(v[a0:t + 4].argmax())
    a = top
    while a > 0 and v[a - 1] > 0.35 * v[top]:
        a -= 1
    y = soft(B.yaw, 1.5)
    lo = max(0, t - 50)
    wound = max(0, a - 14) + int(np.abs(y[max(0, a - 14):a + 1] - y[t]).argmax())
    far = np.abs(y - y[t])
    back = far[lo:wound + 1]
    w = lo + int(np.where(back <= back.min() + 0.15 * (back[-1] - back.min()))[0][-1]) if len(back) > 1 else wound
    g = np.sign(y[t] - y[max(0, t - 4)]) * np.diff(y)
    hip = np.array([soft(c, 1.5) for c in B.hip.T]).T
    go = (p[t] - p[a]) * [1, 1, 0]
    go = go / max(np.linalg.norm(go), 1e-06)
    h = np.diff(hip, axis=0) @ go
    e = t
    while e < len(g) and (g[e] > 0.5 or h[e] > 0.02):
        e += 1
    return (max(1, t - a), a - w, e - t)

def victim(M, t):
    c = np.einsum('nij,j->ni', M[:, 0], [0, 0, 3, 1])[:, :3]
    e = min(len(c) - 1, t + 10)
    return (float(np.linalg.norm(c[e] - c[t])), float(np.linalg.norm(c[t] - c[max(0, t - 6)])))
if __name__ == '__main__':
    import scores
    P = scores.people(json.load(open(sys.argv[1], encoding='utf-8')))
    bad = 0
    for h in sys.argv[2:]:
        t, k, side = h.split(':')
        s, w, c = one(P[k], Limb[side], int(t))
        other = next((M for q, M in P.items() if q != k), None)
        ok = 2 <= s <= 6 and w > s and (c > s)
        bad += not ok
        print(f'hit {t}, fighter {k}, {side}: wind-up {w}, strike {s}, carries on {c} frames |', 'good' + (', but over 30 together: is it a very heavy one?' if s + w > 30 else '') if ok else 'STRIKE TOO SLOW' if s > 6 else 'ANTICIPATION TOO SHORT' if w <= s else 'NO WEIGHT AFTER IT' if c <= s else 'too short to see', '| victim moves %.1f studs in the 10 frames after, %.1f in the 6 before' % victim(other, int(t)) if other is not None else '')
    T = sorted((int(h.split(':')[0]) for h in sys.argv[2:]))
    G = [b - a for a, b in zip(T, T[1:])]
    if G:
        print('frames from hit to hit:', G, f'| average {np.mean(G):.0f} |', 'TOO SLOW: over 30 between two hits of one combo' if max(G) > 30 else 'good')
