"""Rebuilds data/sky.json from the d3-celestial and world-atlas npm packages.
Usage: python3 build_data.py <d3-celestial/data> <world-atlas/land-110m.json> <out.json>"""
import json, random, sys
from PIL import Image, ImageChops, ImageDraw
D, W, OUT = sys.argv[1:4]
L = lambda n: json.load(open(f'{D}/{n}.json'))
names = L('starnames'); ra = lambda x: round(x % 360, 3)
stars, seen = [], set()
for f in sorted(L('stars.6')['features'], key=lambda f: f['properties']['mag']):
    p = f['properties']; x, y = f['geometry']['coordinates']; n = names.get(str(f['id']), {})
    nm = n.get('name', '')
    if p['mag'] > 5.4 and not nm: continue
    # keep one star per proper name (e.g. there are two called Alnair)
    if nm in seen: nm = ''
    if nm: seen.add(nm)
    row = [ra(x), round(y, 3), round(p['mag'], 2), round(float(p['bv'] or 0.5), 2)]
    if nm: row += [nm, n.get('c', '')]
    stars.append(row)
cons = {}
for f in L('constellations')['features']:
    p = f['properties']; x, y = f['geometry']['coordinates'][:2]
    cons.setdefault(f['id'], dict(la=p['la'].replace('Maior', 'Major').replace('\u2005', ' '), en=p['en'].replace('\u2005', ' '), fr=p['fr'].replace('\u2005', ' '), r=int(p['rank']), c=[ra(x), round(y, 2)], l=[]))
for f in L('constellations.lines')['features']:
    if f['id'] in cons:
        cons[f['id']]['l'] += [[[ra(x), round(y, 3)] for x, y in s] for s in f['geometry']['coordinates']]
# Milky Way: turn the brightness outlines into soft dots
random.seed(7)
def ring_mask(ring, w, h):
    """Fill one lon/lat ring, following it across the 180 degree edge and round the poles."""
    k = w / 360; pts, off, last = [], 0, None
    for x, y in ring:
        if last is not None and x - last > 180: off -= 360
        if last is not None and x - last < -180: off += 360
        last = x; pts.append((x + off, y))
    if abs(pts[-1][0] - pts[0][0]) > 180:   # goes all the way round: close along the north pole
        pts += [(pts[-1][0], 91), (pts[0][0], 91)]
    m = Image.new('1', (w, h), 0); d = ImageDraw.Draw(m)
    for t in (-360, 0, 360): d.polygon([((x + t + 180) * k, (90 - y) * k) for x, y in pts], fill=1)
    return m
w, h = 720, 360; tot = Image.new('L', (w, h), 0)
for f in L('mw')['features']:
    m = Image.new('1', (w, h), 0)
    for poly in f['geometry']['coordinates']:
        for ring in poly: m = ImageChops.logical_xor(m, ring_mask(ring, w, h))
    tot = ImageChops.add(tot, m.convert('L').point(lambda v: 1 if v else 0))
px = tot.load()
import math
mw = []
while len(mw) < 1500:
    x = random.uniform(-180, 180); y = math.degrees(math.asin(random.uniform(-1, 1)))
    v = px[min(w - 1, int((x + 180) * 2)), min(h - 1, int((90 - y) * 2))]
    if v and random.random() < v / 5: mw.append([ra(x), round(y, 1), v])
# Earth land mask, one hex string per row
t = json.load(open(W)); sx, sy = t['transform']['scale']; tx, ty = t['transform']['translate']; arcs = []
for a in t['arcs']:
    x = y = 0; o = []
    for dx, dy in a: x += dx; y += dy; o.append((x * sx + tx, y * sy + ty))
    arcs.append(o)
g = lambda i: arcs[i] if i >= 0 else arcs[~i][::-1]
im = Image.new('1', (720, 360), 0)
def geos(o): return sum((geos(x) for x in o['geometries']), []) if 'geometries' in o else (o['arcs'] if o['type'] == 'MultiPolygon' else [o['arcs']])
for poly in geos(t['objects']['land']):
    for r in poly:
        ring = [p for k in r for p in g(k)]
        im = ImageChops.logical_xor(im, ring_mask(ring, 720, 360))
im = ImageChops.invert(im)   # Antarctica's ring is closed along the north pole, so the fill comes out reversed
b = im.tobytes(); earth = [b[i * 90:(i + 1) * 90].hex() for i in range(360)]
if len(sys.argv) > 4: tot.point(lambda v: v * 50).save(sys.argv[4] + '/mw.png'); im.save(sys.argv[4] + '/earth.png')
json.dump(dict(stars=stars, cons=cons, mw=mw, earth=earth), open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(stars), len(cons), len(mw))
