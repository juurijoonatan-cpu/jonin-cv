/* The CV as a page. Every word comes from content/cv.json, in its order. Nothing is folded: it is two minutes of reading.
   JJ.cv(el, data, {go}) */
(function(){
  var JJ = window.JJ = window.JJ || {};
  var SVG = 'http://www.w3.org/2000/svg';
  var ICON = {
    back: 'M19 12H5M11 6l-6 6 6 6',
    down: 'M12 5v14M6 13l6 6 6-6',
    share: 'M12 15V4M8 7.5 12 3.5l4 4M8 11H6v9.5h12V11h-2',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'
  };

  /* h('p', 'class', text | node | [text, node …]). A word with a hyphen is never broken at the hyphen. */
  function text(n, t){
    t.split(/([^\s\/]*[^\s\/]-[^\s\/]+)/).forEach(function(part, i){
      if (!part) return;
      if (i % 2) { var s = document.createElement('span'); s.className = 'cv-word'; s.textContent = part; n.appendChild(s); }
      else n.appendChild(document.createTextNode(part));
    });
  }
  function h(tag, cls, kids){
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    [].concat(kids == null ? [] : kids).forEach(function(k){
      if (k == null) return;
      if (typeof k === 'object') n.appendChild(k); else text(n, k);
    });
    return n;
  }
  function icon(name){
    var s = document.createElementNS(SVG, 'svg'), p = document.createElementNS(SVG, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', ICON[name]); s.appendChild(p);
    return s;
  }
  /* Safari drops the list role from lists without markers, so it is said out loud. */
  function list(cls, items){ var n = h('ul', cls, items); n.setAttribute('role', 'list'); return n; }
  function spaced(parts, make){
    var out = [];
    parts.forEach(function(p, i){ if (i) out.push(' '); out.push(make(p, i)); });
    return out;
  }

  /* ---------- the document ---------- */

  function section(id, title, kids){
    var t = h('h2', '', title), s = h('section', 'cv-sec cv-' + id, [t, h('div', 'cv-main', kids)]);
    t.id = 'cv-' + id; s.setAttribute('aria-labelledby', t.id);
    return s;
  }

  function head(cv){
    var h1 = h('h1', '', [h('span', 'cv-name', cv.name), ' ', h('span', 'cv-title', spaced(cv.title, function(w){ return h('span', '', w); }))]);
    h1.tabIndex = -1;
    var pic = h('img', 'cv-face');
    pic.alt = cv.name; pic.width = 271; pic.height = 319; pic.decoding = 'async';
    return h('header', 'cv-head', [
      h1,
      h('div', 'cv-id', [
        pic,
        h('div', 'cv-under', cv.under.map(function(t){ return h('p', '', t); })),
        h('div', 'cv-avail', cv.availability.map(function(t){ return h('p', '', t); })),
        list('cv-contact', cv.contact.map(function(c){
          var v = h(c[2] ? 'a' : 'span', c[2] ? 'link' : '', c[1]);
          if (c[2]) v.href = c[2];
          if (/^https/.test(c[2])) { v.target = '_blank'; v.rel = 'noopener'; }
          /* A number, an address and a town say what they are. A bare path does not. */
          return h('li', '', [h('span', c[1].charAt(0) === '/' ? 'cv-soft' : 'unseen', c[0]), ' ', v]);
        }))
      ])
    ]);
  }

  /* What hangs from the years: a role, a school, a board seat, a tool. */
  function row(key, kids, tag){ return h(tag || 'li', 'cv-row', [h('p', 'cv-key', key), h('div', 'cv-text', kids)]); }

  /* Three jobs in one line break between the jobs, not inside one. */
  function jobs(t){
    var one = t.match(/[^.]+\.?/g).map(function(x){ return x.trim(); });
    return h('span', '', one.length > 1 ? spaced(one, function(x){ return h('span', 'cv-part', x); }) : t);
  }
  function role(r){
    var kids = [h('h3', '', spaced(r.titles, jobs)), h('p', 'cv-soft', r.company)];
    if (r.stat) kids.push(h('div', 'cv-stat', [h('p', 'cv-fig', r.stat[0]), h('p', '', r.stat[1])]));
    if (r.bullets) kids.push(list('cv-points', r.bullets.map(function(b){ return h('li', '', b); })));
    return row(r.dates, kids);
  }
  function plain(e){ return row(e[0], [h('p', 'cv-what', e[1]), h('p', 'cv-soft', e[2])]); }

  function page(cv){
    var ex = h('h3', 'cv-sub', cv.education.execTitle);
    return h('article', 'cv-doc', [
      head(cv),
      section('summary', cv.summary.title, [h('p', 'cv-lead', cv.summary.lead), h('p', 'cv-body', cv.summary.body)]),
      section('projects', cv.projects.title, list('cv-four', cv.projects.items.map(function(p){
        return h('li', '', [h('h3', '', [h('span', 'cv-soft', p[0]), ' ', h('span', 'cv-fig', p[1])]), h('p', '', p[2])]);
      }))),
      section('expertise', cv.expertise.title, list('cv-lines', cv.expertise.items.map(function(t){ return h('li', '', t); }))),
      section('experience', cv.experience.title, list('cv-roles', cv.experience.roles.map(role))),
      section('education', cv.education.title, [list('cv-rows', cv.education.schools.map(plain)), ex, list('cv-rows', cv.education.exec.map(plain))]),
      section('boards', cv.boards.title, list('cv-roles cv-seats', cv.boards.roles.map(role))),
      section('tools', cv.tools.title, [
        h('div', 'cv-rows', cv.tools.blocks.map(function(b){ return row(b[0], h('p', '', b[1]), 'div'); })),
        list('cv-langs', cv.tools.languages.map(function(l){ return h('li', '', [h('span', 'cv-fig', l[0]), ' ', h('span', 'cv-soft', l[1])]); }))
      ])
    ]);
  }

  /* ---------- the bar ---------- */

  function round(cls, name, label){
    var b = h('button', 'cv-act ' + cls, [icon(name), h('span', 'cv-act-t', label)]);
    b.type = 'button';
    return b;
  }

  function pdfButton(cv, data, say){
    var a = h('a', 'go', [
      h('span', 'w', h('span', '', [h('span', 'cv-long', 'Download '), 'CV (PDF)'])),
      h('span', 'o', icon('down'))
    ]);
    var url = null, file = null, asking = null;
    /* Safari on iPhone saves a blob link with a name. The browsers inside other apps, and a page opened from the
       home screen, show it with no way back or do nothing: there the phone's own sheet takes the file. */
    var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    var weak = ios && (navigator.standalone || !/Version\/.*Safari\//.test(navigator.userAgent)) && !!navigator.canShare;
    a.href = '#cv'; a.setAttribute('download', cv.pdfName);

    function get(){
      return asking || (asking = data.url(cv.pdf).then(function(u){
        url = a.href = u;
        if (!weak) return;
        return fetch(u).then(function(r){ return r.blob(); }).then(function(b){
          var f = new File([b], cv.pdfName, {type: 'application/pdf'});
          if (navigator.canShare({files: [f]})) file = f;
        }).catch(function(){});
      }).catch(function(e){ asking = null; throw e; }));
    }
    a.addEventListener('click', function(e){
      if (file) {
        e.preventDefault();
        navigator.share({files: [file]}).catch(function(err){ if (err.name !== 'AbortError') { file = null; a.click(); } });
      } else if (!url) {
        e.preventDefault();
        get().then(function(){ a.click(); }, function(){ say.text('No connection. Try again.'); });
      }
    });
    get().catch(function(){});
    return a;
  }

  function shareButton(cv, data, say){
    var link = location.origin + location.pathname + '#k=' + data.site.share;
    var sheet = !!navigator.share && matchMedia('(pointer:coarse)').matches;
    var b = round('cv-share', sheet ? 'share' : 'link', sheet ? 'Share link' : 'Copy share link');

    function copied(){ say.text('Link copied'); }
    function refused(){ say.link(link); }
    function byHand(){
      var t = h('textarea', 'unseen'), ok = false;
      t.value = link; t.readOnly = true; document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (_) {}
      t.remove(); b.focus({preventScroll: true});
      if (ok) copied(); else refused();
    }
    function copy(){
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(copied, byHand);
      else byHand();
    }
    b.addEventListener('click', function(){
      if (!sheet) return copy();
      navigator.share({title: cv.name, url: link}).catch(function(e){ if (e.name !== 'AbortError') copy(); });
    });
    return b;
  }

  /* One small answer beside the bar: "Link copied", or the link itself when the browser will not copy. */
  function answer(){
    var live = h('p', 'cv-say'), field = h('input', 'cv-link'), timer;
    live.setAttribute('role', 'status');
    field.type = 'text'; field.readOnly = true; field.hidden = true; field.setAttribute('aria-label', 'Share link');
    field.addEventListener('focus', function(){ field.select(); });
    field.addEventListener('blur', function(){ field.hidden = true; });
    field.addEventListener('keydown', function(e){ if (e.key === 'Escape') field.blur(); });
    return {
      live: live, field: field,
      text: function(t){
        clearTimeout(timer); field.hidden = true; live.textContent = t; live.classList.add('on');
        timer = setTimeout(function(){ live.classList.remove('on'); timer = setTimeout(function(){ live.textContent = ''; }, 400); }, 2400);
      },
      link: function(l){ field.value = l; field.hidden = false; field.focus(); field.setSelectionRange(0, l.length); }
    };
  }

  function bar(cv, data, go){
    var back = round('cv-back', 'back', 'Back'), say = answer();
    back.addEventListener('click', function(){ go('profile'); });
    return h('div', 'cv-bar', [back].concat(data.site.share ? h('div', 'cv-pass', [shareButton(cv, data, say), say.live]) : [], pdfButton(cv, data, say), say.field));
  }

  JJ.cv = function(el, data, opt){
    var cv = data.cv, root = h('div', 'cv', [bar(cv, data, opt.go), page(cv)]);
    el.textContent = '';
    el.appendChild(root);
    var face = root.querySelector('.cv-face');
    data.url(cv.portrait).then(function(u){ face.src = u; }, function(){ face.hidden = true; });
  };
})();
