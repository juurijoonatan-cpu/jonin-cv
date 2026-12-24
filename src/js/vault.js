/* Opens the locked content (v/, made by tools/vault.mjs) in the browser.
   JJ.vault.open(code, remember) -> {site, cv, url(name)}, rejects Error('code') on a wrong code, Error('net') when v/ does not load
   JJ.vault.saved() -> the same for a device that has opened it before, or null
   JJ.vault.forget(), JJ.vault.warm() (fetch ahead, so that signing in only waits for the key)
   A remembered device keeps the derived key, which can not be exported, never the code. */
(function () {
  var JJ = window.JJ = window.JJ || {};
  var DAYS = 90, enc = new TextEncoder(), urls = {}, loading = null;

  // Web Crypto works on https only. The part after # is not sent, so a share link survives this.
  if (!window.isSecureContext && location.protocol === 'http:') location.replace('https:' + location.href.slice(5));

  // Same as norm() in tools/vault.mjs: "ABCD efgh–jkmn " is abcdefghjkmn
  function norm(s) { return String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''); }
  function bytes(b64) { return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }); }

  function get(name) {
    if (window.JJ_V) return window.JJ_V[name] ? Promise.resolve(bytes(window.JJ_V[name]).buffer) : Promise.reject(new Error('net'));
    return fetch('v/' + name, { cache: 'no-cache', credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw 0;
      return r.arrayBuffer();
    }).catch(function () { throw new Error('net'); });
  }
  function load() {
    if (!loading) {
      loading = get('key.json').then(function (b) {
        var k = JSON.parse(new TextDecoder().decode(b));
        return get(k.index).then(function (index) { return { k: k, index: index }; });
      });
      loading.catch(function () { loading = null; });
    }
    return loading;
  }

  // The texts may name a file with or without its ending: joni-sailing is joni-sailing.webp
  function pick(files, name) {
    var k = Object.keys(files).filter(function (f) { return f === name || f.replace(/\.\w+$/, '') === name; })[0];
    return k && files[k];
  }

  function decrypt(key, k, name, buf) {
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(buf, 0, 12), additionalData: enc.encode('jj:' + k.v + ':' + name) }, key, new Uint8Array(buf, 12));
  }
  function derive(code, k) {
    return crypto.subtle.importKey('raw', enc.encode(norm(code)), 'PBKDF2', false, ['deriveKey']).then(function (raw) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(k.salt), iterations: k.iter }, raw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    });
  }
  function data(key, v) {
    return decrypt(key, v.k, v.k.index, v.index).then(function (plain) {
      var d = JSON.parse(new TextDecoder().decode(plain));
      return {
        site: d.site, cv: d.cv,
        url: function (name) {
          var f = pick(d.files, name);
          if (!f) return Promise.reject(new Error('no file ' + name));
          if (!urls[name]) {
            urls[name] = get(f.f).then(function (b) { return decrypt(key, v.k, f.f, b); }).then(function (p) {
              return URL.createObjectURL(new Blob([p], { type: f.type }));
            });
            urls[name].catch(function () { delete urls[name]; }); // a lost connection may try again
          }
          return urls[name];
        }
      };
    });
  }

  /* One record in IndexedDB. A browser that refuses, or never answers, must not stop anybody. */
  function store(mode, work) {
    return new Promise(function (ok) {
      var t = setTimeout(function () { ok(null); }, 1500);
      function end(x) { clearTimeout(t); ok(x === undefined ? null : x); }
      try {
        var open = indexedDB.open('jj', 1);
        open.onupgradeneeded = function () { open.result.createObjectStore('k'); };
        open.onerror = open.onblocked = function () { end(null); };
        open.onsuccess = function () {
          try {
            var db = open.result, tx = db.transaction('k', mode), req = work(tx.objectStore('k'));
            tx.oncomplete = function () { db.close(); end(req.result); };
            tx.onerror = tx.onabort = function () { db.close(); end(null); };
          } catch (e) { end(null); }
        };
      } catch (e) { end(null); }
    });
  }
  function keep(key, k) { return store('readwrite', function (s) { return s.put({ key: key, salt: k.salt, at: Date.now() }, 'key'); }); }
  function forget() { return store('readwrite', function (s) { return s.delete('key'); }).then(function () {}); }

  function preview() {
    var p = window.JJ_PREVIEW;
    if (!p || location.hash === '#lock') return null;
    return { site: p.site, cv: p.cv, url: function (n) { var f = pick(p.files, n); return f ? Promise.resolve(f) : Promise.reject(new Error('no file ' + n)); } };
  }

  /* The key in the share link is another one than the code: it opens the content key that lies in key.json. */
  function byLink(key, k) {
    if (!k.link) return Promise.reject(new Error('code'));
    return decrypt(key, k, 'link', bytes(k.link).buffer).then(function (raw) { return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']); });
  }

  JJ.vault = {
    warm: function () { load().catch(function () {}); },
    open: function (code, remember) {
      return load().then(function (v) {
        return derive(code, v.k).then(function (key) {
          return data(key, v).catch(function () {
            return byLink(key, v.k).then(function (k2) { key = k2; return data(key, v); }).catch(function () { throw new Error('code'); });
          }).then(function (d) {
            if (remember) d.kept = keep(key, v.k);
            return d;
          });
        });
      }).catch(function (e) {
        // Somebody had the page open while a new code went live: look again next time.
        if (e.message === 'code') loading = null;
        throw e;
      });
    },
    saved: function () {
      var p = preview();
      if (p) return Promise.resolve(p);
      if (window.JJ_PREVIEW) return Promise.resolve(null);
      return store('readonly', function (s) { return s.get('key'); }).then(function (r) {
        if (!r) return null;
        return load().then(function (v) {
          if (r.salt !== v.k.salt || Date.now() - r.at > DAYS * 864e5) { forget(); return null; }
          return data(r.key, v).then(function (d) { keep(r.key, v.k); return d; });
        });
      }).catch(function () { return null; });
    },
    forget: forget
  };
})();
