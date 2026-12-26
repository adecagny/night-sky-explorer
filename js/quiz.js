// Expert quiz and constellation spotting.
const Quiz = (() => {
  const root = $('v-quiz'); let g = null; // current round: {mode, items, i, ok, streak, res, picked}
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const icon = (id, on) => `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 2l24 14v28L30 58 6 44V16z" fill="${on ? '#ff7a5c' : '#0d3742'}" stroke="${on ? '#fff4df' : '#1f5562'}" stroke-width="2"/><g fill="none" stroke="${on ? '#fff4df' : '#4d7b85'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${{ first: '<path d="M17 32l19-10 5 9-19 10zM27 39l-5 9M32 36l6 12"/>', perfect: '<path d="M18 31l9 9 16-19"/>', streak: '<path d="M33 14L20 33h10l-3 14 14-20H31z"/>', tour: '<circle cx="30" cy="30" r="8"/><ellipse cx="30" cy="30" rx="18" ry="6" transform="rotate(-24 30 30)"/>', spotter: '<path d="M16 40l8-14 12 6 9-16"/><circle cx="16" cy="40" r="1.500"/><circle cx="24" cy="26" r="1.500"/><circle cx="36" cy="32" r="1.500"/><circle cx="45" cy="16" r="1.500"/>', deep: '<path d="M30 30c3-3 8 0 7 5s-9 8-14 4-5-14 2-18 18-2 21 6"/>' }[id]}</g></svg>`;
  function home() {
    g = null; const r = rankOf(S.xp), nx = RANKS[r + 1], a = RANKS[r][0];
    root.innerHTML = `<div class="wrap"><div class="rankbox"><h2>${T(RANKS[r][1])}</h2><div class="bar"><i style="width:${nx ? Math.max(3, (S.xp - a) / (nx[0] - a) * 100) : 100}%"></i></div><p class="soft">${nx ? `${nf(nx[0] - S.xp)} ${T('nextrank')} “${T(nx[1])}”` : T('top')}</p></div>
    <div class="modes"><button id="mq"><canvas id="mqc"></canvas><span><b>${T('expert')}</b>${T('expertd')}</span></button><button id="ms"><canvas id="msc"></canvas><span><b>${T('spot')}</b>${T('spotd')}</span></button></div>
    <h3>${T('badges')}</h3><div class="badges">${BADGES.map(([id, n, d]) => `<div class="${S.badges.includes(id) ? '' : 'off'}">${icon(id, S.badges.includes(id))}<b>${T(n)}</b>${T(d)}</div>`).join('')}</div><p class="soft small" style="margin-top:22px">${T('stored')}</p></div>`;
    $('mq').onclick = () => start('quiz'); $('ms').onclick = () => start('spot');
    const [q, w, h] = fit($('mqc')); [['Jupiter', .24, .62, .74], ['Mars', .6, .45, .26], ['Neptune', .84, .7, .36]].forEach(([id, x, y, r]) => { const R = h * r, b = Worlds.sphere(id, Math.round(R * 4), 1); q.drawImage(b, w * x - R, h * y - R, R * 2, R * 2); });
    if (Sky.data) pattern($('msc'), 'Ori', true);
  }
  // One constellation from the real star data, north up
  function pattern(c, k, wide, show = 0) { // show: 0 = stars only, 1 = picture fully visible
    const D = Sky.data, o = D.cons[k], [q, w, h] = fit(c), z = o.lv.flat().reduce((s, v) => [s[0] + v[0], s[1] + v[1], s[2] + v[2]], [0, 0, 0]), n = Math.hypot(...z), F = z.map(x => x / n), ra = Math.atan2(F[1], F[0]), R = [Math.sin(ra), -Math.cos(ra), 0], U = [F[1] * R[2] - F[2] * R[1], F[2] * R[0] - F[0] * R[2], F[0] * R[1] - F[1] * R[0]].map(x => -x);
    const up = U[2] >= 0 ? U : U.map(x => -x), pr = v => { const d = 1 + v[0] * F[0] + v[1] * F[1] + v[2] * F[2]; return [(v[0] * R[0] + v[1] * R[1]) / d, -(v[0] * up[0] + v[1] * up[1] + v[2] * up[2]) / d, d]; };
    const P0 = o.lv.flat().map(pr), box = P => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; }, a = show && Art.get(k); let B = box(P0);
    if (a) { const e = []; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) e.push(pr(a.v(a.b[0] + (a.b[2] - a.b[0]) * i / 6, a.b[1] + (a.b[3] - a.b[1]) * j / 6))); const f = box([...P0, ...e]); B = B.map((x, i) => x + (f[i] - x) * show); }
    const [x0, x1, y0, y1] = B, s = Math.min((w - 50) / (x1 - x0 || .1), (h - 44) / (y1 - y0 || .1)) * (wide ? 1.5 : 1), X = p => w / 2 + (p[0] - (x0 + x1) / 2) * s, Y = p => h / 2 + (p[1] - (y0 + y1) / 2) * s;
    q.fillStyle = '#031a21'; q.fillRect(0, 0, w, h); if (a) Art.paint(q, w, h, { F, R, U: up, s, x: w / 2 - (x0 + x1) / 2 * s, y: h / 2 - (y0 + y1) / 2 * s }, .75 * show, [Art.key(k)]); q.strokeStyle = '#4fa9a6'; q.lineWidth = 2; for (const l of o.lv) { q.beginPath(); l.map(pr).forEach((p, i) => i ? q.lineTo(X(p), Y(p)) : q.moveTo(X(p), Y(p))); q.stroke(); }
    for (const t of D.stars) { if (t[2] > 5) break; const p = pr(t.v); if (p[2] < 1.2) continue; const x = X(p), y = Y(p); if (x < 0 || y < 0 || x > w || y > h) continue; q.fillStyle = t.col; q.globalAlpha = t[2] > 4 ? .55 : 1; q.beginPath(); q.arc(x, y, Math.max(.9, 5.4 - t[2]), 0, 7); q.fill(); } q.globalAlpha = 1;
  }
  // After an answer: zoom out a little and fade the picture in over the stars
  let shown = 0, anim = 0;
  function reveal(k) { cancelAnimationFrame(anim); const t0 = performance.now(), c = $('spotc'), step = t => { shown = CALM ? 1 : Math.min(1, Math.max(0, (t - t0) / 700)); const e = shown * shown * (3 - 2 * shown); if (!c.isConnected) return; pattern(c, k, false, e); if (shown < 1) anim = requestAnimationFrame(step); }; Art.load().then(() => { Art.onReady(() => { again(); Sky.redraw(); }); Art.warm(k); anim = requestAnimationFrame(step); }).catch(() => { }); }
  function start(mode) {
    if (mode === 'spot') Art.load().catch(() => { });
    let items;
    if (mode === 'quiz') { const L = l => shuffle(Q.filter(q => q.l === l)); items = [...L(1).slice(0, 2), ...L(2).slice(0, 3), ...L(3).slice(0, 3)].map(q => ({ l: q.l, q: q.q, w: q.w, a: shuffle(q.a.map((t, i) => ({ t, ok: !i }))) })); }
    else { const D = Sky.data, north = S.gps ? S.gps[0] > 0 : CITIES[S.city][1] > 0, ks = Object.keys(D.cons).filter(k => D.cons[k].r < 3 && (north ? D.cons[k].c[1] > -35 : D.cons[k].c[1] < 45)), pool = [...shuffle(ks.filter(k => D.cons[k].r === 1)).slice(0, 5), ...shuffle(ks.filter(k => D.cons[k].r === 2)).slice(0, 3)]; items = pool.map(k => ({ k, l: D.cons[k].r, q: UI.spotq, w: [k, k], a: shuffle([k, ...shuffle(ks.filter(x => x !== k)).slice(0, 3)].map((x, i) => ({ k: x, ok: !i }))) })); }
    g = { mode, items, i: 0, ok: 0, streak: 0, res: [], picked: null, xp: 0 }; ask();
  }
  function ask() {
    if (g.i >= g.items.length) return done();
    const q = g.items[g.i], name = a => a.k ? Sky.conName(a.k) : T(a.t), D = Sky.data; let why = '';
    if (g.picked !== null) { const ok = q.a[g.picked].ok, w = q.k ? (S.lang ? `${D.cons[q.k].fr}. En latin : ${D.cons[q.k].la}.` : `${D.cons[q.k].la}${D.cons[q.k].en !== D.cons[q.k].la && !['UMa', 'UMi'].includes(q.k) ? ` ${T('means')} “${D.cons[q.k].en}”` : q.k === 'UMa' ? ' means “Great Bear”' : q.k === 'UMi' ? ' means “Little Bear”' : ''}.`) : T(q.w), more = q.k === 'Pup' || q.k === 'Vel' ? ' ' + T(['It was once part of a bigger constellation, the ship Argo.', "Elle faisait partie d'une plus grande constellation, le navire Argo."]) : ''; why = `<div class="why" role="status"><b>${T(ok ? 'right' : 'wrong')}${ok ? ` +${q.l * 10}` : ''}</b>${esc(w + more)}</div><button class="big" id="nx">${T(g.i + 1 < g.items.length ? 'cont' : 'finish')}</button>`; }
    root.innerHTML = `<div class="wrap"><div class="row"><div class="dots">${g.items.map((_, i) => `<i class="${i < g.res.length ? (g.res[i] ? 'y' : 'n') : i === g.i ? 'c' : ''}"></i>`).join('')}</div><button class="ico" id="qx" aria-label="${T('quit')}">×</button></div>
    ${q.k && g.picked !== null ? '<div style="height:12px"></div>' : `<h2 class="ask">${esc(T(q.q))}</h2>`}${q.k ? '<canvas id="spotc"></canvas><div style="height:14px"></div>' : ''}<div class="opts">${q.a.map((a, i) => q.k && g.picked !== null && !a.ok && i !== g.picked ? '' : `<button data-a="${i}" ${g.picked !== null ? 'disabled' : ''} class="${g.picked === null ? '' : a.ok ? 'y' : i === g.picked ? 'n' : ''}">${esc(name(a))}</button>`).join('')}</div>${why}</div>`;
    if (q.k) { cancelAnimationFrame(anim); shown = 0; pattern($('spotc'), q.k); if (g.picked !== null) reveal(q.k); }
    $('qx').onclick = home; root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => answer(+b.dataset.a));
    if ($('nx')) { $('nx').onclick = () => { g.i++; g.picked = null; ask(); root.scrollTop = 0; }; $('nx').scrollIntoView({ block: 'nearest' }); }
  }
  function answer(i) {
    if (g.picked !== null) return; const q = g.items[g.i], ok = q.a[i].ok; g.picked = i; g.res.push(ok);
    if (ok) { g.ok++; g.streak++; g.xp += q.l * 10; gain(q.l * 10); if (q.k) { S.spots++; save(); if (S.spots >= 15) badge('spotter'); } if (g.streak === 5) badge('streak'); } else g.streak = 0;
    ask();
  }
  function done() {
    if (g.ok === g.items.length) badge('perfect'); const m = g.mode;
    root.innerHTML = `<div class="wrap"><div class="rankbox" style="padding-top:20px"><p>${T('score')}</p><h2 style="font-size:52px">${g.ok} ${T('of')} ${g.items.length}</h2><div class="dots">${g.res.map(r => `<i class="${r ? 'y' : 'n'}"></i>`).join('')}</div><p class="num" style="font-size:26px;color:var(--hot);margin-top:8px">+${g.xp} ${T('points')}</p></div><button class="big" id="ag">${T('again')}</button><button class="ghost" id="bk" style="width:100%;margin-top:10px">${T('back')}</button></div>`;
    g.over = true; $('ag').onclick = () => start(m); $('bk').onclick = home;
  }
  const again = () => { const c = $('spotc'); if (c && g && g.items[g.i]) pattern(c, g.items[g.i].k, false, g.picked === null ? 0 : shown); };
  new ResizeObserver(() => { if (!root.hidden) again(); }).observe(root);
  return { render() { if (!g) home(); else if (g.over) done(); else ask(); }, icon };
})();
