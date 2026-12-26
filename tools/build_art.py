"""Rebuilds data/art.json: constellation pictures plus the matrix that pins each one to the sky.
Usage: python3 build_art.py <stellarium/skycultures/modern> <d3-celestial/data> data/art.json"""
import base64, io, json, math, os, sys
import numpy as np
from PIL import Image
S, D, OUT = sys.argv[1:4]
star = {f['id']: f['geometry']['coordinates'] for n in ('stars.8', 'stars.6') for f in json.load(open(f'{D}/{n}.json'))['features']}
def vec(h):
    a, d = (math.radians(x) for x in star[h]); return [math.cos(d) * math.cos(a), math.cos(d) * math.sin(a), math.sin(d)]
out = {}
for c in json.load(open(f'{S}/index.json'))['constellations']:
    if 'image' not in c: continue
    i = c['image']; w, h = i['size']; im = Image.open(f"{S}/{i['file']}").convert('L')
    # a point (u, v, 1) of the picture, times M, gives its direction in the sky (J2000)
    M = np.array([vec(a['hip']) for a in i['anchors']]).T @ np.linalg.inv(np.array([[a['pos'][0] / w, a['pos'][1] / h, 1] for a in i['anchors']]).T)
    b = im.point(lambda v: 255 if v > 25 else 0).getbbox(); f = io.BytesIO(); im.save(f, 'WEBP', quality=72, method=6)
    out[c['id'].split()[-1]] = dict(m=[round(x, 6) for x in M.flatten()], b=[round(b[0] / im.width, 3), round(b[1] / im.height, 3), round(b[2] / im.width, 3), round(b[3] / im.height, 3)], d=base64.b64encode(f.getvalue()).decode())
open(OUT, 'w').write('{\n' + ',\n'.join(f'"{k}":{json.dumps(v, separators=(",", ":"))}' for k, v in out.items()) + '\n}\n')
print(len(out), os.path.getsize(OUT))
