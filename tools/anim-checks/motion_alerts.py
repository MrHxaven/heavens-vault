"""What goes wrong between the poses. The same alerts as the stripes in the viewer."""
import json, sys
import numpy as np
from scipy.ndimage import uniform_filter1d
Parts = ('Torso', 'Head', 'Right Arm', 'Left Arm', 'Right Leg', 'Left Leg')
Spots = {'hips': (0, (0, 0, 2)), 'chest': (0, (0, 0, 3.6)), 'head': (1, (0, 0.5, 4.6)), 'right hand': (2, (1.5, 0, 2)), 'left hand': (3, (-1.5, 0, 2)), 'right foot': (4, (0.5, 0, 0)), 'left foot': (5, (-0.5, 0, 0))}
Four = ('chest', 'head', 'right hand', 'left hand')
Say = {'INVISIBLE WALL': 'he is moving, and then everything stops at once: quick in, slow ease out, never 0', 'FROZEN': 'nothing at all moves (fine when he is meant to freeze)', 'RULER LINE': 'a big move along a ruler: give it a little hill', 'FEET SKATE': 'a foot on the ground slides along with the body', 'NO BUILD UP': 'from standing to full speed in 5 frames: let the run build up', 'POP': 'a part jumps away in one single frame', 'STATUE': 'he travels, but nothing else on him moves', 'LEG SLIPS OUT': 'in between, the top of a leg comes out behind the back: keep it under the torso on the way too', 'LEGS THROUGH': 'in between, the tops of the legs go through each other: lead one round the other', 'ARM THROUGH BODY': 'in between, the arm goes through the chest: lead it round the body', 'ARM THROUGH HEAD': 'in between, the arm goes through the head: lead it round', 'STUCK ARM': 'the arm only turns, like a clock hand: let its top slide over the shoulder, still touching the body (Heaven: about 1.2 studs in a second)'}
Maybe = ('FROZEN', 'STUCK ARM')

def runs(on, least=1):
    e = np.flatnonzero(np.diff(np.r_[0, np.asarray(on).astype(int), 0]))
    return [(int(a), int(b) - 1) for a, b in zip(e[::2], e[1::2]) if b - a >= least]

def turned(R):
    d = np.einsum('nij,nij->n', R[:-1], R[1:])
    return np.r_[0, np.degrees(np.arccos(np.clip((d - 1) / 2, -1, 1)))]

def moves(p, v):
    n = len(v)
    cut = [0]
    for i in [i for i in range(1, n - 1) if v[i] <= v[i - 1] and v[i] < v[i + 1]] + [n - 1]:
        top = v[cut[-1]:i + 1].max()
        if i == n - 1 or (top > 3 and v[i] < 0.35 * top):
            cut.append(i)
    return [(a, b) for a, b in zip(cut, cut[1:]) if b - a >= 8 and v[a:b + 1].max() > 3 and (np.linalg.norm(p[a:b + 1] - p[a], axis=1).max() > 1)]

