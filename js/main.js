// Tabs, language switch and start-up.
let view = 'sky';
function show(v) {
  view = v; ['sky', 'worlds', 'quiz', 'missions', 'camp'].forEach(k => { $('v-' + k).hidden = k !== v; });
  document.querySelectorAll('nav button').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (v === 'sky') Sky.draw(); if (v === 'worlds') Worlds.render(); if (v === 'quiz') Quiz.render(); if (v === 'missions') Missions.render(); if (v === 'camp') Camp.render();
}
function setLang(l) {
  S.lang = l; save(); document.documentElement.lang = l ? 'fr' : 'en'; document.title = T('title');
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = T(e.dataset.t));
  $('lang-en').setAttribute('aria-pressed', !l); $('lang-fr').setAttribute('aria-pressed', !!l);
  $('dprev').setAttribute('aria-label', T('prev')); $('dnext').setAttribute('aria-label', T('next'));
  Sky.relabel(); if (view !== 'sky') { const r = $('v-' + view), y = r.scrollTop; show(view); r.scrollTop = y; }
}
document.querySelectorAll('nav button').forEach(b => b.onclick = () => { if (b.dataset.v !== view) { show(b.dataset.v); $('v-' + view).scrollTop = 0; } });
$('lang-en').onclick = () => setLang(0); $('lang-fr').onclick = () => setLang(1); $('rank').onclick = () => show('quiz');
show('sky'); setLang(S.lang);
fetch('data/sky.json?v=4').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { Sky.setData(d); Worlds.setEarth(d.earth); $('load').hidden = true; Sky.open(); if (view === 'quiz') Quiz.render(); }).catch(e => { console.error(e); $('load').dataset.t = 'loadfail'; $('load').textContent = T('loadfail'); });
if (document.fonts) document.fonts.ready.then(() => Sky.draw());
if (SOLO && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
