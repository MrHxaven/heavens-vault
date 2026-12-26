"""Too fast to read? A fight needs calm moments."""
import json, sys
import numpy as np
Most, Rest = (2.5, 6)

def calm(M, fps=60):
    c = M[:, 0, :3, :3] @ [0, 0, 3] + M[:, 0, :3, 3]
    v = np.linalg.norm(np.diff(c, axis=0), axis=1) * fps
    d = np.einsum('nij,nij->n', M[:-1, 0, :3, :3], M[1:, 0, :3, :3])
    w = np.degrees(np.arccos(np.clip((d - 1) / 2, -1, 1))) * fps
    return np.r_[True, (v < 2) & (w < 60)]

def rush(M, fps=60):
    from motion_alerts import runs
    rest = np.zeros(len(M), bool)
    for a, b in runs(calm(M, fps), Rest):
        rest[a:b + 1] = True
    return runs(~rest)

def said(M, fps=60):
    return [(a, b) for a, b in rush(M, fps) if b - a > Most * fps]
if __name__ == '__main__':
    from motion_alerts import load, people
    pass
    for k in people(json.load(open(sys.argv[1]))['frames']):
        M = load(sys.argv[1], k)
        s = said(M)
        print(f'TOO FAST, fighter {k}, frames ' + ', '.join((f'{a} to {b}' for a, b in s)) + f': no calm moment in {Most} seconds' if s else f'pace good, fighter {k}', f'| calm {calm(M).mean():.0%} of the time')
