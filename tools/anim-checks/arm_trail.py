"""Draws the trail of a fist: smooth arc or corners? python arm_trail.py film.json out.png 0 right 10-40"""
import json, sys
import numpy as np
from PIL import Image, ImageDraw

def trail(F, who, arm, end):
    s = 1.5 if arm == 'Right' else -1.5
    return np.array([(np.array(f[f'{who}:{arm} Arm']) @ [s, 0, end, 1])[:3] for f in F])

def bends(P, a, b):
    d = np.diff(P, axis=0)
    s = np.linalg.norm(d, axis=1)
    return sorted(((round(float(np.degrees(np.arccos(np.clip(d[i] @ d[i - 1] / s[i] / s[i - 1], -1, 1)))), 1), i) for i in range(a + 1, min(b, len(d))) if s[i] > 0.02 and s[i - 1] > 0.02), reverse=True)
if __name__ == '__main__':
    film, out, who, arm, *spans = sys.argv[1:]
    F = json.load(open(film))['frames']
    im = Image.new('RGB', (1680, 480 * len(spans)), 'white')
    D = ImageDraw.Draw(im)
    for r, span in enumerate(spans):
        a, b = map(int, span.split('-'))
        for c, (end, name) in enumerate(((2, 'fist'), (4, 'elbow'))):
            P = trail(F, who, arm.title(), end)
            print(span, name, 'sharpest bends (degrees, frame):', bends(P, a, b)[:4])
            for k, (i, sign, side) in enumerate(((0, -1, 'front'), (1, 1, 'side'))):
                X, Z = (sign * P[a:b, i], P[a:b, 2])
                big = min(88, 380 / max(np.ptp(X), np.ptp(Z), 0.1))
                q = [((c * 2 + k) * 420 + 210 + (x - (X.min() + X.max()) / 2) * big, r * 480 + 255 - (z - (Z.min() + Z.max()) / 2) * big) for x, z in zip(X, Z)]
                D.line(q, fill='#22aa77', width=3)
                D.text(((c * 2 + k) * 420 + 10, r * 480 + 8), f'{arm} {name}, {side}, {span}', fill='black')
                for j in range(0, len(q), 10):
                    D.ellipse([q[j][0] - 3, q[j][1] - 3, q[j][0] + 3, q[j][1] + 3], fill='#cc3333')
                    D.text((q[j][0] + 6, q[j][1] - 6), str(a + j), fill='#333333')
    im.save(out)
