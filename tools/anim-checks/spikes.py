"""Does a corner poke out like a spike?"""
import itertools, json, sys
import numpy as np
Mid = {'Torso': (0, 0, 3), 'Head': (0, 0, 4.6), 'Right Arm': (1.5, 0, 3), 'Left Arm': (-1.5, 0, 3), 'Right Leg': (0.5, 0, 1), 'Left Leg': (-0.5, 0, 1)}
Half = {'Torso': (1, 0.5, 1), 'Head': (0.6, 0.6, 0.6)}
half = lambda n: np.array(Half.get(n, (0.5, 0.5, 1.0)))

def out(inv, n, p):
    return float((np.abs((inv @ [*p, 1])[:3] - Mid[n]) - half(n)).max())
Corners = np.array(list(itertools.product((-1, 1), repeat=3)))

def maybe(F, k, deep, least):
    M = {n: np.array([f[f'{k}:{n}'] for f in F], float) for n in Mid}
    inv = {n: np.linalg.inv(m) for n, m in M.items()}
    todo = {}
    for a in Mid:
        p = np.einsum('nij,cj->nci', M[a][:, :3], np.c_[Mid[a] + Corners * half(a), np.ones(8)])
        far = {o: (np.abs(np.einsum('nij,ncj->nci', inv[o][:, :3, :3], p) + inv[o][:, None, :3, 3] - Mid[o]) - half(o)).max(2) for o in Mid if o != a}
        for b in far:
            ok = (far[b] > least - 1e-06) & (far[b] < deep + 1e-06) & np.all([far[o] > -1e-06 for o in far if o != b], 0)
            for i, c in zip(*np.nonzero(ok)):
                todo.setdefault(int(i), set()).add((a, b, int(c)))
    return todo

def tips(F, k, deep=0.35, least=0.004):
    found = {}
    if not len(F):
        return found
    for i, now in sorted(maybe(F, k, deep, least).items()):
        f = F[i]
        B = {n: np.array(f[f'{k}:{n}'], float) for n in Mid}
        inv = {n: np.linalg.inv(m) for n, m in B.items()}
        for a, b in itertools.permutations(Mid, 2):
            if not any(((a, b, j) in now for j in range(8))):
                continue
            for j, c in enumerate(Corners):
                if (a, b, j) not in now:
                    continue
                at = lambda v: (B[a] @ [*np.array(Mid[a]) + v, 1])[:3]
                tip = out(inv[b], b, at(c * half(a)))
                if least < tip < deep and any((all((out(inv[b], b, at(c * half(a) - d * e * c)) < 0 for e in np.eye(3))) for d in (0.06, 0.12, 0.2, deep))) and all((out(inv[o], o, at(c * half(a))) > 0 for o in Mid if o not in (a, b))):
                    found.setdefault(f'{a} out of {b}', {})[i] = round(max(tip, found.get(f'{a} out of {b}', {}).get(i, 0)), 2)
    return found
if __name__ == '__main__':
    F = json.load(open(sys.argv[1]))['frames']
    for k in sys.argv[2:3] or sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        t = tips(F, k)
        print('spikes, fighter', k, {p: f'frames {min(v)}..{max(v)} ({len(v)}), {max(v.values())} at {max(v, key=v.get)}' for p, v in t.items()} or 'never')
