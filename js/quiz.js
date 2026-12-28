// Expert quiz and constellation spotting.
const Quiz = (() => {
  const root = $('v-quiz'); let g = null; // current round: {mode, items, i, ok, streak, res, picked}
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const icon = (id, on) => `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 2l24 14v28L30 58 6 44V16z" fill="${on ? '#ff7a5c' : '#0d3742'}" stroke="${on ? '#fff4df' : '#1f5562'}" stroke-width="2"/><g fill="none" stroke="${on ? '#fff4df' : '#4d7b85'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${{ first: '<path d="M17 32l19-10 5 9-19 10zM27 39l-5 9M32 36l6 12"/>', perfect: '<path d="M18 31l9 9 16-19"/>', streak: '<path d="M33 14L20 33h10l-3 14 14-20H31z"/>', tour: '<circle cx="30" cy="30" r="8"/><ellipse cx="30" cy="30" rx="18" ry="6" transform="rotate(-24 30 30)"/>', spotter: '<path d="M16 40l8-14 12 6 9-16"/><circle cx="16" cy="40" r="1.500"/><circle cx="24" cy="26" r="1.500"/><circle cx="36" cy="32" r="1.500"/><circle cx="45" cy="16" r="1.500"/>', camp: '<path d="M12 27l18-8 18 8-18 8zM19 31v8c0 2 5 5 11 5s11-3 11-5v-8"/>', solar: '<circle cx="30" cy="30" r="6"/><circle cx="30" cy="30" r="15"/><circle cx="43" cy="22" r="2.5"/>', cosmos: '<circle cx="30" cy="30" r="8" fill="#031a21"/><path d="M12 33c6 6 30 6 36 0M12 27c6-6 30-6 36 0"/>', pilot: '<path d="M30 13c7 6 7 16 4 24h-8c-3-8-3-18 4-24zM26 33l-6 7M34 33l6 7M30 41v6"/>', deep: '<path d="M30 30c3-3 8 0 7 5s-9 8-14 4-5-14 2-18 18-2 21 6"/>' }[id]}</g></svg>`;
  const LEVELS = ['easy', 'medium', 'hard'];
  function galaxy(q, w, h) { // a small spiral, drawn once
    let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; q.fillStyle = '#031a21'; q.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { q.globalAlpha = .3 + rnd() * .5; q.fillStyle = '#fff4df'; q.fillRect(rnd() * w, rnd() * h, 1.4, 1.4); }
    q.save(); q.translate(w / 2, h / 2); q.rotate(-.35); q.scale(1, .5); const R = Math.min(w * .42, h * .95);
    const g0 = q.createRadialGradient(0, 0, 0, 0, 0, R * .4); g0.addColorStop(0, '#fff3cf'); g0.addColorStop(.3, 'rgba(255,196,130,.75)'); g0.addColorStop(1, 'rgba(255,150,110,0)'); q.globalAlpha = 1; q.fillStyle = g0; q.beginPath(); q.arc(0, 0, R * .4, 0, 7); q.fill();
    for (let i = 0; i < 1500; i++) { const t = rnd(), r = R * (.1 + .9 * t), a = (i % 2) * Math.PI + t * 6.6 + (rnd() + rnd() - 1) * .55; q.globalAlpha = (1 - t) * .6 + .2; q.fillStyle = i % 17 === 0 ? '#ff8f78' : i % 3 ? '#bfe6ee' : '#fff4df'; const k = .8 + rnd() * 1.5; q.fillRect(r * Math.cos(a), r * Math.sin(a), k, k * 1.6); }
    q.restore(); q.globalAlpha = 1;
  }
  function cover(c, id) {
    const [q, w, h] = fit(c); if (id === 'deep') return galaxy(q, w, h); if (id === 'camp') { LABS.phase.draw(q, w, h, [70]); return; } if (id === 'spot') { if (Sky.data) pattern(c, 'Ori', true); return; }
    q.fillStyle = '#031a21'; q.fillRect(0, 0, w, h); if (id === 'explore') { q.save(); q.translate(0, -h * .1); Worlds.probe(q, w, h * 1.15); q.restore(); return; }
    [['Jupiter', .24, .62, .74], ['Mars', .6, .45, .26], ['Neptune', .84, .7, .36]].forEach(([id, x, y, r]) => { const R = h * r, b = Worlds.sphere(id, Math.round(R * 4), 1); q.drawImage(b, w * x - R, h * y - R, R * 2, R * 2); });
  }
  function home() {
    g = null; const r = rankOf(S.xp), nx = RANKS[r + 1], a = RANKS[r][0];
    root.innerHTML = `<div class="wrap"><div class="rankbox"><h2>${T(RANKS[r][1])}</h2><div class="bar"><i style="width:${nx ? Math.max(3, (S.xp - a) / (nx[0] - a) * 100) : 100}%"></i></div><p class="soft">${nx ? `${nf(nx[0] - S.xp)} ${T('nextrank')} “${T(nx[1])}”` : T('top')}</p></div>
    <h3 style="margin-top:14px">${T('topics')}</h3><p class="soft small">${T('round')}</p><div class="modes">${TOPICS.map(([id, n, d]) => `<article><canvas data-cover="${id}"></canvas><div class="in"><h4>${T(n)}</h4><p>${T(d)}</p><div class="lv">${LEVELS.map((l, i) => { const b = S.best[id + (i + 1)]; return `<button data-go="${id}" data-l="${i + 1}" class="${b === 8 ? 'full' : ''}"><b>${T(l)}</b><span>${b === undefined ? T('new') : `${b}/8`}</span></button>`; }).join('')}</div></div></article>`).join('')}</div>
    <h3>${T('badges')}</h3><div class="badges">${BADGES.map(([id, n, d]) => `<div class="${S.badges.includes(id) ? '' : 'off'}">${icon(id, S.badges.includes(id))}<b>${T(n)}</b>${T(d)}</div>`).join('')}</div><p class="soft small" style="margin-top:22px">${T('stored')}</p></div>`;
    root.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { start(b.dataset.go, +b.dataset.l); root.scrollTop = 0; });
    root.querySelectorAll('[data-cover]').forEach(c => cover(c, c.dataset.cover));
  }
  // One constellation from the real star data, north up
  function pattern(c, k, wide, show = 0, bare = false) { // show: 0 = stars only, 1 = picture fully visible; bare = no lines until the answer
    const D = Sky.data, o = D.cons[k], [q, w, h] = fit(c), z = o.lv.flat().reduce((s, v) => [s[0] + v[0], s[1] + v[1], s[2] + v[2]], [0, 0, 0]), n = Math.hypot(...z), F = z.map(x => x / n), ra = Math.atan2(F[1], F[0]), R = [Math.sin(ra), -Math.cos(ra), 0], U = [F[1] * R[2] - F[2] * R[1], F[2] * R[0] - F[0] * R[2], F[0] * R[1] - F[1] * R[0]].map(x => -x);
    const up = U[2] >= 0 ? U : U.map(x => -x), pr = v => { const d = 1 + v[0] * F[0] + v[1] * F[1] + v[2] * F[2]; return [(v[0] * R[0] + v[1] * R[1]) / d, -(v[0] * up[0] + v[1] * up[1] + v[2] * up[2]) / d, d]; };
    const P0 = o.lv.flat().map(pr), box = P => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; }, a = show && Art.get(k); let B = box(P0);
    if (a) { const e = []; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) e.push(pr(a.v(a.b[0] + (a.b[2] - a.b[0]) * i / 6, a.b[1] + (a.b[3] - a.b[1]) * j / 6))); const f = box([...P0, ...e]); B = B.map((x, i) => x + (f[i] - x) * show); }
    const [x0, x1, y0, y1] = B, s = Math.min((w - 50) / (x1 - x0 || .1), (h - 44) / (y1 - y0 || .1)) * (wide ? 1.5 : 1), X = p => w / 2 + (p[0] - (x0 + x1) / 2) * s, Y = p => h / 2 + (p[1] - (y0 + y1) / 2) * s;
    q.fillStyle = '#031a21'; q.fillRect(0, 0, w, h); if (a) Art.paint(q, w, h, { F, R, U: up, s, x: w / 2 - (x0 + x1) / 2 * s, y: h / 2 - (y0 + y1) / 2 * s }, .75 * show, [Art.key(k)]); q.strokeStyle = '#4fa9a6'; q.lineWidth = 2; q.globalAlpha = bare ? show : 1; for (const l of o.lv) { q.beginPath(); l.map(pr).forEach((p, i) => i ? q.lineTo(X(p), Y(p)) : q.moveTo(X(p), Y(p))); q.stroke(); }
    const own = bare && new Set(o.l.flat().map(p => p[0].toFixed(1) + p[1].toFixed(1)));
    for (const t of D.stars) { if (t[2] > 5) break; const p = pr(t.v); if (p[2] < 1.2) continue; const x = X(p), y = Y(p), mine = own && own.has(t[0].toFixed(1) + t[1].toFixed(1)); if (x < 0 || y < 0 || x > w || y > h) continue; q.fillStyle = t.col; q.globalAlpha = own && !mine ? .3 : t[2] > 4 && !own ? .55 : 1; q.beginPath(); q.arc(x, y, Math.max(mine ? 2.4 : .9, 5.4 - t[2]), 0, 7); q.fill(); } q.globalAlpha = 1;
  }
  // After an answer: zoom out a little and fade the picture in over the stars
  let shown = 0, anim = 0;
  function reveal(k) { cancelAnimationFrame(anim); const t0 = performance.now(), c = $('spotc'), step = t => { shown = CALM ? 1 : Math.min(1, Math.max(0, (t - t0) / 700)); const e = shown * shown * (3 - 2 * shown); if (!c.isConnected) return; pattern(c, k, false, e, bare()); if (shown < 1) anim = requestAnimationFrame(step); }; Art.load().then(() => { Art.onReady(() => { again(); Sky.redraw(); }); Art.warm(k); anim = requestAnimationFrame(step); }).catch(() => { }); }
  const bare = () => !!g && g.mode === 'spot' && g.level === 3;
  function start(mode, level) {
    let items;
    if (mode !== 'spot') { // questions she has got right least often come first
      const c = q => S.seen[mode + QUIZ[mode].indexOf(q)] || 0; items = shuffle(QUIZ[mode].filter(q => q.l === level)).sort((a, b) => c(a) - c(b)).slice(0, 8); items = shuffle(items).map(q => ({ id: mode + QUIZ[mode].indexOf(q), l: level, q: q.q, w: q.w, a: shuffle(q.a.map((t, i) => ({ t, ok: !i }))) }));
    } else {
      Art.load().catch(() => { }); const D = Sky.data; if (!D) return; const lat = S.gps ? S.gps[0] : CITIES[S.city][1], up = k => lat > 0 ? D.cons[k].c[1] > -35 : D.cons[k].c[1] < 45, all = Object.keys(D.cons).filter(up), mid = all.filter(k => D.cons[k].r < 3), ks = level === 1 ? FAMOUS : level === 2 ? mid : [...mid, 'Del', 'Crv', 'Lep'].filter(up);
      items = shuffle(ks).slice(0, 8).map(k => ({ k, l: level, q: level === 3 ? UI.spothard : UI.spotq, a: shuffle([k, ...shuffle(ks.filter(x => x !== k)).slice(0, 3)].map((x, i) => ({ k: x, ok: !i }))) }));
    }
    g = { mode, level, items, i: 0, ok: 0, streak: 0, res: [], picked: null, xp: 0 }; ask();
  }
  function ask() {
    if (g.i >= g.items.length) return done();
    const q = g.items[g.i], name = a => a.k ? Sky.conName(a.k) : T(a.t), D = Sky.data; let why = '';
    if (g.picked !== null) { const ok = q.a[g.picked].ok, w = q.k ? (S.lang ? `${D.cons[q.k].fr}. En latin : ${D.cons[q.k].la}.` : `${D.cons[q.k].la}${D.cons[q.k].en !== D.cons[q.k].la && !['UMa', 'UMi'].includes(q.k) ? ` ${T('means')} “${D.cons[q.k].en}”` : q.k === 'UMa' ? ' means “Great Bear”' : q.k === 'UMi' ? ' means “Little Bear”' : ''}.`) : T(q.w), more = q.k === 'Pup' || q.k === 'Vel' ? ' ' + T(['It was once part of a bigger constellation, the ship Argo.', "Elle faisait partie d'une plus grande constellation, le navire Argo."]) : ''; why = `<div class="why" role="status"><b>${T(ok ? 'right' : 'wrong')}${ok ? ` +${q.l * 10}` : ''}</b>${esc(w + (q.k && STORIES[q.k] ? ' ' + T(STORIES[q.k]) : more))}</div><button class="big" id="nx">${T(g.i + 1 < g.items.length ? 'cont' : 'finish')}</button>`; }
    root.innerHTML = `<div class="wrap"><div class="row"><div class="dots">${g.items.map((_, i) => `<i class="${i < g.res.length ? (g.res[i] ? 'y' : 'n') : i === g.i ? 'c' : ''}"></i>`).join('')}</div><b class="small soft">${T(LEVELS[g.level - 1])}</b><button class="ico" id="qx" aria-label="${T('quit')}">×</button></div>
    ${q.k && g.picked !== null ? '<div style="height:12px"></div>' : `<h2 class="ask">${esc(T(q.q))}</h2>`}${q.k ? '<canvas id="spotc"></canvas><div style="height:14px"></div>' : ''}<div class="opts">${q.a.map((a, i) => q.k && g.picked !== null && !a.ok && i !== g.picked ? '' : `<button data-a="${i}" ${g.picked !== null ? 'disabled' : ''} class="${g.picked === null ? '' : a.ok ? 'y' : i === g.picked ? 'n' : ''}">${esc(name(a))}</button>`).join('')}</div>${why}</div>`;
    if (q.k) { cancelAnimationFrame(anim); shown = 0; pattern($('spotc'), q.k, false, 0, bare()); if (g.picked !== null) reveal(q.k); }
    $('qx').onclick = home; root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => answer(+b.dataset.a));
    if ($('nx')) { $('nx').onclick = () => { g.i++; g.picked = null; ask(); root.scrollTop = 0; }; $('nx').scrollIntoView({ block: 'nearest' }); }
  }
  function answer(i) {
    if (g.picked !== null) return; const q = g.items[g.i], ok = q.a[i].ok; g.picked = i; g.res.push(ok);
    if (ok) { g.ok++; g.streak++; g.xp += q.l * 10; if (q.id) S.seen[q.id] = (S.seen[q.id] || 0) + 1; gain(q.l * 10); if (q.k) { S.spots++; save(); if (S.spots >= 15) badge('spotter'); } if (g.streak === 5) badge('streak'); } else g.streak = 0;
    ask();
  }
  function done() {
    const m = g.mode, lv = g.level, key = m + lv, tp = TOPICS.find(t => t[0] === m); if (g.ok === g.items.length) badge('perfect'); if (lv === 3 && g.ok >= 7 && tp[3]) badge(tp[3]); if (!g.over) { S.best[key] = Math.max(S.best[key] || 0, g.ok); save(); }
    root.innerHTML = `<div class="wrap"><div class="rankbox" style="padding-top:20px"><p><b>${T(tp[1])}</b> · ${T(LEVELS[lv - 1])}</p><p>${T('score')}</p><h2 style="font-size:52px">${g.ok} ${T('of')} ${g.items.length}</h2><div class="dots">${g.res.map(r => `<i class="${r ? 'y' : 'n'}"></i>`).join('')}</div><p class="num" style="font-size:26px;color:var(--hot);margin-top:8px">+${g.xp} ${T('points')}</p></div>${lv < 3 && g.ok >= 6 ? `<button class="big" id="up" style="margin-bottom:10px">${T('levelup')}</button>` : ''}<button class="${lv < 3 && g.ok >= 6 ? 'ghost' : 'big'}" id="ag" style="width:100%">${T('again')}</button><button class="ghost" id="quizBack" style="width:100%;margin-top:10px">${T('back')}</button></div>`;
    g.over = true; $('ag').onclick = () => start(m, lv); if ($('up')) $('up').onclick = () => start(m, lv + 1); $('quizBack').onclick = home;
  }
  const again = () => { const c = $('spotc'); if (c && g && g.items[g.i]) pattern(c, g.items[g.i].k, false, g.picked === null ? 0 : shown, bare()); };
  new ResizeObserver(() => { if (!root.hidden) again(); }).observe(root);
  return { render() { if (!g) home(); else if (g.over) done(); else ask(); }, icon };
})();
