// The live star map: stereographic view of the real sky.
const Sky = (() => {
  const c = $('skyc'), cam = { az: 180, alt: 38, fov: 72 };
  let D = null, noon = null, when = null, live = false, sel = null, lines = true, pointing = false, hits = [], objs = [], rot = null, sunA = -30, queued = false, pend = null;
  const PL = ['Moon', 'Venus', 'Jupiter', 'Saturn', 'Mars', 'Mercury', 'Uranus', 'Neptune', 'Sun'];
  const PROBES = [['Voyager 1', vec(258.2, 12.4)], ['Voyager 2', vec(303, -59.3)]]; // approximate directions
  const DEEP = MISSIONS.filter(m => m.r && !['Mizar', 'Castor', 'Albireo'].includes(m.id));

  const GLOW = (() => { const k = document.createElement('canvas'); k.width = k.height = 64; const q = k.getContext('2d'), r = q.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(214,240,234,1)'); r.addColorStop(.5, 'rgba(214,240,234,.4)'); r.addColorStop(1, 'rgba(214,240,234,0)'); q.fillStyle = r; q.fillRect(0, 0, 64, 64); return k; })();
  function setData(d) {
    D = d;
    D.stars.forEach(s => { s.v = vec(s[0], s[1]); const b = s[3]; s.col = b < 0 ? '#bcd6ff' : b < .3 ? '#e6efff' : b < .7 ? '#fffaf0' : b < 1.2 ? '#ffe3b0' : '#ffc08a'; });
    for (const k in D.cons) { const o = D.cons[k]; o.v = vec(...o.c); o.lv = o.l.map(s => s.map(p => vec(...p))); }
    D.mv = D.mw.map(p => [vec(p[0], p[1]), p[2]]);
  }
  // Heavy part: only when the time or place changes
  function update() {
    if (!D) return;
    const t = A.MakeTime(when), o = observer(); rot = horMatrix(when);
    objs = PL.map(id => { const e = A.Equator(id, t, o, false, true), v = e.vec, r = Math.hypot(v.x, v.y, v.z); return { kind: 'body', id, h: toENU(rot, [v.x / r, v.y / r, v.z / r]), eq: [v.x / r, v.y / r, v.z / r], ra: e.ra, dec: e.dec, dist: e.dist, mag: A.Illumination(id, t).mag }; });
    PROBES.forEach(([id, v]) => objs.push({ kind: 'probe', id, eq: v, h: toENU(rot, v) }));
    DEEP.forEach(m => { const v = vec(...m.r); objs.push({ kind: 'deep', id: m.id, m, eq: v, h: toENU(rot, v) }); });
    sunA = enuAltAz(objs[8].h).altitude;
    $('skymsg').textContent = pointing ? T('pointhelp') : sunA > -0.8 ? T('day') : sunA > -12 ? T('dusk') : '';
    $('clock').innerHTML = `${esc(fmt(when, { ...(S.lang ? {} : { weekday: 'short' }), day: 'numeric', month: 'short' }))}<br>${esc(hm(when))}`;
    $('slider').value = Math.round((when - noon) / 6e4); $('slider').setAttribute('aria-valuetext', hm(when));
    card(); draw();
  }
  function setTime(d, isLive = false) { when = d; noon = noonBefore(d); live = isLive; update(); }

  // ---- projection
  let F, R, U, sc, W, H, mid = .46;
  function setup() {
    const a = cam.az * RAD, h = cam.alt * RAD;
    F = [Math.sin(a) * Math.cos(h), Math.cos(a) * Math.cos(h), Math.sin(h)]; R = [Math.cos(a), -Math.sin(a), 0]; U = [-Math.sin(a) * Math.sin(h), -Math.cos(a) * Math.sin(h), Math.cos(h)];
    mid = $('card').hidden ? .46 : Math.max(.2, ($('skybot').offsetTop + 60) / 2 / H); sc = Math.min(W, H * .8) / (4 * Math.tan(cam.fov * RAD / 4));
  }
  const P = v => { const d = v[0] * F[0] + v[1] * F[1] + v[2] * F[2], k = 2 * sc / Math.max(1 + d, 1e-4); return [W / 2 + k * (v[0] * R[0] + v[1] * R[1]), H * mid - k * (v[0] * U[0] + v[1] * U[1] + v[2] * U[2]), d]; };
  const on = (p, m = 20) => p[2] > -.3 && p[0] > -m && p[0] < W + m && p[1] > -m && p[1] < H + m;
  const ridge = a => 2.2 + 1.5 * Math.sin(a * 3 * RAD + 1) + 1.1 * Math.sin(a * 7 * RAD) + .7 * Math.sin(a * 17 * RAD + 2) + .35 * Math.sin(a * 41 * RAD);
  const mix = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
  function req() { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } }

  function draw() {
    if (!D || !rot || $('v-sky').hidden) return;
    const [g, w, h] = fit(c); W = w; H = h; setup(); hits = [];
    const day = Math.max(0, Math.min(1, (sunA + 10) / 12)), grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, `rgb(${mix([3, 22, 29], [38, 116, 140], day)})`); grd.addColorStop(.85, `rgb(${mix([15, 66, 78], [150, 206, 205], day)})`);
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    const dim = 1 - .72 * day;
    // Milky Way
    for (const [v, n] of D.mv) { const p = P(toENU(rot, v)), r = (20 + n * 5) * sc / 330; if (!on(p, r)) continue; g.globalAlpha = (.05 + n * .022) * dim; g.drawImage(GLOW, p[0] - r, p[1] - r, r * 2, r * 2); }
    g.globalAlpha = 1;
    if (S.art) { const eq = v => [0, 1, 2].map(i => { const e = toENU(rot, [+(i === 0), +(i === 1), +(i === 2)]); return e[0] * v[0] + e[1] * v[1] + e[2] * v[2]; }); Art.paint(g, w, h, { F: eq(F), R: eq(R), U: eq(U), s: 2 * sc, x: w / 2, y: h * mid }, .37 * dim, null, sel && sel.kind === 'con' ? Art.key(sel.id) : null); }
    // constellation lines
    g.lineCap = 'round';
    for (const k in D.cons) {
      const o = D.cons[k], s = sel && sel.kind === 'con' && sel.id === k; if (!lines && !s) continue;
      g.strokeStyle = s ? '#ff7a5c' : `rgba(127,220,210,${.34 * dim})`; g.lineWidth = s ? 2.4 : 1.2; g.beginPath();
      for (const seg of o.lv) { let q = null; for (const v of seg) { const p = P(toENU(rot, v)); if (p[2] < -.2) { q = null; continue; } q ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); q = p; } }
      g.stroke();
    }
    // stars
    const zoom = 72 / cam.fov, lim = 4.7 + Math.log2(zoom) * 1.2, labels = [];
    for (const s of D.stars) {
      if (s[2] > lim) break;
      const e = toENU(rot, s.v), p = P(e); if (!on(p)) continue;
      const r = Math.max(.55, (5 - s[2] * .78) * Math.sqrt(zoom) * .8);
      g.globalAlpha = dim * Math.min(1, .6 + (lim - s[2]) * .3); g.fillStyle = s.col;
      if (s[2] < 1.2) { g.save(); g.globalAlpha *= .2; g.beginPath(); g.arc(p[0], p[1], r * 2.6, 0, 7); g.fill(); g.restore(); }
      g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill();
      if (s[4] && e[2] > 0) { hits.push({ x: p[0], y: p[1], w: s[2], o: { kind: 'star', id: s[4], s } }); if (s[2] < 1.4 + Math.log2(zoom) * 1.3) labels.push([starName(s[4]), p[0], p[1] + r + 13, '#fff4df', 13, .85 * dim, s[2]]); }
    }
    g.globalAlpha = 1;
    if (lines) for (const k in D.cons) { const o = D.cons[k], e = toENU(rot, o.v), p = P(e); if (!on(p) || e[2] < .03) continue; hits.push({ x: p[0], y: p[1], w: 7, o: { kind: 'con', id: k } }); if (o.r <= (zoom > 1.6 ? 3 : zoom > 1.1 ? 2 : 1)) labels.push([conName(k), p[0], p[1], '#7fdcd2', 14, .8 * dim, 3 + o.r]); }
    // deep sky, probes, planets
    for (const o of objs) {
      const p = P(o.h); if (!on(p, 40)) continue;
      if (o.kind === 'deep') { g.strokeStyle = '#ff9c84'; g.globalAlpha = .75 * dim; g.lineWidth = 1.5; g.setLineDash([3, 3]); g.beginPath(); g.arc(p[0], p[1], 7, 0, 7); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; if (zoom > 1.15) labels.push([T(o.m.n), p[0], p[1] + 21, '#ff9c84', 13, .9 * dim, 4]); }
      else if (o.kind === 'probe') { g.strokeStyle = '#fff4df'; g.lineWidth = 1.6; g.beginPath(); g.arc(p[0], p[1] - 2, 5, .3, Math.PI - .3); g.moveTo(p[0], p[1] - 1); g.lineTo(p[0], p[1] - 9); g.moveTo(p[0] - 9, p[1] + 5); g.lineTo(p[0] + 9, p[1] + 5); g.stroke(); labels.push([o.id, p[0], p[1] + 21, '#fff4df', 13, .9, 2]); }
      else {
        if (o.id === 'Moon') moonDisc(g, p, 13, o); else if (o.id === 'Sun') { g.fillStyle = '#ffc24a'; g.beginPath(); g.arc(p[0], p[1], 14, 0, 7); g.fill(); }
        else { const W0 = WORLDS.find(x => x.id === o.id), r = o.mag < -1 ? 6.5 : o.mag < 2 ? 5 : 3.2; g.fillStyle = W0.c; g.globalAlpha = .22; g.beginPath(); g.arc(p[0], p[1], r * 2.2, 0, 7); g.fill(); g.globalAlpha = 1; g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); if (o.id === 'Saturn') { g.strokeStyle = W0.c; g.lineWidth = 1.5; g.beginPath(); g.ellipse(p[0], p[1], r * 2, r * .6, -.3, 0, 7); g.stroke(); } }
        labels.push([wname(o.id), p[0], p[1] + 28, '#ffd9a0', 15, 1, -5]);
      }
      if (o.h[2] > -.01) hits.push({ x: p[0], y: p[1], w: -3, o: { kind: o.kind, id: o.id } });
    }
    // selection ring
    const sv = sel && selVec(); if (sv && sel.kind !== 'con') { const p = P(toENU(rot, sv)); if (on(p)) { g.strokeStyle = '#ff7a5c'; g.lineWidth = 2.5; g.beginPath(); g.arc(p[0], p[1], 20, 0, 7); g.stroke(); } }
    // labels, most important first, no overlaps
    const box = []; g.textAlign = 'center'; g.textBaseline = 'middle';
    labels.sort((a, b) => a[6] - b[6]);
    for (const [t, x, y, col, size, al] of labels) {
      g.font = `700 ${size}px "Atkinson Hyperlegible",sans-serif`; const tw = g.measureText(t).width / 2 + 3, b = [x - tw, y - size / 2 - 1, x + tw, y + size / 2 + 1];
      if (box.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1])) continue; box.push(b);
      g.globalAlpha = al; g.fillStyle = col; g.fillText(t, x, y);
    }
    g.globalAlpha = 1;
    // ground: everything outside the horizon ring
    for (const [off, col] of [[0, `rgb(${mix([8, 45, 53], [58, 112, 112], day)})`], [-2.2, `rgb(${mix([2, 17, 21], [24, 66, 70], day)})`]]) {
      g.beginPath(); g.rect(-9, -9, w + 18, h + 18);
      for (let a = 0; a <= 360; a += 1.5) { const al = ((off ? ridge(a * 1.0 + 70) * .7 : ridge(a) * 1.25) + off) * RAD, z = a * RAD, p = P([Math.sin(z) * Math.cos(al), Math.cos(z) * Math.cos(al), Math.sin(al)]); a ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }
      g.closePath(); g.fillStyle = col; g.fill('evenodd');
    }
    g.font = '700 17px "Chakra Petch",sans-serif'; g.fillStyle = '#ff9c84';
    for (let i = 0; i < 8; i++) { const z = i * 45 * RAD, p = P([Math.sin(z) * Math.cos(-.075), Math.cos(z) * Math.cos(-.075), Math.sin(-.075)]); if (on(p)) g.fillText(T(CARD[i]), p[0], p[1]); }
  }
  function moonDisc(g, p, r, o) { // lit side faces the Sun on screen
    const s = P(objs[8].h), q = P(o.h), sunDir = [objs[8].h, o.h]; const m = A.Illumination('Moon', A.MakeTime(when)), f = m.phase_fraction;
    // direction towards the Sun, taken along the great circle
    const d = sunDir[0].map((x, i) => x - sunDir[1][i] * (sunDir[0][0] * sunDir[1][0] + sunDir[0][1] * sunDir[1][1] + sunDir[0][2] * sunDir[1][2])), n = Math.hypot(...d) || 1, e = P(o.h.map((x, i) => x + d[i] / n * .02));
    drawMoon(g, p[0], p[1], r, f, Math.atan2(e[1] - q[1], e[0] - q[0]));
  }
  function drawMoon(g, x, y, r, f, ang) {
    g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = '#31545b'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    g.fillStyle = '#fff8e6'; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); const k = r * (2 * f - 1); g.ellipse(0, 0, Math.abs(k), r, 0, Math.PI / 2, -Math.PI / 2, k < 0); g.fill(); g.restore();
  }

  // ---- selection
  const conName = k => S.lang ? D.cons[k].fr : D.cons[k].la;
  function selVec() { if (sel.kind === 'star') return sel.s.v; if (sel.kind === 'con') return D.cons[sel.id].v; const o = objs.find(o => o.id === sel.id) || null; if (o) return o.eq; const m = MISSIONS.find(m => m.id === sel.id); return m && m.r ? vec(...m.r) : null; }
  function riseSet() {
    const o = observer(), t = A.MakeTime(when); let up, dn;
    if (sel.kind === 'body') { up = A.SearchRiseSet(sel.id, o, 1, t, altaz(sel.id, t, o).altitude > -.3 ? -1.1 : 1.1); /* already up: show when it rose, not tomorrow's rise */ dn = A.SearchRiseSet(sel.id, o, -1, t, 1); up = up && up.date; dn = dn && dn.date; }
    else { // fixed objects: step through one day
      const v = selVec(); let last = null;
      for (let m = 0; m <= 1440; m += 5) { const d = new Date(+when + m * 6e4), z = toENU(horMatrix(d), v)[2] > -.0099; if (last !== null && z !== last) z ? up = up || d : dn = dn || d; last = z; }
    }
    if (!up && !dn) return enuAltAz(toENU(rot, selVec())).altitude > 0 ? T('always') : T('never');
    return [up && `${T('rises')} ${hm(up)}`, dn && `${T('sets')} ${hm(dn)}`].filter(Boolean).join(' · ');
  }
  function lightTime(au) { const m = au * 499.004784 / 60; return m < 1.5 ? `${nf(m * 60, 1)} s` : m < 90 ? `${nf(m)} min` : `${nf(m / 60, 1)} h`; }
  function card() {
    const b = $('card'); if (!sel) { b.hidden = true; return; }
    const p = enuAltAz(toENU(rot, selVec())); let name, kind, text, light = '', go = '';
    if (sel.kind === 'body') { const o = objs.find(o => o.id === sel.id), w = WORLDS.find(w => w.id === sel.id); name = T(w.n); text = T(w.f[0]); light = `${T('lightleft')} ${lightTime(o.dist)} ${T('ago')}`; go = `<button class="ghost" data-go="${sel.id}">${T('visit')}</button>`; }
    else if (sel.kind === 'probe') { const w = WORLDS.find(w => w.id === sel.id); name = sel.id; text = T(w.f[0]); go = `<button class="ghost" data-go="${sel.id}">${T('visit')}</button>`; }
    else if (sel.kind === 'star') { const x = STARS[sel.id]; name = starName(sel.id); const cn = sel.s[5] && D.cons[sel.s[5]] ? `${T('star')} · ${conName(sel.s[5])}` : T('star'); kind = cn; if (x) { light = `${T('lightleft')} ${T(x[0])} ${T('ago')}`; text = T(x[1]); } else text = ''; }
    else if (sel.kind === 'con') { const o = D.cons[sel.id]; name = conName(sel.id); kind = T('constellation'); text = S.lang ? `En latin : ${o.la}.` : (o.en !== o.la ? `“${o.la}” ${T('means')} “${o.en}”.` : ''); if (['UMa', 'UMi', 'CrA', 'Cru'].includes(sel.id) && !S.lang) text = { UMa: '“Ursa Major” means “Great Bear”. The Big Dipper is part of it.', UMi: '“Ursa Minor” means “Little Bear”. Polaris is the tip of its tail.', CrA: '“Corona Australis” means “Southern Crown”.', Cru: 'The Southern Cross.' }[sel.id]; if (STORIES[sel.id]) text += ' ' + T(STORIES[sel.id]); }
    else { const m = MISSIONS.find(m => m.id === sel.id); name = T(m.n); text = T(m.d); light = m.k ? `${T('lightleft')} ${T(m.k)} ${T('ago')}` : ''; }
    const where = p.altitude > -.6 ? `${T('look')} ${dirName(p.azimuth)}, ${Math.max(0, Math.round(p.altitude))}° ${T('up')}` : T('below');
    b.innerHTML = `<div class="row"><h2></h2><button class="ico" id="cx" aria-label="${T('close')}">×</button></div>${kind ? `<p class="soft small">${esc(kind)}</p>` : ''}<p class="where">${esc(where)}</p><p class="small soft">${esc(riseSet())}</p><p>${esc(light.trim())}${light ? '. ' : ''}${esc(text)}</p><div class="acts">${go}</div>`;
    b.querySelector('h2').textContent = name; b.hidden = false; $('cx').onclick = () => { sel = null; b.hidden = true; draw(); };
    const gb = b.querySelector('[data-go]'); if (gb) gb.onclick = () => { show('worlds'); Worlds.pick(gb.dataset.go); };
  }
  function select(o, centre) { sel = o; if (centre) { const p = enuAltAz(toENU(rot, selVec())); cam.az = p.azimuth; cam.alt = Math.max(14, Math.min(84, p.altitude)); if (o.kind === 'con') cam.fov = Math.min(cam.fov, 72); } card(); draw(); }

  // ---- touch: drag, pinch, tap
  const pts = new Map(); let moved = 0, pinch = 0;
  c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; else { moved = 99; pinch = dist(); } });
  const dist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  c.addEventListener('pointermove', e => {
    const q = pts.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const d = dist(); if (pinch > 0 && d > 0) cam.fov = clampF(cam.fov * pinch / d); pinch = d; }
    else { moved += Math.abs(dx) + Math.abs(dy); if (moved < 6) return; if (pointing) stopPoint(); const k = 57.3 / (sc || 300); cam.az = (cam.az - dx * k / Math.max(.25, Math.cos(cam.alt * RAD)) + 360) % 360; cam.alt = Math.max(8, Math.min(89, cam.alt + dy * k)); }
    req();
  });
  const clampF = f => Math.max(12, Math.min(110, f));
  const end = e => { const was = pts.delete(e.pointerId); if (was && e.type === 'pointerup' && moved < 6) tap(e); };
  c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
  c.addEventListener('wheel', e => { e.preventDefault(); cam.fov = clampF(cam.fov * Math.exp(e.deltaY * .0012)); req(); }, { passive: false });
  function tap(e) { const b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let best = null, bs = 1e9; for (const h of hits) { const d = Math.hypot(h.x - x, h.y - y); if (d > (h.o.kind === 'con' ? 46 : 28)) continue; const s = d + h.w * 3; if (s < bs) { bs = s; best = h; } } if (best) select(best.o); else if (sel) { sel = null; card(); draw(); } }

  // ---- point the phone (only where the browser allows motion)
  let base = null;
  function orient(e) {
    if (e.beta == null) return; let al = e.alpha || 0; const be = e.beta, ga = e.gamma || 0;
    if (e.webkitCompassHeading != null) { if (base === null || (Math.abs(be) < 55 && Math.abs(ga) < 40)) { const want = -e.webkitCompassHeading - al; base = base === null ? want : base + (((want - base + 540) % 360) - 180) * .08; } al += base; }
    const a = al * RAD, b = be * RAD, g = ga * RAD, v = [-(Math.cos(a) * Math.sin(g) + Math.sin(a) * Math.sin(b) * Math.cos(g)), -(Math.sin(a) * Math.sin(g) - Math.cos(a) * Math.sin(b) * Math.cos(g)), -Math.cos(b) * Math.cos(g)], p = enuAltAz(v);
    got = true; cam.az = (cam.az + (((p.azimuth - cam.az + 540) % 360) - 180) * .25 + 360) % 360; cam.alt += (Math.max(8, Math.min(89, p.altitude)) - cam.alt) * .25; req();
  }
  let got = false; const EV = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation';
  function stopPoint() { pointing = false; removeEventListener(EV, orient); $('pointb').setAttribute('aria-pressed', false); if (rot) update(); }
  async function startPoint() {
    try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission && await DeviceOrientationEvent.requestPermission() !== 'granted') throw 0; } catch { $('skymsg').textContent = T('pointfail'); return; }
    pointing = true; base = null; got = false; $('pointb').setAttribute('aria-pressed', true); setTime(new Date(), true); addEventListener(EV, orient);
    setTimeout(() => { if (pointing && !got) { stopPoint(); $('skymsg').textContent = T('pointfail'); } }, 1500);
  }

  // ---- buttons
  $('slider').oninput = e => { when = new Date(+noon + e.target.value * 6e4); live = false; update(); };
  $('dprev').onclick = () => setTime(new Date(+when - 864e5)); $('dnext').onclick = () => setTime(new Date(+when + 864e5));
  $('nowb').onclick = () => setTime(new Date(), true); $('tonightb').onclick = () => setTime(tonightDate());
  $('linesb').onclick = e => { lines = !lines; e.currentTarget.setAttribute('aria-pressed', lines); draw(); };
  const paintArt = () => $('artb').setAttribute('aria-pressed', S.art);
  function loadArt() { Art.load(req).then(req).catch(() => { S.art = false; save(); paintArt(); $('skymsg').textContent = T('artfail'); }); }
  $('artb').onclick = () => { S.art = !S.art; save(); paintArt(); if (S.art) loadArt(); draw(); };
  paintArt(); if (S.art) loadArt();
  $('pointb').onclick = () => pointing ? stopPoint() : startPoint();
  $('pointb').hidden = !(SOLO && matchMedia('(pointer:coarse)').matches);
  $('findb').onclick = () => {
    const all = [...objs.filter(o => o.kind !== 'deep').map(o => ({ n: o.kind === 'body' ? wname(o.id) : o.id, alt: o.id, o: { kind: o.kind, id: o.id } })), ...MISSIONS.filter(m => m.r).map(m => ({ n: T(m.n), alt: m.id, o: { kind: 'deep', id: m.id } })), ...Object.keys(D.cons).map(k => ({ n: conName(k), alt: D.cons[k].la + ' ' + D.cons[k].en, o: { kind: 'con', id: k } })), ...D.stars.filter(s => s[4]).map(s => ({ n: starName(s[4]), alt: s[4], o: { kind: 'star', id: s[4], s } }))];
    const d = sheet(`<h2>${T('find')}</h2><input id="fq" type="search" autocomplete="off" placeholder="${T('findq')}" aria-label="${T('findq')}"><div class="list" id="fl"></div><button class="ghost" data-close>${T('close')}</button>`);
    const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const list = () => { const q = norm($('fq').value.trim()), r = (q ? all.filter(a => norm(a.n + ' ' + a.alt).includes(q)) : all).slice(0, 14); $('fl').innerHTML = r.map((a, i) => { const p = enuAltAz(toENU(rot, a.o.kind === 'con' ? D.cons[a.o.id].v : a.o.s ? a.o.s.v : (objs.find(o => o.id === a.o.id) || { eq: vec(...(MISSIONS.find(m => m.id === a.o.id).r)) }).eq)); return `<button data-i="${i}"><b>${esc(a.n)}</b><span class="soft small">${p.altitude > 0 ? `${T(CARD[Math.round(p.azimuth / 45) % 8])} ${Math.round(p.altitude)}°` : '–'}</span></button>`; }).join('') || `<p class="soft">${T('nothing')}</p>`; $('fl').querySelectorAll('button').forEach(b => b.onclick = () => { d.close(); select(r[b.dataset.i].o, true); }); };
    $('fq').oninput = list; list();
  };
  $('placeb').onclick = () => {
    const d = sheet(`<h2>${T('place')}</h2>${SOLO && navigator.geolocation ? `<button class="big" id="gpsb">${T('gps')}</button>` : ''}<p id="gpsm" class="small" role="status"></p><div class="list">${CITIES.map((x, i) => `<button data-c="${i}"><b>${x[0]}</b></button>`).join('')}</div>`);
    d.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { S.city = +b.dataset.c; S.gps = null; save(); d.close(); placeChanged(); });
    const gb = $('gpsb'); if (gb) gb.onclick = () => { $('gpsm').textContent = '…'; navigator.geolocation.getCurrentPosition(p => { S.gps = [Math.round(p.coords.latitude * 100) / 100, Math.round(p.coords.longitude * 100) / 100]; save(); d.close(); placeChanged(); }, () => $('gpsm').textContent = T('gpsfail'), { timeout: 12000, maximumAge: 6e5 }); };
  };
  function placeChanged() { words(); setTime(live ? new Date() : tonightDate(), live); }
  // Show the place and pictures setting taken over from another tab
  function follow(moved) { paintArt(); if (S.art) loadArt(); if (moved && rot) placeChanged(); }
  function words() { $('placeb').textContent = place().name; }
  new ResizeObserver(req).observe(c);
  setInterval(() => { if (live && !$('v-sky').hidden && !document.hidden) setTime(new Date(), true); }, 20000);

  // open on tonight's sky, facing the best thing that is up
  function open() {
    words(); setTime(tonightDate());
    const best = ['Moon', 'Saturn', 'Jupiter', 'Mars', 'Venus'].map(id => objs.find(o => o.id === id)).filter(o => o.h[2] > .22).sort((a, b) => a.mag - b.mag)[0];
    if (best) select({ kind: 'body', id: best.id }, true);
    if (pend) goTo(...pend);
  }
  function goTo(o, date) { if (!D) { pend = [o, date]; return; } if (date) setTime(date); select(o, true); }
  return { setData, open, follow, draw, redraw: req, goTo, relabel() { words(); if (rot) update(); }, drawMoon, get data() { return D; }, conName, lightTime, _t: { cam, get objs() { return objs; }, setTime, enuAltAz, get hits() { return hits; } } };
})();
