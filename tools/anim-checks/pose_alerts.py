"""What is wrong in each pose. The same alerts as in the viewer."""
import json, sys
import numpy as np
Say = {'U RULE': 'the torso covers less than a fifth of the U on top of this leg while he stands: the leg is too far forward, bring the foot back under him', 'BACK LEG': 'the top of a leg is under the red box behind the back', 'LEG TOPS OUT': 'a leg top sticks out behind the back while both shins slant the same way: give the legs their own directions, knees forward', 'KNEE FORWARD': 'he is low, but neither knee goes ahead of the hips: move the knee of the front leg', 'LEGS TOO CLOSE': 'the leg tops stand in each other', 'ARMS TOO WIDE': 'hands far apart and the elbows never left the shoulders: bring a hand in', 'BODY JAB': 'the stick in the hand half of an arm goes through the body: move the elbow out, or the hand further round', 'LEG TOO FAR OUT': 'a leg top is far out to the side and the other foot stands on that side too, so nothing holds the other half of him: bring the leg top back under the hip'}
Stick, Deep = (1.0, 0.25)

def jab(T, A, s):
    m = np.linalg.inv(T) @ A
    return max((min(1 - abs(q[0]), 0.5 - abs(q[1]), 1 - abs(q[2] - 3)) for q in ((m @ [1.5 * s, 0, z, 1])[:3] for z in np.linspace(2, 2 + Stick, 41))))
Maybe = {'BOTH U FREE': 'he stands, but no U is hiding under the torso: nothing carries him, bring one leg back under', 'HIGH ELBOW': 'an elbow above the shoulder while both are far out', 'CROSSED FEET': "the feet stand on each other's side", 'TWISTED LEG': 'a leg looks more than 75 degrees away from the chest', 'HEAD TURN': 'the head looks more than 80 degrees away from the chest', 'NECK BENT': 'the head stands on the chest in a way no neck can: turn the chest to look, not only the head', 'LEANS FAR': 'more than 55 degrees forward or 40 to the side'}
Neck, Side = (60, 35)

def neck_bent(T, H):
    u = T[:3, 2]
    return np.degrees(np.arccos(np.clip(u @ H[:3, 2], -1, 1))) > Neck or abs(np.degrees(np.arcsin(np.clip(u @ H[:3, 0], -1, 1)))) > Side

def maybe(M):
    T, H, RA, LA, RL, LL = M
    inv = np.linalg.inv(T)
    own = lambda m, *q: (inv @ m @ [*q, 1])[:3]
    low = min(((m @ [s + x, y, z, 1])[2] for m, s in ((RL, 0.5), (LL, -0.5)) for x in (-0.5, 0.5) for y in (-0.5, 0.5) for z in (0, 2)))
    bent = ['NECK BENT'] if neck_bent(T, H) else []
    if low >= 0.3 or T[2, 2] <= 0.5:
        return bent
    f = T[:2, 1]
    turned = lambda m: np.linalg.norm(m[:2, 1]) > 0.4 and abs(np.degrees(np.arctan2(f[0] * m[1, 1] - f[1] * m[0, 1], f @ m[:2, 1]))) > 75
    r, l = (own(RA, 1.5, 0, 4), own(LA, -1.5, 0, 4))
    face = (inv @ H)[:2, 1]
    asin = lambda x: np.degrees(np.arcsin(np.clip(x, -1, 1)))
    on = {'BOTH U FREE': u_stands(T, RL, LL) and (not (u_hidden(T, RL, 1) or u_hidden(T, LL, -1))), 'HIGH ELBOW': min(r[0], -l[0]) > 1.5 and max(r[2], l[2]) > 4, 'CROSSED FEET': own(LL, -0.5, 0, 0)[0] - own(RL, 0.5, 0, 0)[0] > 0.3, 'TWISTED LEG': turned(RL) or turned(LL), 'HEAD TURN': abs(np.degrees(np.arctan2(*face))) > 80, 'LEANS FAR': asin(-T[2, 1]) > 55 or abs(asin(T[2, 0])) > 40}
    return bent + [k for k, x in on.items() if x]

