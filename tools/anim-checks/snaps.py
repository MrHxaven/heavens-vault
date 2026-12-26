"""Where a limb turns or moves much too fast."""
import json, sys, numpy as np
for name in sys.argv[1:]:
    F = json.load(open(name))['frames']
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        for n, s in (('Right Arm', 1.5), ('Left Arm', -1.5), ('Right Leg', 0.5), ('Left Leg', -0.5)):
            M = np.array([x[k + ':' + n] for x in F], float)
            z = 2 if 'Arm' in n else 0
            d = M[:, :3, 2]
            e = (M @ [s, 0, z, 1])[:, :3]
            a = np.degrees(np.arccos(np.clip((d[1:] * d[:-1]).sum(1), -1, 1)))
            v = np.linalg.norm(np.diff(e, axis=0), axis=1)
            x = M[:, :3, 0]
            roll = []
            for i in range(len(M) - 1):
                c = np.cross(d[i], d[i + 1])
                w = np.linalg.norm(c)
                t = np.arctan2(w, d[i] @ d[i + 1])
                c = c / max(w, 1e-09)
                q = x[i] * np.cos(t) + np.cross(c, x[i]) * np.sin(t) + c * (c @ x[i]) * (1 - np.cos(t))
                g = np.degrees(np.arccos(np.clip(q @ x[i + 1], -1, 1))) % 90
                roll.append(min(g, 90 - g))
            o = lambda y, m: [(int(i), round(float(y[i]), 1)) for i in np.argsort(y)[::-1][:3] if y[i] > m]
            print('Y', name[-22:], k, n, '| turns', o(a, 30), '| moves', o(v, 1.3), '| rolls seen', o(np.array(roll), 20))
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        for n, a in (('Right Arm', 1.5), ('Left Arm', -1.5)):
            back = []
            for f, x in enumerate(F):
                q = np.linalg.inv(np.array(x[k + ':Torso'], float)) @ np.array(x[k + ':' + n], float)
                e, h = ((q @ [a, 0, 4, 1])[:3], (q @ [a, 0, 2, 1])[:3])
                if e[1] > 0.2 and h[1] < -0.2 and (h[2] < 4.3) and (min((abs((e + (h - e) * t)[0]) for t in np.linspace(0, 1, 9))) < 1.3):
                    back.append(f)
            print('backwards arm', k, n, back or 'never')
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        for n, a, z in (('Right Arm', 1.5, 2), ('Left Arm', -1.5, 2), ('Right Leg', 0.5, 0), ('Left Leg', -0.5, 0)):
            e = (np.array([x[k + ':' + n] for x in F], float) @ [a, 0, z, 1])[:, :3]
            h = np.array([(np.array(x[k + ':Torso'], float) @ [0, 0, 3, 1])[:3] for x in F])
            e = e - h
            far = lambda i, j: e[j] - e[i]
            back = []
            for i in range(3, len(F) - 3):
                u, v = (far(i - 3, i), far(i, i + 3))
                nu, nv = (np.linalg.norm(u), np.linalg.norm(v))
                if nu > 0.9 and nv > 0.9 and (u @ v / nu / nv < -0.2) and (not back or i - back[-1] > 3):
                    back.append(i)
            way = np.linalg.norm(np.diff(e, axis=0), axis=1)
            most = max((float(way[i:i + 6].sum()) for i in range(len(way) - 6)))
            two = [(i, j) for i, j in zip(back, back[1:]) if j - i <= 14]
            print('flailing', k, n, two or 'never', '| most in 6 frames %.1f studs' % most)
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        for n in ('Right Arm', 'Left Arm', 'Right Leg', 'Left Leg'):
            M = np.array([x[k + ':' + n] for x in F], float)[:, :3, :3]
            w = []
            for a, b in zip(M, M[1:]):
                q = b @ a.T
                t = np.degrees(np.arccos(np.clip((np.trace(q) - 1) / 2, -1, 1)))
                v = np.array([q[2, 1] - q[1, 2], q[0, 2] - q[2, 0], q[1, 0] - q[0, 1]])
                w.append(t * v / max(np.linalg.norm(v), 1e-09))
            j = np.linalg.norm(np.diff(np.array(w), axis=0), axis=1)
            print('jerks', k, n, [(int(i) + 1, int(j[i])) for i in range(len(j)) if j[i] > 18] or 'never')
