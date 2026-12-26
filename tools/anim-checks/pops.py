"""Jumps of one frame."""
import json, sys
import numpy as np

def pops(frames, least=4.0, times=2.2):
    names = sorted(set.intersection(*(set(f) for f in frames)))
    out = []
    for n in names:
        M = np.array([f[n] for f in frames])
        R, end = (M[:, :3, :3], (M @ [0, 0, 1, 1])[:, :3])
        turn = np.degrees(np.arccos(np.clip((np.einsum('fij,fij->f', R[1:], R[:-1]) - 1) / 2, -1, 1)))
        way = np.linalg.norm(np.diff(end, axis=0), axis=1) * 25
        for kind, v in (('turns', turn), ('jumps', way)):
            for i in range(1, len(v) - 1):
                if v[i] > least and v[i] > times * max(v[i - 1], v[i + 1], 0.5):
                    out.append((i + 1, n, kind, round(float(v[i - 1]), 1), round(float(v[i]), 1), round(float(v[i + 1]), 1)))
                elif 9 <= i < len(v) - 9 and v[i] > 1.5 * least and (v[i] == v[i - 2:i + 3].max()) and (v[i] > 4 * max(np.median(v[i - 9:i - 2]), np.median(v[i + 3:i + 10]), 0.6)):
                    out.append((i + 1, n, kind + ' (2-3 frames)', round(float(np.median(v[i - 9:i - 2])), 1), round(float(v[i]), 1), round(float(np.median(v[i + 3:i + 10])), 1)))
    return sorted(out)
if __name__ == '__main__':
    e = np.eye(4)
    t = [{'a': e.copy()} for _ in range(9)]
    t[4]['a'][0, 3] = 1
    assert not pops([{'a': e}] * 9) and pops(t[:4] + [t[4]] * 5)[0][:3] == (4, 'a', 'jumps')
    d = json.load(open(sys.argv[1]))
    found = pops(d['frames'], *map(float, sys.argv[2:4]))
    for p in found:
        print(*p[:3], 'before', p[3], 'here', p[4], 'after', p[5])
    print(len(found), 'jumps')
