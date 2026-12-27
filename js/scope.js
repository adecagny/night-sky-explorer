// What a 114/500 telescope shows with its own eyepieces (25 mm, 9 mm and a 2x Barlow), drawn to scale.
const Scope = (() => {
  const EYE = [[25, 1], [25, 2], [9, 1], [9, 2]], APPARENT = 50; // apparent field in degrees: a typical value, the maker does not give it
  const LIST = ['Moon', 'Jupiter', 'Saturn', 'Mars', 'Venus', 'M42', 'M45', 'M31', 'M44', 'Double Cluster', 'Castor', 'Mizar', 'Albireo', 'M13', 'M57'];
  const GROUND = ['M45', 'M44', 'Double Cluster', 'Mizar', 'Castor', 'Albireo']; // photos taken from Earth, or none
  const BEST = { Moon: 0, Jupiter: 3, Saturn: 3, Mars: 3, Venus: 2, M42: 1, M45: 0, M31: 0, M44: 0, 'Double Cluster': 0, Castor: 3, Mizar: 2, Albireo: 1, M13: 2, M57: 2 };
  const KM = { Moon: 1737.4, Jupiter: 71492, Saturn: 60268, Mars: 3396, Venus: 6052 };
  const TIP = {
    Moon: ['The whole Moon fits with the 25 mm eyepiece. Then use more power and travel along the shadow line.', "Toute la Lune tient avec l'oculaire de 25 mm. Ensuite, grossis et promène-toi le long de la limite de l'ombre."],
    Jupiter: ['Jupiter looks small, even at 111×! Look for two darker bands and up to four moons.', 'Jupiter paraît petite, même à 111× ! Cherche deux bandes plus sombres et jusqu’à quatre lunes.'],
    Saturn: ['Tiny, but magical. Wait for calm air: the rings become sharp for a second or two.', 'Minuscule, mais magique. Attends que l’air soit calme : les anneaux deviennent nets une seconde ou deux.'],
    Mars: ['Mars is a small orange disc. It is best close to opposition.', "Mars est un petit disque orange. Le meilleur moment est autour de l'opposition."],
    Venus: ['Very bright and white, with a phase like the Moon. You cannot see its surface.', 'Très brillante et blanche, avec une phase comme la Lune. On ne voit pas sa surface.'],
    M42: ['A grey-green cloud, not a colourful one. Our eyes do not see colours when light is weak.', "Un nuage gris-vert, sans couleurs vives. Nos yeux ne voient pas les couleurs quand la lumière est faible."],
    M45: ['Use the 25 mm eyepiece. With more power, the group no longer fits.', "Utilise l'oculaire de 25 mm. En grossissant plus, le groupe ne tient plus dans l'image."],
    M31: ['A soft glow with a brighter middle. You need a very dark sky.', "Une lueur douce, plus claire au milieu. Il faut un ciel très noir."],
    M44: ['Dozens of stars at once. Low power is best.', "Des dizaines d'étoiles à la fois. Un faible grossissement est idéal."],
    'Double Cluster': ['Both groups fit together in the 25 mm eyepiece.', "Les deux groupes tiennent ensemble dans l'oculaire de 25 mm."],
    Castor: ['Two white stars, almost touching. Use 111× on a calm night.', "Deux étoiles blanches, presque collées. Utilise 111× par une nuit calme."],
    Mizar: ['Mizar splits into two stars. Alcor is farther away in the same view.', 'Mizar se dédouble. Alcor est plus loin dans la même image.'],
    Albireo: ['One gold star, one blue star. Easy, even at low power.', 'Une étoile dorée, une étoile bleue. Facile, même à faible grossissement.'],
    M13: ['A fuzzy ball. At 56× and more, its edges start to look grainy.', "Une boule floue. À partir de 56×, ses bords paraissent granuleux."],
    M57: ['A very small grey ring, like a smoke ring. Look slightly to one side of it to see it better.', "Un tout petit anneau gris, comme un rond de fumée. Regarde un peu à côté pour mieux le voir."]
  };
  let cur = 'Moon', eye = 0, loupe = false, flip = true; const moonImg = new Image(); moonImg.src = 'photos/moon.webp';
  const mag = i => 500 / EYE[i][0] * EYE[i][1], field = i => APPARENT / mag(i), miss = id => MISSIONS.find(m => m.id === id);
  const isBody = id => id in KM, dotp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function moonsOf(t, e) { const J = A.JupiterMoons(t.AddDays(-e.dist / 173.1446)); return ['io', 'europa', 'ganymede', 'callisto'].map(k => [J[k].x / e.dist, J[k].y / e.dist, J[k].z / e.dist]); }
  function draw(c, id, i, when, o = {}) {
    const [g, w, h] = fit(c), S0 = Math.min(w, h), R = S0 / 2 - 3, t = A.MakeTime(when), z = o.loupe ? 4 : 1, pd = 2 * R / field(i) * z, sec = pd / 3600; // pixels per degree and per arcsecond
    g.clearRect(0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.beginPath(); g.arc(0, 0, R, 0, 7); g.clip(); g.fillStyle = '#02090c'; g.fillRect(-w, -h, 2 * w, 2 * h); if (o.flip) g.rotate(Math.PI);
    let v, e = null; if (isBody(id)) { e = A.Equator(id, t, observer(), false, true); v = [e.vec.x, e.vec.y, e.vec.z].map(x => x / e.dist); } else v = vec(...miss(id).r);
    const ra = Math.atan2(v[1], v[0]), E = [-Math.sin(ra), Math.cos(ra), 0], N = [v[1] * E[2] - v[2] * E[1], v[2] * E[0] - v[0] * E[2], v[0] * E[1] - v[1] * E[0]];
    const at = q => { const d = dotp(q, v); return d < .9 ? null : [-dotp(q, E) / d / RAD * pd, -dotp(q, N) / d / RAD * pd]; }; // east left, north up
    const star = (x, y, r, col, a = 1) => { g.globalAlpha = a * .25; g.fillStyle = col; g.beginPath(); g.arc(x, y, r * 2.2, 0, 7); g.fill(); g.globalAlpha = a; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1; };
    let s = id.length * 7919 + id.charCodeAt(id.length - 1); const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const glow = (x, y, rx, ry, rot, col, a) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(.35, `rgba(${col},${a * .42})`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore(); };
    // real catalogue stars, then faint ones added by hand
    if (Sky.data) for (const q of Sky.data.stars) { if (dotp(q.v, v) < .998) continue; const p = at(q.v); if (p && Math.hypot(...p) < R * 1.1 && !(isBody(id)) && !(['Castor', 'Mizar', 'Albireo'].includes(id) && Math.hypot(...p) < 60 * sec)) star(p[0], p[1], Math.max(1.3, 4.6 - q[2] * .5), q.col); }
    if (id !== 'Moon') { const n = isBody(id) ? 7 : 26; for (let k = 0; k < n; k++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 1.25 * pd; star(r * Math.cos(a), r * Math.sin(a), .8, '#dfeef0', .3 + rnd() * .4); } }
    if (e) {
      const r = Math.atan(KM[id] / 149597870.7 / e.dist) / RAD * pd, ax = A.RotationAxis(id === 'Moon' ? 'Moon' : id, t).north, pa = Math.atan2(ax.x * E[0] + ax.y * E[1] + ax.z * E[2], ax.x * N[0] + ax.y * N[1] + ax.z * N[2]); // tilt of its north pole
      const sv = A.GeoVector('Sun', t, true), sl = Math.hypot(sv.x, sv.y, sv.z), sd = [sv.x - e.vec.x, sv.y - e.vec.y, sv.z - e.vec.z], ang = Math.atan2(-dotp(sd, N), -dotp(sd, E)), f = A.Illumination(id, t).phase_fraction;
      const dark = a => { g.save(); g.rotate(ang); g.fillStyle = a; g.beginPath(); g.arc(0, 0, r + .7, Math.PI / 2, Math.PI * 1.5); const k = r * (2 * f - 1); g.ellipse(0, 0, Math.abs(k) + .01, r + .7, 0, -Math.PI / 2, Math.PI / 2, k > 0); g.fill(); g.restore(); };
      if (id === 'Moon' && r > R * .9) { const k = r * (2 * f - 1) * .93; g.translate(Math.cos(ang) * k, Math.sin(ang) * k); } // high power: look at the shadow line
      if (id === 'Jupiter') for (const m of moonsOf(t, e)) { const x = -dotp(m, E) / RAD * pd, y = -dotp(m, N) / RAD * pd, d = dotp(m, v); if (!(d > 0 && Math.hypot(x, y) < r)) star(x, y, o.loupe ? 2.4 : 1.7, '#fff6e2'); }
      g.save(); g.rotate(-pa);
      if (id === 'Moon') { if (moonImg.complete && moonImg.naturalWidth) { g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); g.drawImage(moonImg, -r * 1.004, -r * 1.004, r * 2.008, r * 2.008); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(70,68,60,.75)'; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); } else { g.fillStyle = '#d8d6cd'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); } }
      else if (id === 'Venus') { g.fillStyle = '#fffdf2'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); }
      else {
        const tilt = id === 'Saturn' ? A.Illumination('Saturn', t).ring_tilt : 0, b = Math.abs(Math.sin(tilt * RAD)), col = { Jupiter: ['#efe0c4', '#b98a66'], Saturn: ['#ecdcae', '#d2ba84'], Mars: ['#e08a5c', '#a85d40'] }[id];
        const ring = front => { if (id !== 'Saturn') return; g.save(); g.beginPath(); g.rect(-r * 3, (front === (tilt > 0)) ? 0 : -r * 3, r * 6, r * 3); g.clip(); g.strokeStyle = '#d9c592'; for (const [a, wd] of [[1.74, .4], [2.14, .24]]) { g.save(); g.scale(1, Math.max(b, .02)); g.lineWidth = r * wd; g.beginPath(); g.arc(0, 0, r * a, 0, 7); g.stroke(); g.restore(); } g.restore(); };
        ring(false); g.save(); g.scale(1, id === 'Mars' ? 1 : .93); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = col[0]; g.fill(); g.clip(); g.fillStyle = col[1]; if (id === 'Mars') { g.globalAlpha = .5; g.beginPath(); g.ellipse(-r * .1, r * .2, r * .7, r * .22, .3, 0, 7); g.fill(); g.globalAlpha = .9; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, -r, r * .3, r * .13, 0, 0, 7); g.fill(); } else { g.globalAlpha = id === 'Jupiter' ? .75 : .45; g.fillRect(-r, -r * .32, 2 * r, r * .19); g.fillRect(-r, r * .14, 2 * r, r * .2); } g.restore(); g.globalAlpha = 1; ring(true);
      }
      g.restore(); if (id !== 'Jupiter' && id !== 'Saturn') dark(id === 'Moon' ? 'rgba(4,14,18,.985)' : '#02090c');
    } else {
      const K = '190,214,206';
      if (id === 'M42') { glow(0, 0, .42 * pd, .3 * pd, .5, K, .6); glow(-.12 * pd, .1 * pd, .4 * pd, .14 * pd, 2.3, K, .34); glow(.14 * pd, .06 * pd, .42 * pd, .13 * pd, .5, K, .34); glow(0, -.13 * pd, .07 * pd, .07 * pd, 0, K, .4); [[-6, 4], [5, 6], [-1, -7], [8, -4]].forEach(p => star(p[0] * sec * 1.3, p[1] * sec * 1.3, 1.2, '#fff')); }
      if (id === 'M31') { glow(0, 0, 1.1 * pd, .26 * pd, .96, K, .3); glow(0, 0, .22 * pd, .12 * pd, .96, '232,226,206', .75); }
      if (id === 'M13') { glow(0, 0, .16 * pd, .16 * pd, 0, '226,228,214', .8); if (mag(i) > 50) for (let k = 0; k < 90; k++) { const a = rnd() * 6.283, r = (rnd() + rnd()) * .075 * pd; star(r * Math.cos(a), r * Math.sin(a), .55, '#fff', .55); } }
      if (id === 'M57') { g.strokeStyle = `rgba(${K},.8)`; g.lineWidth = Math.max(1, 20 * sec); g.save(); g.rotate(-.5); g.scale(1, .8); g.beginPath(); g.arc(0, 0, Math.max(1.5, 32 * sec), 0, 7); g.stroke(); g.restore(); }
      if (id === 'M44') for (let k = 0; k < 42; k++) { const a = rnd() * 6.283, r = Math.pow(rnd(), .7) * .62 * pd; star(r * Math.cos(a), r * Math.sin(a), (.6 + rnd() * 1.1) * R / 150, k % 9 ? '#eef5ff' : '#ffd9a0', .9); }
      if (id === 'M45') for (let k = 0; k < 34; k++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .75 * pd; star(r * Math.cos(a), r * Math.sin(a), .8 + rnd() * .8, '#d6e6ff', .8); }
      if (id === 'Double Cluster') for (let k = 0; k < 96; k++) { const a = rnd() * 6.283, r = Math.pow(rnd(), 1.4) * .24 * pd, x = (k % 2 ? 1 : -1) * .225 * pd; star(x + r * Math.cos(a), r * Math.sin(a), (.5 + rnd() * .8) * R / 150, k % 13 ? '#eef5ff' : '#ffb48a', .9); }
      const two = { Castor: [5.5, '#f2f7ff', '#f2f7ff', 2.6, 2.1, 2.1], Mizar: [14, '#fffaf0', '#fffaf0', 2.8, 2, 1.1], Albireo: [35, '#ffc864', '#8dbcff', 2.8, 1.9, 2.6] }[id];
      if (two) { const d = two[0] * sec / 2, a = two[5]; star(-d * Math.cos(a), -d * Math.sin(a), Math.min(two[3], Math.max(1.1, d * .8)), two[1]); star(d * Math.cos(a), d * Math.sin(a), Math.min(two[4], Math.max(.9, d * .6)), two[2]); }
    }
    g.restore(); g.strokeStyle = '#1f5562'; g.lineWidth = 3; g.beginPath(); g.arc(w / 2, h / 2, R, 0, 7); g.stroke();
  }
  function pick(id) { cur = id; eye = BEST[id]; loupe = false; }
  function render(root, head) {
    const p = PHOTOS[cur], n = m => T(miss(m).n), when = (() => { const l = Missions.plan().find(x => x.m.id === cur); return l && l.at ? l.at.d : new Date(); })();
    root.innerHTML = `<div class="wrap">${head}<p class="soft small">${T('scopenote')}</p><div id="spick">${LIST.map(m => `<button class="chip" data-m="${m}" aria-pressed="${m === cur}">${n(m)}</button>`).join('')}</div>
    <div class="view"><canvas id="scopec" role="img"></canvas></div>
    <div class="lv eyes">${EYE.map((e, i) => `<button data-eye="${i}" aria-pressed="${i === eye}"><b>${Math.round(mag(i))}×</b><span>${e[0]} mm${e[1] > 1 ? ' + Barlow' : ''}</span></button>`).join('')}</div>
    <p style="margin-top:12px">${esc(T(TIP[cur]))}</p><p class="soft small">${T('fieldis')} ${nf(field(eye), 1)}°. ${T('moonis')}</p>
    <div class="row orow" style="margin-top:12px"><button class="chip" id="sl" aria-pressed="${loupe}">${T('loupe')}</button><button class="chip" id="sf" aria-pressed="${flip}">${T('flipped')}</button></div>
    <p class="warn" style="margin-top:18px">${T('sunwarn')}</p><p class="soft small">${T('scopesmall')}</p>
    <h3>${T(GROUND.includes(cur) ? 'realphoto' : 'photo')}</h3>${p ? `<img class="photo" id="sphoto" src="photos/${p[0]}.webp" alt="${esc(T(p[1]))}"><p style="margin-top:8px">${esc(T(p[1]))}</p>` : `<p class="soft">${T('nopic')}</p>`}</div>`;
    if ($('scopec')) { $('scopec').setAttribute('aria-label', n(cur)); draw($('scopec'), cur, eye, when, { loupe, flip }); if (!moonImg.complete) moonImg.onload = () => { if ($('scopec')) draw($('scopec'), cur, eye, when, { loupe, flip }); }; }
    const again = () => { const y = root.scrollTop, x = $('spick').scrollLeft; render(root, head); Missions.wire(); root.scrollTop = y; $('spick').scrollLeft = x; };
    root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { pick(b.dataset.m); again(); }); root.querySelectorAll('[data-eye]').forEach(b => b.onclick = () => { eye = +b.dataset.eye; again(); });
    if ($('sl')) $('sl').onclick = () => { loupe = !loupe; again(); }; if ($('sf')) $('sf').onclick = () => { flip = !flip; again(); };
    const on = root.querySelector('[data-m][aria-pressed=true]'), sp = $('spick'); sp.scrollLeft = on.offsetLeft - sp.offsetLeft - sp.clientWidth / 2 + on.clientWidth / 2;
  }
  return { render, pick, draw, has: id => LIST.includes(id), mag, field };
})();
