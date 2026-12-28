// Training camp: list of trainings, lessons with activities, missions outside, exams and diplomas.
const Camp = (() => {
  const root = $('v-camp'); let page = null, raf = 0; // page: null, {t}, {t, l}, {t, ex}
  const st = () => S.camp || (S.camp = { l: {}, x: {}, o: {} }), tr = id => CAMP.find(c => c.id === id), passed = id => (st().x[id] || 0) >= 6, share = c => c.ls.filter(l => st().l[l.id]).length + (st().o[c.id] ? 1 : 0) + (passed(c.id) ? 1 : 0);
  const go = p => { page = p; render(); root.scrollTop = 0; }, bear = (n, c) => `<span class="lvl" aria-label="${n}/5">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.600 6.100 6.600.6-5 4.300 1.500 6.500L12 16.600 6.300 20l1.500-6.500-5-4.300 6.600-.6z" fill="${i <= n ? c : 'none'}" stroke="${i <= n ? c : '#4d7b85'}" stroke-width="1.600" stroke-linejoin="round"/></svg>`).join('')}</span>`;
  const top = t => `<div class="row"><button class="ico" id="bk" aria-label="${T('back')}">‹</button><b class="soft" style="flex:1">${esc(t)}</b></div>`;
  function home() {
    root.innerHTML = `<div class="wrap"><h2 style="font-size:34px">${T('ctitle')}</h2><p class="soft" style="margin-top:8px">${T('cintro')}</p><div class="camp">${CAMP.map(c => `<button data-c="${c.id}" style="--k:${c.c}"><i class="n">${passed(c.id) ? '✓' : c.id}</i><span><b>${T(c.n)}</b>${T(c.d)}${bear(c.id, c.c)}<em class="bar"><i style="width:${share(c) / 6 * 100}%;background:${c.c}"></i></em></span></button>`).join('')}</div><p class="soft small" style="margin-top:18px">${T('unofficial')}</p></div>`;
    root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => go({ t: +b.dataset.c }));
  }
  function training(c) {
    const left = c.ls.find(l => !st().l[l.id]);
    root.innerHTML = `<div class="wrap" style="--k:${c.c}">${top(T('ctitle'))}<h2 style="font-size:32px;margin-top:8px">${T(c.n)}</h2>${bear(c.id, c.c)}
    <div class="steps">${c.ls.map((l, i) => `<button data-l="${i}" class="${st().l[l.id] ? 'ok' : l === left ? 'now' : ''}"><i>${st().l[l.id] ? '✓' : i + 1}</i><b>${T(l.n)}</b></button>`).join('')}</div>
    <div class="outb"><h3 style="margin:0 0 6px">${T('outside')}</h3><p>${esc(c === CAMP[0] && place().lat < 0
      ? T(['Face south. Count fists from the horizon to the south celestial pole, about one per ten degrees of latitude.', 'Regarde vers le sud. Compte les poings entre l’horizon et le pôle céleste sud, un par dix degrés de latitude.'])
      : T(c.out))}</p><button class="ghost" id="od" ${st().o[c.id] ? 'disabled' : ''}>${T(st().o[c.id] ? 'done' : 'didit')}</button></div>
    <h3>${T('exam')}</h3><p class="soft">${T('exnote')}${st().x[c.id] !== undefined ? ` <b>${st().x[c.id]}/8</b>` : ''}</p><button class="${left ? 'ghost' : 'big'}" id="ex" style="width:100%;margin-top:10px">${T('startex')}</button>${passed(c.id) ? diploma(c) : ''}</div>`;
    $('bk').onclick = () => go(null); $('ex').onclick = () => exam(c); root.querySelectorAll('[data-l]').forEach(b => b.onclick = () => go({ t: c.id, l: +b.dataset.l }));
    $('od').onclick = () => { st().o[c.id] = 1; gain(30); const y = root.scrollTop; render(); root.scrollTop = y; };
  }
  const diploma = c => `<div class="dipl" style="--k:${c.c}"><svg viewBox="0 0 120 60" aria-hidden="true"><path d="M10 14l20 8 17 5 18 8 2 17 30 2 6-19-38 0" fill="none" stroke="${c.c}" stroke-width="2"/>${[[10, 14], [30, 22], [47, 27], [65, 35], [67, 52], [97, 54], [103, 35]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.500" fill="#fff4df"/>`).join('')}</svg><p>${T('passed')}</p><h3>${T(c.n)}</h3>${bear(c.id, c.c)}<p class="num">${st().x[c.id]}/8</p></div>`;

  function lesson(c, i) {
    const l = c.ls[i], lab = LABS[l.lab], done = () => { if (!st().l[l.id]) { st().l[l.id] = 1; gain(10 + c.id * 5); } const f = $('fin'); f.hidden = false; f.scrollIntoView({ block: 'nearest' }); };
    root.innerHTML = `<div class="wrap" style="--k:${c.c}">${top(`${T(c.n)} · ${T('lesson')} ${i + 1}/4`)}<h2 style="font-size:30px;margin:8px 0 4px">${T(l.n)}</h2><ol class="les">${l.p.map(p => `<li>${esc(T(p))}</li>`).join('')}</ol><h3>${T('tryit')}</h3><div id="lab"></div>
    <div id="fin" hidden><button class="big" id="nl">${i < 3 ? T('nextl') : T('back')}</button></div></div>`;
    $('bk').onclick = () => go({ t: c.id }); $('nl').onclick = () => i < 3 ? go({ t: c.id, l: i + 1 }) : go({ t: c.id }); run(lab, $('lab'), done);
  }
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  // One engine for every activity
  function run(lab, el, done) {
    const s = {}; let v = [], k = 0, r = [], over = false; const say = (m, ok) => { const f = $('fb'); f.textContent = m; f.className = 'fb ' + (ok ? 'y' : 'n'); };
    if (lab.bag) {
      const it = shuffle(lab.bag); el.innerHTML = `<p><b>${esc(T(lab.t))}</b> ${T('pickall')}</p><div class="bagl">${it.map((x, i) => `<button class="chip" data-i="${i}" aria-pressed="false">${esc(T(x[0]))}</button>`).join('')}</div><p id="fb" class="fb" role="status"></p><button class="big" id="ck">${T('check')}</button>`;
      const B = [...el.querySelectorAll('[data-i]')]; B.forEach(b => b.onclick = () => { if (!over) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
      $('ck').onclick = () => { const bad = B.filter((b, i) => (b.getAttribute('aria-pressed') === 'true') !== !!it[i][1]).length; if (bad) return say(`${T('notyet2')} ${T(lab.hint)}`, false); over = true; say(T('solved'), true); $('ck').hidden = true; done(); }; return;
    }
    if (lab.prep) lab.prep(s); if (lab.init) lab.init(s); if (lab.pick) r = shuffle(lab.pick.rounds()); v = (lab.sliders || []).map(x => x.v);
    el.innerHTML = `<p id="gt" class="gt"></p><canvas id="lc" style="aspect-ratio:${1 / lab.h}"></canvas>${lab.say ? '<p id="ro" class="ro num"></p>' : ''}${(lab.sliders || []).map((x, i) => `${x.l ? `<label class="small soft" for="sl${i}">${T(x.l)}</label>` : ''}<input type="range" id="sl${i}" min="${x.min}" max="${x.max}" step="${x.step}" value="${x.v}" ${x.l ? '' : `aria-label="${T('tryit')}"`}>`).join('')}${lab.pick ? '<div id="po" class="opts two"></div>' : ''}<p id="fb" class="fb" role="status"></p>${lab.sliders ? `<button class="big" id="ck">${T('check')}</button>` : ''}`;
    const c = $('lc'), tx = q => typeof q === 'function' ? q(lab.pick ? r[k] : v) : T(q), goal = () => lab.goals && lab.goals[Math.min(k, lab.goals.length - 1)];
    const paint = t => { if (!c.isConnected) return; const [g, w, h] = fit(c), K = Math.min(k, (lab.goals || [0]).length - 1); if (lab.pick) lab.draw(g, w, h, r[Math.min(k, r.length - 1)], t, c); else if (lab.tap) lab.draw(g, w, h, s); else lab.draw(g, w, h, v, K, t, s, c); if (lab.blur) c.style.filter = `blur(${lab.blur(v, s).toFixed(1)}px)`; };
    const show = () => { $('gt').textContent = lab.goals ? tx(goal().t) : tx(lab.t); if (lab.goals && lab.goals.length > 1) $('gt').textContent = `${Math.min(k + 1, lab.goals.length)}/${lab.goals.length} · ` + $('gt').textContent; if (lab.pick) $('gt').textContent = `${Math.min(k + 1, r.length)}/${r.length} · ` + $('gt').textContent; if (lab.say) $('ro').textContent = lab.say(v, Math.min(k, (lab.goals || [0]).length - 1), s); paint(0); };
    const win = () => { over = true; say(T('solved'), true); if ($('ck')) $('ck').hidden = true; done(); };
    if (lab.pick) { const opts = lab.pick.opts(); $('po').innerHTML = opts.map(o => `<button data-o="${o[1]}">${esc(o[0])}</button>`).join(''); $('po').querySelectorAll('button').forEach(b => b.onclick = () => { if (over) return; if (!lab.pick.ok(r[k], +b.dataset.o)) return say(`${T('notyet2')} ${T(lab.hint)}`, false); if (k + 1 >= r.length) return win(); k++; say(T('right'), true); show(); }); }
    if (lab.tap) { c.onclick = e => { if (over) return; const b = c.getBoundingClientRect(); const ok = lab.tap(s, e.clientX - b.left, e.clientY - b.top, b.width, b.height); if (ok) { s.won = true; win(); } else say(`${T('notyet2')} ${T(lab.hint)}`, false); paint(0); }; }
    (lab.sliders || []).forEach((x, i) => $('sl' + i).oninput = e => { v[i] = +e.target.value; if (lab.say) $('ro').textContent = lab.say(v, Math.min(k, lab.goals.length - 1), s); if (!lab.live) paint(0); });
    if ($('ck')) $('ck').onclick = () => { const G = goal(); if (!G.ok(v, s)) return say(`${T('notyet2')} ${tx(G.hint)}`, false); if (k + 1 >= lab.goals.length) return win(); k++; say(T('right'), true); show(); };
    show(); cancelAnimationFrame(raf); if (lab.live) { const t0 = performance.now(), tick = n => { if (!c.isConnected) return; paint((n - t0) / 1000); if (!CALM) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); }
    if (l_moon.includes(lab)) { const im = new Image(); im.onload = () => paint(0); im.src = 'photos/moon.webp'; }
  }
  const l_moon = [LABS.power, LABS.focus];

  function exam(c) {
    page = { t: c.id, ex: { i: 0, ok: 0, res: [], p: null, q: shuffle(QUIZ.camp.filter(q => q.t === c.id)).slice(0, 8).map(q => ({ q: q.q, w: q.w, a: shuffle(q.a.map((t, i) => ({ t, ok: !i }))) })) } }; render(); root.scrollTop = 0;
  }
  function ask(c, e) {
    if (e.i >= e.q.length) return result(c, e); const q = e.q[e.i];
    root.innerHTML = `<div class="wrap"><div class="row"><div class="dots">${e.q.map((_, i) => `<i class="${i < e.res.length ? (e.res[i] ? 'y' : 'n') : i === e.i ? 'c' : ''}"></i>`).join('')}</div><button class="ico" id="qx2" aria-label="${T('quit')}">×</button></div><h2 class="ask">${esc(T(q.q))}</h2><div class="opts">${q.a.map((a, i) => `<button data-a="${i}" ${e.p !== null ? 'disabled' : ''} class="${e.p === null ? '' : a.ok ? 'y' : i === e.p ? 'n' : ''}">${esc(T(a.t))}</button>`).join('')}</div>${e.p !== null ? `<div class="why" role="status"><b>${T(q.a[e.p].ok ? 'right' : 'wrong')}</b>${esc(T(q.w))}</div><button class="big" id="nx2">${T(e.i + 1 < e.q.length ? 'cont' : 'finish')}</button>` : ''}</div>`;
    $('qx2').onclick = () => go({ t: c.id }); root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (e.p !== null) return; e.p = +b.dataset.a; const ok = q.a[e.p].ok; e.res.push(ok); if (ok) e.ok++; render(); });
    if ($('nx2')) { $('nx2').onclick = () => { e.i++; e.p = null; render(); root.scrollTop = 0; }; $('nx2').scrollIntoView({ block: 'nearest' }); }
  }
  function result(c, e) {
    if (!e.over) { e.over = true; const old = st().x[c.id] || 0; if (e.ok > old || st().x[c.id] === undefined) { gain((e.ok - old) * 5 * c.id); st().x[c.id] = Math.max(old, e.ok); save(); } if (CAMP.every(x => passed(x.id))) badge('camp'); }
    const win = e.ok >= 6, nx = tr(c.id + 1);
    root.innerHTML = `<div class="wrap"><div class="rankbox" style="padding-top:20px"><p>${T('score')}</p><h2 style="font-size:52px">${e.ok} ${T('of')} 8</h2><div class="dots">${e.res.map(r => `<i class="${r ? 'y' : 'n'}"></i>`).join('')}</div></div>${win ? diploma(c) : `<p style="margin:10px 0 16px">${T('almost')}</p>`}${win && nx ? `<button class="big" id="nt">${T('nextt')}</button>` : ''}<button class="${win ? 'ghost' : 'big'}" id="ag2" style="width:100%;margin-top:10px">${T('again')}</button><button class="ghost" id="b2" style="width:100%;margin-top:10px">${T('back')}</button></div>`;
    if ($('nt')) $('nt').onclick = () => go({ t: nx.id }); $('ag2').onclick = () => exam(c); $('b2').onclick = () => go({ t: c.id });
  }
  function render() { cancelAnimationFrame(raf); if (!page) return home(); const c = tr(page.t); if (page.ex) return ask(c, page.ex); if (page.l !== undefined) return lesson(c, page.l); training(c); }
  let W = 0; new ResizeObserver(() => { const w = root.clientWidth; if (W && w && w !== W && page && page.l !== undefined) render(); W = w; }).observe(root);
  return { render, go, home: () => go(null) };
})();
