/* Zain Pharma: shell, hash router and enhancers (reveals, counters, maps, charts, clock, forms). */
(function () {
  'use strict';
  var Z = window.ZP, ic = Z.ic, P = window.ZP_PAGES;
  var app = document.getElementById('app');
  var hdr = document.getElementById('hdr'), mnav = document.getElementById('mnav'), ftr = document.getElementById('ftr');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var SITE = 'Zain Pharma Scientific Bureau';
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  var NAV = [
    { t: 'Home', h: 'home' },
    { t: 'About', kids: [{ t: 'About Us', h: 'about', i: 'users' }, { t: 'Our Group', h: 'group', i: 'building' }, { t: 'Organizational Structure', h: 'structure', i: 'folder' }, { t: 'Core Values', h: 'values', i: 'star' }, { t: 'Industry Expertise', h: 'expertise', i: 'pill' }] },
    { t: 'Services', kids: [{ t: 'All Services', h: 'services', i: 'bars' }, { t: 'Regulatory Affairs', h: 'regulatory', i: 'clipboard' }, { t: 'Tender &amp; Direct Purchase', h: 'tenders', i: 'file' }, { t: 'Market Access', h: 'market-access', i: 'map' }, { t: 'Market Coverage', h: 'coverage', i: 'pin' }, { t: 'Government Affairs', h: 'government', i: 'landmark' }, { t: 'Provided Services', h: 'capabilities', i: 'package' }] },
    { t: 'Partners', h: 'partners' },
    { t: 'Expansion', h: 'expansion' },
    { t: 'Contact Us', h: 'contact', cta: true }
  ];

  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.warn(e); } }

  /* ---------- multi-page: every route is its own file (index.html, about.html, ...) ---------- */
  function isRoute(h) { return Object.prototype.hasOwnProperty.call(P, h); }
  function pageFile(h) { return h === 'home' ? 'index.html' : h + '.html'; }
  function hashRoute(a) {
    var h = (a.getAttribute('href') || '').slice(1);
    try { h = decodeURIComponent(h); } catch (e) { /* keep raw */ }
    return h;
  }
  function relink(root) {
    (root || document).querySelectorAll('a[href^="#"]').forEach(function (a) {
      var h = hashRoute(a);
      if (isRoute(h)) a.setAttribute('href', pageFile(h));
    });
  }

  /* ---------- shell: header, mobile nav, footer ---------- */
  function brand(cls, tone) {
    // new lockup: white on the dark header, full colour on the light footer (tone 'd')
    var src = tone === 'd' ? 'img/zain-pharma-logo.png' : 'img/zain-pharma-logo-white.png';
    return '<a class="brand ' + (cls || '') + '" href="#home" data-r="home" aria-label="Zain Pharma Scientific Drug Bureau, home"><img class="brand__logo" src="' + src + '" width="152" height="50" alt="" decoding="async"></a>';
  }
  function buildHeader() {
    var items = NAV.map(function (n, i) {
      if (n.kids) {
        return '<li><button class="nav__b" type="button" aria-expanded="false" aria-controls="dd' + i + '">' + n.t + ic('down', 12, 2.2) + '</button><div class="dd" id="dd' + i + '" data-t="' + n.t + '">' +
          n.kids.map(function (k) { return '<a href="#' + k.h + '" data-r="' + k.h + '"><span>' + k.t + '</span></a>'; }).join('') + '</div></li>';
      }
      return '<li><a' + (n.cta ? ' class="cta"' : '') + ' href="#' + n.h + '" data-r="' + n.h + '">' + n.t + '</a></li>';
    }).join('');
    hdr.innerHTML = '<div class="wrap hdr__in">' + brand() + '<nav aria-label="Primary"><ul class="nav">' + items + '</ul></nav>' +
      '<button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mnav">' + ic('menu', 26) + '</button></div>';
  }
  function buildMobile() {
    var link = function (k) { return '<a href="#' + k.h + '" data-r="' + k.h + '">' + k.t + '</a>'; };
    mnav.innerHTML = link({ t: 'Home', h: 'home' }) + '<p class="mnav__t">About</p>' + NAV[1].kids.map(link).join('') + '<p class="mnav__t">Services</p>' + NAV[2].kids.map(link).join('') +
      '<p class="mnav__t">More</p>' + link({ t: 'Partners', h: 'partners' }) + link({ t: 'Expansion', h: 'expansion' }) + link({ t: 'Contact Us', h: 'contact' });
  }
  function buildFooter() {
    var l = function (t, h) { return '<li><a href="#' + h + '" data-r="' + h + '">' + t + '</a></li>'; };
    ftr.innerHTML = '<div class="wrap"><div class="ftr__grid">' +
      '<div>' + brand('', 'd') + '<p>Trusted pharmaceutical and medical device solutions in Iraq — through regulatory excellence, ethical promotion, and reliable partnerships that improve patient outcomes.</p>' +
      '<div class="ftr__sub"><h2 class="ftr__h" style="margin:18px 0 0">Stay Updated</h2><p>Signup to stay tuned with our latest news, events, and announcements</p>' +
      '<form class="sub" data-form="sub" novalidate><label class="sr" for="sub-e">Email</label><input id="sub-e" name="email" type="email" placeholder="Email" autocomplete="email" required><button type="submit">Subscribe</button></form>' +
      '<p class="note" role="status">Preview only — this form is not connected yet.</p></div></div>' +
      '<div><h2 class="ftr__h">Navigation</h2><ul>' + l('Home', 'home') + l('About Us', 'about') + l('Our Group', 'group') + l('Organizational Structure', 'structure') + l('Core Values', 'values') + l('Industry Expertise', 'expertise') + l('Services', 'services') + l('Market Coverage', 'coverage') + l('Partners', 'partners') + l('Expansion', 'expansion') + l('Contact', 'contact') + '</ul></div>' +
      '<div><h2 class="ftr__h">Services</h2><ul>' + l('Regulatory Affairs', 'regulatory') + l('Tender &amp; Direct Purchase', 'tenders') + l('Market Access', 'market-access') + l('Business Representation', 'partners') + l('Partnership Development', 'partners') + l('Sales &amp; Distribution', 'capabilities') + l('Government Affairs', 'government') + '</ul></div>' +
      '<div><h2 class="ftr__h">Contact</h2><ul><li><span>Al-Wathiq Sq., Al-Karrada Baghdad, Iraq</span></li><li><a href="tel:+9647803400333">+964 7803400333</a></li><li><a href="mailto:Q.kareem@zainpharma.com">Q.kareem@zainpharma.com</a></li><li><a href="mailto:Info@zainpharma.com">Info@zainpharma.com</a></li><li><a href="https://www.zainpharma.com" target="_blank" rel="noopener">www.zainpharma.com</a></li></ul></div>' +
      '</div>' +
      '<div class="ftr__bot"><span>© Zain Pharma Scientific Drug Bureau · Baghdad, Iraq · All Rights Reserved.</span><span>Redesign concept. Imagery is AI-generated and illustrative.</span></div></div>';
  }

  function setActive(r) {
    document.querySelectorAll('[data-r]').forEach(function (a) {
      if (a.getAttribute('data-r') === r) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('.nav__b').forEach(function (b) {
      b.classList.toggle('on', !!b.parentElement.querySelector('[aria-current="page"]'));
    });
  }

  /* ---------- dropdowns, mobile menu ---------- */
  function closeDD(except) {
    document.querySelectorAll('.nav li.open').forEach(function (li) {
      if (li !== except) { li.classList.remove('open'); var b = li.querySelector('.nav__b'); if (b) b.setAttribute('aria-expanded', 'false'); }
    });
  }
  function setMobile(open) {
    var b = hdr.querySelector('.burger');
    mnav.classList.toggle('open', open);
    if (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); b.innerHTML = ic(open ? 'x' : 'menu', 26); }
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var a = mnav.querySelector('a'); if (a) a.focus(); }
  }
  function wireShell() {
    hdr.addEventListener('click', function (e) {
      var nb = e.target.closest('.nav__b');
      if (nb) {
        var li = nb.parentElement, open = !li.classList.contains('open');
        closeDD(li); li.classList.toggle('open', open); nb.setAttribute('aria-expanded', open ? 'true' : 'false');
        return;
      }
      if (e.target.closest('.burger')) { setMobile(!mnav.classList.contains('open')); return; }
      if (e.target.closest('a')) { closeDD(); hdr.classList.add('nodd'); }
    });
    // the flyout opens again as soon as the pointer meets a menu trigger, or leaves and returns
    hdr.addEventListener('mouseover', function (e) { if (e.target.closest('.nav__b')) hdr.classList.remove('nodd'); });
    hdr.addEventListener('mouseleave', function () { hdr.classList.remove('nodd'); });
    mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMobile(false); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.nav')) closeDD(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openLi = document.querySelector('.nav li.open');
      if (openLi) { var b = openLi.querySelector('.nav__b'); closeDD(); if (b) b.focus(); }
      if (mnav.classList.contains('open')) { setMobile(false); var bb = hdr.querySelector('.burger'); if (bb) bb.focus(); }
    });
    // skip link and same-page links
    document.addEventListener('click', function (e) {
      var sk = e.target.closest('[data-skip]');
      if (sk) { e.preventDefault(); focusMain(); return; }
      var a = e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      // a link to the page you are already on just scrolls back to the top
      if (href === pageFile(cur) || (href.charAt(0) === '#' && href.slice(1) === cur)) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
      // any route link that was added after the page was built still goes to its own file
      if (href.charAt(0) === '#' && isRoute(hashRoute(a)) && !e.defaultPrevented && e.button === 0 && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
        e.preventDefault(); window.location.href = pageFile(hashRoute(a));
      }
    });
    // broken images hide themselves
    document.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') e.target.classList.add('broken'); }, true);
    // header state and scroll-lit statements
    var tick = false;
    function onScroll() {
      if (tick) return; tick = true;
      window.requestAnimationFrame(function () {
        tick = false;
        var y = window.pageYOffset || document.documentElement.scrollTop;
        hdr.classList.toggle('solid', y > 24);
        safe(function () { progress(y); });
        safe(parallax);
        safe(litStatements); safe(tintLnav);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }
  /* thin gold reading-progress bar under the very top edge */
  var bar = null;
  function progress(y) {
    if (reduce) return;
    if (!bar) {
      var w = document.createElement('div'); w.className = 'progress'; w.setAttribute('aria-hidden', 'true');
      bar = document.createElement('i'); w.appendChild(bar); document.body.appendChild(w);
    }
    var max = (document.documentElement.scrollHeight || 0) - (window.innerHeight || 0);
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.max(0, Math.min(1, y / max)).toFixed(4) : 0) + ')';
  }
  /* light parallax: page-hero pictures drift a little slower than the page */
  function parallax() {
    if (reduce) return;
    var vh = window.innerHeight || 800;
    app.querySelectorAll('.ph__media').forEach(function (m) {
      var r = m.getBoundingClientRect();
      if (r.bottom < -60 || r.top > vh + 60) return;
      var k = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);     // -1 (above) .. 1 (below)
      var py = Math.max(-1, Math.min(1, k)) * r.height * -0.035;
      var img = m.querySelector('img'); if (img) img.style.setProperty('--py', py.toFixed(1) + 'px');
    });
  }
  /* the sticky local nav turns dark while it sits over a dark chapter */
  function tintLnav() {
    var ln = app.querySelector('.lnav'); if (!ln) return;
    var r = ln.getBoundingClientRect();
    var el = document.elementFromPoint(Math.round(window.innerWidth / 2), Math.min(window.innerHeight - 1, Math.round(r.bottom) + 3));
    var dark = !!(el && el.closest && el.closest('.sec--ink, .sec--panel, .hero, .cta-band, .ftr'));
    ln.classList.toggle('dk', dark);
  }
  function focusMain() {
    var h = app.querySelector('h1');
    var t = h || app;
    if (h) h.setAttribute('tabindex', '-1');
    try { t.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  /* ---------- reveals and counters ---------- */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; io.unobserve(el);
        el.classList.add('in');
        if (el.hasAttribute('data-count')) count(el);
        if (el.classList.contains('pre')) setTimeout(function () { el.classList.remove('pre', 'in'); }, 4200);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  } else { document.documentElement.classList.add('noio'); }

  function count(el) {
    var end = parseFloat(el.getAttribute('data-count')), suf = el.getAttribute('data-suffix') || '';
    if (reduce || !isFinite(end)) return;
    var from = end > 1900 ? end - 25 : 0, t0 = null;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (end - from) * e) + suf;
      if (p < 1) window.requestAnimationFrame(step); else el.textContent = end + suf;
    }
    window.requestAnimationFrame(step);
  }
  function enhanceReveal() {
    app.querySelectorAll('.rv, .rvf, .rule, .chart, .donut, .worldmap, .bars, [data-count]').forEach(function (el) {
      if (el.matches('.chart, .donut, .worldmap, .bars')) el.classList.add('pre');
      if (io) io.observe(el); else el.classList.add('in');
    });
  }

  /* ---------- statements: words light up as the paragraph scrolls into place ---------- */
  var stm = [];
  function enhanceStatements() {
    stm = [];
    if (reduce) return;
    app.querySelectorAll('[data-words]').forEach(function (el) {
      var words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      words.forEach(function (w, i) {
        var s = document.createElement('span'); s.className = 'w'; s.textContent = w; el.appendChild(s);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
      stm.push({ el: el, w: el.querySelectorAll('.w'), n: -1 });
    });
    litStatements();
  }
  function litStatements() {
    if (!stm.length) return;
    var vh = window.innerHeight || 800;
    stm.forEach(function (s) {
      var r = s.el.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (vh * 0.45)));
      var n = Math.round(p * s.w.length);
      if (n === s.n) return;
      s.n = n;
      for (var i = 0; i < s.w.length; i++) s.w[i].classList.toggle('on', i < n);
    });
  }

  /* ---------- maps ---------- */
  function enhanceMaps() {
    app.querySelectorAll('[data-map]').forEach(function (map) {
      var tip = map.querySelector('.map__tip'), cur = null;
      function place(path, cx, cy) {
        var r = map.getBoundingClientRect();
        tip.textContent = path.getAttribute('data-name');
        tip.style.left = Math.max(40, Math.min(r.width - 40, cx - r.left)) + 'px';
        tip.style.top = (cy - r.top) + 'px';
        tip.style.opacity = '1';
        if (cur && cur !== path) cur.classList.remove('on');
        path.classList.add('on'); cur = path;
      }
      function hide() { tip.style.opacity = '0'; if (cur) cur.classList.remove('on'); cur = null; }
      map.querySelectorAll('.gov').forEach(function (g) {
        g.addEventListener('pointermove', function (e) { place(g, e.clientX, e.clientY); });
        g.addEventListener('pointerleave', hide);
        g.addEventListener('focus', function () { var b = g.getBoundingClientRect(); place(g, b.left + b.width / 2, b.top + b.height / 2); });
        g.addEventListener('blur', hide);
        g.addEventListener('click', function (e) { place(g, e.clientX, e.clientY); });
      });
    });
    app.querySelectorAll('.zone-toggle').forEach(function (grp) {
      var scope = grp.parentElement;
      grp.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var on = b.getAttribute('aria-pressed') !== 'true', z = b.getAttribute('data-zone');
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        scope.querySelectorAll('[data-z="' + z + '"], .band--' + z).forEach(function (el) { el.style.opacity = on ? '' : '0'; });
      });
    });
  }

  /* ---------- linked highlighting: donut, legend, table ---------- */
  function enhanceGroups() {
    var els = app.querySelectorAll('[data-grp]');
    if (!els.length) return;
    function set(g) {
      els.forEach(function (el) {
        var on = !!g && el.getAttribute('data-grp') === g;
        el.classList.toggle(el.tagName === 'TR' ? 'hl' : 'on', on);
      });
      app.querySelectorAll('.donut-w').forEach(function (w) { w.classList.toggle('dim', !!g); });
    }
    els.forEach(function (el) {
      var g = el.getAttribute('data-grp');
      el.addEventListener('mouseenter', function () { set(g); });
      el.addEventListener('mouseleave', function () { set(null); });
      el.addEventListener('focus', function () { set(g); });
      el.addEventListener('blur', function () { set(null); });
    });
  }

  /* ---------- population chart hover ---------- */
  function enhancePop() {
    var ch = app.querySelector('#popChart'); if (!ch || !window.ZP_POP) return;
    var rows = window.ZP_POP.rows, svg = ch.querySelector('svg'), hit = ch.querySelector('#popHit'), xh = ch.querySelector('#popXh'), dh = ch.querySelector('#popDh'), tip = ch.querySelector('#popTip');
    var W = +ch.getAttribute('data-w') || 640, H = +ch.getAttribute('data-h') || 340, L = +ch.getAttribute('data-l') || 54, R = +ch.getAttribute('data-r') || 24, T = +ch.getAttribute('data-t') || 36, B = +ch.getAttribute('data-b') || 40, y0 = rows[0][0], y1 = rows[rows.length - 1][0], max = 50e6;
    var X = function (y) { return L + (y - y0) / (y1 - y0) * (W - L - R); };
    var Y = function (v) { return T + (1 - v / max) * (H - T - B); };
    var year = null;
    function show(yr) {
      yr = Math.max(y0, Math.min(y1, yr)); year = yr;
      var row = rows[yr - y0]; if (!row) return;
      var x = X(yr), y = Y(row[1]), r = svg.getBoundingClientRect(), c = ch.getBoundingClientRect();
      xh.setAttribute('x1', x); xh.setAttribute('x2', x); xh.style.opacity = '1';
      dh.setAttribute('cx', x); dh.setAttribute('cy', y); dh.style.opacity = '1';
      tip.innerHTML = '<b>' + yr + '</b> · ' + (row[1] / 1e6).toFixed(1) + ' million';
      tip.style.left = (x / W * r.width + (r.left - c.left)) + 'px';
      tip.style.top = (y / H * r.height + (r.top - c.top)) + 'px';
      tip.style.opacity = '1';
    }
    function hide() { xh.style.opacity = '0'; dh.style.opacity = '0'; tip.style.opacity = '0'; year = null; }
    hit.addEventListener('pointermove', function (e) {
      var r = svg.getBoundingClientRect(), vx = (e.clientX - r.left) / r.width * W;
      show(Math.round(y0 + (vx - L) / (W - L - R) * (y1 - y0)));
    });
    hit.addEventListener('pointerleave', hide);
    ch.setAttribute('tabindex', '0'); ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', 'Iraq population chart. Use the left and right arrow keys to read values by year; Home and End jump to the first and last year.');
    ch.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show((year === null ? y1 : year) - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show((year === null ? y0 - 1 : year) + 1); }
      else if (e.key === 'Home') { e.preventDefault(); show(y0); }
      else if (e.key === 'End') { e.preventDefault(); show(y1); }
      else if (e.key === 'Escape') hide();
    });
    ch.addEventListener('blur', hide);
  }

  /* ---------- Baghdad clock and office state ---------- */
  var ints = [];
  function baghdad() {
    var f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baghdad', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }), o = {};
    f.formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    return o;
  }
  function nextOpen(d, h) {
    if (d <= 4 && h < 9) return 'Opens today at 9:00 AM';
    for (var n = 1; n < 8; n++) {
      var nd = (d + n) % 7;
      if (nd <= 4) return n === 1 ? 'Opens tomorrow at 9:00 AM' : 'Opens ' + DAYS[nd] + ' at 9:00 AM';
    }
    return '';
  }
  function enhanceClock() {
    var clocks = app.querySelectorAll('[data-clock]'), opens = app.querySelectorAll('[data-open]'), texts = app.querySelectorAll('[data-open-text]'), week = app.querySelectorAll('.week span[data-d]');
    if (!clocks.length && !opens.length && !texts.length) return;
    function tick() {
      var o = baghdad(), d = DAYS.indexOf(o.weekday), h = parseInt(o.hour, 10), isOpen = d >= 0 && d <= 4 && h >= 9 && h < 17;
      clocks.forEach(function (c) { c.textContent = o.hour + ':' + o.minute + ':' + o.second; });
      opens.forEach(function (s) { var b = s.querySelector('b'); if (b) b.textContent = isOpen ? 'Open now' : 'Closed'; s.classList.toggle('off', !isOpen); });
      texts.forEach(function (s) { s.textContent = isOpen ? 'Open now' : 'Closed now. ' + nextOpen(d, h); var dot = s.parentNode && s.parentNode.querySelector('.live-dot'); if (dot) dot.classList.toggle('off', !isOpen); });
      week.forEach(function (s) { s.classList.toggle('now', +s.getAttribute('data-d') === d); });
    }
    tick();
    ints.push(window.setInterval(tick, 1000));
  }

  /* ---------- forms and copy buttons ---------- */
  function validate(form) {
    var ok = true, first = null;
    form.querySelectorAll('.fld').forEach(function (f) {
      var inp = f.querySelector('input,textarea'), err = f.querySelector('.err'), v = inp.value.trim(), msg = '';
      if (!v) msg = 'Please fill in this field.';
      else if (inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'Enter a valid email address.';
      f.classList.toggle('bad', !!msg); if (err) err.textContent = msg;
      inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) { ok = false; if (!first) first = inp; }
    });
    if (first) first.focus();
    return ok;
  }
  function wireForms() {
    document.addEventListener('submit', function (e) {
      var form = e.target.closest('form[data-form]'); if (!form) return;
      e.preventDefault();
      var kind = form.getAttribute('data-form'), note = kind === 'sub' ? form.parentElement.querySelector('.note') : form.querySelector('.note');
      if (kind === 'contact') {
        if (!validate(form)) { if (note) { note.classList.remove('ok'); note.textContent = 'Please correct the highlighted fields. Preview only — this form is not connected yet.'; } return; }
        if (note) { note.classList.add('ok'); note.textContent = 'Preview only — this form is not connected yet. Nothing was sent.'; }
      } else {
        var inp = form.querySelector('input'), v = inp.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { inp.setAttribute('aria-invalid', 'true'); inp.focus(); if (note) { note.classList.remove('ok'); note.textContent = 'Enter a valid email address. Preview only — this form is not connected yet.'; } return; }
        inp.setAttribute('aria-invalid', 'false');
        if (note) { note.classList.add('ok'); note.textContent = 'Preview only — this form is not connected yet. Nothing was saved.'; }
      }
    });
    document.addEventListener('input', function (e) {
      var f = e.target.closest('.fld'); if (!f) return;
      f.classList.remove('bad'); var er = f.querySelector('.err'); if (er) er.textContent = '';
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]'); if (!b) return;
      var text = b.getAttribute('data-copy'), done = function (ok) {
        var old = b.getAttribute('data-l') || b.textContent; b.setAttribute('data-l', old);
        b.textContent = ok ? 'Copied' : 'Select and copy';
        window.setTimeout(function () { b.textContent = old; }, 1700);
      };
      var fallback = function () {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.appendChild(ta); ta.select(); var ok = false;
        try { ok = document.execCommand('copy'); } catch (er) { ok = false; }
        document.body.removeChild(ta); done(ok);
      };
      try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback(); } catch (er) { fallback(); }
    });
  }

  /* ---------- office photographs: quiet backdrops under a brand-ink gradient ---------- */
  var OFFICE = {
    home: { hero: 13, cta: 2 }, about: { ink: 1, cta: 10 }, group: { ink: 5 }, structure: { ink: 12 },
    values: { ink: 3, cta: 7 }, expertise: { ink: 6, cta: 9 }, services: { ink: 11, cta: 4 },
    regulatory: { ink: 14 }, tenders: { ink: 17 }, 'market-access': { ink: 16 }, government: { ink: 15 },
    partners: { ink: 8 }, expansion: { ink: 18 }, capabilities: { ink: 14 }, contact: { ink: 19 }, coverage: { ink: 18 }
  };
  /* ---------- section texts: short orienting paragraphs, restating what each page already lists ---------- */
  var COPY = {
    home: [
      [2, 'The group brings three entities together: Zain Pharma for regulatory affairs and product registration with the MOH, Mecca Scientific Bureau for medical promotion, market access, logistics and supply chain, and TMUZ for branding, marketing campaigns, content and digital presence. Together they cover the route from registration to promotion.'],
      [6, 'Zain Pharma works with international pharmaceutical and medical device companies as their partner in Iraq. The partners shown span medical devices, diagnostic imaging, pharmaceuticals and healthcare biotech, including companies from China and India.']
    ],
    group: [
      [3, 'Three pages show how the group is put together: the teams behind Zain Pharma, Mecca Scientific Bureau and TMUZ, where the group is present across Iraq, and the partners each entity works with.']
    ],
    structure: [
      [1, 'Zain Pharma is organized as a General Manager with four teams: Technical Department, Regulatory Affairs, Market &amp; Commercial, and Administrative &amp; Finance. The chart lists the roles in each team and the headcount where one is stated.'],
      [2, 'Mecca Scientific Bureau handles medical promotion, market access, logistics and supply chain for the group. Its team spans management, product knowledge, sales and supervision, medical and commercial representatives, product specialists, marketing, training and medical education, HR and accounting. The chart shows only roles with a stated headcount.'],
      [3, 'TMUZ is the group\'s marketing and business development entity, covering branding, marketing campaigns, content and digital presence. Its structure runs from the General Manager and management team through social media, media production, and design and content teams, with HR, operations and legal support.']
    ],
    values: [
      [1, 'Five principles define how Zain Pharma works and what it stands for in Iraq\'s healthcare landscape: Client-Centric, Precision, Regulatory Excellence, Confidentiality and Integrity. They sit around the Zain Pharma mark as one set.']
    ],
    services: [
      [1, 'Zain Pharma offers seven services: Regulatory Affairs, Tender &amp; Direct Purchase, Government Affairs, Market Access Consulting, Business Representation, Partnership Development, and Sales &amp; Distribution. Each opens its own page, and together they cover registration, procurement and supply in Iraq.']
    ],
    regulatory: [
      [2, 'These are the tasks Regulatory Affairs handles for pharmaceuticals, medical devices, dietary supplements and cosmetic products, from the first registration file to the permits needed to import.']
    ],
    tenders: [
      [1, 'Zain Pharma supports public tender submissions, coordinates direct purchase opportunities and supports private sector procurement. For public tenders that means preparing tender documents and supporting competitive bidding; for direct purchase, negotiating with public health institutions.'],
      [2, 'Before a bid goes in, the bureau prepares the tender file and documentation and assists with price studies and market analysis. It coordinates fully with KIMADIA on product registration and tender participation, and organizes direct purchase contracts and internal sales mechanisms within KIMADIA.']
    ],
    'market-access': [
      [2, 'Iraq\'s market offers rising patient demand, government investment in public health infrastructure and a shift toward evidence-based medicine, while companies face regulatory complexity, tender restrictions and import limitations. Zain Pharma bridges the two with local expertise, strong government relationships and a trusted operational partner on the ground.']
    ],
    government: [
      [1, 'Government Affairs coordinates with the Ministry of Health, Ministry of Trade and Ministry of Foreign Affairs, and handles customs release and clearance and official permits and approvals. Managing this multi-ministry process supports smooth product flow and legal compliance for partners.']
    ],
    partners: [
      [4, 'Zain Pharma\'s partners are one part of the wider group network. Mecca Scientific Bureau and TMUZ list partners of their own, and each has its own page.']
    ],
    capabilities: [
      [1, 'The Scientific Office offers five services around Iraq\'s healthcare supply chain: supplying hospitals and laboratories, providing medical devices and supplies, after-sales services and maintenance, technical support and training, and follow-up on pharmaceutical and medical registration with the Ministry of Health.'],
      [3, 'The Scientific Office works across laboratory equipment, medical consumables, diagnostic devices, bioprinting solutions and wound care devices.']
    ],
    coverage: [
      [4, 'Congress participation covers local congresses, including those of the Iraqi Diabetes Association, the Iraqi Cardiology Society and the Iraqi Pharmacists Syndicate, and university medical and scientific conferences. Abroad it covers regional and international events such as Arab Health in Dubai, CPhI Middle East and specialized global therapeutic congresses.']
    ]
  };
  function addCopy(r) {
    var list = COPY[r]; if (!list) return;
    var secs = app.querySelectorAll(':scope > section');
    list.forEach(function (c) {
      var s = secs[c[0]]; if (!s || s.querySelector('.sec-copy')) return;
      var h = s.querySelector('h2'); if (!h) return;
      var host = h.closest('.sec-head') || h;
      host.insertAdjacentHTML('afterend', '<p class="sec-copy rv">' + c[1] + '</p>');
    });
  }
  function decorate(r) {
    var m = OFFICE[r]; if (!m) return;
    function put(el, n) {
      if (!el || (el.firstElementChild && el.firstElementChild.classList.contains('bgp'))) return;
      el.classList.add('has-bgp');
      el.insertAdjacentHTML('afterbegin', '<div class="bgp" aria-hidden="true"><img src="img/office/office-' + (n < 10 ? '0' : '') + n + '.webp" alt="" width="1536" height="1024" loading="' + (el.classList.contains('hero') ? 'eager' : 'lazy') + '" decoding="async"></div>');
    }
    put(m.hero && app.querySelector('.hero'), m.hero);
    put(m.ink && app.querySelector('.sec--ink'), m.ink);
    put(m.cta && app.querySelector('.cta-band'), m.cta);
  }

  /* ---------- router ---------- */
  var cur = null, timer = null;
  function routeName() {
    // each page file names its own route; a bare hash still works for old links
    if (window.ZP_ROUTE && isRoute(window.ZP_ROUTE)) return window.ZP_ROUTE;
    var h = ''; try { h = decodeURIComponent((window.location.hash || '').slice(1)); } catch (e) { h = ''; }
    return isRoute(h) ? h : 'home';
  }
  function enhance() {
    safe(enhanceReveal); safe(enhanceStatements); safe(enhanceMaps); safe(enhanceGroups); safe(enhancePop); safe(enhanceClock); safe(tintLnav); safe(parallax);
  }
  function swap(first) {
    var r = routeName();
    ints.forEach(window.clearInterval); ints = [];
    cur = r;
    var pg = P[r];
    // a prerendered page (scripts/prerender.mjs) already holds this exact markup: keep it and only wire it up
    var pre = !!first && app.hasAttribute('data-pre') && app.firstElementChild;
    app.removeAttribute('data-pre');
    if (!pre) try { app.innerHTML = pg.render(); } catch (e) { app.innerHTML = '<section class="sec"><div class="wrap"><h1 class="h2">This page could not load</h1><p><a class="link" href="#home">Back to the home page</a></p></div></section>'; if (window.console) console.error(e); }
    if (!pre) document.title = (r === 'home' ? '' : pg.title + ' · ') + SITE;   // prerendered pages keep their own SEO title
    document.body.setAttribute('data-route', r);
    setActive(r); setMobile(false); closeDD();
    window.scrollTo(0, 0);
    safe(function () { addCopy(r); });
    safe(function () { decorate(r); });
    enhance();
    safe(function () { relink(app); });
    app.classList.remove('leaving');
    if (!first) focusMain();
  }
  function go(first) {
    if (!first && routeName() === cur) return;
    window.clearTimeout(timer);
    if (first || reduce) { swap(first); return; }
    app.classList.add('leaving');
    timer = window.setTimeout(function () { swap(false); }, 210);
  }

  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  buildHeader(); buildMobile(); buildFooter();
  relink(hdr); relink(mnav); relink(ftr);
  wireShell(); wireForms();
  window.addEventListener('hashchange', function () { go(false); });
  go(true);
})();
