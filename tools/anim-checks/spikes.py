"""Does a corner poke out like a spike?"""
import itertools, json, sys
import numpy as np
Mid = {'Torso': (0, 0, 3), 'Head': (0, 0, 4.6), 'Right Arm': (1.5, 0, 3), 'Left Arm': (-1.5, 0, 3), 'Right Leg': (0.5, 0, 1), 'Left Leg': (-0.5, 0, 1)}
Half = {'Torso': (1, 0.5, 1), 'Head': (0.6, 0.6, 0.6)}
half = lambda n: np.array(Half.get(n, (0.5, 0.5, 1.0)))

def out(m, n, p):
    return float((np.abs((np.linalg.inv(m) @ [*p, 1])[:3] - Mid[n]) - half(n)).max())

def tips(F, k, deep=0.35, least=0.004):
    found = {}
    for i, f in enumerate(F):
        B = {n: np.array(f[f'{k}:{n}'], float) for n in Mid}
        for a, b in itertools.permutations(Mid, 2):
            for c in itertools.product((-1, 1), repeat=3):
                c = np.array(c)
                at = lambda v: (B[a] @ [*np.array(Mid[a]) + v, 1])[:3]
                tip = out(B[b], b, at(c * half(a)))
                if least < tip < deep and any((all((out(B[b], b, at(c * half(a) - d * e * c)) < 0 for e in np.eye(3))) for d in (0.06, 0.12, 0.2, deep))) and all((out(B[o], o, at(c * half(a))) > 0 for o in Mid if o not in (a, b))):
                    found.setdefault(f'{a} out of {b}', {})[i] = round(max(tip, found.get(f'{a} out of {b}', {}).get(i, 0)), 2)
    return found
if __name__ == '__main__':
    F = json.load(open(sys.argv[1]))['frames']
    for k in sys.argv[2:3] or sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        t = tips(F, k)
        print('spikes, fighter', k, {p: f'frames {min(v)}..{max(v)} ({len(v)}), {max(v.values())} at {max(v, key=v.get)}' for p, v in t.items()} or 'never')
