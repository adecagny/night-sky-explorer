// Solar system: live orbit map, turning globes, facts and small experiments.
const Worlds = (() => {
  const root = $('v-worlds'); let cur = 'Saturn', date = new Date(), playing = false, spin = 0, last = 0, spots = [], earth = null, built = false;
  const W = id => WORLDS.find(w => w.id === id), RING = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  const TILT = { Sun: 7, Mercury: 0, Venus: 3, Earth: 23, Moon: 7, Mars: 25, Jupiter: 3, Saturn: 27, Uranus: 98, Neptune: 28, Pluto: 60 };

  // ---- painted surfaces (seamless noise on a sphere)
  const hash = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const sm = t => t * t * (3 - 2 * t), lerp = (a, b, t) => a + (b - a) * t;
  function noise(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = sm(x - X), v = sm(y - Y), w = sm(z - Z); const k = (a, b, c) => hash(X + a, Y + b, Z + c); return lerp(lerp(lerp(k(0, 0, 0), k(1, 0, 0), u), lerp(k(0, 1, 0), k(1, 1, 0), u), v), lerp(lerp(k(0, 0, 1), k(1, 0, 1), u), lerp(k(0, 1, 1), k(1, 1, 1), u), v), w); }
  const fbm = (x, y, z, o = 4) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y, z); n += a; a *= .5; x *= 2.03; y *= 2.03; z *= 2.03; } return s / n; };
  const ramp = (cs, t) => { t = Math.max(0, Math.min(.9999, t)) * (cs.length - 1); const i = Math.floor(t), f = t - i; return cs[i].map((c, k) => lerp(c, cs[i + 1][k], f)); };
  const hex = s => s.split(' ').map(h => [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)));
  const PAL = { Sun: hex('d94a12 ff8a1f ffc24a fff0b0'), Mercury: hex('5b5049 8f8277 b9aa99 dccfbf'), Venus: hex('b98a45 dcb469 f0d594 fbeec7'), Moon: hex('77797a a9a9a4 cfcdc4 eeebe0'), Mars: hex('6e2f1f a94f31 d9754a eeb084'), Jupiter: hex('8d5a3c c98e63 e9cda4 f7ecd8 cf9a70 efd9b6 a86d49 e6c79c f4e6cc c08a62 9a6a4c'), Saturn: hex('a98a57 d6b87d ecd8a8 f5e9c6 e0c48c efdcae d2b276 bb9a63'), Uranus: hex('7cc7cc a4e3e3 b8efec 9ddcde'), Neptune: hex('3f7fc4 5fa3df 86c4ee 4f93d4'), Pluto: hex('5a3f33 a37f63 d3b592 f3e6cf') };
  const TW = 384, TH = 192, tex = {};
  function texture(id) {
    if (tex[id]) return tex[id];
    const o = new Uint8ClampedArray(TW * TH * 3), crat = [];
    if (['Mercury', 'Moon', 'Pluto'].includes(id)) for (let i = 0; i < (id === 'Pluto' ? 14 : 90); i++) { const z = hash(i, 5, id.length) * 2 - 1, a = hash(i, 9, id.length) * 6.283, r = .02 + .13 * hash(i, 2, 7) ** 4, s = Math.sqrt(1 - z * z); crat.push([s * Math.cos(a), s * Math.sin(a), z, Math.cos(r * 1.25), r]); }
    for (let j = 0; j < TH; j++) {
      const la = (.5 - (j + .5) / TH) * Math.PI, z = Math.sin(la), cl = Math.cos(la);
      for (let i = 0; i < TW; i++) {
        const lo = ((i + .5) / TW) * 2 * Math.PI - Math.PI, x = cl * Math.cos(lo), y = cl * Math.sin(lo); let c;
        if (id === 'Earth') {
          const r = Math.min(359, Math.floor((j + .5) / TH * 360)), q = Math.floor((i + .5) / TW * 720), b = earth ? parseInt(earth[r][q >> 2], 16) >> (3 - (q & 3)) & 1 : 0, L = Math.abs(la) / RAD, n = fbm(x * 5 + 3, y * 5, z * 5);
          c = b ? (L > 66 || la / RAD < -60 ? [238, 246, 246] : ramp(hex('3f7f4c 5d9850 a9a05c d9bd83 7f9a56 6c8f5f'), Math.max(0, Math.min(1, 1 - Math.abs(L - 22) / 30)) * .5 + (n - .5) * .7 + .05)) : ramp(hex('0f4f78 1c6f97 2f8bab'), n);
          const cloud = fbm(x * 3.2 + 9, y * 3.2, z * 7, 5); if (cloud > .56) c = c.map(v => lerp(v, 250, Math.min(.85, (cloud - .56) * 6)));
        } else if (id === 'Jupiter' || id === 'Saturn') {
          const t = fbm(x * 4, y * 4, z * 12) - .5, lat = z + t * (id === 'Jupiter' ? .09 : .02); c = ramp(PAL[id], (lat * .5 + .5) * .999); const f = (fbm(x * 9, y * 9, z * 40, 3) - .5) * (id === 'Jupiter' ? 34 : 12); c = c.map(v => v + f);
          if (id === 'Jupiter') { const dx = (lo - .6) / .27, dy = (la + .38) / .13, d = dx * dx + dy * dy; if (d < 1.5) c = ramp([[190, 78, 52], [214, 112, 78], [246, 228, 200], c], Math.min(1, d / 1.5)); }
        } else if (id === 'Uranus' || id === 'Neptune') { c = ramp(PAL[id], z * .35 + .5 + (fbm(x * 2, y * 2, z * 9) - .5) * (id === 'Neptune' ? .8 : .2)); if (id === 'Neptune') { const n = fbm(x * 3 + 5, y * 3, z * 26, 3); if (n > .66) c = c.map(v => lerp(v, 255, (n - .66) * 4)); const d = ((lo + .4) / .2) ** 2 + ((la + .35) / .1) ** 2; if (d < 1) c = c.map(v => v * (.62 + .38 * d)); } }
        else if (id === 'Venus') c = ramp(PAL[id], fbm(x * 2 + Math.abs(z) * 2, y * 2, z * 6 + Math.abs(lo) * .4, 5) * 1.5 - .25);
        else {
          let v = fbm(x * 3 + 2, y * 3, z * 3, 6) * 1.9 - .45; if (id === 'Sun') v = fbm(x * 7, y * 7, z * 7, 5) * 1.5 - .1;
          for (const k of crat) { const d = x * k[0] + y * k[1] + z * k[2]; if (d > k[3]) { const q = Math.acos(Math.min(1, d)) / k[4]; v += q < .85 ? -.14 : q < 1.08 ? .2 : .06; } }
          c = ramp(PAL[id], v);
          if (id === 'Mars') { if (la / RAD > 77 + fbm(x * 4, y * 4, z) * 8 || la / RAD < -80) c = [250, 243, 236]; }
          if (id === 'Pluto') { const u = lo / .55, w = (la - .25) / .5, a = u * u + w * w - 1; if (a * a * a - u * u * w * w * w < 0) c = [250, 240, 222]; }
        }
        const p = (j * TW + i) * 3; o[p] = c[0]; o[p + 1] = c[1]; o[p + 2] = c[2];
      }
    }
    return tex[id] = o;
  }
  const buf = document.createElement('canvas');
  function sphere(id, N, turn) {
    buf.width = buf.height = N; const g = buf.getContext('2d'), im = g.createImageData(N, N), o = im.data, t = texture(id), r = N / 2, ti = TILT[id] * RAD, ct = Math.cos(ti), st = Math.sin(ti), sun = id === 'Sun';
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = (i + .5 - r) / r, y = (r - j - .5) / r, d = x * x + y * y; if (d > 1) continue; const z = Math.sqrt(1 - d);
      const X = x * ct + y * st, Y = -x * st + y * ct, la = Math.asin(Math.max(-1, Math.min(1, Y))), lo = Math.atan2(X, z) + turn;
      const u = ((lo / 6.28318 + .5) % 1 + 1) % 1, k = (Math.min(TH - 1, Math.floor((.5 - la / Math.PI) * TH)) * TW + Math.floor(u * TW)) * 3;
      const l = sun ? .72 + .36 * z : Math.max(.05, Math.min(1.12, (-x * .55 + y * .42 + z * .72) * 1.15 + .06)), p = (j * N + i) * 4;
      o[p] = t[k] * l; o[p + 1] = t[k + 1] * l; o[p + 2] = t[k + 2] * l + (sun ? 0 : (1 - l) * 10); o[p + 3] = 255 * Math.min(1, (1 - Math.sqrt(d)) * r);
    }
    g.putImageData(im, 0, 0); return buf;
  }
  function globe() {
    const c = $('globe'); if (!c) return; const [g, w, h] = fit(c), s = Math.min(w, h); g.clearRect(0, 0, w, h);
    if (W(cur).probe) return probe(g, w, h);
    const R = s * (cur === 'Saturn' ? .29 : .47), b = sphere(cur, Math.min(360, Math.round(R * 2 * Math.min(2, devicePixelRatio || 1))), spin);
    if (cur === 'Sun') { const q = g.createRadialGradient(w / 2, h / 2, R * .8, w / 2, h / 2, s / 2); q.addColorStop(0, 'rgba(255,180,70,.7)'); q.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    const rings = front => { if (cur !== 'Saturn') return; g.save(); g.translate(w / 2, h / 2); g.rotate(-.38); g.beginPath(); front ? g.rect(-s, 0, 2 * s, s) : g.rect(-s, -s, 2 * s, s); g.clip(); for (const [a, col, lw] of [[1.32, 'rgba(150,132,100,.75)', .13], [1.62, 'rgba(236,216,168,.96)', .4], [1.875, 'rgba(20,40,44,.55)', .05], [2.06, 'rgba(205,184,140,.92)', .25]]) { g.strokeStyle = col; g.lineWidth = R * lw * .62; g.save(); g.scale(1, .3); g.lineWidth = R * lw; g.beginPath(); g.arc(0, 0, R * a * .82, 0, 7); g.stroke(); g.restore(); } g.restore(); };
    rings(false); g.imageSmoothingQuality = 'high'; g.drawImage(b, w / 2 - R, h / 2 - R, R * 2, R * 2); rings(true);
  }
  function probe(g, w, h) { // Voyager, drawn
    const s = Math.min(w, h) / 200; g.save(); g.translate(w / 2, h / 2 + 10 * s); g.scale(s, s); g.rotate(-.25); g.lineCap = 'round';
    g.strokeStyle = '#a9ccd0'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, 14); g.lineTo(92, 34); g.moveTo(-14, 18); g.lineTo(-78, 40); g.moveTo(-10, 24); g.lineTo(-40, 78); g.moveTo(6, 24); g.lineTo(20, 84); g.stroke();
    g.fillStyle = '#3d4f52'; for (let i = 0; i < 3; i++) g.fillRect(-88 + i * 13, 36 - i * 4, 11, 15);
    g.fillStyle = '#c9b27c'; g.beginPath(); g.moveTo(-24, 8); g.lineTo(24, 8); g.lineTo(28, 28); g.lineTo(-28, 28); g.fill(); g.fillStyle = '#9b8350'; g.fillRect(-28, 26, 56, 5); g.fillStyle = '#6f8084'; g.fillRect(84, 26, 16, 18);
    g.fillStyle = '#ffcf5e'; g.beginPath(); g.arc(12, 18, 8, 0, 7); g.fill(); g.strokeStyle = '#a8782a'; g.lineWidth = 1; for (const r of [2, 4.5, 6.5]) { g.beginPath(); g.arc(12, 18, r, 0, 7); g.stroke(); }
    g.fillStyle = '#fff8ea'; g.beginPath(); g.ellipse(0, -20, 62, 24, 0, 0, 7); g.fill(); g.fillStyle = '#d5dcd6'; g.beginPath(); g.moveTo(-62, -20); g.bezierCurveTo(-50, 14, 50, 14, 62, -20); g.bezierCurveTo(44, 10, -44, 10, -62, -20); g.fill(); g.fillStyle = '#e7ece4'; g.beginPath(); g.ellipse(0, -18, 48, 16, 0, 0, 7); g.fill();
    g.strokeStyle = '#6f8084'; g.lineWidth = 2; g.beginPath(); g.moveTo(-34, -20); g.lineTo(0, -56); g.lineTo(34, -20); g.moveTo(0, -56); g.lineTo(0, -8); g.stroke(); g.fillStyle = '#ff7a5c'; g.beginPath(); g.arc(0, -57, 5, 0, 7); g.fill(); g.restore();
  }

  // ---- orbit map
  const squeeze = au => Math.pow(au / 40, .42);
  function orbits() {
    const c = $('orbits'); if (!c) return; const [g, w, h] = fit(c), cx = w / 2, cy = h / 2, R = Math.min(w / 2 - 14, (h / 2 - 12) / .8); g.clearRect(0, 0, w, h); spots = [];
    const t = A.MakeTime(date), ecl = A.Rotation_EQJ_ECL();
    RING.forEach(id => { g.strokeStyle = id === cur ? '#ff7a5c' : '#1f5562'; g.lineWidth = id === cur ? 2 : 1.2; g.beginPath(); for (let a = 0; a <= 72; a++) { const y = ORB[id][a], x = cx + y[0] * R, z = cy - y[1] * R * .8; a ? g.lineTo(x, z) : g.moveTo(x, z); } g.stroke(); });
    const q = g.createRadialGradient(cx, cy, 1, cx, cy, 24); q.addColorStop(0, '#fff0b0'); q.addColorStop(.35, '#ffc24a'); q.addColorStop(1, 'rgba(255,150,50,0)'); g.fillStyle = q; g.fillRect(cx - 24, cy - 24, 48, 48); spots.push(['Sun', cx, cy]);
    g.textAlign = 'center'; const boxes = [];
    RING.forEach(id => {
      const v = A.RotateVector(ecl, A.HelioVector(id, t)), d = Math.hypot(v.x, v.y, v.z), k = squeeze(d) / d, x = cx + v.x * k * R, y = cy - v.y * k * R * .8, r = { Jupiter: 10, Saturn: 8.5, Uranus: 6.5, Neptune: 6.5, Earth: 5, Venus: 5, Mars: 4 }[id] || 3.2;
      g.fillStyle = W(id).c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); if (id === 'Saturn') { g.strokeStyle = W(id).c; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 15, 4.5, -.35, 0, 7); g.stroke(); }
      if (id === cur) { g.strokeStyle = '#ff7a5c'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 7, 0, 7); g.stroke(); }
      spots.push([id, x, y]); g.font = '700 14px "Atkinson Hyperlegible",sans-serif'; const tw = g.measureText(T(W(id).n)).width / 2; let ly = y + r + 15; let b = [x - tw, ly - 12, x + tw, ly + 3]; if (boxes.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1])) { ly = y - r - 8; b = [x - tw, ly - 12, x + tw, ly + 3]; } boxes.push(b); g.fillStyle = id === cur ? '#fff4df' : '#a9ccd0'; g.fillText(T(W(id).n), Math.max(tw + 2, Math.min(w - tw - 2, x)), ly);
    });
    $('odate').textContent = fmt(date, { day: 'numeric', month: 'short', year: 'numeric' });
  }
  const ORB = {};
  function buildOrbits() { const ecl = A.Rotation_EQJ_ECL(), t0 = A.MakeTime(new Date()); RING.forEach(id => { const P = W(id).y * 365.25; ORB[id] = []; for (let a = 0; a <= 72; a++) { const v = A.RotateVector(ecl, A.HelioVector(id, t0.AddDays(P * (a / 72 - (P > 4e4 ? .5 : 0))))), d = Math.hypot(v.x, v.y, v.z), k = squeeze(d) / d; ORB[id].push([v.x * k, v.y * k]); } }); }

  // ---- page
  function distNow(id) { if (W(id).lt) return T(W(id).lt); if (id === 'Earth') return ''; return Sky.lightTime(A.Equator(id, A.MakeTime(new Date()), observer(), false, true).dist); }
  function render() {
    if (!built) { buildOrbits(); built = true; }
    root.innerHTML = `<div class="wrap"><canvas id="orbits"></canvas><div class="row orow"><button class="chip" id="oplay"></button><output id="odate" class="num"></output><button class="chip" id="otoday">${T('today')}</button></div><p class="soft small" style="text-align:center;margin-top:4px">${T('orbitnote')}</p>
    <div id="picker">${WORLDS.map(w => `<button data-w="${w.id}"><i style="background:${w.c}"></i>${T(w.n)}</button>`).join('')}</div><div id="world"></div></div>`;
    $('oplay').onclick = () => { playing = !playing; label(); }; $('otoday').onclick = () => { date = new Date(); playing = false; label(); orbits(); };
    $('orbits').onclick = e => { const b = $('orbits').getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, s = spots.map(s => [s[0], Math.hypot(s[1] - x, s[2] - y)]).sort((a, b) => a[1] - b[1])[0]; if (s && s[1] < 34) pick(s[0], false); };
    root.querySelectorAll('[data-w]').forEach(b => b.onclick = () => pick(b.dataset.w, false)); label(); pick(cur, false);
  }
  const label = () => { if ($('oplay')) $('oplay').textContent = T(playing ? 'pause' : 'play'); };
  function pick(id, scroll = true) {
    cur = id; const w = W(id); if (!$('world')) return; root.querySelectorAll('[data-w]').forEach(b => { const o = b.dataset.w === id; b.setAttribute('aria-pressed', o); if (o) { const p = $('picker'); p.scrollLeft = b.offsetLeft - p.offsetLeft - p.clientWidth / 2 + b.clientWidth / 2; } });
    if (!S.worlds.includes(id)) { S.worlds.push(id); gain(5); if (S.worlds.length === WORLDS.length) badge('tour'); }
    const row = (k, v) => v ? `<div><dt>${T(k)}</dt><dd>${v}</dd></div>` : '';
    const yr = w.y && id !== 'Moon' ? (w.y < 2 ? `${nf(w.y * 365.25)} ${T(['days', 'jours'])}` : `${nf(w.y, w.y < 100 ? 1 : 0)} ${T(['Earth years', 'années terrestres'])}`) : '';
    $('world').innerHTML = `<div class="hero"><canvas id="globe" role="img" aria-label="${T(w.n)}"></canvas><h2>${T(w.n)}</h2></div>
    <dl>${row('width', w.w && nf(w.w) + ' km')}${row('dayl', w.day && T(w.day))}${row('year', yr)}${row('temp', w.temp && T(w.temp))}${row('moons', w.m !== undefined && w.m !== null ? String(w.m) : '')}${row('launch', w.launch && T(w.launch))}${row('visits', w.visits && w.visits.map(v => `${wname(v[0])} ${v[1]}`).join('<br>'))}${row('inter', w.inter)}${row('far', w.far && T(w.far))}${row('light', distNow(id))}</dl>
    <h3>${T('facts')}</h3><ul class="facts">${w.f.map(f => `<li>${esc(T(f))}</li>`).join('')}</ul>
    ${w.g && id !== 'Earth' ? `<div class="toy"><div><p>${T('jump')}</p><p class="num">${w.g < .1 ? nf(.3 / w.g, 1) + ' m' : .3 / w.g >= 1 ? nf(.3 / w.g, 1) + ' m' : nf(30 / w.g) + ' cm'}</p></div>${id !== 'Moon' ? `<div><p>${T('age')}</p><div class="step"><button id="am" aria-label="−">−</button><output id="av"></output><button id="ap" aria-label="+">+</button></div></div><div><p>${T('agethere')}</p><p class="num" id="at"></p></div>` : ''}</div>` : ''}
    ${w.w && id !== 'Earth' ? `<h3>${T('size')}</h3><canvas id="sizec"></canvas>` : ''}<p class="soft small" style="margin-top:18px">${T('drawn')}</p>`;
    if ($('av')) { const a = () => { $('av').textContent = S.age; const v = S.age / w.y; $('at').textContent = `${nf(v, v < 1 ? 2 : 1)} ${T('years')}`; }; $('am').onclick = () => { S.age = Math.max(1, S.age - 1); save(); a(); }; $('ap').onclick = () => { S.age = Math.min(110, S.age + 1); save(); a(); }; a(); }
    orbits(); globe(); size(w); if (scroll) $('world').scrollIntoView();
  }
  function size(w) { const c = $('sizec'); if (!c) return; const [g, W0, H0] = fit(c), big = Math.max(w.w, 12756), k = Math.min(H0 - 26, W0 * .6) / big, a = w.w * k / 2, b = Math.max(1.2, 12756 * k / 2), x = 8 + a, y = H0 / 2 - 8; g.fillStyle = w.c; g.beginPath(); g.arc(x, y, Math.max(1.2, a), 0, 7); g.fill(); const ex = Math.max(x + a + b + 26, x + a + 50); g.fillStyle = '#4aa6c9'; g.beginPath(); g.arc(ex, y, b, 0, 7); g.fill(); g.fillStyle = '#fff4df'; g.font = '700 14px "Atkinson Hyperlegible",sans-serif'; g.textAlign = 'center'; const nw = g.measureText(T(w.n)).width / 2; g.fillText(T(w.n), Math.max(x, nw + 2), H0 - 4); g.fillText(wname('Earth'), ex, H0 - 4); }
  function frame(t) {
    requestAnimationFrame(frame); if (root.hidden || document.hidden || t - last < 40) return; const dt = Math.min(.1, (t - last) / 1000); last = t;
    if (playing) { date = new Date(+date + dt * 864e5 * 30); orbits(); }
    if (!CALM && $('globe') && !W(cur).probe) { const b = $('globe').getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) { spin += dt * .22 * (cur === 'Venus' || cur === 'Uranus' ? -1 : 1) * -1; globe(); } }
  }
  requestAnimationFrame(frame);
  new ResizeObserver(() => { if (!root.hidden && $('orbits')) { orbits(); globe(); size(W(cur)); } }).observe(root);
  return { render, pick, setEarth(e) { earth = e; }, sphere };
})();