def alerts(M):
    n = len(M)
    out = {k: [] for k in Say}
    if n < 20:
        return out
    X = {k: np.einsum('nij,j->ni', M[:, j], [*c, 1])[:, :3] for k, (j, c) in Spots.items()}
    raw = {k: np.r_[0, np.linalg.norm(np.diff(p, axis=0), axis=1) * 60] for k, p in X.items()}
    for v in raw.values():
        v[0] = v[1]
    V = {k: uniform_filter1d(v, 3, mode='nearest') for k, v in raw.items()}
    top = np.max([V[k] for k in Four], 0)
    most = np.max([raw[k] for k in Four], 0)
    hips = X['hips']
    flat = np.zeros((n, 2))
    flat[1:] = np.diff(hips[:, :2], axis=0) * 60
    hv = uniform_filter1d(flat, 3, axis=0, mode='nearest')
    hs = np.linalg.norm(hv, axis=1)
    if most.max() < 0.02:
        return out
    out['INVISIBLE WALL'] = runs([i < n - 6 and top[max(0, i - 8):i + 1].max() > 4 and (top[i:i + 5].max() < 0.6) for i in range(n)])
    out['FROZEN'] = [r for r in runs(most < 0.02, 12) if r[0] > 1 and r[1] < n - 2]
    for k in Four:
        for a, b in moves(X[k], V[k]):
            if np.linalg.norm(hips[b] - hips[a]) > 2:
                continue
            v, q, c = (V[k][a:b + 1], X[k][a:b + 1] - X[k][a], X[k][b] - X[k][a])
            L = np.linalg.norm(c)
            if L > 1.2 and np.linalg.norm(q - np.outer(q @ c / L, c / L), axis=1).max() / L < 0.03:
                out['RULER LINE'].append((a, b))
    sole = {k: np.min([(M[:, j] @ [s + x, y, 0, 1])[:, 2] for x in (-0.5, 0.5) for y in (-0.5, 0.5)], 0) for k, j, s in (('right foot', 4, 0.5), ('left foot', 5, -0.5))}
    ground = max(min((s.min() for s in sole.values())), -0.3) + 0.1
    low = np.min(list(sole.values()), 0)
    for k in sole:
        f = np.zeros((n, 2))
        f[1:] = np.diff(X[k][:, :2], axis=0) * 60
        f = uniform_filter1d(f, 3, axis=0, mode='nearest')
        s = np.linalg.norm(f, axis=1)
        out['FEET SKATE'] += [(a, b) for a, b in runs((sole[k] < ground) & (s > 2) & (hs > 2) & ((f * hv).sum(1) > 0.8 * s * hs) & (s > 0.6 * hs), 12) if np.linalg.norm(X[k][b, :2] - X[k][a, :2]) > 0.5]
    out['NO BUILD UP'] = [(a, b + 5) for a, b in runs([6 <= i < n - 20 and hs[i - 4:i].max() < 5 and (hs[i + 5] > 14) and (hs[i + 5:i + 20].min() > 0.75 * hs[i + 5]) and (min(low[i + 5:i + 20]) < ground) for i in range(n)])]
    for k, p in X.items():
        away, on = (np.linalg.norm(p[1:-1] - (p[:-2] + p[2:]) / 2, axis=1), np.linalg.norm(p[2:] - p[:-2], axis=1))
        out['POP'] += [(int(i) + 1, int(i) + 1) for i in np.flatnonzero((away > 0.6) & (on < 0.7 * away))]
    T = np.linalg.inv(M[:, 0])
    own = uniform_filter1d(np.max([turned((T @ M[:, j])[:, :3, :3]) for j in range(1, 6)], 0), 3, mode='nearest')
    out['STATUE'] = [(a, b) for a, b in runs((hs > 2) & (own < 1), 12) if np.linalg.norm(hips[b, :2] - hips[a, :2]) > 0.8]
    t = [np.einsum('nij,j->ni', T @ M[:, j], [s, 0, 2, 1])[:, :3] for j, s in ((4, 0.5), (5, -0.5))]
    alike = np.degrees(np.arccos(np.clip((M[:, 4, :3, 2] * M[:, 5, :3, 2]).sum(1), -1, 1)))
    out['LEG SLIPS OUT'] = runs((np.maximum(-t[0][:, 1], -t[1][:, 1]) > 0.3) & (alike < 40), 2)
    out['LEGS THROUGH'] = runs((np.linalg.norm(t[0] - t[1], axis=1) < 0.5) | (t[1][:, 0] > t[0][:, 0]), 2)

    def deep(j, s, part, half, mid):
        i = np.linalg.inv(M[:, part]) @ M[:, j]
        p = np.einsum('nij,zj->nzi', i, np.array([[1.5 * s, 0, 2 + z / 10, 1] for z in range(11)]))[:, :, :3]
        return (np.array(half) - np.abs(p - np.array(mid))).min(2).max(1)
    for k, part, half, mid, most_ in (('ARM THROUGH BODY', 0, (1, 0.5, 1), (0, 0, 3), 0.25), ('ARM THROUGH HEAD', 1, (0.58, 0.58, 0.58), (0, 0, 4.5), 0.15)):
        out[k] = runs(np.maximum(deep(2, 1, part, half, mid), deep(3, -1, part, half, mid)) > most_, 2)
    arm = []
    B = np.swapaxes(M[:, 0, :3, :3], 1, 2)
    for j, s in ((2, 1), (3, -1)):
        arm.append((np.einsum('nij,nj->ni', B, (M[:, j] @ [1.5 * s, 0, 4, 1])[:, :3] - M[:, 0, :3, 3]), np.cumsum(turned(B @ M[:, j, :3, :3]))))
    for a in range(0, n - 59, 6):
        top_, spun = max(arm, key=lambda x: x[1][a + 59] - x[1][a])
        if spun[a + 59] - spun[a] > 130 and np.ptp(top_[a:a + 60], axis=0).max() < 0.5 and (np.linalg.norm(hips[a + 59, :2] - hips[a, :2]) < 1.5):
            out['STUCK ARM'].append((a, a + 59))
    return {k: joined(v) for k, v in out.items()}

