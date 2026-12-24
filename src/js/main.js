/* Start: the sea, the lock or the remembered visit, then the page. Two places: the profile and #cv. */
(function () {
  var JJ = window.JJ = window.JJ || {};
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement, data = null, sea = null, homeY = 0, cvDone = false;
  var still = matchMedia('(prefers-reduced-motion:reduce)');

  JJ.MIST = { horizon: .6, sun: .34, sunX: .5, mist: 1, night: 0 };
  function morning() { return { horizon: horizon(), sun: .2, sunX: innerWidth < 760 ? .8 : .3, mist: .12, night: 0 }; }

  /* The drawn horizon goes on from the one in the photo. */
  function horizon() {
    var ph = document.querySelector('.h-photo'), st = $('stage');
    if (!ph) return .58;
    var a = ph.getBoundingClientRect(), b = st.getBoundingClientRect();
    return (a.top + a.height * JJ.PHOTO_HORIZON - b.top) / b.height;
  }

  function go(where) {
    if (where === 'cv') { if (location.hash !== '#cv') { homeY = scrollY; location.hash = 'cv'; } }
    else if (history.state && history.state.fromHome) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); show(); }
  }
  function show() {
    var cv = location.hash === '#cv';
    if (cv && !cvDone) { cvDone = true; JJ.cv($('cv'), data, { go: go }); }
    if (cv && !(history.state && history.state.fromHome) && show.ran) history.replaceState({ fromHome: 1 }, '');
    show.ran = true;
    var swap = function () {
      $('home').hidden = cv; $('cv').hidden = !cv;
      if (!cv && sea) { sea.resize(); sea.set(morning(), 0); }
      scrollTo(0, cv ? 0 : homeY);
    };
    if (document.startViewTransition && !still.matches && data && show.swapped) document.startViewTransition(swap); else swap();
    show.swapped = true;
  }

  function open(d, quiet) {
    data = d;
    JJ.profile({ hero: $('hero'), rest: $('rest') }, d, { go: go });
    root.dataset.open = quiet ? 'still' : 'rise';
    $('lock').inert = true;
    if (sea) sea.set(morning(), quiet ? 0 : 2200);
    setTimeout(function () { $('lock').remove(); }, quiet ? 0 : 1400);
    addEventListener('hashchange', show); addEventListener('popstate', show);
    show();
  }

  function start() {
    history.scrollRestoration = 'manual';
    if (JJ.sea) try { sea = JJ.sea.mount($('sea')); sea.set(JJ.MIST, 0); } catch (e) { sea = null; }
    var w = innerWidth, tick = 0;
    addEventListener('resize', function () {
      cancelAnimationFrame(tick);
      tick = requestAnimationFrame(function () { if (!sea) return; sea.resize(); if (data) sea.set(morning(), 0); w = innerWidth; });
    });
    if (sea && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { sea.pause(!e[0].isIntersecting); }).observe($('stage'));

    if (window.JJ_PREVIEW && location.hash !== '#lock') return JJ.vault.saved().then(function (d) { open(d, true); });
    var m = /^#k=(.+)$/.exec(location.hash);
    if (m) {
      history.replaceState(null, '', location.pathname + location.search);
      return JJ.vault.open(decodeURIComponent(m[1]), true).then(function (d) { open(d); if (JJ.lock.notify) JJ.lock.notify(d.site, 'Shared link'); }, ask);
    }
    JJ.vault.saved().then(function (d) { d ? open(d, true) : ask(); }, ask);
  }
  function ask() { root.dataset.open = 'no'; JJ.lock.show($('lock'), { sea: sea, onOpen: function (d) { open(d); } }); }
  start();
})();
