// Rebuilds js/voyager.js: node tools/build_voyager.js
// Between planet visits a probe only feels the Sun, so each leg is the one orbit that joins two known
// points in the known time (Lambert's problem). Points: planet positions on the visit dates, then NASA/JPL Horizons.
const A = require('../vendor/astronomy.browser.min.js'), fs = require('fs'), path = require('path');
const MU = 0.01720209895 ** 2, DAY = 864e5, D = s => new Date(s), jd = j => new Date((j - 2440587.5) * DAY);
const ecl = A.Rotation_EQJ_ECL(), at = (b, d) => { const v = A.RotateVector(ecl, A.HelioVector(b, A.MakeTime(d))); return [v.x, v.y, v.z]; };
const LEGS = {
  'Voyager 1': [['Earth', '1977-09-05T12:56Z'], ['Jupiter', '1979-03-05T12:05Z'], ['Saturn', '1980-11-12T23:46Z'],
    [2445644.25, [-12.25345528, -10.47895150, 7.70274732]], [2447896, [-15.68612947, -29.71962831, 21.61312747]], [2451949.15, [-20.86745906, -62.66379753, 45.41596779]], [2457353.35, [-27.43751816, -105.6273350, 76.45038971]], [2461406.5, [-32.27297982, -137.5478304, 99.51762402]]],
  'Voyager 2': [['Earth', '1977-08-20T14:29Z'], ['Jupiter', '1979-07-09T22:29Z'], ['Saturn', '1981-08-26T03:24Z'], ['Uranus', '1986-01-24T17:59Z'], ['Neptune', '1989-08-25T03:56Z'],
    [2448334.75, [7.516043563, -33.13866721, -3.436346203]], [2451940.75, [16.78734247, -54.11063870, -27.83916313]], [2457349.75, [30.19830676, -83.99286982, -63.70808215]], [2461406.5, [40.11361942, -105.9606340, -90.30458702]]]
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.sqrt(dot(a, a)), mix = (a, x, b, y) => a.map((v, i) => v * x + b[i] * y);
const C = z => z > 1e-6 ? (1 - Math.cos(Math.sqrt(z))) / z : z < -1e-6 ? (Math.cosh(Math.sqrt(-z)) - 1) / -z : .5 - z / 24;
const Z = z => z > 1e-6 ? (Math.sqrt(z) - Math.sin(Math.sqrt(z))) / z ** 1.5 : z < -1e-6 ? (Math.sinh(Math.sqrt(-z)) - Math.sqrt(-z)) / (-z) ** 1.5 : 1 / 6 - z / 120;
function lambert(r1, r2, dt) { // short way round, anticlockwise like the planets
  const a = len(r1), b = len(r2), cosT = dot(r1, r2) / a / b, up = r1[0] * r2[1] - r1[1] * r2[0], k = Math.sqrt(a * b * (1 + cosT)) * (up < 0 && cosT < .99 ? -1 : 1); let lo = -400, hi = 39, z, y;
  for (let i = 0; i < 200; i++) { z = (lo + hi) / 2; y = a + b + k * (z * Z(z) - 1) / Math.sqrt(C(z)); if (y < 0) { lo = z; continue; } const x = Math.sqrt(y / C(z)); (x ** 3 * Z(z) + k * Math.sqrt(y)) / Math.sqrt(MU) < dt ? lo = z : hi = z; }
  return mix(r2, 1 / (k * Math.sqrt(y / MU)), r1, -(1 - y / a) / (k * Math.sqrt(y / MU)));
}
function fly(r, v, dt) { // Kepler's problem, universal variables
  const R = len(r), vr = dot(r, v) / R, al = 2 / R - dot(v, v) / MU, s = Math.sqrt(MU); let lo = 0, hi = 1; const f = x => { const z = al * x * x; return R * vr / s * x * x * C(z) + (1 - al * R) * x ** 3 * Z(z) + R * x - s * dt; };
  while (f(hi) < 0) hi *= 2; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; f(m) < 0 ? lo = m : hi = m; } const x = hi, z = al * x * x;
  return mix(r, 1 - x * x / R * C(z), v, dt - x ** 3 / s * Z(z));
}
const T0 = Date.UTC(1977, 7, 20), out = {};
for (const [id, pts] of Object.entries(LEGS)) {
  const P = pts.map(([p, q]) => typeof p === 'string' ? [D(q), at(p, D(q))] : [jd(p), q]), rows = [];
  for (let i = 0; i + 1 < P.length; i++) {
    const [d1, r1] = P[i], [d2, r2] = P[i + 1], n = (d2 - d1) / DAY, v = lambert(r1, r2, n), step = d1 < D('1990-01-01') ? 15 : 365;
    for (let t = 0; t < n - step * .3; t += step) rows.push([d1, t, t ? fly(r1, v, t) : r1]);
  }
  rows.push([P.at(-1)[0], 0, P.at(-1)[1]]);
  out[id] = rows.map(([d, t, r]) => [Math.round((+d - T0) / DAY + t), ...r.map(x => +x.toFixed(3))]);
}
fs.writeFileSync(path.join(__dirname, '../js/voyager.js'), `// Made by tools/build_voyager.js. Rows: days since 20 Aug 1977, then x, y, z from the Sun in AU (ecliptic J2000).\nconst VOYAGE = {\n${Object.entries(out).map(([k, v]) => `  '${k}': ${JSON.stringify(v)}`).join(',\n')}\n};\n`);
