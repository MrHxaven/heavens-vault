"""A % per topic: legs, full body, transitions, arcs, smooth. 40% = probably needs work, 100% = Heaven's best. A hint, never a judge. python scores.py film.json"""
import json, sys
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter1d as soft
from scipy.signal import find_peaks
import leg_score, stop_go
from leg_score import Parts
from pose_alerts import alerts
Here = Path(__file__).parent
Home = Here.parents[2]
Scale, Out = (Here / 'score-scale.json', Here.parents[1] / 'anim-viewer/scores.json')
Topics = ('Legs', 'Full body', 'Transitions', 'Arcs', 'Smooth', 'Clean')
Flow = ('Transitions', 'Smooth')
Least, Every = (20, 3)
Points = ((0, (0, 0, 2)), (0, (0, 0, 4)), (1, (0, 0.6, 4.6)), (2, (1.5, 0, 2)), (3, (-1.5, 0, 2)))

def way(M):
    P = np.stack([np.einsum('nij,j->ni', M[:, j], [*c, 1])[:, :3] for j, c in Points], 1)
    n = len(P)
    own = P - P[:, :1]
    own[:, 0] = P[:, 0]
    V = soft(np.linalg.norm(np.diff(own, axis=0), axis=2) * 60, 1.0, axis=0)
    E = V.mean(1)
    base = max(E.mean(), 0.05)
    top = find_peaks(np.r_[0, soft(E, 2), 0], prominence=0.25 * E.std() + 0.05)[0] - 1
    top = top[E[top] > max(0.6 * base, 0.4)]
    spread, tail, peak = ([], [], [])
    for k in top:
        a, b = (max(0, k - 12), min(n - 1, k + 13))
        big = [i for i in range(5) if V[a:b, i].max() > max(0.35 * V[a:b].max(), 0.5)]
        if len(big) > 1:
            spread.append(np.std([V[a:b, i].argmax() for i in big]))
        up = dn = k
        while up > 0 and (E[up - 1] < E[up] or E[up] > 0.3 * E[k]):
            up -= 1
        while dn < n - 2 and E[dn] > 0.3 * E[k]:
            dn += 1
        tail.append(np.log((dn - k + 1) / (k - up + 1)))
        peak.append(E[k] / max(E[up:dn + 1].mean(), 1e-06))
    jerk = np.log(np.linalg.norm(np.diff(own, 3, axis=0) * 60, axis=2).mean() / max(V.mean(), 0.05) + 1e-06)
    round_ = []
    for i in range(5):
        u = soft(own[:, i], 1.5, axis=0)
        far = np.linalg.norm(np.diff(u, axis=0), axis=1)
        round_ += [1 - np.linalg.norm(u[s + 10] - u[s]) / q for s in range(0, n - 11, 5) if (q := far[s:s + 10].sum()) > 0.6]
    c = V - V.mean(0)
    c = c / np.maximum(np.linalg.norm(c, axis=0), 1e-09)
    mean = lambda x: float(np.mean(x)) if len(x) else np.nan
    return np.array([np.log(mean(round_) + 0.001), mean(peak), jerk, np.percentile(E, 95) / base, np.mean([(v < 0.08 * max(v.max(), 0.3)).mean() for v in V.T]), (c.T @ c)[np.triu_indices(5, 1)].mean(), mean(spread), mean(tail)])
NoSpeed = [0, 2, 4, 5, 6]

def bent(X, S):
    z = np.clip(np.nan_to_num((np.atleast_2d(X) - S['middle']) / S['wide']), -3, 3)[:, NoSpeed]
    return np.c_[z, z ** 2]

def pieces(X, S):
    X = np.atleast_2d(X)
    return {'Transitions': -(bent(X, S) @ S['line']), 'Arcs': X[:, 0], 'Smooth': -X[:, 2]}

def load():
    d = json.loads(Scale.read_text(encoding='utf-8'))
    return {k: np.array(v) if isinstance(v, list) else v for k, v in d.items()}

def score(M):
    pick = M[::Every]
    out = {t: float(np.mean([leg_score.percent(m, W) for m in pick])) for t, W in (('Legs', leg_score.load()), ('Full body', leg_score.load('body')))}
    bad = np.array([bool(alerts(m)) for m in pick])
    if len(M) >= Least:
        S = load()
        out.update({k: float(np.clip(40 + 60 * (v[0] - S['low'][k]) / (S['best'][k] - S['low'][k]), 0, 100)) for k, v in pieces(way(M), S).items() if np.isfinite(v[0])})
    if len(M) < Least:
        out['Clean'] = float(100 * (1 - bad.mean()))
    return {t: round(out[t], 1) for t in Topics if t in out}

def total(s):
    return round(sum(s.values()) / len(s), 1)

def people(d):
    F = d['frames']
    return {k: np.array([[f[f'{k}:{p}'] for p in Parts] for f in F], float) for k in sorted({n[0] for n in F[0] if n[1:] == ':Torso'}) if all((f'{k}:{p}' in f for f in (F[0], F[-1]) for p in Parts))}

def film(path):
    d = json.loads(Path(path).read_text(encoding='utf-8'))
    cut = sorted({0, *(m[1] - 1 for m in d['marks']), len(d['frames'])}) if d.get('album') else [0, len(d['frames'])]
    P = people(d)
    out = [{'from': a, 'to': b - 1, 'who': {k: score(M[a:b]) for k, M in P.items()}} for a, b in zip(cut, cut[1:])]
    if not d.get('album') and stop_go.fight(P):
        for k, s in out[0]['who'].items():
            for t in Flow:
                s.update({t: round(s[t] * (1 - stop_go.middle(P[k])[0] / 100), 1)} if t in s else {})
    return out
if __name__ == '__main__':
    a = sys.argv[1:]
    if a:
        for c in film(a[0]):
            for k, s in c['who'].items():
                print(f"frames {c['from']} to {c['to']}, fighter {k}: all {total(s):.0f}% |", ', '.join((f'{t} {v:.0f}%' for t, v in s.items())))
    else:
        print(__doc__)
