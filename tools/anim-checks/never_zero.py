"""Does the whole body ever stand still?"""
import sys, json, numpy as np
sys.path.insert(0, '.')
import invisible_wall as w

def runs(b):
    r = []
    a = None
    for i, x in enumerate([*b, False]):
        if x and a is None:
            a = i
        if not x and a is not None:
            r.append((a, i - 1))
            a = None
    return r
for f in sys.argv[1:]:
    F = json.load(open(f))['frames']
    v = w.speeds(lambda n: np.array([x['0:' + n] for x in F], float))
    top = v.max(0)
    print(f[-16:], 'fastest part: slowest moment %.2f at %d, 5%% %.2f' % (top.min(), top.argmin(), np.percentile(top, 5)), '| all under .5:', runs(top < 0.5), '| torso middle %.2f 5%% %.2f' % (np.median(v[0]), np.percentile(v[0], 5)))