def joined(r):
    out = []
    for a, b in sorted(r):
        if out and a <= out[-1][1] + 4:
            out[-1] = (out[-1][0], max(b, out[-1][1]))
        else:
            out.append((a, b))
    return out

def people(F):
    return sorted({n[0] for n in F[0] if n[1:2] == ':'})

def load(path, k='0'):
    F = json.load(open(path, encoding='utf-8'))['frames']
    return np.array([[f[f'{k}:{q}'] for q in Parts] for f in F], float)

def broken(M):
    from scipy.spatial.transform import Rotation as Ro, Slerp
    n, i = (len(M), len(M) // 2)
    f = np.arange(n)
    K = np.unique(np.r_[np.arange(0, n, 14), n - 1])
    c = np.array([[0, 0, 3], [0, 0, 4.5], [1.5, 0, 3], [-1.5, 0, 3], [0.5, 0, 1], [-0.5, 0, 1]])
    O = np.tile(np.eye(4), (n, 6, 1, 1))
    for j in range(6):
        O[:, j, :3, :3] = Slerp(K, Ro.from_matrix(M[K, j, :3, :3]))(f).as_matrix()
        m = M[K, j, :3, :3] @ c[j] + M[K, j, :3, 3]
        O[:, j, :3, 3] = np.stack([np.interp(f, K, m[:, x]) for x in range(3)], 1) - O[:, j, :3, :3] @ c[j]
    pop, along, statue = (M.copy(), M.copy(), np.repeat(M[:1], n, 0).copy())
    pop[i, 2] = pop[i, 2] @ np.array([[1, 0, 0, 0], [0, 0, -1, 3.7], [0, 1, 0, 3.7], [0, 0, 0, 1]])
    along[:, :, 1, 3] += np.minimum(f, 40)[:, None] / 12
    statue[:, :, 1, 3] += f[:, None] / 12
    slip = M.copy()
    slip[:, 4, :3, 3] -= M[:, 0, :3, 1] * 0.9 * np.exp(-((f - i) / 4.0) ** 2)[:, None]
    return {'straight, even lines': O, '16 frames held': np.concatenate([M[:i], np.repeat(M[i:i + 1], 16, 0), M[i:]]), 'one arm jumps': pop, 'feet slide along': along, 'a pushed statue': statue, 'a leg slips and returns': slip}
if __name__ == '__main__':
    F = json.load(open(sys.argv[1], encoding='utf-8'))['frames']
    said = 0
    for k in people(F):
        for name, r in alerts(np.array([[f[f'{k}:{q}'] for q in Parts] for f in F], float)).items():
            if r:
                said += 1
                print(f"{name}{('?' if name in Maybe else '')}, fighter {k}, frames {', '.join((f'{a} to {b}' for a, b in r))}: {Say[name]}")
    if not said:
        print('no motion alert')