def alerts(M):
    T, _, RA, LA, RL, LL = M
    inv = np.linalg.inv(T)
    at = lambda m, *q: (m @ [*q, 1])[:3]
    own = lambda v: (inv @ [*v, 1])[:3]
    hip = at(T, 0, 0, 2)
    d = T[2, :3]
    top = [at(RL, 0.5, 0, 2), at(LL, -0.5, 0, 2)]
    mine = [own(t) for t in top]
    foot = [at(RL, 0.5, 0, 0)[:2], at(LL, -0.5, 0, 0)[:2]]

    def meets(o, y):
        a, b = (0.0, 2.4)
        for i, (low, high) in enumerate(((-1, 1), y, (2, 4))):
            if abs(d[i]) < 1e-09:
                if not low <= o[i] <= high:
                    return np.inf
                continue
            q = sorted(((low - o[i]) / d[i], (high - o[i]) / d[i]))
            a = max(a, q[0])
            b = min(b, q[1])
        return a if a <= b else np.inf
    low = min((at(m, s + x, y, z)[2] for m, s in ((RL, 0.5), (LL, -0.5)) for x in (-0.5, 0.5) for y in (-0.5, 0.5) for z in (0, 2)))
    alike = np.degrees(np.arccos(np.clip(RL[:3, 2] @ LL[:3, 2], -1, 1)))
    v = foot[1] - foot[0]
    t = np.clip((hip[:2] - foot[0]) @ v / max(v @ v, 1e-09), 0, 1)
    off = np.linalg.norm(foot[0] + t * v - hip[:2])
    stuck = max((np.linalg.norm(own(at(m, s * 1.5, 0, 4)) - [s * 1.25, 0, 3.72]) for m, s in ((RA, 1), (LA, -1))))
    hands = np.linalg.norm(at(RA, 1.5, 0, 2) - at(LA, -1.5, 0, 2))
    on = {'U RULE': any(u_rule(T, RL, LL)), 'BACK LEG': any((meets(o, (-1.1, -0.5)) < meets(o, (-0.5, 0.5)) for o in mine)), 'LEG TOPS OUT': max((-o[1] for o in mine)) > 0.2 and alike < 40, 'KNEE FORWARD': min((-o[1] for o in mine)) > -0.1 and hip[2] - low < 1.95 and (low < 0.3), 'LEGS TOO CLOSE': np.linalg.norm(top[0] - top[1]) < 0.85 and off < 0.4, 'ARMS TOO WIDE': stuck < 0.3 and hands > 4.2, 'BODY JAB': max(jab(T, RA, 1), jab(T, LA, -1)) > Deep, 'LEG TOO FAR OUT': low < 0.3 and T[2, 2] > 0.5 and any(far_out(T, RL, LL))}
    return [k for k, x in on.items() if x]
Covered = 0.2
Spots = np.array([(x, y, 2, 1.0) for x in np.linspace(-0.45, 0.45, 7) for y in np.linspace(-0.45, 0.45, 7)])

def u_cover(T, leg, s):
    p = (Spots + [0.5 * s, 0, 0, 0]) @ (np.linalg.inv(T) @ leg).T
    return float((np.hypot(np.maximum(np.abs(p[:, 0]) - 1, 0), np.maximum(np.abs(p[:, 1]) - 0.5, 0)) <= 0.02).mean())

def u_stands(T, RL, LL):
    r, l = ((RL @ [0.5, 0, 0, 1])[2], (LL @ [-0.5, 0, 0, 1])[2])
    return bool(T[2, 2] > np.cos(np.radians(30)) and T[2, 1] > -0.42 and ((T @ [0, 0, 2, 1])[2] - min(r, l) > 1.72) and (min(RL[2, 2], LL[2, 2]) > 0.97) and (abs(r - l) < 0.2))

