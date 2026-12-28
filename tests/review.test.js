const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

function session(localStorage) {
  const element = { addEventListener() {} };
  const context = vm.createContext({
    localStorage, Astronomy: {}, window: {}, matchMedia: () => ({ matches: false }),
    document: { getElementById: () => element },     CITIES: [['London', 51, 0, 'Europe/London']], UI: { points: ['points'] }
  });
  vm.runInContext(fs.readFileSync('js/core.js', 'utf8'), context);
  return code => vm.runInContext(code, context);
}

test('a stale tab cannot erase a newer observation', () => {
  const storage = new Map();
  const store = { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) };
  const first = session(store), second = session(store);
  first("S.log.push({id: 'M31'}); save()");
  assert.equal(second('save()'), false);
  assert.equal(session(store)('S.log[0].id'), 'M31');
});

test('an idle tab takes over newer progress and can then save', () => {
  const storage = new Map();
  const store = { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) };
  const first = session(store), second = session(store);
  first('S.lang = 1; save()');
  assert.equal(second('sync()'), true);
  second('gain(10)');
  assert.deepEqual(JSON.parse(session(store)('JSON.stringify([S.lang, S.xp])')), [1, 10]);
});

test('every saved field has a default, so start-up never looks like an unsaved change', () => {
  const known = JSON.parse(session({ getItem: () => null })('JSON.stringify(Object.keys(defaults()))'));
  for (const file of fs.readdirSync('js')) {
    for (const [, field] of fs.readFileSync('js/' + file, 'utf8').matchAll(/\bS\.([a-z]+)\b/g)) assert.ok(known.includes(field), file + ': S.' + field);
  }
});

test('a tab with unsaved changes keeps them', () => {
  const storage = new Map();
  const store = { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) };
  const first = session(store), second = session(store);
  first('gain(5)');
  second('gain(10)');
  assert.equal(second('sync()'), false);
  assert.equal(second('S.xp'), 10);
  assert.equal(session(store)('S.xp'), 5);
});

test('unreadable progress is set aside and saving still works', () => {
  const storage = new Map([['night-sky-explorer-v1', '{bad']]);
  const store = { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) };
  assert.equal(session(store)('save()'), true);
  assert.equal(storage.get('night-sky-explorer-v1-broken'), '{bad');
});

test('blocked storage warns once, but explicit saves always report', () => {
  const run = session({ getItem() { throw Error('blocked'); } });
  run('let notices = 0; notify = () => notices++; gain(1); gain(1); save()');
  assert.equal(run('notices'), 1);
  assert.equal(run('let told = 0; save(() => told++); save(() => told++); told'), 2);
});

test('quota errors reach the observation form', () => {
  const run = session({ getItem: () => null, setItem() { throw Error('quota'); } });
  assert.equal(run('save()'), false);
});

test('morning planning advances after dawn but keeps active nights', () => {
  const run = session({ getItem: () => null });
  run('darkness = noon => [8, 17].map(h => new Date(+noon + h * 36e5))');
  assert.equal(run("planningNoon(new Date('2026-01-10T09:00Z')).toISOString()"), '2026-01-10T12:00:00.000Z');
  assert.equal(run("planningNoon(new Date('2026-01-10T03:00Z')).toISOString()"), '2026-01-09T12:00:00.000Z');
});

test('offline fallback uses only the active release and cleans up owned caches', async () => {
  const handlers = {};
  const removed = [];
  const kept = new Map();
  const current = {
    put: async (file, photo) => kept.set(file, photo),
    addAll(files) { for (const file of files) assert.ok(fs.existsSync(file.split('?')[0]), file); },
    add: async () => { throw Error('missing photo'); },
    match: async request => request.url || kept.get(request)
  };
  const previous = { match: async file => file === 'photos/moon.webp' ? 'old moon' : undefined };
  const context = {
    self: {
      registration: { scope: 'https://example.org/' },
      addEventListener(name, fn) { handlers[name] = fn; },
      clients: { claim() {} }, skipWaiting() {}
    },
    caches: {
      open: async key => key === 'night-sky-v13' ? current : previous,
      keys: async () => ['night-sky-v12', 'night-sky-v13', 'other'],
      delete: async key => removed.push(key)
    },
    fetch: async () => { throw Error('offline'); }
  };
  vm.runInNewContext(fs.readFileSync('sw.js', 'utf8'), context);
  let pending;
  const event = { waitUntil(p) { pending = p; } };
  handlers.install(event);
  await pending;
  handlers.activate(event);
  await pending;
  assert.deepEqual(removed, ['night-sky-v12']);
  assert.deepEqual([...kept], [['photos/moon.webp', 'old moon']]);
  const request = { method: 'GET', url: 'https://example.org/index.html' };
  handlers.fetch({ request, respondWith(p) { pending = p; } });
  assert.equal(await pending, request.url);
});
