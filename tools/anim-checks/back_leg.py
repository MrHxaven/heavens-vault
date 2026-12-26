"""He leans back: is one leg back under him?"""
import json, sys
import numpy as np
Lean, Behind, Long, Off = (14, -0.2, 6, 0.4)

def feet(T, R, L, H):
    way = lambda m: m[:, :2, 1] / np.maximum(np.linalg.norm(m[:, :2, 1], axis=1), 1e-09)[:, None]
    f, g = (way(T), way(H))
    at = lambda m, x, z: (m @ np.array([x, 0, z, 1.0]))[:, :3]
    hip, r, l = (at(T, 0, 2), at(R, 0.5, 0), at(L, -0.5, 0))
    return (*(np.minimum(((p - hip)[:, :2] * f).sum(1), ((p - hip)[:, :2] * g).sum(1)) for p in (r, l)), np.degrees(np.arctan2((T[:, :2, 2] * f).sum(1), T[:, 2, 2])), (abs(r[:, 2] - l[:, 2]) < 0.6) & (np.minimum(r[:, 2], l[:, 2]) < 0.6) & (hip[:, 2] > 1.2))

def hangs(T, R, L, H):
    g = H[:, :2, 1] / np.maximum(np.linalg.norm(H[:, :2, 1], axis=1), 1e-09)[:, None]
    at = lambda m, x, z: (m @ np.array([x, 0, z, 1.0]))[:, :3]
    c, hip, r, l = (at(T, 0, 3), at(T, 0, 2), at(R, 0.5, 0), at(L, -0.5, 0))
    return (np.minimum(((r - c)[:, :2] * g).sum(1), ((l - c)[:, :2] * g).sum(1)), (abs(r[:, 2] - l[:, 2]) < 0.6) & (np.minimum(r[:, 2], l[:, 2]) < 0.6) & (hip[:, 2] > 1.4) & (H[:, 2, 1] ** 2 < 0.9))

def wrong(T, R, L, H):
    r, l, lean, stands = feet(T, R, L, H)
    return rows(stands & (lean < -Lean) & (np.minimum(r, l) > Behind), lean, min)

def behind(T, R, L, H):
    far, stands = hangs(T, R, L, H)
    return rows(stands & (far > Off), far, max)

def rows(bad, much, worst):
    out, a = ([], None)
    for i, b in enumerate([*bad, False]):
        if b and a is None:
            a = i
        if not b and a is not None:
            out += [(a, i - 1, round(float(worst(much[a:i])), 2))] if i - a >= Long else []
            a = None
    return out

def film(path, look=wrong):
    F = json.load(open(path))['frames']
    g = lambda n: np.array([f[n] for f in F], float)
    return {w: look(*(g(w + n) for n in ('Torso', 'Right Leg', 'Left Leg', 'Head'))) for w in sorted({k[:-5] for k in F[0] if k.endswith('Torso')})}
if __name__ == '__main__':
    for w, b in film(sys.argv[1]).items():
        print(f"leans back, both feet in front, fighter {w.rstrip(':') or 0}", b or 'never')
    for w, b in film(sys.argv[1], behind).items():
        print(f"chest hangs behind both feet, fighter {w.rstrip(':') or 0}", b or 'never')
