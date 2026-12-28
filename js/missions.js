// Tonight's observing list, worked out for the chosen place, with a logbook.
const Missions = (() => {
  const root = $('v-missions'); let tab = 'T';
  const head = () => `<div class="tabs" role="group">${['T', 'C', 'S'].map(k => `<button data-tab="${k}" aria-pressed="${k === tab}">${T('tab' + k)}</button>`).join('')}</div>`;
  const wire = () => root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); root.scrollTop = 0; });
  function plan(now = new Date(), noon = planningNoon(now)) {
    const dark = darkness(noon).filter(d => d >= +now - 6e5), o = observer(), hour = d => (d - noon) / 36e5; // hours after noon
    return MISSIONS.map(m => {
      const lim = m.id === 'Venus' ? darkness(noon, -4).filter(d => d >= +now - 6e5) : dark; let ev = null, la = null;
      for (const d of lim) {
        const p = m.b ? altaz(m.id, d, o) : enuAltAz(toENU(horMatrix(d), vec(...m.r))), x = { d, alt: p.altitude, az: p.azimuth };
        if (hour(d) <= 10.5) { if (!ev || x.alt > ev.alt) ev = x; } if (!la || x.alt > la.alt) la = x;
      }
      const min = m.id === 'Venus' ? 8 : 15, st = ev && ev.alt > min ? 0 : la && la.alt > min ? 1 : 2; return { m, st, at: st === 0 ? ev : la };
    });
  }
  function moonsPic(c, at) { // Jupiter's four big moons, north up, east left
    const [g, w, h] = fit(c), t = A.MakeTime(at), e = A.Equator('Jupiter', t, observer(), false, true), J = A.JupiterMoons(t.AddDays(-e.dist / 173.1446)), d = [e.vec.x, e.vec.y, e.vec.z].map(x => x / e.dist), ra = Math.atan2(d[1], d[0]), E = [-Math.sin(ra), Math.cos(ra), 0], N = [d[1] * E[2] - d[2] * E[1], d[2] * E[0] - d[0] * E[2], d[0] * E[1] - d[1] * E[0]], RJ = 71492 / 149597870.7, k = (w / 2 - 22) / 27; g.clearRect(0, 0, w, h);
    const ms = [['Io', J.io], ['Europa', J.europa], ['Ganymede', J.ganymede], ['Callisto', J.callisto]].map(([n, v]) => ({ n: S.lang ? { Io: 'Io', Europa: 'Europe', Ganymede: 'Ganymède', Callisto: 'Callisto' }[n] : n, x: -(v.x * E[0] + v.y * E[1] + v.z * E[2]) / RJ, y: -(v.x * N[0] + v.y * N[1] + v.z * N[2]) / RJ, z: v.x * d[0] + v.y * d[1] + v.z * d[2] }));
    const cy = h / 2 - 4, jr = 9; g.fillStyle = '#dcae82'; g.beginPath(); g.arc(w / 2, cy, jr, 0, 7); g.fill(); g.strokeStyle = '#8d5a3c'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(w / 2 - 8, cy - 3); g.lineTo(w / 2 + 8, cy - 3); g.moveTo(w / 2 - 8, cy + 3); g.lineTo(w / 2 + 8, cy + 3); g.stroke();
    g.font = '700 13px "Atkinson Hyperlegible",sans-serif'; g.textAlign = 'center'; const row = [-99, -99]; ms.sort((a, b) => a.x - b.x).forEach(m => { const hid = m.z > 0 && Math.hypot(m.x, m.y) < 1, x = w / 2 + m.x * k, y = cy + m.y * k; if (!hid) { g.fillStyle = '#fff4df'; g.beginPath(); g.arc(x, y, 2.8, 0, 7); g.fill(); } const tw = g.measureText(m.n).width / 2, X = Math.max(tw + 4, Math.min(w - tw - 4, x)), r = X - tw > row[0] + 4 ? 0 : 1; row[r] = X + tw; g.fillStyle = '#a9ccd0'; g.globalAlpha = hid ? .5 : 1; g.fillText(m.n, X, r ? 15 : h - 8); g.globalAlpha = 1; });
    return ms;
  }
  function icon(c, p) {
    const [g, w, h] = fit(c), id = p.m.id, k = { M42: '#ff9c84', M31: '#e8ddc4', M57: '#7fdcd2', M13: '#fff0c8' }[id]; g.fillStyle = '#031a21'; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, 7); g.fill(); g.save(); g.clip();
    if (id === 'Moon') { const f = A.Illumination('Moon', A.MakeTime(p.at ? p.at.d : new Date())).phase_fraction, wax = A.MoonPhase(p.at ? p.at.d : new Date()) < 180; Sky.drawMoon(g, w / 2, h / 2, w * .36, f, wax === (place().lat > 0) ? 0 : Math.PI); }
    else if (p.m.b) { const r = w * (id === 'Saturn' ? .22 : .34); if (id === 'Venus') { const f = A.Illumination('Venus', A.MakeTime(new Date())).phase_fraction; Sky.drawMoon(g, w / 2, h / 2, r, f, 0); } else g.drawImage(Worlds.sphere(id, 120, 2.2), w / 2 - r, h / 2 - r, 2 * r, 2 * r); if (id === 'Saturn') { g.strokeStyle = '#ecd8a8'; g.lineWidth = 3; g.beginPath(); g.ellipse(w / 2, h / 2, r * 1.9, r * .45, -.3, -.35, Math.PI + .35); g.stroke(); } }
    else { let s = id.length * 97 + id.charCodeAt(1); const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; if (k) { const q = g.createRadialGradient(w / 2, h / 2, id === 'M57' ? 7 : 0, w / 2, h / 2, w * .36); q.addColorStop(0, id === 'M57' ? 'rgba(127,220,210,.1)' : k); if (id === 'M57') q.addColorStop(.4, k); q.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); if (id === 'M31') { g.translate(w / 2, h / 2); g.rotate(-.6); g.scale(1.3, .42); g.translate(-w / 2, -h / 2); } g.fillStyle = q; g.fillRect(-w, -h, w * 3, h * 3); g.restore(); } const dbl = { Castor: ['#e6efff', '#e6efff'], Mizar: ['#fffaf0', '#fffaf0'], Albireo: ['#ffc24a', '#7fb8ff'] }[id]; if (dbl) dbl.forEach((c0, i) => { g.fillStyle = c0; g.beginPath(); g.arc(w / 2 + (i ? 11 : -7), h / 2 + (i ? -6 : 4), i ? 4 : 7, 0, 7); g.fill(); }); else for (let i = 0; i < (k ? 12 : 34); i++) { const a = rnd() * 7, r = rnd() * w * (id === 'Double Cluster' ? .19 : .4), cx = id === 'Double Cluster' ? w / 2 + (i % 2 ? 13 : -13) : w / 2; g.fillStyle = '#fff4df'; g.beginPath(); g.arc(cx + Math.cos(a) * r, h / 2 + Math.sin(a) * r, .6 + rnd() * 1.6, 0, 7); g.fill(); } }
    g.restore();
  }
  function render() {
    if (tab !== 'T') { (tab === 'C' ? Calendar : Scope).render(root, head()); wire(); return; }
    const now = new Date(), noon = planningNoon(now), L = plan(now, noon), seen = id => S.log.some(l => l.id === id), heads = ['evening', 'late', 'notup'];
    const item = (p, i) => {
      const m = p.m, x = p.at; let extra = '';
      if (m.id === 'Moon' && p.st < 2) extra = ` · ${Math.round(A.Illumination('Moon', A.MakeTime(x.d)).phase_fraction * 100)}% ${T('lit')}`;
      if (m.id === 'Saturn' && p.st < 2) extra = `<br><span class="soft small">${T('rings')} ${nf(Math.abs(A.Illumination('Saturn', A.MakeTime(x.d)).ring_tilt))}°.</span>`;
      return `<article class="mis ${p.st === 2 ? 'off' : ''}"><canvas class="ic" data-i="${i}"></canvas><div><h4>${T(m.n)}</h4><p class="soft small">${T(m.e)} · ${m.p} ${T('points')}${seen(m.id) ? ` · ${T('seen')}` : ''}</p>${p.st < 2 ? `<p class="when">${T('best')} ${hm(x.d)} · ${dirName(x.az)}, ${Math.round(x.alt)}°${extra}</p>` : ''}${p.st < 2 ? `<p>${esc(T(m.d))}</p>` : ''}${m.id === 'Jupiter' && p.st < 2 ? `<canvas class="live" data-j="${i}" role="img" aria-label="${T('moonsnow')}"></canvas><p class="soft small">${T('moonsnow')}. ${T('flip')}</p>` : ''}${p.st < 2 ? `<div class="acts"><button class="ghost" data-show="${i}">${T('show')}</button>${Scope.has(m.id) ? `<button class="ghost" data-sc="${m.id}">${T('inscope')}</button>` : ''}<button class="ghost" data-saw="${i}">${T('saw')}</button></div>` : ''}</div></article>`;
    };
    root.innerHTML = `<div class="wrap">${head()}<h2 style="font-size:34px">${T('mtitle')}</h2><p class="soft">${esc(place().name)}, ${esc(fmt(noon, { weekday: 'long', day: 'numeric', month: 'long' }))}</p><p class="warn">${T('sunwarn')}</p><p>${T('adult')}</p>${heads.map((k, s) => { const r = L.map((p, i) => [p, i]).filter(([p]) => p.st === s); if (s < 2) r.sort((a, b) => (b[0].m.b || 0) - (a[0].m.b || 0) || b[0].at.alt - a[0].at.alt); return r.length ? `<h3>${T(k)}</h3>${r.map(([p, i]) => item(p, i)).join('')}` : ''; }).join('')}
    <h3>${T('logbook')}</h3>${S.log.length ? `<ul class="log">${S.log.map((l, i) => { const m = MISSIONS.find(m => m.id === l.id); return `<li><div class="row"><b style="flex:1">${T(m.n)}</b><button class="soft small" data-del="${i}">${T('remove')}</button></div><span class="soft small">${esc(fmt(new Date(l.t), { timeZone: l.tz || place().tz, day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }))} · ${esc(l.p)}</span>${l.n ? `<p>${esc(l.n)}</p>` : ''}</li>`; }).reverse().join('')}</ul><button class="ghost" id="cp">${T('copy')}</button>` : `<p class="soft">${T('empty')}</p>`}<p class="soft small" style="margin-top:22px">${T('stored')} ${T('flat')}</p></div>`;
    wire(); root.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { Scope.pick(b.dataset.sc); tab = 'S'; render(); root.scrollTop = 0; });
    root.querySelectorAll('canvas.ic').forEach(c => icon(c, L[c.dataset.i])); root.querySelectorAll('[data-j]').forEach(c => moonsPic(c, L[c.dataset.j].at.d));
    root.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { const p = L[b.dataset.show]; show('sky'); Sky.goTo({ kind: p.m.b ? 'body' : 'deep', id: p.m.id }, p.at.d); });
    root.querySelectorAll('[data-saw]').forEach(b => b.onclick = () => sawIt(L[b.dataset.saw].m));
    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const before = JSON.stringify(S); S.log.splice(+b.dataset.del, 1); if (!save(notify)) restore(before); keep(render); });
    if ($('cp')) $('cp').onclick = async () => { const t = S.log.map(l => `${fmt(new Date(l.t), { timeZone: l.tz || place().tz, dateStyle: 'medium', timeStyle: 'short' })} – ${T(MISSIONS.find(m => m.id === l.id).n)} – ${l.p}${l.n ? `: ${l.n}` : ''}`).join('\n'); try { await navigator.clipboard.writeText(t); $('cp').textContent = T('copied'); } catch { sheet(`<h2>${T('logbook')}</h2><textarea rows="8" readonly></textarea><button class="ghost" data-close style="margin-top:10px">${T('close')}</button>`).querySelector('textarea').value = t; } };
  }
  const keep = f => { const y = root.scrollTop; f(); root.scrollTop = y; };
  function sawIt(m) {
    const d = sheet(`<h2></h2><label for="ln">${T('note')}</label><textarea id="ln" rows="3" maxlength="400"></textarea><p id="lm" class="fail" role="status"></p><button class="big" id="ls" style="margin-top:12px">${T('save')}</button><button class="ghost" data-close style="width:100%;margin-top:8px">${T('cancel')}</button>`); d.querySelector('h2').textContent = T(m.n);
    $('ls').onclick = () => {
      const before = JSON.stringify(S);
      const fresh = !S.log.some(l => l.id === m.id) && !(S.paid || []).includes(m.id);
      S.log.push({ id: m.id, t: Date.now(), p: place().name, tz: place().tz || Intl.DateTimeFormat().resolvedOptions().timeZone, n: $('ln').value.trim() });
      if (fresh) {
        (S.paid = S.paid || []).push(m.id);
        S.xp += m.p;
      }
      if (!save(message => { $('lm').textContent = message; })) { restore(before); paintRank(); return; }
      badge('first'); if (m.id === 'M31') badge('deep'); d.close(); keep(render); };
  }
  return { render, plan, moonsPic, wire };
})();
