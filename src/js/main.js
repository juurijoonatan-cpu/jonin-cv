/* Start: the sea, the lock or the remembered visit, then the page. Two places: the profile and #cv. */
(function () {
  var JJ = window.JJ = window.JJ || {};
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement, data = null, sea = null, day = null, opener = null, homeY = 0, cvDone = false;
  var still = matchMedia('(prefers-reduced-motion:reduce)');

  JJ.MIST = { horizon: .6, sun: .34, sunX: .5, mist: 1, night: 0 };

  /* The drawn horizon goes on from the one in the photo. */
  function horizon() {
    var ph = document.querySelector('.h-photo'), st = $('stage');
    if (!ph) return .58;
    var a = ph.getBoundingClientRect(), b = st.getBoundingClientRect();
    return (a.top + a.height * JJ.PHOTO_HORIZON - b.top) / b.height;
  }

  function go(where) {
    if (where === 'cv') { location.hash = 'cv'; }
    else if (history.state && history.state.fromHome) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); show(); }
  }
  function show() {
    var cv = location.hash === '#cv';
    if (cv === show.at) return; show.at = cv; if (cv && show.ran) { homeY = scrollY; opener = document.activeElement; }      /* hashchange and popstate both call */
    if (cv && !cvDone) { cvDone = true; JJ.cv($('cv'), data, { go: go }); }
    if (cv && !(history.state && history.state.fromHome) && show.ran) history.replaceState({ fromHome: 1 }, '');
    show.ran = true;
    var swap = function () {
      var d = document.querySelector('dialog[open]'); if (d) d.close(); $('home').hidden = cv; $('cv').hidden = !cv;
      if (day) day.pause(cv);
      if (!cv && sea) sea.resize();
      if (!cv && day) day.place();
      scrollTo(0, cv ? 0 : homeY); document.title = data.site.name + (cv ? ', CV' : '');
      setTimeout(function () { var t = cv ? $('cv').querySelector('h1') : opener; if (t && t !== document.body) t.focus({ preventScroll: true }); });
    };
    if (document.startViewTransition && !still.matches && data && show.swapped) document.startViewTransition(swap).ready.catch(function () {}); else swap();
    show.swapped = true;
  }

  /* Behind the lock the page is made before anything starts to move, so the way in has no hitch. */
  function make(d) { if (!data) { data = d; JJ.profile({ hero: $('hero'), rest: $('rest') }, d, { go: go }); } }
  function open(d, quiet) {
    if (/^#k=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    make(d);
    root.dataset.open = quiet ? 'still' : 'rise';
    $('lock').inert = true;
    day = JJ.day({ hero: $('hero'), sea: sea, horizon: horizon });
    setTimeout(function () { $('lock').remove(); }, quiet ? 0 : 1400);
    addEventListener('hashchange', show); addEventListener('popstate', show);
    show(); day.open(quiet ? 2200 : 3600);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { day.place(); });
  }

  function start() {
    addEventListener('hashchange', function () { if (/^#k=./.test(location.hash)) location.reload(); });
    history.scrollRestoration = 'manual';
    if (JJ.sea) try { sea = JJ.sea.mount($('sea')); sea.set(JJ.MIST, 0); } catch (e) { sea = null; }
    var tick = 0, stage = $('stage'), sw = 0, sh = 0;
    addEventListener('resize', function () {
      cancelAnimationFrame(tick);
      tick = requestAnimationFrame(function () { /* a phone's bar folds away while the page moves: the stage has not changed, so nothing to do */
        var a = stage.clientWidth, b = stage.clientHeight; if (a === sw && b === sh) return; if (a) { sw = a; sh = b; }
        if (sea) sea.resize(); if (day) day.place(); });
    });
    if (sea && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { sea.pause(!e[0].isIntersecting); if (day && location.hash !== '#cv') day.pause(!e[0].isIntersecting); }).observe($('stage'));

    if (window.JJ_PREVIEW && location.hash !== '#lock') return JJ.vault.saved().then(function (d) { open(d, true); });
    var m = /^#k=(.+)$/.exec(location.hash) || /[?&]k=([^&]+)/.exec(location.search), key = '';
    if (m) try { key = decodeURIComponent(m[1]); } catch (e) { key = m[1]; }
    if (m) {
      var clean = function () { history.replaceState(history.state, '', location.pathname + (location.hash === '#cv' ? '#cv' : '')); };
      return JJ.vault.open(key, true).then(function (d) { open(d); d.kept.then(function (kept) { if (kept) clean(); });      /* a browser that keeps nothing needs the key again on a reload */
        if (JJ.lock.notify) JJ.lock.notify(d.site, 'Shared link'); }, function (e) { if (e.message === 'code') clean(); ask(); });
    }
    JJ.vault.saved().then(function (d) { d ? open(d, true) : ask(); }, ask);
  }
  function ask() { root.dataset.open = 'no'; JJ.lock.show($('lock'), { sea: sea, onReady: make, onOpen: function (d) { open(d); } }); }
  start();
})();
