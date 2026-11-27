/* Zain Pharma pages, part 1: home, about, values, expertise, services.
   Copy follows the company profile (Zain_Pharma_2.pdf); site copy is kept only where the profile does not speak to the point. */
(function () {
  'use strict';
  var Z = window.ZP, ic = Z.ic, head = Z.head, chev = Z.chev, stmt = Z.statement;
  var P = window.ZP_PAGES = window.ZP_PAGES || {};

  var SERVICES = [
    { h: 'regulatory', i: 'clipboard', t: 'Regulatory Affairs', p: 'Product registration and full compliance with Iraqi health authorities — managing dossier preparation, MOH submissions, and import permissions.', span: 'b5' },
    { h: 'tenders', i: 'file', t: 'Tender & Direct Purchase', p: 'Comprehensive support for companies to participate in Iraq\'s public tenders and direct purchase opportunities with full compliance assurance.', tags: ['Tender files and documentation', 'KIMADIA coordination', 'Direct purchase contracts', 'Price studies and market analysis'], span: 'b7', tone: 'ink' },
    { h: 'government', i: 'landmark', t: 'Government Affairs', p: 'Managing processes with the Ministry of Health, Ministry of Trade, and Ministry of Foreign Affairs, supporting customs release and clearance documentation, and issuing official permits and approvals.', span: 'b4' },
    { h: 'market-access', i: 'map', t: 'Market Access Consulting', p: 'Strategic guidance for successful market entry into Iraq\'s pharmaceutical and healthcare sector — from analysis to execution.', span: 'b4' },
    { h: 'partners', i: 'badge', t: 'Business Representation', p: 'Acting as the official representative of international pharmaceutical companies, handling regulatory affairs and product registration with the MOH, and serving as a promotional office for scientific and medical promotion.', span: 'b4' },
    { h: 'partners', i: 'link', t: 'Partnership Development', p: 'Connecting global healthcare firms with local opportunities — building exclusive agencies and long-term commercial partnerships across Iraq.', span: 'b5', tone: 'ind' },
    { h: 'capabilities', i: 'package', t: 'Sales & Distribution', p: 'Supplying hospitals and laboratories, providing medical devices and supplies, after-sales services and maintenance, technical support and training, and follow-up on pharmaceutical and medical registration with the Ministry of Health.', span: 'b7', tone: 'ink' }
  ];

  var SECTORS = [
    { img: 'pharma.webp', i: 'pill', t: 'Pharmaceuticals', p: 'We support compliance with the strict standards of the Iraqi Ministry of Health in the registration and marketing of pharmaceuticals.', a: 'Iraqi Ministry of Health' },
    { img: 'generics.webp', i: 'clipboard', t: 'Generics', p: 'We have expertise in submitting and renewing registration files for generic medicines, with a focus on quality and pricing.', a: 'Quality and pricing' },
    { img: 'consumer.webp', i: 'leaf', t: 'Consumer Health', p: 'We support the registration of dietary supplements, cosmetic preparations, and personal care products in accordance with consumer product regulations.', a: 'Consumer product regulations' },
    { img: 'devices.webp', i: 'steth', t: 'Medical Devices', p: 'We provide comprehensive support for medical device registration, handling updates, and applying the guidelines set by the Medical Devices Authority.', a: 'Medical Devices Authority' }
  ];

  /* the five Zain Pharma partners per the profile (iMAX replaces ROKIT, which the profile lists under Mecca partners) */
  var PARTNERS = [
    { n: '01', k: 'hiprove', c: 'Qingdao Hiprove Medical Technologies', f: 'China · Medical Devices', g: 'dev' },
    { n: '02', k: 'imax', c: 'iMAX Diagnostic Imaging', f: 'Diagnostic Imaging', g: 'diag' },
    { n: '03', k: 'kwality', c: 'Kwality Pharmaceuticals Limited', f: 'Pharmaceuticals · India', g: 'pharma' },
    { n: '04', k: 'youkey', c: 'Youkey Medical', f: 'Medical Devices · Tech', g: 'dev' },
    { n: '05', k: 'biozenta', c: 'Biozenta — Human Helping Human', f: 'Healthcare · Biotech', g: 'health' }
  ];

  /* the group: three entities (profile pp. 17-18) */
  var GROUP = [
    { k: 'g-mecca', t: 'Mecca Scientific Bureau', short: 'Medical promotion, market access, logistics and supply chain',
      p: 'A Scientific Bureau that partners with international pharmaceutical companies, providing full support in medical promotion, market access, as well as logistics and supply chain operations to ensure seamless entry and sustainable growth in the Iraqi healthcare market.' },
    { k: 'g-zain', t: 'Zain Pharma', short: 'Regulatory affairs and product registration with the MOH',
      p: 'A Scientific Bureau in Iraq that acts as the official representative of international pharmaceutical companies, handling regulatory affairs and product registration with the MOH, while serving as a promotional office for scientific and medical promotion. It also ensures effective market access across both the public and private healthcare sectors.' },
    { k: 'g-tmuz', t: 'TMUZ', short: 'Branding, marketing campaigns, content and digital presence',
      p: 'The creative and business development arm, specialized in branding, marketing campaigns, content creation, digital presence, and event management.' }
  ];
  window.ZP_DATA = { SERVICES: SERVICES, SECTORS: SECTORS, PARTNERS: PARTNERS, GROUP: GROUP };

  function sectorCards() {
    return '<div class="sectors">' + SECTORS.map(function (s, i) {
      return '<article class="sector rv" style="--d:' + (i * 100) + 'ms"><div class="ph-img"><img src="img/' + s.img + '" alt="" loading="lazy" decoding="async"></div>' +
        '<div class="sector__body"><div class="ico">' + ic(s.i, 26) + '</div><h3>' + s.t + '</h3><p>' + s.p + '</p><div class="sector__auth">' + ic('badge', 16) + '<span>' + s.a + '</span></div></div></article>';
    }).join('') + '</div>';
  }

  function serviceCards() {
    return '<div class="bento">' + SERVICES.map(function (s, i) {
      var more = '<span class="more">Learn more ' + chev() + '</span>';
      var tags = s.tags ? '<ul class="tag-list">' + s.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' : '';
      var body = '<div class="ico">' + ic(s.i, 26) + '</div><h3>' + s.t + '</h3><p>' + s.p + '</p>' + tags + more;
      return '<a class="card ' + s.span + (s.tone ? ' card--' + s.tone : '') + ' rv" style="--d:' + (i * 70) + 'ms" href="#' + s.h + '">' + body + '</a>';
    }).join('') + '</div>';
  }

  function ctaBand() {
    return '<section class="cta-band sec"><div class="wrap"><div><span class="eyebrow">Get in touch</span><h2 class="rv">Ready to partner with <em>Iraq\'s trusted scientific drug bureau?</em></h2><p>Reach out — we\'re here to help.</p></div>' +
      '<div class="btns"><a class="btn btn--gold" href="#contact">Contact Us</a><a class="link" href="#partners">Our Global Partners ' + chev() + '</a></div></div></section>';
  }
  window.ZP_CTA = ctaBand;

  /* ---------------- HOME ---------------- */
  P.home = {
    title: 'Home',
    render: function () {
      return '' +
        '<section class="hero"><div class="wrap hero__in">' +
        '<span class="badge"><i class="pulse"></i>Baghdad, Iraq · MOH Licensed</span>' +
        '<h1 class="h1">Empowering <em>Market Access</em> in Iraq\'s Healthcare Sector</h1>' +
        '<p class="lead">Zain Pharma is a specialized company offering expert regulatory, tender business, and private market services across Iraq.</p>' +
        '<div class="hero__cta"><a class="btn btn--gold" href="#services">Our Services</a><a class="tlink" href="#contact">Get In Touch ' + chev() + '</a></div></div>' +
        '<div class="hero__media hero__media--art"><img src="img/hero-iraq.webp" width="1942" height="809" fetchpriority="high" alt="3D illustration of Iraqi landmarks in violet and gold: the spiral minaret of Samarra, the arch of Ctesiphon, the ziggurat of Ur and a golden-domed shrine beside a river" fetchpriority="high" decoding="async"></div>' +
        '<aside class="glance" aria-label="Zain Pharma at a glance"><div class="stats">' +
        '<div class="stat"><b data-count="3">3</b><span>Group entities</span></div>' +
        '<div class="stat"><b data-count="5">5</b><span>Global Partners</span></div>' +
        '<div class="stat"><b data-count="100" data-suffix="%">100%</b><span>MOH Compliant</span></div></div>' +
        '</aside></section>' +

        '<section class="sec sec--paper"><div class="wrap"><div class="duo"><div class="duo__h">' +
        '<span class="eyebrow">Who we are</span><h2 class="h2 rv">About <em>Zain Pharma</em></h2></div>' +
        '<div class="duo__b">' + stmt('Zain Pharma is a specialized company offering expert regulatory, tender business, and private market services across Iraq. Our experienced team provides end-to-end solutions to help pharmaceutical, medical device, and health product companies navigate Iraq\'s complex regulatory landscape, public procurement systems, and private healthcare market.', 'statement--sm') +
        '<p><a class="link" href="#about">More about Zain Pharma ' + chev() + '</a></p></div></div>' +
        '<div class="frame frame--wide rv" style="margin-top:clamp(48px,6vw,88px)"><img src="img/about.webp" alt="3D illustration of a modern boardroom with a long table, laptops and a river city view" loading="lazy" decoding="async">' + Z.seal() + '</div></div></section>' +

        '<section class="sec sec--ink"><div class="wrap">' + head('Our Group', 'Three entities, <em>one group</em>', 'Our Group is a leading integrated healthcare and business development institution in Iraq.') +
        Z.logoWall(GROUP.map(function (g) { return { k: g.k, cap: g.short }; }), 'The three entities of the group', 'logos--3') +
        '<p style="margin-top:36px;text-align:center"><a class="link" href="#group">Meet the group ' + chev() + '</a></p></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('What we offer', 'Our <em>Services</em>', 'End-to-end solutions across regulatory affairs, market access, tender business, and strategic partnership development.') + serviceCards() + '</div></section>' +

        '<section class="sec sec--paper"><div class="wrap">' + head('Sectors we serve', 'Industry <em>Expertise</em>', 'Comprehensive coverage across four major healthcare product categories in Iraq.') + sectorCards() +
        '<p style="margin-top:36px;text-align:center"><a class="link" href="#expertise">Explore our expertise ' + chev() + '</a></p></div></section>' +

        '<section class="sec sec--ink"><div class="wrap split"><div class="stack">' +
        '<span class="eyebrow">Future growth</span><h2 class="h2 rv">Our Expansion <em>Ambitions</em></h2>' +
        '<p class="lead rv">At Zain Pharma, we are driven by a clear vision to expand our presence beyond current boundaries. Our goal is to strengthen our footprint across all regions of Iraq and establish strategic partnerships across the Middle East and neighboring markets.</p>' +
        '<p style="padding-top:10px"><a class="btn btn--gold" href="#expansion">See the expansion plan</a></p></div>' +
        '<figure class="fig rv" style="margin:0">' + Z.iraqMap({ chip: 'Headquarters', label: 'Map of Iraq with its 18 governorates; Zain Pharma is headquartered in Baghdad' }) +
        '<figcaption>Iraq\'s 18 governorates. Hover or focus a governorate to see its name.</figcaption></figure></div></section>' +

        '<section class="sec sec--paper"><div class="wrap">' + head('Exclusive agencies & partnerships', 'Our Global <em>Partners</em>', 'We proudly collaborate with leading international pharmaceutical and medical device companies as their trusted partner in Iraq.') +
        Z.logoWall(PARTNERS.map(function (p) { return { k: p.k, cap: p.f }; }), 'Zain Pharma partners') +
        '<p style="margin-top:36px;text-align:center"><a class="link" href="#partners">Meet our partners ' + chev() + '</a></p></div></section>' +
        ctaBand();
    }
  };

  /* ---------------- ABOUT ---------------- */
  P.about = {
    title: 'About',
    render: function () {
      return Z.pageHero({
        crumbs: [{ t: 'About' }], title: 'About <em>Zain Pharma</em>', img: 'aerial.webp', pos: '50% 50%',
        lead: 'Zain Pharma is a specialized company offering expert regulatory, tender business, and private market services across Iraq.',
        tags: [{ h: 'values', t: 'Core Values' }, { h: 'expertise', t: 'Industry Expertise' }, { h: 'group', t: 'Our Group' }, { h: 'partners', t: 'Global Partners' }]
      }) +
        '<section class="sec sec--paper"><div class="wrap">' +
        stmt('Zain Pharma is a specialized company offering expert regulatory, tender business, and private market services across Iraq. Our experienced team provides end-to-end solutions to help pharmaceutical, medical device, and health product companies navigate Iraq\'s complex regulatory landscape, public procurement systems, and private healthcare market.', 'statement--l') +
        '<div class="split split--top" style="margin-top:clamp(40px,5vw,72px)"><p class="rv muted" style="font-size:clamp(18px,1.7vw,21px);line-height:1.45">Our expertise lies in navigating Iraq\'s complex regulatory requirements, facilitating product registration, and managing public procurement processes to ensure successful market entry and growth for our partners.</p>' +
        '<div class="frame rv" style="aspect-ratio:3/2"><img src="img/about.webp" alt="3D illustration of a modern boardroom with a long table, laptops and a river city view" loading="lazy" decoding="async">' + Z.seal() + '</div></div></div></section>' +

        '<section class="sec sec--ink"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Who we are</span><h2 class="h2 rv">Scientific <em>Excellence</em></h2></div>' +
        '<p class="lead rv" style="--d:120ms">We bridge the gap for global companies seeking market access in Iraq — providing clarity, speed, and confidence to navigate Iraq\'s dynamic pharmaceutical market with ease and success.</p></div>' +
        '<figure class="fig"><div class="bridge">' +
        '<div class="bridge__c rv"><span class="mono" style="color:var(--lav)">Global companies</span><h3>Pharmaceutical, medical device, and health product companies</h3><ul><li>Seeking market access in Iraq</li><li>Entering or expanding in the Iraqi market</li></ul></div>' +
        '<div class="bridge__a" aria-hidden="true"></div>' +
        '<div class="bridge__c bridge__c--mid rv" style="--d:120ms"><div style="width:44px">' + Z.mark(44, false, null, true) + '</div><span class="mono" style="color:var(--gold-hi)">Scientific Drug Bureau · Baghdad</span><h3>Zain Pharma</h3><ul><li>Expert regulatory services</li><li>Tender business services</li><li>Private market services</li></ul></div>' +
        '<div class="bridge__a" aria-hidden="true"></div>' +
        '<div class="bridge__c rv" style="--d:240ms"><span class="mono" style="color:var(--lav)">Iraq\'s healthcare market</span><h3>A rapidly evolving healthcare and pharmaceutical sector</h3><ul><li>Complex regulatory landscape</li><li>Public procurement systems</li><li>Private healthcare market</li></ul></div></div>' +
        '<figcaption>Zain Pharma sits between global healthcare companies and the Iraqi market, handling registration, procurement and supply.</figcaption></figure>' +
        '<p style="margin-top:56px;font:700 clamp(54px,9vw,130px)/1.1 var(--ar);color:#2d2a6b;text-align:center" dir="rtl" lang="ar" aria-label="Zain Pharma in Arabic">زيـن فـارمـا</p></div></section>' +

        '<section class="sec sec--paper"><div class="wrap"><div class="grid cols2">' +
        '<article class="card rv" style="padding:clamp(28px,4vw,52px);gap:20px"><div class="ico">' + ic('target', 26) + '</div><span class="eyebrow">Our Vision</span><p class="big">To become Iraq\'s leading regulatory and tender consultancy partner in the healthcare sector.</p></article>' +
        '<article class="card card--ink rv" style="--d:120ms;padding:clamp(28px,4vw,52px);gap:20px"><div class="ico">' + ic('bulb', 26) + '</div><span class="eyebrow">Our Mission</span><p class="big">To simplify regulatory and tender pathways for health sector companies and provide strategic, efficient, and reliable services to accelerate market access in Iraq.</p></article>' +
        '</div></div></section>' +

        '<section class="sec sec--mist" style="padding-block:clamp(48px,6vw,80px)"><div class="wrap">' +
        '<div style="display:flex;flex-wrap:wrap;gap:20px 40px;justify-content:space-between;align-items:center"><div><span class="eyebrow">What drives us</span><p class="h3" style="margin-top:12px">Our Core Values</p></div><div style="display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center"><a class="btn btn--ink" href="#values">Read our values</a><a class="link" href="#expertise">Industry Expertise ' + chev() + '</a></div></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:20px 40px;justify-content:space-between;align-items:center;margin-top:clamp(28px,3.4vw,44px);padding-top:clamp(28px,3.4vw,44px);border-top:1px solid var(--line-l)"><div><span class="eyebrow">Our Group</span><p class="h3" style="margin-top:12px;max-width:30ch">Mecca Scientific Bureau, Zain Pharma and TMUZ: three complementary entities.</p></div><div style="display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center"><a class="btn btn--ink" href="#group">Meet the group</a><a class="link" href="#structure">Organizational Structure ' + chev() + '</a></div></div>' +
        '</div></section>' +
        ctaBand();
    }
  };

  /* ---------------- VALUES ---------------- */
  var VALUES = [
    { i: 'users', t: 'Client-Centric' },
    { i: 'target', t: 'Precision' },
    { i: 'badge', t: 'Regulatory Excellence' },
    { i: 'shield', t: 'Confidentiality' },
    { i: 'scale', t: 'Integrity' }
  ];
  P.values = {
    title: 'Core Values',
    render: function () {
      var nodes = VALUES.map(function (v, i) {
        return { a: [-90, -18, 54, 126, 198][i], html: '<span class="k">Value ' + String(i + 1).padStart(2, '0') + '</span><div class="ico">' + ic(v.i, 26) + '</div><h3>' + v.t + '</h3>' };
      });
      return Z.pageHero({
        crumbs: [{ t: 'About', h: 'about' }, { t: 'Core Values' }], title: 'Our Core <em>Values</em>', img: 'pearls.webp', pos: '50% 50%',
        lead: 'Five principles that define how we work and what we stand for in Iraq\'s healthcare landscape.',
        tags: [{ h: 'about', t: 'About Us' }, { h: 'expertise', t: 'Industry Expertise' }]
      }) +
        '<section class="sec sec--ink"><div class="wrap">' + head('What drives us', 'Five principles, <em>one bureau</em>', 'The five values, arranged around the Zain Pharma mark.') +
        '<figure class="fig">' + Z.radial({ label: 'The five core values of Zain Pharma arranged around its mark', rx: 37, ry: 38, nodes: nodes, center: '<div style="width:56%">' + Z.mark(0, false) + '</div><b>Zain Pharma</b>' }) +
        '<figcaption style="text-align:center;margin-inline:auto">Client-Centric, Precision, Regulatory Excellence, Confidentiality and Integrity.</figcaption></figure></div></section>' +
        '<section class="sec sec--paper"><div class="wrap split split--top"><div class="stack"><span class="eyebrow">In one line</span>' +
        stmt('Trusted pharmaceutical and medical device solutions in Iraq — through regulatory excellence, ethical promotion, and reliable partnerships that improve patient outcomes.') + '</div>' +
        '<div style="display:grid;gap:14px"><a class="card rv" href="#expertise"><span class="num">Next</span><h3>Industry Expertise</h3><p>Comprehensive coverage across four major healthcare product categories in Iraq.</p><span class="more">Explore ' + chev() + '</span></a>' +
        '<a class="card rv" href="#services" style="--d:100ms"><span class="num">Then</span><h3>Our Services</h3><p>End-to-end solutions across regulatory affairs, market access, tender business, and strategic partnership development.</p><span class="more">Explore ' + chev() + '</span></a></div></div></section>' +
        ctaBand();
    }
  };

  /* ---------------- EXPERTISE ---------------- */
  P.expertise = {
    title: 'Industry Expertise',
    render: function () {
      return Z.pageHero({
        crumbs: [{ t: 'About', h: 'about' }, { t: 'Industry Expertise' }], title: 'Industry <em>Expertise</em>', img: 'about.webp', pos: '50% 50%',
        lead: 'Comprehensive coverage across four major healthcare product categories in Iraq.',
        tags: [{ h: 'regulatory', t: 'Regulatory Affairs' }, { h: 'services', t: 'Our Services' }]
      }) +
        '<section class="sec sec--paper"><div class="wrap">' + head('Sectors we serve', 'Four categories, <em>one standard</em>', 'Every product is registered against the rules of the authority that governs it.') + sectorCards() + '</div></section>' +
        '<section class="sec sec--ink"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">How the categories connect</span><h2 class="h2 rv">One regulatory <em>pathway</em></h2></div><p class="lead rv" style="--d:120ms">Whichever category a product belongs to, it reaches the Iraqi market through registration and full compliance with Iraqi health authorities.</p></div>' +
        '<figure class="fig"><div class="bridge bridge--2">' +
        '<div class="bridge__c rv"><span class="mono" style="color:var(--lav)">Product categories</span><ul>' + SECTORS.map(function (s) { return '<li>' + s.t + '</li>'; }).join('') + '</ul></div>' +
        '<div class="bridge__a" aria-hidden="true"></div>' +
        '<a class="bridge__c bridge__c--mid rv" href="#regulatory" style="--d:120ms;text-decoration:none"><span class="mono" style="color:var(--gold-hi)">Regulatory Affairs</span><h3>Product registration and full compliance with Iraqi health authorities</h3><p style="font-size:15.5px">Managing dossier preparation, MOH submissions, and import permissions.</p><span class="more" style="margin-top:auto;display:inline-flex;gap:4px;align-items:center;color:var(--gold-hi);font-weight:600">See the pathway ' + chev() + '</span></a></div>' +
        '<figcaption>Pharmaceuticals, generics, consumer health products and medical devices share one route to market: registration with the relevant Iraqi authority.</figcaption></figure></div></section>' +
        ctaBand();
    }
  };

  /* ---------------- SERVICES ---------------- */
  P.services = {
    title: 'Our Services',
    render: function () {
      var order = [{ i: 'clipboard', t: 'Regulatory Affairs', h: 'regulatory' }, { i: 'file', t: 'Tender & Direct Purchase', h: 'tenders' }, { i: 'landmark', t: 'Government Affairs', h: 'government' }, { i: 'map', t: 'Market Access Consulting', h: 'market-access' }, { i: 'badge', t: 'Business Representation', h: 'partners' }, { i: 'link', t: 'Partnership Development', h: 'partners' }, { i: 'package', t: 'Sales & Distribution', h: 'capabilities' }];
      var nodes = order.map(function (s, i) {
        return { a: [-90, -38.57, 12.86, 64.29, 115.71, 167.14, 218.57][i], h: s.h, html: '<div class="ico">' + ic(s.i, 26) + '</div><h3>' + s.t + '</h3><span class="k">Open ›</span>' };
      });
      return Z.pageHero({
        crumbs: [{ t: 'Services' }], title: 'Our <em>Services</em>', img: 'services.webp', pos: '50% 50%',
        lead: 'End-to-end solutions across regulatory affairs, market access, tender business, and strategic partnership development.',
        tags: [{ h: 'regulatory', t: 'Regulatory Affairs' }, { h: 'tenders', t: 'Tender & Direct Purchase' }, { h: 'government', t: 'Government Affairs' }, { h: 'capabilities', t: 'Provided Services' }]
      }) +
        '<section class="sec sec--ink"><div class="wrap">' + head('What we offer', 'Seven services, <em>one bureau</em>', 'Select a service to open its page.') +
        '<figure class="fig">' + Z.radial({ cls: 'rad--7', label: 'The seven Zain Pharma services arranged around the bureau', rx: 37, ry: 38, nodes: nodes, center: '<div style="width:54%">' + Z.mark(0, false) + '</div><b>Zain Pharma</b>' }) +
        '<figcaption style="text-align:center;margin-inline:auto">Business Representation and Partnership Development lead to the partners page; Sales &amp; Distribution leads to the operational services.</figcaption></figure></div></section>' +
        '<section class="sec sec--mist"><div class="wrap">' + head('In detail', 'What each service <em>covers</em>') + serviceCards() + '</div></section>' +
        '<section class="sec sec--paper" style="padding-block:clamp(48px,6vw,80px)"><div class="wrap" style="display:flex;flex-wrap:wrap;gap:20px 40px;justify-content:space-between;align-items:center"><div><span class="eyebrow">Service detail</span><p class="h3" style="margin-top:12px;max-width:34ch">Provided Services: a complete breakdown of operational services across Iraq\'s healthcare supply chain.</p></div><div style="display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center"><a class="btn btn--ink" href="#capabilities">See Provided Services</a><a class="link" href="#government">Government Affairs ' + chev() + '</a></div></div></section>' +
        ctaBand();
    }
  };
})();
