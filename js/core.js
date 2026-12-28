// Shared state, saving, language, time and small helpers.
const A = Astronomy, RAD = Math.PI / 180, $ = id => document.getElementById(id);
const KEY = 'night-sky-explorer-v1', SOLO = window.top === window.self; // SOLO: opened as its own page, where GPS and motion are allowed
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const defaults = () => ({ lang: 0, city: 0, xp: 0, badges: [], worlds: [], spots: 0, log: [], age: 10, gps: null, art: false, best: {}, seen: {}, deep: [], paid: [], camp: { l: {}, x: {}, o: {} } });
let savedState; // the stored text this tab last read or wrote; undefined when storage could not be read
const S = Object.assign(defaults(), load());
let cleanState = JSON.stringify(S); // S as it was at that moment, to tell whether this tab holds unsaved changes
function load() {
  try { savedState = localStorage.getItem(KEY); } catch { return {}; }
  try { return JSON.parse(savedState) || {}; } catch {
    // Unreadable progress must not block saving for ever: set it aside and start again.
    try { localStorage.setItem(KEY + '-broken', savedState); } catch { }
    return {};
  }
}
// Put S back to a JSON snapshot, keeping the same object
function restore(json) {
  const data = Object.assign(defaults(), JSON.parse(json));
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, data);
}
// Take over progress saved by another tab, unless this tab has unsaved changes. True when S changed.
function sync() {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === null || stored === savedState || JSON.stringify(S) !== cleanState) return false;
    restore(stored); savedState = stored; cleanState = JSON.stringify(S);
    return true;
  } catch { return false; }
}
function notify(message) { $('noticet').textContent = message; $('notice').hidden = false; }
const warned = new Set();
const warnOnce = (message, kind) => { if (!warned.has(kind)) { warned.add(kind); notify(message); } };
// Never replace another tab's newer logbook with a stale snapshot. On failure, report(message, kind) tells the user.
function save(report = warnOnce) {
  paintRank();
  try {
    const stored = localStorage.getItem(KEY);
    if (stored !== null && stored !== savedState) {
      report(T(['Another tab changed your progress. Copy your notes and reload.', 'Progression modifiée dans un autre onglet. Copie tes notes et recharge la page.']), 'conflict');
      return false;
    }
    const data = JSON.stringify(S);
    localStorage.setItem(KEY, data);
    savedState = cleanState = data;
    return true;
  } catch {
    report(T(['Save failed. Copy your notes and check browser storage.', 'Enregistrement impossible. Copie tes notes et vérifie le stockage du navigateur.']), 'storage');
    return false;
  }
}
const T = p => Array.isArray(p) ? p[S.lang] : UI[p][S.lang];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const nf = (n, d = 0) => n.toLocaleString(S.lang ? 'fr-FR' : 'en-GB', { maximumFractionDigits: d });

// ---- place and time
const place = () => S.gps ? { name: T('here'), lat: S.gps[0], lon: S.gps[1], tz: undefined } : (([n, a, o, z]) => ({ name: n, lat: a, lon: o, tz: z }))(CITIES[S.city] || CITIES[0]);
const observer = () => { const p = place(); return new A.Observer(p.lat, p.lon, 200); };
const fmt = (d, o) => new Intl.DateTimeFormat(S.lang ? 'fr-FR' : 'en-GB', { timeZone: place().tz, ...o }).format(d);
const hm = d => fmt(d, { hour: '2-digit', minute: '2-digit' });
// Noon (local to the place) that starts the night containing or following d
function noonBefore(d) {
  const h = +new Intl.DateTimeFormat('en-GB', { timeZone: place().tz, hour: '2-digit', hourCycle: 'h23' }).format(d), m = +new Intl.DateTimeFormat('en-GB', { timeZone: place().tz, minute: '2-digit' }).format(d);
  return new Date(Math.floor(d / 6e4) * 6e4 - (((h - 12 + 24) % 24) * 60 + m) * 6e4);
}
const altaz = (body, date, obs = observer()) => { const t = A.MakeTime(date), e = A.Equator(body, t, obs, true, true); return A.Horizon(t, obs, e.ra, e.dec, 'normal'); };
const sunAlt = date => altaz('Sun', date).altitude;
// Dark hours of the night that starts at this noon, sampled every 10 minutes
function darkness(noon, limit = -8) { const o = []; for (let m = 0; m <= 1440; m += 10) { const d = new Date(+noon + m * 6e4); if (sunAlt(d) < limit) o.push(d); } return o; }
function planningNoon(now) {
  const noon = noonBefore(now);
  if (now - noon < 12 * 36e5 || darkness(noon, -4).some(d => d >= now)) return noon;
  return noonBefore(new Date(+noon + 30 * 36e5));
}
function tonightDate() { const n = noonBefore(new Date()), k = darkness(n, -12), now = new Date(); if (!k.length) return new Date(+n + 12 * 36e5); return now > k[0] && now < k[k.length - 1] ? now : (now >= k[k.length - 1] ? (darkness(new Date(+n + 864e5), -12)[0] || now) : k[0]); }
const dirName = az => T(DIRS[Math.round(az / 45) % 8]);
const wname = id => T(WORLDS.find(w => w.id === id).n);
const starName = n => S.lang && STARFR[n] || n;

// ---- J2000 vectors
const vec = (ra, dec) => { const c = Math.cos(dec * RAD); return [c * Math.cos(ra * RAD), c * Math.sin(ra * RAD), Math.sin(dec * RAD)]; };
function horMatrix(date) { const r = A.Rotation_EQJ_HOR(A.MakeTime(date), observer()).rot; return r; }
// returns [east, north, up]
const toENU = (r, v) => [-(r[0][1] * v[0] + r[1][1] * v[1] + r[2][1] * v[2]), r[0][0] * v[0] + r[1][0] * v[1] + r[2][0] * v[2], r[0][2] * v[0] + r[1][2] * v[1] + r[2][2] * v[2]];
const enuAltAz = v => ({ altitude: Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD, azimuth: (Math.atan2(v[0], v[1]) / RAD + 360) % 360 });

// ---- canvas, dialog
function fit(c) { const d = Math.min(window.devicePixelRatio || 1, 2.5), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h]; }
function sheet(html) { const d = $('sheet'); d.innerHTML = html; if (!d.open) d.showModal(); return d; }
$('sheet').addEventListener('click', e => { if (e.target === $('sheet') || e.target.closest('[data-close]')) $('sheet').close(); });

// ---- points
const rankOf = xp => { let i = 0; while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++; return i; };
function paintRank() { $('rank').textContent = `${nf(S.xp)} ${T('points')}`; }
function gain(n) { S.xp += n; save(); }
function badge(id) { if (S.badges.includes(id)) return false; S.badges.push(id); save(); return true; }
