const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

function session(localStorage) {
  const context = vm.createContext({
    localStorage, Astronomy: {}, window: {}, matchMedia: () => ({ matches: false }),
    document: { getElementById: () => ({ addEventListener() {} }) }, alert() {},
    CITIES: [['London', 51, 0, 'Europe/London']], UI: { points: ['points'] }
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
  const current = {
    addAll(files) { for (const file of files) assert.ok(fs.existsSync(file.split('?')[0]), file); },
    add: async () => { throw Error('missing photo'); },
    match: request => request.url
  };
  const context = {
    self: {
      registration: { scope: 'https://example.org/' },
      addEventListener(name, fn) { handlers[name] = fn; },
      clients: { claim() {} }, skipWaiting() {}
    },
    caches: {
      open: async () => current,
      keys: async () => ['night-sky-v11', 'night-sky-v12', 'other'],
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
  assert.deepEqual(removed, ['night-sky-v11']);
  const request = { method: 'GET', url: 'https://example.org/index.html' };
  handlers.fetch({ request, respondWith(p) { pending = p; } });
  assert.equal(await pending, request.url);
});