def u_hidden(T, leg, s):
    m = np.linalg.inv(T) @ leg
    o, d, a, b = ((m @ [0.5 * s, 0, 2, 1])[:3], m[:3, 2], 0.0, 2.4)
    for i, (low, high) in enumerate(((-1, 1), (-0.5, 0.5), (2, 4))):
        if abs(d[i]) < 1e-09:
            if not low <= o[i] <= high:
                return False
            continue
        q = sorted(((low - o[i]) / d[i], (high - o[i]) / d[i]))
        a = max(a, q[0])
        b = min(b, q[1])
    return bool(a <= b)

def u_rule(T, RL, LL):
    return [bool(u_stands(T, RL, LL) and u_cover(T, m, s) < Covered) for m, s in ((RL, 1), (LL, -1))]
Out, Over = (1.0, 0.4)

def far_out(T, RL, LL):
    at = lambda m, *q: (m @ [*q, 1])[:3]
    f = T[:2, 1] / max(np.linalg.norm(T[:2, 1]), 1e-09)
    right = np.array([f[1], -f[0]])
    right = right if right @ T[:2, 0] >= 0 else -right
    hip = at(T, 0, 0, 2)
    inv = np.linalg.inv(T)
    top = [s * (inv @ RL_ @ [0.5 * s, 0, 2, 1])[0] for RL_, s in ((RL, 1), (LL, -1))]
    r, l = ((at(m, 0.5 * s, 0, 0) - hip)[:2] @ right for m, s in ((RL, 1), (LL, -1)))
    return [bool(top[0] > Out and min(r, l) > Over), bool(top[1] > Out and max(r, l) < -Over)]
Alive = 1.3

def stance(M):
    T, _, _, _, RL, LL = M
    at = lambda m, *q: (m @ [*q, 1])[:3]
    angle = lambda c: np.degrees(np.arccos(np.clip(c, -1, 1)))
    hip, r, l = (at(T, 0, 0, 2), at(RL, 0.5, 0, 0), at(LL, -0.5, 0, 0))
    f, s = (T[:2, 1], RL[:2, 1] + LL[:2, 1])
    turn = abs(np.degrees(np.arctan2(f[0] * s[1] - f[1] * s[0], f @ s)))
    out = ((angle(T[2, 2]), 20), (turn, 30), (abs((r - l)[:2] @ f) / max(np.linalg.norm(f), 1e-09), 1), (angle(RL[:3, 2] @ LL[:3, 2]), 25), (np.linalg.norm((hip - (r + l) / 2)[:2]), 0.5), (2 - hip[2] + min(r[2], l[2]), 0.4), (abs(r[2] - l[2]), 0.4), (max(angle(RL[2, 2]), angle(LL[2, 2])), 25))
    return sum((min(1, max(0, x / full)) for x, full in out))

def film(F, k, tell=alerts):
    return [tell([np.array(f[f'{k}:{n}'], float) for n in ('Torso', 'Head', 'Right Arm', 'Left Arm', 'Right Leg', 'Left Leg')]) for f in F]
if __name__ == '__main__':
    F = json.load(open(sys.argv[1], encoding='utf-8'))['frames']
    said = 0
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        A = [a + b for a, b in zip(film(F, k), film(F, k, maybe))]
        for name, why in [*Say.items(), *((n, 'maybe: ' + w) for n, w in Maybe.items())]:
            run = [i for i, a in enumerate(A) if name in a]
            cut = [i for i, x in enumerate(run) if not i or x != run[i - 1] + 1]
            long = [(run[a], run[b - 1]) for a, b in zip(cut, [*cut[1:], len(run)])]
            if long:
                said += 1
                print(f"{name}, fighter {k}, frames {', '.join((f'{a} to {b}' for a, b in long))}: {why}")
    if not said:
        print('no alert')
    for k in sorted({n[0] for n in F[0] if n[1:2] == ':'}):
        run = [i for i, x in enumerate(film(F, k, stance)) if x < Alive]
        if run:
            print(f'  (stance, not an alert: fighter {k} stands DEAD in {len(run)} of {len(F)} frames, from {run[0]} to {run[-1]})')
