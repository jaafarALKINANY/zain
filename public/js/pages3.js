/* Zain Pharma pages, part 3: our group, organizational structure, market coverage.
   Copy comes from the company profile (Zain_Pharma_2.pdf, pp. 17-27). Headcounts are shown exactly as the profile gives them;
   nothing is totalled or estimated. The profile lists each team as a flat list, so the General Manager is drawn above the teams for readability. */
(function () {
  'use strict';
  var Z = window.ZP, ic = Z.ic, head = Z.head, chev = Z.chev, stmt = Z.statement;
  var P = window.ZP_PAGES = window.ZP_PAGES || {};
  var D = window.ZP_DATA, CTA = window.ZP_CTA;

  function li(icon, text) { return '<li>' + ic(icon, 18) + '<span>' + text + '</span></li>'; }
  // numbered card; the number is optional
  function ncard(o, i) {
    return '<div class="card hov rv' + (o.cls ? ' ' + o.cls : '') + '" style="--d:' + ((i || 0) * 80) + 'ms"><div class="ico">' + ic(o.i, 26) + '</div>' + (o.n ? '<span class="num">' + o.n + '</span>' : '') + '<h3>' + o.t + '</h3>' + (o.p ? '<p>' + o.p + '</p>' : '') + '</div>';
  }
  function lnk(h, i, t, p) {
    return '<a class="card rv" href="#' + h + '"><div class="ico">' + ic(i, 26) + '</div><h3>' + t + '</h3><p>' + p + '</p><span class="more">Learn more ' + chev() + '</span></a>';
  }

  /* one department card: rows are {n: count, t: role} or {t: role} (a dot marks a role the profile lists without a number) */
  function dept(o, i) {
    var rows = (o.rows || []).map(function (r) {
      return '<li>' + (r.n ? '<b>' + r.n + '</b>' : '<i aria-hidden="true"></i>') + '<span>' + r.t + '</span></li>';
    }).join('');
    return '<div class="dept' + (o.cls ? ' ' + o.cls : '') + ' rv" style="--d:' + ((i || 0) * 90) + 'ms' + (o.style ? ';' + o.style : '') + '"><div class="ico">' + ic(o.i, 22) + '</div><h3>' + o.t + '</h3>' + (rows ? '<ul>' + rows + '</ul>' : '') + '</div>';
  }
  function org(topIcon, topTitle, depts) {
    return '<div class="org"><div class="org__top rv"><span class="ico">' + ic(topIcon, 22) + '</span>' + topTitle + '</div><div class="org__row">' + depts.map(dept).join('') + '</div></div>';
  }
  function bars(rows, label) {
    var max = Math.max.apply(null, rows.map(function (r) { return r.v; }));
    return '<ul class="bars" aria-label="' + label + '">' + rows.map(function (r, i) {
      return '<li style="--i:' + i + '"><span class="bars__l">' + r.t + '</span><span class="bars__t" aria-hidden="true"><span class="bars__b" style="--w:' + (r.v / max * 100).toFixed(1) + '%"></span></span><span class="bars__v" data-count="' + r.v + '">' + r.v + '</span></li>';
    }).join('') + '</ul>';
  }

  /* ---------------- OUR GROUP ---------------- */
  P.group = {
    title: 'Our Group',
    render: function () {
      return Z.pageHero({
        crumbs: [{ t: 'About', h: 'about' }, { t: 'Our Group' }], title: 'Our <em>Group</em>', img: 'aerial.webp?v=2', pos: '50% 28%',
        lead: 'Our Group is a leading integrated healthcare and business development institution in Iraq. The group combines three complementary entities that together provide regulatory expertise, scientific promotion, and marketing innovation.',
        tags: [{ h: 'structure', t: 'Organizational Structure' }, { h: 'partners', t: 'Global Partners' }, { h: 'coverage', t: 'Market Coverage' }]
      }) +
        '<section class="sec sec--paper"><div class="wrap">' + head('About the Group', 'Three entities, <em>one group</em>', 'Mecca Scientific Bureau, Zain Pharma and TMUZ.') +
        '<div class="grid cols3">' + D.GROUP.map(function (g, i) {
          return '<article class="card ent rv" style="--d:' + (i * 100) + 'ms"><div class="ent__logo">' + Z.logo(g.k) + '</div><h3>' + g.t + '</h3><p>' + g.p + '</p></article>';
        }).join('') + '</div></div></section>' +

        '<section class="sec sec--ink"><div class="wrap split"><div class="stack">' +
        stmt('Together, the group ensures seamless entry and sustainable growth for pharmaceutical and medical products in the Iraqi market.') + '</div>' +
        '<div class="stack"><p class="lead rv" style="color:var(--on-dark2)">A unique combination of regulatory, scientific, and marketing capabilities under one corporate group.</p>' +
        '<p class="rv" style="display:flex;flex-wrap:wrap;align-items:center;gap:16px 28px"><a class="btn btn--gold" href="#structure">Organizational Structure</a><a class="link" href="#partners">Our Partners ' + chev() + '</a></p></div></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('Inside the group', 'Explore how it <em>works</em>') +
        '<div class="grid cols3">' +
        lnk('structure', 'users', 'Organizational Structure', 'The teams of Zain Pharma, Mecca Scientific Bureau and TMUZ.') +
        lnk('coverage', 'map', 'Market Coverage', 'Private sector presence and established public sector access across Iraq.') +
        lnk('partners', 'badge', 'Our Partners', 'The partners of Zain Pharma, Mecca and TMUZ.') +
        '</div></div></section>' +
        CTA();
    }
  };

  /* ---------------- ORGANIZATIONAL STRUCTURE ---------------- */
  P.structure = {
    title: 'Organizational Structure',
    render: function () {
      /* profile p.20 */
      var zain = [
        { i: 'wrench', t: 'Technical Department', rows: [{ n: 2, t: 'Biomedical Engineers' }, { n: 1, t: 'Product Specialist' }] },
        { i: 'clipboard', t: 'Regulatory Affairs', rows: [{ n: 4, t: 'Officers' }, { n: 1, t: 'Pharmacist specialized in Kimadia' }] },
        { i: 'trend', t: 'Market &amp; Commercial', rows: [{ n: 2, t: 'Market Analysis Pharmacists' }, { t: 'Market Access Manager' }, { t: 'Business Development Officer' }] },
        { i: 'folder', t: 'Administrative &amp; Finance Teams', style: 'align-self:start' }
      ];
      /* profile p.19: roles in the order listed (left column, then right column) */
      var mecca = [
        { t: 'CEO' }, { t: 'COO' }, { t: 'Business Development Manager' }, { n: 3, t: 'Product Knowledge Managers' }, { n: 3, t: 'Sales Managers' },
        { n: 6, t: 'Supervisors' }, { n: 24, t: 'Medical Representatives' }, { n: 4, t: 'Commercial Representatives' }, { n: 4, t: 'Product Specialists' },
        { t: 'Marketing Manager' }, { t: 'Training &amp; Medical Education Officer' }, { t: 'HR Manager' }, { n: 2, t: 'Accountants' }
      ];
      var counted = [
        { t: 'Medical Representatives', v: 24 }, { t: 'Supervisors', v: 6 }, { t: 'Commercial Representatives', v: 4 }, { t: 'Product Specialists', v: 4 },
        { t: 'Sales Managers', v: 3 }, { t: 'Product Knowledge Managers', v: 3 }, { t: 'Accountants', v: 2 }
      ];
      /* profile p.21 */
      var tmuz = [
        { i: 'star', t: 'Management', rows: [{ t: 'Marketing Manager' }, { t: 'Account Manager' }, { t: 'Creative Director' }] },
        { i: 'users', t: 'Social Media Team', rows: [{ n: 3, t: 'Specialists' }, { t: 'Media Buyer' }, { t: 'Community Manager' }] },
        { i: 'monitor', t: 'Media Production Team', rows: [{ n: 3, t: 'Photographers' }, { n: 2, t: 'Video Editors' }, { n: 1, t: 'Motion Designer' }] },
        { i: 'bulb', t: 'Design &amp; Content Team', rows: [{ n: 2, t: 'Graphic Designers' }, { t: 'Copywriter' }, { t: 'Content Creator/Script Writer' }] }
      ];
      return Z.pageHero({
        crumbs: [{ t: 'About', h: 'about' }, { t: 'Organizational Structure' }], title: 'Organizational <em>Structure</em>', img: 'about.webp?v=2', pos: '50% 62%',
        lead: 'The teams behind the group\'s three entities: Zain Pharma, Mecca Scientific Bureau and TMUZ.',
        tags: [{ h: 'group', t: 'Our Group' }, { h: 'coverage', t: 'Market Coverage' }, { h: 'contact', t: 'Contact Us' }]
      }) +
        '<section class="sec sec--paper"><div class="wrap">' + head('Zain Pharma', 'A General Manager <em>and four teams</em>') +
        '<figure class="fig">' + org('badge', 'General Manager', zain) + '<figcaption style="text-align:center;margin-inline:auto">Headcounts as listed. A dot marks a role listed without a number.</figcaption></figure></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('Mecca Scientific Bureau', 'Headcount <em>by role</em>') +
        '<div class="grid cols2" style="align-items:start">' +
        dept({ i: 'users', t: 'Roles', rows: mecca }, 0) +
        '<figure class="panel fig rv" style="--d:120ms"><div class="panel__h"><h3>Roles with a stated headcount</h3><span class="mono">People per role</span></div>' + bars(counted, 'Mecca Scientific Bureau headcount by role') +
        '<figcaption>Roles listed without a number, such as the CEO and COO, are not charted.</figcaption></figure>' +
        '</div></div></section>' +

        '<section class="sec sec--paper"><div class="wrap">' + head('TMUZ', 'Marketing &amp; <em>Business Development</em>') +
        '<figure class="fig">' + org('badge', 'General Manager', tmuz) +
        '<div class="support rv" style="margin-top:18px"><span class="ico">' + ic('scale', 20) + '</span>HR, Operations &amp; Legal Support</div>' +
        '<figcaption style="text-align:center;margin-inline:auto">Headcounts as listed. A dot marks a role listed without a number.</figcaption></figure></div></section>' +
        CTA();
    }
  };

  /* ---------------- MARKET COVERAGE ---------------- */
  P.coverage = {
    title: 'Market Coverage',
    render: function () {
      var advantages = [
        { i: 'building', t: 'Integrated Structure', p: 'A unique combination of regulatory, scientific, and marketing capabilities under one corporate group.' },
        { i: 'trend', t: 'Track Record', p: 'Proven success in introducing international pharmaceutical and medical brands to Iraq and elevating them to top-selling status.' },
        { i: 'map', t: 'Nationwide Reach', p: 'Strong on-ground presence across all Iraqi provinces.' },
        { i: 'bulb', t: 'Innovation in Marketing', p: 'Through TMUZ, the group offers advanced digital campaigns, creative media production, and market-driven strategies.' },
        { i: 'link', t: 'Trusted Partnerships', p: 'Established collaborations with international pharmaceutical, nutraceutical, and medical device companies.' },
        { i: 'grad', t: 'Scientific Credibility', p: 'Backed by a network of KOLs and continuous medical education programs.' }
      ];
      var local = ['Iraqi Diabetes Association', 'Iraqi Cardiology Society', 'Iraqi Pharmacists Syndicate Events', 'University medical and scientific conferences'];
      var intl = ['Arab Health (Dubai)', 'CPhI Middle East', 'Specialized global therapeutic congresses'];
      var named = ['IQ-BA', 'IQ-NA', 'IQ-KA', 'IQ-NI'], kurd = ['IQ-DA', 'IQ-AR', 'IQ-SU'], hl = {};
      named.forEach(function (id) { hl[id] = 'hl'; });
      kurd.forEach(function (id) { hl[id] = 'hk'; });
      var map = Z.iraqMap({
        light: true, cls: 'map--cov', chip: 'Headquarters', hl: hl,
        names: { 'IQ-BA': 'Basra', 'IQ-NA': 'Najaf', 'IQ-NI': 'Ninawa (Mosul)', 'IQ-DA': 'Duhok (Kurdistan Region)', 'IQ-AR': 'Erbil (Kurdistan Region)', 'IQ-SU': 'Sulaymaniyah (Kurdistan Region)' },
        tags: [{ id: 'IQ-BA', t: 'Basra' }, { id: 'IQ-NA', t: 'Najaf' }, { id: 'IQ-KA', t: 'Karbala', dx: -34 }, { id: 'IQ-NI', t: 'Mosul' }, { id: 'IQ-AR', t: 'Kurdistan Region', dx: 28, dy: -26 }],
        label: 'Map of Iraq. Baghdad is marked as headquarters; Basra, Najaf, Karbala, Ninawa (Mosul) and the Kurdistan Region governorates of Duhok, Erbil and Sulaymaniyah are highlighted as areas the sales team covers.'
      });
      var legend = [
        { c: '#6a63de', b: 'Baghdad', s: 'Headquarters' },
        { c: '#a9a5f0', b: 'Basra, Najaf, Karbala and Mosul', s: 'Mosul is in Ninawa governorate' },
        { c: '#e3c76a', b: 'Kurdistan Region', s: 'Shown as the Duhok, Erbil and Sulaymaniyah governorates' }
      ];
      return Z.pageHero({
        crumbs: [{ t: 'Services', h: 'services' }, { t: 'Market Coverage' }], title: 'Market <em>Coverage</em>', img: 'hero-iraq.webp?v=2', pos: '50% 50%',
        lead: 'Presence across the private sector and established access to the public sector, backed by a nationwide network of medical representatives, supervisors, and sales managers.',
        tags: [{ h: 'market-access', t: 'Market Access' }, { h: 'structure', t: 'Organizational Structure' }, { h: 'group', t: 'Our Group' }]
      }) +
        '<section class="sec sec--paper"><div class="wrap">' + head('Market Coverage', 'Private and <em>public sector</em>') +
        '<div class="grid cols2">' +
        ncard({ i: 'building', n: '01', t: 'Private Sector', p: 'Presence across pharmacies, private hospitals, polyclinics, and diagnostic centers.' }, 0) +
        ncard({ i: 'landmark', n: '02', t: 'Public Sector', p: 'Established access through Kimadia (MOH Iraq) and Kurdistan MOH, enabling tender participation, registration of products, and nationwide public hospital coverage.' }, 1) +
        '</div></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('Sales Team', 'On the ground <em>across Iraq</em>', 'A nationwide network of medical representatives, supervisors, and sales managers covering Baghdad, Basra, Najaf, Karbala, Kurdistan Region, Mosul, and all major governorates. The team ensures full access to hospitals, pharmacies, clinics, and healthcare providers.') +
        '<div class="grid cols2" style="align-items:center">' +
        '<figure class="panel fig rv"><div class="panel__h"><h3>Where the sales team covers</h3><span class="mono">Areas named</span></div>' + map +
        '<figcaption>Hover or focus a governorate to see its name. Boundaries: geoBoundaries ADM1, simplified.</figcaption></figure>' +
        '<div class="rv" style="--d:120ms"><ul class="cov-legend" aria-label="Map key">' + legend.map(function (l) {
          return '<li><i style="background:' + l.c + '" aria-hidden="true"></i><div><b>' + l.b + '</b><span>' + l.s + '</span></div></li>';
        }).join('') + '</ul>' +
        '<p style="margin-top:22px;font-size:15px;color:var(--tx2)">The team also covers all major governorates; the map highlights only the areas named.</p></div>' +
        '</div></div></section>' +

        '<section class="sec sec--paper"><div class="wrap">' + head('Sales, Marketing, and Medical Advisors', 'The teams <em>behind the coverage</em>') +
        '<div class="grid cols2">' +
        ncard({ i: 'monitor', t: 'Marketing Team (via TMUZ)', p: 'Provides strategic planning, creative campaign design, content creation, digital and offline marketing, and execution of both corporate and product-specific campaigns.' }, 0) +
        ncard({ i: 'steth', t: 'Medical Advisors', p: 'A professional network of consultant physicians and Key Opinion Leaders (KOLs) in endocrinology, cardiology, internal medicine, and other specialties, supporting scientific credibility, product launches, training programs, and CME activities.' }, 1) +
        '</div></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('Events', 'Congress <em>Participation</em>') +
        '<div class="grid cols2" style="align-items:start">' +
        '<div class="rv"><span class="eyebrow">Local</span><h3 class="h3" style="margin:14px 0 22px">Local Congresses</h3><ul class="checks">' + local.map(function (t) { return li('check', t); }).join('') + '</ul></div>' +
        '<div class="rv" style="--d:120ms"><span class="eyebrow">Abroad</span><h3 class="h3" style="margin:14px 0 22px">Regional &amp; International Attendance</h3><ul class="checks">' + intl.map(function (t) { return li('check', t); }).join('') + '</ul></div>' +
        '</div></div></section>' +

        '<section class="sec sec--ink"><div class="wrap">' + head('Additional Information', 'Competitive <em>Advantages</em>') +
        '<div class="grid cols3">' + advantages.map(function (a, i) { return ncard({ i: a.i, n: String(i + 1).padStart(2, '0'), t: a.t, p: a.p, cls: 'card--d' }, i); }).join('') + '</div></div></section>' +
        CTA();
    }
  };
})();
