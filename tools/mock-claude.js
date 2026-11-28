// Local stand-in for the Claude artifact runtime, used only by dist/hub-preview.
// It fakes claude.use('db' | 'user' | 'downloads') with browser localStorage so the hub
// version of the site can be tried on a laptop. 'sample' (Claude answers) returns null,
// so Claude features show their "Copy prompt" fallback. Never ship this in the real hub page.
(function () {
  var KEY = '__qd_mock_db';
  var seed = window.QD_PREVIEW_SEED || [];
  var store = null;
  try { store = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!store) { store = { profiles: {}, ev: {}, state: {}, coach: {} }; seed.forEach(function (p) { store.profiles[p.id] = p; }); }
  var persist = function () { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
  var listeners = {};
  var clone = function (x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); };
  var docSnap = function (id, data) { return { id: id, exists: data !== undefined, metadata: { fromCache: false, hasPendingWrites: false }, data: function () { return clone(data); } }; };
  var snap = function (changes) { return { size: changes.length, empty: !changes.length, metadata: { fromCache: false, hasPendingWrites: false }, docChanges: function () { return changes; }, docs: changes.map(function (c) { return c.doc; }) }; };
  var emit = function (col, changes) { (listeners[col] || []).forEach(function (f) { f(snap(changes)); }); };
  var db = {
    collection: function (col) {
      store[col] = store[col] || {};
      return {
        onSnapshot: function (next) {
          (listeners[col] = listeners[col] || []).push(next);
          setTimeout(function () { next(snap(Object.keys(store[col]).map(function (id) { return { type: 'added', doc: docSnap(id, store[col][id]) }; }))); }, 60);
          return function () { listeners[col] = listeners[col].filter(function (f) { return f !== next; }); };
        },
        doc: function (id) {
          return {
            set: function (data) { var had = id in store[col]; store[col][id] = clone(data); persist(); setTimeout(function () { emit(col, [{ type: had ? 'modified' : 'added', doc: docSnap(id, store[col][id]) }]); }, 20); return Promise.resolve(); },
            delete: function () { delete store[col][id]; persist(); setTimeout(function () { emit(col, [{ type: 'removed', doc: docSnap(id) }]); }, 20); return Promise.resolve(); },
          };
        },
      };
    },
  };
  var user = { id: function () { return Promise.resolve('preview-user'); } };
  var downloads = { save: function (o) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([o.data])); a.download = o.filename; a.click(); return Promise.resolve(); } };
  window.claude = { use: function (name) { return new Promise(function (r) { setTimeout(function () { r(name === 'db' ? db : name === 'user' ? user : name === 'downloads' ? downloads : null); }, 30); }); } };
  window.__resetPreview = function () { localStorage.removeItem(KEY); location.reload(); };
})();
