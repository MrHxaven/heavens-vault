"""Guesses what a fight looks like: which punch, block, dodge or hit. python fight_mode.py film.json   |   python fight_mode.py want film.json "24:0:Jab:left" (frame, fighter, move, arm)"""
import json, sys
from pathlib import Path
import numpy as np
Parts = ('Torso', 'Head', 'Right Arm', 'Left Arm', 'Right Leg', 'Left Leg')
Here = Path(__file__).resolve()
Home = Here.parents[3]
Out = Home / 'tools/anim-viewer/fight-mode.json'
Punches = ('Jab', 'Heavy Jab', 'Unique Jab', 'Hook', 'Heavy Hook', 'Uppercut', 'Slap')
Quick, Far, Load = (0.3, 1.0, 1.65)
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-09)
spot = lambda M, k, c: M[:, k, :3, :3] @ np.array(c, float) + M[:, k, :3, 3]

def soft(x, n):
    k = np.ones(2 * n + 1) / (2 * n + 1)
    p = np.pad(x, ((n, n), (0, 0)), 'edge')
    return np.stack([np.convolve(p[:, i], k, 'valid') for i in range(x.shape[1])], 1)

def inside(M, k, half, mid, p):
    q = np.einsum('nji,nj->ni', M[:, k, :3, :3], p - M[:, k, :3, 3]) - mid
    return np.linalg.norm(np.maximum(np.abs(q) - half, 0), axis=1)
Box = {0: ((1, 0.5, 1), (0, 0, 3)), 1: ((0.6, 0.6, 0.6), (0, 0, 4.5)), 2: ((0.5, 0.5, 1), (1.5, 0, 3)), 3: ((0.5, 0.5, 1), (-1.5, 0, 3)), 4: ((0.5, 0.5, 1), (0.5, 0, 1)), 5: ((0.5, 0.5, 1), (-0.5, 0, 1))}

class Body:

    def __init__(self, M, other=None):
        self.M, n = (M, len(M))
        self.hip = spot(M, 0, (0, 0, 2))
        self.chest = spot(M, 0, (0, 0, 3))
        self.head = spot(M, 1, (0, 0, 4.5))
        self.up = M[:, 0, 2, 2]
        front = M[:, 0, :3, 1] * [1, 1, 0]
        self.way = unit(soft(unit(front), 12)) if other is None else unit((spot(other, 0, (0, 0, 2)) - self.hip) * [1, 1, 0])
        self.right = np.stack([self.way[:, 1], -self.way[:, 0], 0 * self.way[:, 0]], 1)
        self.yaw = np.degrees(np.unwrap(np.arctan2((front * self.right).sum(1), (front * self.way).sum(1))))
        self.reach = {k: np.linalg.norm(spot(M, k, (s * 1.5, 0, 2)) - spot(M, 0, (s, 0, 3.7)), axis=1) for k, s in ((2, 1), (3, -1))}
        self.fore = {k: ((spot(M, k, (s * 1.5, 0, 2)) - spot(M, k, (s * 1.5, 0, 4))) / 2 * self.way).sum(1) for k, s in ((2, 1), (3, -1))}
        self.hand = {k: spot(M, k, (s * 1.5, 0, 2)) for k, s in ((2, 1), (3, -1))}
        self.foot = {k: spot(M, k, (s * 0.5, 0, 0)) for k, s in ((4, 1), (5, -1))}

    def seen(self, p):
        d = p - self.hip
        return np.stack([(d * self.right).sum(1), (d * self.way).sum(1), d[:, 2]], 1)

