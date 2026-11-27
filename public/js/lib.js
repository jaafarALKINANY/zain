/* Zain Pharma: shared builders (icons, logo, diagrams, charts, maps). Plain JS, no libraries. */
(function () {
  'use strict';

  /* Duotone icon set: main strokes use currentColor; .a = accent stroke, .f = solid accent, .t = soft accent underlay (colours set in CSS via --ic-a). */
  var ICONS = {
    shield: '<path class="t" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path class="a" d="m8.6 12 2.4 2.4 4.4-4.8"/>',
    star: '<polygon class="t" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    bulb: '<path class="t" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5z"/><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path class="a" d="M10 22h4"/><circle class="f" cx="12" cy="8.4" r="1.6"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path class="a" d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    target: '<circle class="t" cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle class="f" cx="12" cy="12" r="2"/>',
    pill: '<path class="t" d="M8.5 8.5l5-5a4.95 4.95 0 0 1 7 7l-5 5z"/><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path class="a" d="m8.5 8.5 7 7"/>',
    steth: '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle class="f" cx="20" cy="10" r="2"/>',
    leaf: '<path class="t" d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path class="a" d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    clipboard: '<path class="t" d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2z"/><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path class="a" d="m9 14 2 2 4-4"/>',
    file: '<path class="t" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line class="a" x1="16" y1="13" x2="8" y2="13"/><line class="a" x1="16" y1="17" x2="8" y2="17"/>',
    map: '<polygon class="t" points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line class="a" x1="8" y1="2" x2="8" y2="18"/><line class="a" x1="16" y1="6" x2="16" y2="22"/>',
    building: '<path class="t" d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path class="a" d="M10 6h4"/><path class="a" d="M10 10h4"/><path class="a" d="M10 14h4"/><path d="M10 18h4"/>',
    globe: '<circle class="t" cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="10"/><line class="a" x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    bars: '<line x1="18" y1="20" x2="18" y2="10"/><line class="a" x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    landmark: '<polygon class="f" points="12 2 20 7 4 7"/><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/>',
    package: '<path class="t" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line class="a" x1="12" y1="22.08" x2="12" y2="12"/>',
    badge: '<path class="t" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path class="a" d="m9 12 2 2 4-4"/>',
    folder: '<path class="t" d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    pin: '<path class="t" d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle class="f" cx="12" cy="10" r="3"/>',
    monitor: '<rect class="t" x="3" y="4" width="18" height="12" rx="2" ry="2"/><rect x="3" y="4" width="18" height="12" rx="2" ry="2"/><line x1="2" y1="20" x2="22" y2="20"/><path class="a" d="m7 13 3-3 2.5 2.5L17 8"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    chev: '<polyline points="9 18 15 12 9 6"/>',
    down: '<polyline points="6 9 12 15 18 9"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    up: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    mail: '<path class="t" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline class="a" points="22,6 12,13 2,6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/><path class="a" d="M14.5 3.2a7 7 0 0 1 6.3 6.3"/><path class="a" d="M14.5 6.9a3.4 3.4 0 0 1 2.6 2.6"/>',
    clock: '<circle class="t" cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="10"/><polyline class="a" points="12 6 12 12 16 14"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    menu: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle class="f" cx="17" cy="18" r="2"/><circle class="f" cx="7" cy="18" r="2"/>',
    users: '<circle class="t" cx="9" cy="7" r="4"/><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path class="a" d="M22 21v-2a4 4 0 0 0-3-3.87"/><path class="a" d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    scale: '<path class="a" d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path class="a" d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/><circle class="f" cx="5.6" cy="18.4" r="1.1"/>',
    grad: '<path class="t" d="M6 12.5V16a6 3 0 0 0 12 0v-3.5l-5.17 2.36a2 2 0 0 1-1.66 0z"/><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path class="a" d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    stamp: '<path class="t" d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path class="a" d="M5 22h14"/><path d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-3-3c-1.66 0-3 1-3 3s1 2 1 3.5V13"/>',
    globe2: '<circle class="t" cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="10"/><path class="a" d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20"/><path d="M12 2a15 15 0 0 0 0 20"/>',
    trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline class="a" points="16 7 22 7 22 13"/>',
    flask: '<path class="t" d="M7 16h10l2.28 4.55a1 1 0 0 1-.9 1.45H5.62a1 1 0 0 1-.9-1.45z"/><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path class="a" d="M7 16h10"/><circle class="f" cx="11" cy="19" r=".9"/><circle class="f" cx="14.2" cy="18.2" r=".7"/>',
    printer: '<path class="t" d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect class="a" x="6" y="14" width="12" height="8" rx="1"/>',
    bandage: '<rect class="t" x="2" y="6" width="20" height="12" rx="2"/><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M18 6v11.5"/><path d="M6 6v12"/><circle class="f" cx="10" cy="10" r=".9"/><circle class="f" cx="10" cy="14" r=".9"/><circle class="f" cx="14" cy="10" r=".9"/><circle class="f" cx="14" cy="14" r=".9"/>'
  };
  // draw-on animation hook: every accent stroke is normalised to length 1
  Object.keys(ICONS).forEach(function (k) { ICONS[k] = ICONS[k].replace(/class="a"/g, 'class="a" pathLength="1"'); });

  function ic(name, size, sw) {
    size = size || 24; sw = sw || 1.75;
    return '<svg class="i2" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">' + (ICONS[name] || '') + '</svg>';
  }

  // Zain Pharma mark: the official dot ring, 10 large + 10 medium + 10 small beads (geometry measured from the profile logo; viewBox 0 0 140.15 145.81)
  var BIG = [[34.52,23.97],[12.56,91.53],[12.58,54.23],[34.50,121.80],[105.62,23.99],[127.60,91.54],[127.61,54.24],[105.59,121.79],[70.07,133.29],[70.10,12.51]];
  var MID = [[103.68,47.92],[57.52,112.84],[56.72,33.22],[104.21,97.12],[82.59,32.92],[83.40,112.56],[35.95,48.65],[28.23,73.33],[36.50,97.85],[111.94,72.43]];
  var SMALL = [[86.79,49.87],[42.99,64.06],[97.17,64.08],[42.99,81.69],[86.78,95.93],[97.17,81.70],[53.34,49.86],[53.33,95.91],[70.07,44.42],[70.07,101.34]];
  // each bead carries its index (--i) so the mark can ripple around the ring when it is made "live"
  var BEAD_N = 0;
  function circles(pts, r) { return pts.map(function (p) { return '<circle style="--i:' + (BEAD_N++) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '"/>'; }).join(''); }
  var BEADS = circles(BIG, 12.55) + circles(MID, 8.19) + circles(SMALL, 3.82);
  // flat, like the real logo: white on dark (default), logo violet on light (tone 'd'), currentColor when flat
  function mark(size, flat, tone, live) {
    var st = size ? 'width="' + size + '" height="' + size + '"' : 'style="display:block;width:100%;height:auto"';
    var fill = flat ? 'currentColor' : (tone === 'd' ? '#5D56AF' : '#ffffff');
    return '<svg viewBox="0 0 140.15 145.81" ' + st + ' aria-hidden="true" style="flex:none"><g class="beads' + (live ? ' beads--live' : '') + '" fill="' + fill + '">' + BEADS + '</g></svg>';
  }

  function head(eyebrow, title, sub) {
    return '<div class="sec-head"><div><span class="eyebrow">' + eyebrow + '</span><h2 class="h2 rv">' + title + '</h2></div>' + (sub ? '<p class="lead rv" style="--d:120ms">' + sub + '</p>' : '') + '</div>';
  }

  // small chevron for text links ("Learn more ›")
  function chev() { return ic('chev', 13, 2.6); }

  // big scroll-lit statement; app.js splits it into words and lights them as it scrolls into place
  function statement(text, cls) { return '<p class="statement ' + (cls || '') + '" data-words>' + text + '</p>'; }

  // local bar (sticky under the global nav) + centered intro + wide picture
  function pageHero(o) {
    var c = (o.crumbs || []).map(function (x) {
      return '<span aria-hidden="true">›</span>' + (x.h ? '<a href="#' + x.h + '">' + x.t + '</a>' : '<span aria-current="page">' + x.t + '</span>');
    }).join('');
    var plain = String(o.title).replace(/<[^>]+>/g, '');
    var tags = o.tags ? '<div class="ph__tags">' + o.tags.map(function (t) { return '<a class="chip" href="#' + t.h + '">' + t.t + '</a>'; }).join('') + '</div>' : '';
    var media = o.img ? '<div class="ph__media"><img src="img/' + o.img + '" alt="" decoding="async" fetchpriority="high"' + (o.pos ? ' style="object-position:' + o.pos + '"' : '') + '></div>' : '';
    return '<div class="lnav"><div class="wrap lnav__in"><span class="lnav__t" aria-hidden="true">' + plain + '</span>' + (o.noCta ? '' : '<a class="btn btn--ink btn--sm" href="#contact">Contact Us</a>') + '</div></div>' +
      '<section class="ph"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a>' + c + '</nav>' +
      '<h1 class="h1">' + o.title + '</h1><p class="lead">' + o.lead + '</p>' + tags + '</div>' + media + '</section>';
  }

  function seal() {
    var t = 'SCIENTIFIC DRUG BUREAU · BAGHDAD · MOH LICENSED · ';
    return '<div class="seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="sealPath" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/></defs>' +
      '<g class="ring"><text fill="#e6d295" style="font:600 7.6px var(--sans)"><textPath href="#sealPath" textLength="280" lengthAdjust="spacing">' + t + '</textPath></text></g>' +
      '<g transform="translate(42 42)">' + mark(36, false, null, true).replace('<svg ', '<svg x="0" y="0" ') + '</g></svg></div>';
  }

  // ----- radial layout: HTML nodes over an SVG of spokes -----
  function radial(o) {
    var rx = o.rx || 36, ry = o.ry || 37;
    var pts = o.nodes.map(function (n) {
      var a = n.a * Math.PI / 180;
      return { x: 50 + rx * Math.cos(a), y: 50 + ry * Math.sin(a) };
    });
    var lines = pts.map(function (p) { return '<line class="ln" x1="50" y1="50" x2="' + p.x.toFixed(2) + '" y2="' + p.y.toFixed(2) + '"/>'; }).join('');
    var nodes = o.nodes.map(function (n, i) {
      var tag = n.h ? 'a' : 'div';
      return '<' + tag + ' class="rad__n rvf" style="left:' + pts[i].x.toFixed(2) + '%;top:' + pts[i].y.toFixed(2) + '%;--d:' + (i * 90) + 'ms"' + (n.h ? ' href="#' + n.h + '"' : '') + '>' + n.html + '</' + tag + '>';
    }).join('');
    return '<div class="rad ' + (o.cls || '') + '" role="group" aria-label="' + (o.label || '') + '"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse class="rg" cx="50" cy="50" rx="' + rx + '" ry="' + ry + '"/>' + lines + '</svg>' +
      '<div class="rad__c">' + o.center + '</div>' + nodes + '</div>';
  }

  function flow(steps, extra) {
    return '<ol class="flow ' + (extra || '') + '" style="--n:' + steps.length + '">' + steps.map(function (s, i) {
      return '<li class="flow__i rv" style="--d:' + (i * 90) + 'ms"><span class="flow__n">' + String(i + 1).padStart(2, '0') + '</span><h3>' + s.t + '</h3>' + (s.p ? '<p>' + s.p + '</p>' : '') + '</li>';
    }).join('') + '</ol>';
  }

  // ----- donut: values are counts, pathLength 100 -----
  function donut(rows, opts) {
    opts = opts || {};
    var total = rows.reduce(function (s, r) { return s + r.n; }, 0), cum = 0, gap = 1.4;
    var circles = rows.map(function (r, i) {
      var len = r.n / total * 100, off = cum; cum += len;
      return '<circle class="seg" data-grp="' + r.g + '" cx="100" cy="100" r="78" pathLength="100" stroke="' + r.c + '" style="--len:' + (len - gap).toFixed(2) + ';--i:' + i + '" stroke-dashoffset="' + (-off - gap / 2).toFixed(2) + '"/>';
    }).join('');
    var legend = rows.map(function (r) {
      return '<li data-grp="' + r.g + '" tabindex="0"><i style="background:' + r.c + '"></i><span>' + r.t + '<small>' + r.s + '</small></span><b>' + r.n + '</b></li>';
    }).join('');
    return '<div class="donut-w"><figure class="fig" style="position:relative"><svg class="donut" viewBox="0 0 200 200" role="img" aria-label="' + (opts.label || '') + '">' + circles + '</svg>' +
      '<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;pointer-events:none"><div><div class="donut-c">' + total + '</div><div class="donut-s">' + (opts.unit || '') + '</div></div></div></figure>' +
      '<ul class="leg">' + legend + '</ul></div>';
  }

  // ----- population line chart -----
  function popChart() {
    var P = window.ZP_POP; if (!P) return '';
    var narrow = window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
    var rows = P.rows, W = narrow ? 380 : 640, H = narrow ? 330 : 340, L = narrow ? 42 : 54, R = narrow ? 14 : 24, T = 36, B = 40;
    var y0 = rows[0][0], y1 = rows[rows.length - 1][0], max = 50e6;
    var X = function (y) { return L + (y - y0) / (y1 - y0) * (W - L - R); };
    var Y = function (v) { return T + (1 - v / max) * (H - T - B); };
    var d = rows.map(function (r, i) { return (i ? 'L' : 'M') + X(r[0]).toFixed(1) + ' ' + Y(r[1]).toFixed(1); }).join('');
    var area = d + 'L' + X(y1).toFixed(1) + ' ' + Y(0).toFixed(1) + 'L' + X(y0).toFixed(1) + ' ' + Y(0).toFixed(1) + 'Z';
    var grid = '', k;
    for (k = 0; k <= 5; k++) {
      var v = k * 10e6, yy = Y(v).toFixed(1);
      grid += '<line class="gl" x1="' + L + '" x2="' + (W - R) + '" y1="' + yy + '" y2="' + yy + '"/><text class="ax" x="' + (L - 10) + '" y="' + (+yy + 4) + '" text-anchor="end">' + (v ? (v / 1e6) + 'M' : '0') + '</text>';
    }
    var xl = '';
    (narrow ? [1995, 2005, 2015, 2024] : [1995, 2000, 2005, 2010, 2015, 2020, 2024]).forEach(function (y) {
      xl += '<text class="ax" x="' + X(y).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle">' + y + '</text>';
    });
    var a = rows[0], b = rows[rows.length - 1];
    var fmt = function (n) { return (n / 1e6).toFixed(1) + 'M'; };
    var fs = narrow ? 15 : 13;
    var ends = '<circle cx="' + X(a[0]).toFixed(1) + '" cy="' + Y(a[1]).toFixed(1) + '" r="4.5" fill="#4a44a0"/><text class="ptxt" style="font-size:' + fs + 'px" x="' + (X(a[0]) + 8).toFixed(1) + '" y="' + (Y(a[1]) - 12).toFixed(1) + '">' + a[0] + ' · ' + fmt(a[1]) + '</text>' +
      '<circle cx="' + X(b[0]).toFixed(1) + '" cy="' + Y(b[1]).toFixed(1) + '" r="4.5" fill="#4a44a0"/><text class="ptxt" style="font-size:' + fs + 'px" x="' + (X(b[0]) - 8).toFixed(1) + '" y="' + (Y(b[1]) - 14).toFixed(1) + '" text-anchor="end">' + b[0] + ' · ' + fmt(b[1]) + '</text>';
    return '<div class="chart-wrap chart" id="popChart" data-y0="' + y0 + '" data-y1="' + y1 + '" data-w="' + W + '" data-h="' + H + '" data-l="' + L + '" data-r="' + R + '" data-t="' + T + '" data-b="' + B + '"><div class="tip" id="popTip"></div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart of Iraq\'s total population from ' + a[0] + ' (' + fmt(a[1]) + ') to ' + b[0] + ' (' + fmt(b[1]) + '), World Bank data">' +
      '<defs><linearGradient id="popFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a44a0" stop-opacity=".22"/><stop offset="1" stop-color="#4a44a0" stop-opacity="0"/></linearGradient></defs>' +
      grid + xl + '<path class="line-a" d="' + area + '"/><path class="line-p" pathLength="1" d="' + d + '"/>' + ends +
      '<line class="xh" id="popXh" x1="0" x2="0" y1="' + T + '" y2="' + (H - B) + '"/><circle class="dh" id="popDh" r="5.5" cx="0" cy="0"/>' +
      '<rect class="hit" id="popHit" x="' + L + '" y="' + T + '" width="' + (W - L - R) + '" height="' + (H - T - B) + '"/></svg></div>' +
      '<dl class="pop-facts"><div><dt>' + a[0] + '</dt><dd>' + fmt(a[1]) + '</dd></div><div><dt>' + b[0] + '</dt><dd>' + fmt(b[1]) + '</dd></div><div><dt>Change</dt><dd>+' + Math.round((b[1] / a[1] - 1) * 100) + '%</dd></div></dl>';
  }

  // ----- population data table (same series as the chart) -----
  function popTable() {
    var P = window.ZP_POP; if (!P) return '';
    var by = {}; P.rows.forEach(function (r) { by[r[0]] = r[1]; });
    var rows = [1995, 2000, 2005, 2010, 2015, 2020, 2024].filter(function (y) { return by[y] != null; }).map(function (y) {
      return '<tr><td class="mono">' + y + '</td><td class="num">' + by[y].toLocaleString('en-US') + '</td></tr>';
    }).join('');
    return '<div class="tbl-wrap tbl-wrap--sm"><table class="tbl tbl--sm"><caption class="sr">Iraq, total population in selected years (World Bank, SP.POP.TOTL)</caption><thead><tr><th scope="col">Year</th><th scope="col" class="num">People</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  // ----- Iraq map -----
  var mapN = 0;
  function iraqMap(o) {
    o = o || {};
    var G = window.ZP_GEO && window.ZP_GEO.iraq; if (!G) return '';
    var id = 'iq' + (++mapN);
    var hl = o.hl || {}, names = o.names || {};
    var paths = G.govs.map(function (g) {
      var nm = names[g.id] || g.name;
      return '<path class="gov' + (g.id === 'IQ-BG' ? ' bg' : '') + (hl[g.id] ? ' ' + hl[g.id] : '') + '" tabindex="0" role="img" data-name="' + nm + '" aria-label="' + nm + ' governorate' + (hl[g.id] ? ', named coverage area' : '') + '" d="' + g.d + '"/>';
    }).join('');
    var clip = '<clipPath id="' + id + 'c">' + G.govs.map(function (g) { return '<path d="' + g.d + '"/>'; }).join('') + '</clipPath>';
    var bx = G.baghdad[0], by = G.baghdad[1], extra = '', chips = '';
    if (o.mode === 'expansion') {
      extra = '<g id="' + id + 'z"><rect class="band band--n" x="0" y="0" width="' + G.w + '" height="' + by + '" clip-path="url(#' + id + 'c)"/><rect class="band band--s" x="0" y="' + by + '" width="' + G.w + '" height="' + (G.h - by) + '" clip-path="url(#' + id + 'c)"/></g>';
    }
    var arrows = '';
    if (o.mode === 'expansion') {
      arrows = '<g class="arrows"><path class="arrow" data-z="n" d="M' + bx + ' ' + (by - 10) + 'Q' + (bx - 70) + ' ' + (by - 80) + ' ' + (bx + 20) + ' ' + (by - 150) + '"/><polygon class="arrow-h" data-z="n" points="' + (bx + 20) + ',' + (by - 160) + ' ' + (bx + 11) + ',' + (by - 143) + ' ' + (bx + 30) + ',' + (by - 145) + '"/>' +
        '<path class="arrow" data-z="s" d="M' + bx + ' ' + (by + 10) + 'Q' + (bx + 120) + ' ' + (by + 110) + ' ' + (bx + 140) + ' ' + (by + 250) + '"/><polygon class="arrow-h" data-z="s" points="' + (bx + 140) + ',' + (by + 262) + ' ' + (bx + 131) + ',' + (by + 245) + ' ' + (bx + 150) + ',' + (by + 246) + '"/></g>';
      chips += '<div class="zone-l" data-z="n" style="left:' + ((bx + 118) / G.w * 100).toFixed(1) + '%;top:' + ((by - 150) / G.h * 100).toFixed(1) + '%">Northern governorates<span>Expansion ambition</span></div>';
      chips += '<div class="zone-l" data-z="s" style="left:' + ((bx + 40) / G.w * 100).toFixed(1) + '%;top:' + ((by + 300) / G.h * 100).toFixed(1) + '%">Southern governorates<span>Expansion ambition</span></div>';
    }
    var pin = '<g class="pin" transform="translate(' + bx + ' ' + by + ')"><circle class="r1" r="9"/><circle class="r2" r="9"/><circle class="c" r="7"/></g>';
    chips += '<div class="map__chip" style="left:' + (bx / G.w * 100).toFixed(1) + '%;top:' + (by / G.h * 100).toFixed(1) + '%">Baghdad<small>' + (o.chip || 'Headquarters') + '</small></div>';
    // optional name tags laid over the map (hidden on small screens; the page lists the same names)
    (o.tags || []).forEach(function (t) {
      var g = G.govs.filter(function (x) { return x.id === t.id; })[0]; if (!g) return;
      chips += '<div class="map__tag" aria-hidden="true" style="left:' + ((g.cx + (t.dx || 0)) / G.w * 100).toFixed(1) + '%;top:' + ((g.cy + (t.dy || 0)) / G.h * 100).toFixed(1) + '%">' + t.t + '</div>';
    });
    return '<div class="map ' + (o.light ? 'map--light' : '') + (o.cls ? ' ' + o.cls : '') + '" data-map><div class="map__tip" aria-hidden="true"></div>' +
      '<svg viewBox="0 0 ' + G.w + ' ' + G.h + '" role="group" aria-label="' + (o.label || 'Map of Iraq with its 18 governorates; Baghdad marked') + '"><defs>' + clip + '</defs>' + paths + extra + arrows + pin + '</svg>' + chips + '</div>';
  }

  // ----- partner and group logos (transparent WEBP crops; always shown on white tiles) -----
  var LOGOS = {
    'g-zain': [471, 154, 'Zain Pharma Scientific Drug Bureau'], 'g-mecca': [296, 160, 'Mecca Group'], 'g-tmuz': [401, 186, 'TMUZ'],
    hiprove: [500, 258, 'Hi PROVE, Qingdao Hiprove Medical Technologies Co., Ltd'], imax: [562, 212, 'iMAX Diagnostic Imaging'],
    kwality: [370, 340, 'Kwality Pharmaceuticals Limited'], youkey: [244, 276, 'Youkey'], biozenta: [372, 370, 'Biozenta, human helping human'],
    rokit: [628, 244, 'ROKIT Healthcare'], aidex: [514, 116, 'AIDEX'], equil: [338, 210, 'equil'], fortex: [564, 178, 'FORTEX nutraceuticals'],
    orzax: [514, 180, 'ORZAX, Gift to Health'], afia: [466, 240, '\u0639\u0627\u0641\u064a\u0629', 'ar'], q: [244, 210, 'Q'],
    medicalpark: [692, 148, 'MEDICAL PARK'], sumer: [626, 180, 'SUMER MEDIA'], nippur: [562, 180, 'NIPPUR, for consultation and training']
  };
  function logo(key, alt) {
    var L = LOGOS[key]; if (!L) return '';
    return '<img src="img/logos/' + key + '.webp" width="' + L[0] + '" height="' + L[1] + '" alt="' + (alt != null ? alt : L[2]) + '"' + (L[3] && alt == null ? ' lang="' + L[3] + '"' : '') + ' loading="lazy" decoding="async">';
  }
  // a wall of logo tiles; items are keys, or {k, cap}
  function logoWall(items, label, cls) {
    return '<ul class="logos' + (cls ? ' ' + cls : '') + '" aria-label="' + (label || 'Logos') + '">' + items.map(function (it, i) {
      var k = typeof it === 'string' ? it : it.k, cap = typeof it === 'string' ? '' : (it.cap || '');
      return '<li class="logo-tile rv" style="--d:' + (i * 70) + 'ms"><div class="logo-tile__img">' + logo(k) + '</div>' + (cap ? '<small>' + cap + '</small>' : '') + '</li>';
    }).join('') + '</ul>';
  }

  // ----- world dot map with arcs to Baghdad -----
  function worldMap() {
    var W = window.ZP_GEO && window.ZP_GEO.world; if (!W) return '';
    var narrow = window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
    var vb = narrow ? { x: 556, y: 84, w: 296, h: 132 } : { x: 330, y: 50, w: 570, h: 250 };
    var p = W.places, pc = function (pt) { return { l: ((pt[0] - vb.x) / vb.w * 100).toFixed(2), t: ((pt[1] - vb.y) / vb.h * 100).toFixed(2) }; };
    var bg = pc(p.baghdad), qd = pc(p.qingdao), ind = pc(p.india);
    var mk = function (pt, hq) { return '<g class="pin" transform="translate(' + pt[0] + ' ' + pt[1] + ')">' + (hq ? '<circle class="r1" r="6"/><circle class="r2" r="6"/>' : '') + '<circle class="c" r="' + (hq ? 5 : 4) + '" ' + (hq ? '' : 'style="fill:#9b96d8"') + '/></g>'; };
    return '<div class="worldmap" id="worldMap"><svg viewBox="' + vb.x + ' ' + vb.y + ' ' + vb.w + ' ' + vb.h + '" role="img" aria-label="Dotted map of Asia and the Middle East with routes from China and India to Baghdad">' +
      '<path class="wdots" d="' + W.dots + '"/>' +
      '<path class="warc" pathLength="1" d="' + W.arcs.china + '"/><path class="warc b" pathLength="1" d="' + W.arcs.india + '"/>' +
      '<circle class="dot-anim" r="3.2" fill="#e6d295"><animateMotion dur="6s" repeatCount="indefinite" path="' + W.arcs.china + '"/></circle>' +
      '<circle class="dot-anim" r="3.2" fill="#e6d295"><animateMotion dur="5s" begin="1.2s" repeatCount="indefinite" path="' + W.arcs.india + '"/></circle>' +
      mk(p.qingdao, false) + mk(p.india, false) + mk(p.baghdad, true) + '</svg>' +
      '<div class="wchip wchip--hq" style="left:' + bg.l + '%;top:' + bg.t + '%">Baghdad<small>Zain Pharma</small></div>' +
      '<div class="wchip" style="left:' + qd.l + '%;top:' + qd.t + '%">Qingdao<small>China</small></div>' +
      '<div class="wchip" style="left:' + ind.l + '%;top:' + ind.t + '%">India</div></div>';
  }

  window.ZP = { ic: ic, mark: mark, head: head, chev: chev, statement: statement, pageHero: pageHero, seal: seal, radial: radial, flow: flow, donut: donut, popChart: popChart, popTable: popTable, iraqMap: iraqMap, worldMap: worldMap, logo: logo, logoWall: logoWall, ICONS: ICONS };
})();
