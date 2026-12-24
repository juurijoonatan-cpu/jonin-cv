/* The CV as one white sheet, the twin of the PDF. Every word comes from content/cv.json, in its order. Styles: css/cv.css.
   JJ.cv(el, data, {go}) */
(function(){
  var JJ = window.JJ = window.JJ || {};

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
  /* Safari drops the list role from lists without markers, so it is said out loud. */
  function list(cls, items){ var n = h('ul', cls, items); n.setAttribute('role', 'list'); return n; }
  function lines(parts, cls){
    var out = [];
    parts.forEach(function(p, i){ if (i) out.push(' '); out.push(h('span', cls || 'cv-line', p.trim())); });
    return out;
  }
  function micro(t){ return t && h('h3', 'cv-micro', t); }

  /* ---------- the document ---------- */

  /* A rule, the heading with its last word in grey, the content. */
  function section(id, title, kids){
    var cut = title.lastIndexOf(' ') + 1;
    var t = h('h2', '', [title.slice(0, cut), h('span', cut ? 'cv-soft' : '', title.slice(cut))]), s = h('section', 'cv-sec cv-' + id, [t].concat(kids));
    t.id = 'cv-' + id; s.setAttribute('aria-labelledby', t.id);
    return s;
  }

  function head(cv){
    var h1 = h('h1', '', [h('span', 'cv-name', cv.name), ' '].concat(lines(cv.title)));
    h1.tabIndex = -1;
    var pic = h('img', 'cv-face');
    pic.alt = cv.name; pic.width = 271; pic.height = 319; pic.decoding = 'async';
    return h('header', 'cv-head', [
      h1, pic,
      h('div', 'cv-under', cv.under.map(function(t){ return h('p', '', t); })),
      h('div', 'cv-avail', cv.availability.map(function(t){ return h('p', '', t); })),
      list('cv-contact', cv.contact.map(function(c){
        var v = h(c[2] ? 'a' : 'span', 'cv-val', c[1]);
        if (c[2]) v.href = c[2];
        if (/^https/.test(c[2])) { v.target = '_blank'; v.rel = 'noopener'; }
        return h('li', '', [h('span', 'cv-micro', c[0]), ' ', v]);
      }))
    ]);
  }

  function role(r){
    var kids = [h('h3', '', lines(r.titles)), h('p', 'cv-muted', r.company)];
    if (r.stat) kids.push(h('div', 'cv-stat', [h('p', 'cv-fig', r.stat[0]), h('p', '', r.stat[1])]));
    if (r.bullets) kids.push(list('cv-points', r.bullets.map(function(b){ return h('li', '', b); })));
    return h('li', 'cv-role', [h('p', 'cv-dates', r.dates), h('div', '', kids)]);
  }

  /* A qualification: short key, what it is, where it was. "University, Country" takes two lines where it stands on the right; a name breaks at its comma first. */
  function qual(e){
    var name = lines(e[1].match(/[^,]+,?/g), 'cv-part'), at = e[2].split(', '), meta = [at[0]];
    if (at[1]) meta.push(h('span', 'cv-comma', ', '), h('span', 'cv-land', at.slice(1).join(', ')));
    return h('li', 'cv-qual', [h('span', 'cv-key', e[0]), ' ', h('span', 'cv-what', name.length > 1 ? name : e[1]), ' ', h('span', 'cv-meta', meta)]);
  }

  function page(cv){
    var ed = cv.education, to = cv.tools;
    return h('article', 'cv-doc', [
      head(cv),
      section('summary', cv.summary.title, [h('p', 'cv-lead', cv.summary.lead), h('p', 'cv-body', cv.summary.body)]),
      section('projects', cv.projects.title, list('cv-two cv-boxes', cv.projects.items.map(function(p){
        return h('li', '', [h('h3', '', [h('span', 'cv-micro', p[0]), ' ', h('span', 'cv-line', p[1])]), h('p', '', p[2])]);
      }))),
      section('expertise', cv.expertise.title, list('cv-two cv-areas', cv.expertise.items.map(function(t, i){
        var n = h('span', 'cv-key', (i < 9 ? '0' : '') + (i + 1));
        n.setAttribute('aria-hidden', 'true');
        return h('li', '', [n, h('span', '', t)]);
      }))),
      section('experience', cv.experience.title, list('', cv.experience.roles.map(role))),
      section('education', ed.title, h('div', 'cv-two cv-halves', [
        h('div', '', [micro(ed.schoolsTitle), list('cv-quals', ed.schools.map(qual))]),
        h('div', '', [micro(ed.execTitle), list('cv-quals', ed.exec.map(qual))])
      ])),
      section('boards', cv.boards.title, list('', cv.boards.roles.map(role))),
      section('tools', to.title, h('div', 'cv-two cv-halves', [
        h('div', '', to.blocks.map(function(b){ return h('div', 'cv-tool', [micro(b[0]), h('p', '', b[1])]); })),
        h('div', '', [micro(to.languagesTitle), list('cv-langs', to.languages.map(function(l){ return h('li', '', [h('strong', '', l[0]), ' ', h('span', 'cv-muted', l[1])]); }))])
      ]))
    ]);
  }

  /* ---------- round the sheet: back, the PDF, the link ---------- */

  function pill(tag, cls, label){
    var b = h(tag, 'cv-act ' + cls, label);
    if (tag === 'button') b.type = 'button';
    return b;
  }

  function pdfButton(cv, data, say){
    var a = pill('a', 'cv-pdf', [h('span', 'cv-long', 'Download CV ('), 'PDF', h('span', 'cv-long', ')')]);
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
    var b = pill('button', 'cv-share', sheet ? 'Share link' : 'Copy share link');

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

  /* One small answer over the page's foot: "Link copied", or the link itself when the browser will not copy. */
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

  JJ.cv = function(el, data, opt){
    var cv = data.cv, say = answer(), back = pill('button', 'cv-back', '← Back');
    back.addEventListener('click', function(){ opt.go('profile'); });
    var root = h('div', 'cv', h('div', 'cv-wrap', [
      h('div', 'cv-bar', [h('span', 'cv-mark', cv.name), pdfButton(cv, data, say), back]),
      page(cv),
      h('div', 'cv-bar cv-foot', [data.site.share ? shareButton(cv, data, say) : null, pdfButton(cv, data, say), say.field]),
      say.live
    ]));
    el.textContent = '';
    el.appendChild(root);
    var face = root.querySelector('.cv-face');
    data.url(cv.portrait).then(function(u){ face.src = u; }, function(){ face.hidden = true; });
  };
})();