def swings(B, k):
    p = B.seen(B.hand[k] if k < 4 else B.foot[k])
    v = np.r_[np.zeros((1, 3)), np.diff(p, axis=0)]
    sp = soft(np.linalg.norm(v, axis=1)[:, None], 1)[:, 0]
    out, side = ([], 1 if k in (2, 4) else -1)
    last = -1
    for t in np.argsort(-sp):
        if sp[t] < Quick:
            break
        if any((a - 3 <= t <= b + 3 for a, b, _ in out)):
            continue
        a = b = int(t)
        low = max(0.35 * sp[t], 0.12)
        while a > 0 and sp[a - 1] > low and (v[a - 1] @ v[t] > 0):
            a -= 1
        while b < len(sp) - 1 and sp[b + 1] > low and (v[b + 1] @ v[t] > -0.2 * sp[t] ** 2):
            b += 1
        d = p[b] - p[max(a - 1, 0)]
        inward = -side * d[0]
        far = np.linalg.norm(d)
        if k > 3:
            if p[b][1] > 1.3 and B.foot[k][b, 2] > 0.9 and (d[1] > 0.8):
                out.append((a, b, 'Kick'))
            continue
        if far < Far or p[b][1] < 0.9 or (d[1] < 0.35 and inward < 0.8 and (d[2] < 0.8)):
            continue
        if max(d[1], inward, d[2]) < 0.55 * far:
            continue
        if B.up[b] < 0.35 or p[b][2] < -0.3:
            continue
        turn = side * (B.yaw[max(a - 6, 0)] - B.yaw[min(b + 2, len(sp) - 1)])
        body = turn > 38
        i, j = (v[a:b + 1][:max(1, (b - a) // 3)].sum(0), v[a:b + 1][-max(1, (b - a) // 3):].sum(0))
        bend = np.degrees(np.arccos(np.clip(unit(i) @ unit(j), -1, 1)))
        lowest = max(a - 2, 0) + int(np.argmin(p[max(a - 2, 0):b + 1, 2]))
        climbs = p[lowest:min(b + 7, len(sp)), 2].max() - p[lowest, 2]
        if climbs > 2.1 and p[max(a - 2, 0):b + 1, 2].min() < 1.3:
            name = 'Uppercut'
        elif inward > 0.9 * d[1] or (bend > 60 and inward > 0.5 * d[1]):
            name = 'Heavy Hook' if body else 'Hook' if turn > 12 else 'Slap'
        else:
            name = 'Heavy Jab' if body else 'Unique Jab' if turn < 4 or (B.up[b] < 0.8 and B.M[b, 0, :3, 2] @ B.way[b] < -0.35) or min(B.foot[4][b, 2], B.foot[5][b, 2]) > 0.6 else 'Jab'
        if name != 'Uppercut' and name != 'Unique Jab' and (B.reach[k][max(a - 12, 0):a + 1].min() > Load):
            name = 'Jab' if B.fore[k][b] > 0.85 else 'Slap'
        if name == 'Slap' and sp[t] < 0.44:
            continue
        out.append((a, b, name))
    return sorted(out)

def read(M, other=None):
    n = len(M)
    B = Body(M, other)
    O = Body(other, M) if other is not None else None
    arm = {2: ['Open'] * n, 3: ['Open'] * n}
    move = [''] * n
    why = {}
    for k in (2, 3):
        q = np.einsum('nji,nj->ni', M[:, 0, :3, :3], B.hand[k] - M[:, 0, :3, 3])
        s = 1 if k == 2 else -1
        g = (q[:, 2] > 3.35) & (q[:, 1] > 0.45) & (np.abs(q[:, 0]) < 2.0) & (B.up > 0.5)
        for t in np.flatnonzero(g):
            arm[k][t] = 'Guarding'
    mine = {k: swings(B, k) for k in (2, 3, 4, 5)}
    for k in (2, 3):
        end = -9
        p = B.seen(B.hand[k])
        for a, b, name in mine[k]:
            start = min(max(end + 1, a - 40, 0), a)
            back = p[start:a + 1, 1]
            if name in Punches and a > start:
                first = start + int(np.flatnonzero(back > back.max() - 0.25)[-1]) if back.max() - back[-1] > 0.25 else max(start, a - 12)
                arm[k][first:a] = ['Wind-up'] * (a - first)
            stay = min(n, b + 7)
            arm[k][a:stay] = [name] * (stay - a)
            end = stay - 1
    for k in (4, 5):
        for a, b, name in mine[k]:
            s = min(n, b + 6)
            move[max(0, a - 2):s] = [name] * (s - max(0, a - 2))
    for t in range(n):
        if not move[t]:
            x = [arm[k][t] for k in (2, 3)]
            hit = [w for w in x if w in Punches]
            move[t] = hit[0] if hit else 'Wind-up' if 'Wind-up' in x else ''
    if O:
        theirs = [(a, b, k, name) for k in (2, 3, 4, 5) for a, b, name in swings(O, k)]
        landed = [f for k in (2, 3, 4, 5) for a, b, _ in mine[k] for w in [np.arange(a, min(b + 5, n))] for tip in [(B.hand[k] if k < 4 else B.foot[k])[w]] for d in [np.minimum(inside(other[w], 0, *Box[0], tip), inside(other[w], 1, *Box[1], tip))] if d.min() < 0.45 for f in [int(w[np.argmax(d < 0.45)])] for e in [min(f + 10, n - 1)] if max((float(B.way[f] @ (x[e] - x[max(f - 1, 0)])) for x in (O.hip, O.chest))) > 1]
        for a, b, k, name in sorted(theirs):
            if any((0 <= a - f <= 14 for f in landed)):
                continue
            f = O.hand[k] if k < 4 else O.foot[k]
            w = np.arange(max(a, 0), min(b + 5, n))
            far = {j: inside(M[w], j, *Box[j], f[w]) for j in Box}
            t = int(w[np.argmin(np.minimum(far[0], far[1]))])
            near = {j: float(x.min()) for j, x in far.items()}
            first = lambda j, lim=0.45: next((int(x) for x, y in zip(w, far[j]) if y < lim), 10 ** 6)
            body = min(first(0), first(1))
            block = min(((first(j), j) for j in (2, 3)))
            legs_ = min(((first(j), j) for j in (4, 5)))

            def lay(x, y, word, over=()):
                for i in range(max(x, 0), min(y, n)):
                    if not move[i] or move[i] in ('Wind-up', *over) or (word.startswith(('Hit', 'Arm', 'Leg')) and move[i] not in Punches + ('Kick',)):
                        move[i] = word
            if block[0] < 10 ** 6 and block[0] <= body and (B.seen(B.hand[block[1]])[block[0], 1] > 0.3) and (B.seen(B.hand[block[1]])[block[0], 2] > 0.9) and (min((inside(other[(z := np.arange(a, min(b + 14, n)))], j, *Box[j], B.hand[block[1]][z]).min() for j in (0, 1))) > 0.6):
                for i in range(max(a - 12, 0), min(block[0] + 16, n)):
                    if arm[block[1]][i] in Punches + ('Wind-up', 'Open'):
                        arm[block[1]][i] = 'Guarding'
                        move[i] = '' if move[i] in Punches + ('Wind-up',) else move[i]
                lay(block[0] - 4, block[0] + 16, 'Arm Block')
                continue
            if legs_[0] < min(body, 10 ** 6) and B.foot[legs_[1]][legs_[0], 2] > 0.8:
                lay(legs_[0] - 4, legs_[0] + 14, 'Leg Block')
                continue
            e = min(body + 10, n - 1)
            pushed = body < 10 ** 6 and min((float((x[e] - x[max(body - 1, 0)]) @ B.way[body]) for x in (B.hip, B.chest, B.head))) < -0.25
            if pushed:
                low = f[body][2] - B.hip[body, 2]
                where = 'head' if first(1) <= first(0) else 'gut' if low < 1.1 else 'body'
                stop = body + 34
                for i in range(body, min(stop, n)):
                    for j in (2, 3):
                        own = next((x for x, y, _ in mine[j] if x - 28 <= i <= y + 6), None)
                        if arm[j][i] in ('Guarding', 'Wind-up') and i < body + 20 or (arm[j][i] in Punches and own is not None and (own >= body - 2)):
                            arm[j][i] = 'Open'
                    if move[i] not in Punches + ('Kick',) or all((not (x < body - 2 and x - 2 <= i <= y + 6) for k_ in mine for x, y, _ in mine[k_])):
                        move[i] = f'Hit reaction ({where})'
                continue
            was = max(0, a - 14)
            gone = np.linalg.norm(B.head[t] - B.head[was])
            if gone > 0.7 and np.linalg.norm(f[w] - B.head[was], axis=1).min() < 2.4:
                lay(max(a - 6, 0), b + 12, 'Dodge')
    low = B.hip[:, 2]
    floor = (B.up < 0.45) & (low < 1.3)
    fly = (np.minimum(B.foot[4][:, 2], B.foot[5][:, 2]) > 0.7) & (B.up < 0.85)
    state = []
    for t in range(n):
        if floor[t]:
            move[t] = 'On the floor'
        elif fly[t] and move[t] not in Punches + ('Kick',):
            move[t] = 'Flying'
        x = [arm[k][t] for k in (2, 3)]
        m = move[t]
        if floor[t]:
            for k in (2, 3):
                arm[k][t] = 'Open'
        state.append('Vulnerable' if m.startswith(('Hit', 'On the', 'Flying')) else 'Fighting' if m in Punches + ('Kick', 'Wind-up') else 'Defending' if m or 'Guarding' in x else 'Vulnerable' if O and np.linalg.norm(O.hip[t] - B.hip[t]) < 7 else 'Not fighting')
    coming = {}
    for k in (2, 3):
        nxt = (n, '')
        coming[k] = [nxt] * n
        for t in range(n - 1, -1, -1):
            if arm[k][t] != 'Wind-up':
                nxt = (t, arm[k][t] if arm[k][t] in Punches else '')
            coming[k][t] = nxt
    named = lambda c: f'Wind-up ({c[1]})' if c[1] else 'Wind-up'

    def promise(k, t):
        a = t
        while a > 0 and arm[k][a - 1] == 'Wind-up':
            a -= 1
        return 'Wind-up (Slap)' if coming[k][t][1] not in ('', 'Uppercut') and np.median(B.reach[k][a:max(coming[k][t][0], a + 1)]) > Load else named(coming[k][t])
    for t in range(n):
        up = [(k, coming[k][t]) for k in (2, 3) if arm[k][t] == 'Wind-up']
        if move[t] == 'Wind-up' and up:
            move[t] = promise(min(up, key=lambda c: (not c[1][1], c[1][0]))[0], t)
    for k in (2, 3):
        arm[k] = [promise(k, t) if x == 'Wind-up' else x for t, x in enumerate(arm[k])]
    return [(s, m or ('On guard' if 'Guarding' in (r, l) else 'Nothing'), r, l) for s, m, r, l in zip(state, move, arm[2], arm[3])]

def rows(L):
    out = []
    for i, x in enumerate(L):
        if out and tuple(out[-1][2:]) == tuple(x):
            out[-1][1] = i
        else:
            out.append([i, i, *x])
    return out

def film(path):
    import scores
    d = json.loads(Path(path).read_text(encoding='utf-8'))
    P = scores.people(d)
    two = len(P) == 2 and (not d.get('album'))
    K = list(P)
    return {k: rows(read(P[k], P[K[1 - i]] if two else None)) for i, k in enumerate(K)}

def says(path, f, who, words, arm='', near=8):
    R = film(path)[who] if isinstance(path, (str, Path)) else rows(read(path))
    seen = [r for r in R if r[0] <= f + near and r[1] >= f - near]
    i = {'right': 4, 'left': 5, '': 3}[arm]
    got = [r[i] for r in seen]
    return (any((w in g for g in got for w in words if w == 'Wind-up' or not g.startswith('Wind-up'))), sorted(set(got)))
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'want':
        for w in a[2].split(','):
            f, who, word, *arm = w.split(':')
            ok, got = says(Path(a[1]), int(f), who, (word,), arm[0] if arm else '')
            print('ok ' if ok else 'NOT SEEN', w, '' if ok else f'-> looks like {got}')
    else:
        for k, R in film(a[0]).items():
            print('fighter', k)
            [print(f'  {r[0]:4d}-{r[1]:<4d} {r[2]:12s} {r[3]:24s} right: {r[4]:11s} left: {r[5]}') for r in R if r[1] - r[0] >= 3]
