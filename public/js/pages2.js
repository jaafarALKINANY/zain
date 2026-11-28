/* Zain Pharma pages, part 2: regulatory, tenders, market access, government, partners, expansion, provided services, contact.
   Copy follows the company profile (Zain_Pharma_2.pdf); site copy is kept only where the profile does not speak to the point.
   Diagrams are drawn only from that copy. */
(function () {
  'use strict';
  var Z = window.ZP, ic = Z.ic, head = Z.head, chev = Z.chev, stmt = Z.statement;
  var P = window.ZP_PAGES = window.ZP_PAGES || {};
  var D = window.ZP_DATA, CTA = window.ZP_CTA;

  function li(icon, text) { return '<li>' + ic(icon, 18) + '<span>' + text + '</span></li>'; }
  function svc(title) { return D.SERVICES.filter(function (x) { return x.t === title; })[0]; }
  // numbered card whose headline is the profile's own wording; an optional secondary line carries the site's elaboration
  function ncard(o, i) {
    return '<div class="card hov rv" style="--d:' + ((i || 0) * 80) + 'ms"><div class="ico">' + ic(o.i, 26) + '</div><span class="num">' + o.n + '</span><h3>' + o.t + '</h3>' + (o.p ? '<p>' + o.p + '</p>' : '') + '</div>';
  }
  function card(o, i) {
    var tag = o.h ? 'a' : 'div';
    return '<' + tag + ' class="card rv' + (o.h ? '' : ' hov') + '" style="--d:' + ((i || 0) * 80) + 'ms"' + (o.h ? ' href="#' + o.h + '"' : '') + '>' +
      (o.i ? '<div class="ico">' + ic(o.i, 26) + '</div>' : '') + (o.n ? '<span class="num">' + o.n + '</span>' : '') +
      (o.t ? '<h3>' + o.t + '</h3>' : '') + '<p>' + o.p + '</p>' + (o.h ? '<span class="more">' + (o.m || 'Learn more') + ' ' + chev() + '</span>' : '') + '</' + tag + '>';
  }

  /* ---------------- REGULATORY ---------------- */
  P.regulatory = {
    title: 'Regulatory Affairs',
    render: function () {
      var steps = [
        { t: 'Dossier preparation', p: 'Product registration dossier preparation and submission' },
        { t: 'MOH submission', p: 'Managing MOH submissions, with full compliance with Iraqi health authorities' },
        { t: 'MOH inspection', p: 'MOH inspection coordination' },
        { t: 'Approval follow-up', p: 'Follow-up on pharmaceutical and medical registration with the Ministry of Health' },
        { t: 'Import license and trade permit', p: 'Import license and trade permit management' },
        { t: 'Customs release', p: 'Supporting customs release and clearance documentation' }
      ];
      var scope = [
        'Registration of pharmaceuticals, medical devices, and dietary supplements',
        'Renewal of registration certificates',
        'Modification of post-approval files (Post-Approval Changes)',
        'Inclusion of products in the national and essential drug lists',
        'Submission of pre-registration hardship justifications',
        'Issuance of import licenses',
        'Organizing non-objection letters for cosmetic products'
      ];
      var rows = D.SECTORS.map(function (s) {
        return '<tr><td class="pn">' + s.t + '</td><td class="fo">' + s.a + '</td><td style="color:var(--muted);font-size:16px;max-width:60ch">' + s.p + '</td></tr>';
      }).join('');
      return Z.pageHero({
        crumbs: [{ t: 'Services', h: 'services' }, { t: 'Regulatory Affairs' }], title: 'Regulatory <em>Affairs</em>', img: 'regulatory.webp?v=2', pos: '50% 58%',
        lead: 'Product registration and full compliance with Iraqi health authorities — managing dossier preparation, MOH submissions, and import permissions.',
        tags: [{ h: 'government', t: 'Government Affairs' }, { h: 'expertise', t: 'Industry Expertise' }, { h: 'tenders', t: 'Tender & Direct Purchase' }]
      }) +
        '<section class="sec sec--ink"><div class="wrap">' + head('The route to market', 'From dossier to <em>customs release</em>', 'Six stages drawn from the regulatory services Zain Pharma lists, arranged as one route.') +
        '<figure class="fig">' + Z.flow(steps) + '<figcaption style="margin-top:34px">The stages come from Zain Pharma\'s own service descriptions. Their order here is illustrative.</figcaption></figure></div></section>' +

        '<section class="sec sec--paper"><div class="wrap duo"><div class="duo__h"><span class="eyebrow">Scope</span><h2 class="h2 rv">What the service <em>covers</em></h2></div>' +
        '<div class="duo__b"><ul class="checks rv">' + scope.map(function (t) { return li('check', t); }).join('') + '</ul></div></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('How each category is handled', 'Registration by <em>product category</em>', 'Comprehensive coverage across four major healthcare product categories in Iraq.') +
        '<div class="tbl-wrap rv"><table class="tbl tbl--stack"><caption class="sr">Product categories, the basis each is registered against, and the support Zain Pharma provides</caption><thead><tr><th scope="col">Category</th><th scope="col">Basis</th><th scope="col">Support</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<p style="margin-top:32px;text-align:center"><a class="link" href="#government">Permits and approvals sit with Government Affairs ' + chev() + '</a></p></div></section>' +
        CTA();
    }
  };

  /* ---------------- TENDERS ---------------- */
  P.tenders = {
    title: 'Tender & Direct Purchase',
    render: function () {
      var lanes = [
        { i: 'file', t: 'Public tender submissions', s: ['Iraq\'s public tenders', 'Tender document preparation and competitive bidding support'] },
        { i: 'users', t: 'Direct purchase coordination', s: ['Direct purchase opportunities', 'Direct purchase negotiations with public health institutions'] },
        { i: 'building', t: 'Private sector procurement', s: ['Private sector procurement support'] }
      ];
      var items = [
        { n: '01', i: 'file', t: 'Preparation of tender files and required documentation' },
        { n: '02', i: 'landmark', t: 'Full coordination with KIMADIA for product registration and tender participation' },
        { n: '03', i: 'stamp', t: 'Organizing direct purchase contracts and internal sales mechanisms within KIMADIA' },
        { n: '04', i: 'bars', t: 'Assisting with price studies and market analysis prior to submission' }
      ];
      return Z.pageHero({
        crumbs: [{ t: 'Services', h: 'services' }, { t: 'Tender &amp; Direct Purchase' }], title: 'Tender <em>&amp; Direct Purchase</em>', img: 'tenders.webp?v=2', pos: '50% 50%',
        lead: 'Comprehensive support for companies to participate in Iraq\'s public tenders and direct purchase opportunities with full compliance assurance.',
        tags: [{ h: 'government', t: 'Government Affairs' }, { h: 'regulatory', t: 'Regulatory Affairs' }, { h: 'capabilities', t: 'Provided Services' }]
      }) +
        '<section class="sec sec--ink"><div class="wrap">' + head('Three routes', 'How tenders are <em>covered</em>', 'Each route ends in the same place: full compliance assurance.') +
        '<figure class="fig"><div class="lanes">' + lanes.map(function (l, i) {
          return '<div class="lane rv" style="--d:' + (i * 100) + 'ms"><div class="lane__h"><div class="ico">' + ic(l.i, 28) + '</div><h3>' + l.t + '</h3></div><div class="lane__b">' +
            l.s.map(function (x) { return '<div class="step">' + x + '</div>'; }).join('') + '</div></div>';
        }).join('') + '<div class="lanes__end"><span>Full compliance assurance</span></div></div>' +
        '<figcaption style="margin-top:22px">Drawn from the Tender &amp; Direct Purchase service description and the Regulatory &amp; Procurement list.</figcaption></figure></div></section>' +

        '<section class="sec sec--paper"><div class="wrap">' + head('Scope', 'What the service <em>covers</em>') +
        '<div class="grid cols2">' + items.map(ncard).join('') + '</div></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('Connected services', 'Tenders connect to <em>the rest of the bureau</em>') +
        '<div class="grid cols3">' + [
          { h: 'government', i: 'stamp', t: 'Government procurement authorizations', p: 'Issuing official permits and approvals — including product import licenses, scientific bureau certifications, and government procurement authorizations.', m: 'Government Affairs' },
          { h: 'regulatory', i: 'clipboard', t: 'Regulatory Affairs', p: 'Product registration and full compliance with Iraqi health authorities — managing dossier preparation, MOH submissions, and import permissions.', m: 'See the pathway' },
          { h: 'capabilities', i: 'package', t: 'Sales & Distribution', p: svc('Sales & Distribution').p, m: 'Provided Services' }
        ].map(card).join('') + '</div></div></section>' +
        CTA();
    }
  };

  /* ---------------- MARKET ACCESS ---------------- */
  P['market-access'] = {
    title: 'Market Access',
    render: function () {
      var routes = [
        { h: '', i: 'landmark', t: 'MOH Iraq / Kimadia', p: 'The primary route for national public sector tenders and product registration in Iraq.' },
        { h: '', i: 'pin', t: 'Kurdistan MOH', p: 'Independent pathway for registration and distribution in the Kurdistan Region.' },
        { h: '', i: 'building', t: 'Private Sector', p: 'Direct scientific registration and promotion of products for pharmacies, clinics, and private hospitals.' }
      ];
      var strategy = [
        { t: 'Regulatory Approval', p: 'Product registration with MOH Iraq/Kimadia or Kurdistan MOH.' },
        { t: 'Scientific Training', p: 'Preparing internal sales and medical teams, along with educational workshops for healthcare professionals.' },
        { t: 'KOL Engagement', p: 'Early introduction of products to key specialists to build advocacy and credibility.' },
        { t: 'Pilot Launch', p: 'Initial targeted distribution in strategic hospitals, pharmacies, or medical centers.' },
        { t: 'Nationwide Expansion', p: 'Broad sales coverage supported by congress participation, workshops, and marketing campaigns.' },
        { t: 'Sustainable Promotion', p: 'Ongoing CME programs, awareness initiatives, and strong digital presence through TMUZ.' }
      ];
      return Z.pageHero({
        crumbs: [{ t: 'Services', h: 'services' }, { t: 'Market Access' }], title: 'Market Access <em>Consulting</em>', img: 'hero.webp?v=2', pos: '68% 55%',
        lead: 'Strategic guidance for successful market entry into Iraq\'s pharmaceutical and healthcare sector — from analysis to execution.',
        tags: [{ h: 'regulatory', t: 'Regulatory Affairs' }, { h: 'coverage', t: 'Market Coverage' }, { h: 'partners', t: 'Global Partners' }, { h: 'expansion', t: 'Expansion' }]
      }) +
        '<section class="sec sec--paper"><div class="wrap split"><div class="stack"><span class="eyebrow">Market context</span>' +
        '<h2 class="h2 rv">Empowering Market Access in <em>Iraq\'s Healthcare Sector</em></h2>' +
        stmt('The Iraqi healthcare and pharmaceutical sector is rapidly evolving. Regulatory complexity, tender restrictions, and import limitations pose challenges to market entry. Zain Pharma is here to bridge the gap with clarity, speed, and confidence.', 'statement--sm') + '</div>' +
        '<div class="frame rv" style="aspect-ratio:3/2"><img src="img/aerial.webp?v=2" alt="Illustrative aerial view of a river city at golden hour, with bridges over the water" loading="lazy" decoding="async"></div></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('Two sides of one market', 'Opportunities, challenges, <em>and the bridge</em>', 'Opportunities, challenges and the way through them.') +
        '<figure class="fig"><div class="tri">' +
        '<div class="tri__c rv"><span class="mono" style="color:var(--muted)">The market offers</span><h3>Opportunities</h3><ul>' + li('trend', 'Rising patient demand') + li('trend', 'Government investment in public health infrastructure') + li('trend', 'A shift toward evidence-based medicine') + '</ul></div>' +
        '<div class="tri__a" aria-hidden="true"></div>' +
        '<div class="tri__c tri__c--mid rv" style="--d:120ms"><span class="mono" style="color:var(--gold)">Zain Pharma bridges the gap</span><h3>Local expertise on the ground</h3><ul>' + li('check', 'Local expertise') + li('check', 'Strong government relationships') + li('check', 'A trusted operational partner on the ground') + '</ul><p class="out">Clarity, speed, and confidence</p></div>' +
        '<div class="tri__a tri__a--l" aria-hidden="true"></div>' +
        '<div class="tri__c rv" style="--d:240ms"><span class="mono" style="color:var(--muted)">Companies face</span><h3>Challenges</h3><ul>' + li('chev', 'Regulatory complexity') + li('chev', 'Tender restrictions') + li('chev', 'Import limitations') + '</ul></div>' +
        '</div><figcaption style="margin-top:22px">Opportunities and challenges both pass through the bureau\'s local expertise and government relationships.</figcaption></figure></div></section>' +

        '<section class="sec sec--paper"><div class="wrap">' + head('Registration Process', 'Three routes to <em>registration</em>') +
        '<div class="grid cols3">' + routes.map(card).join('') + '</div></div></section>' +

        '<section class="sec sec--ink"><div class="wrap">' + head('Market Strategy', 'Six steps to <em>launch a brand</em>', 'The group follows a structured six-step approach to launching new brands or products.') +
        '<figure class="fig" style="margin:0">' + Z.flow(strategy) + '</figure>' +
        '<p style="margin-top:34px"><a class="link" href="#coverage">Market coverage ' + chev() + '</a></p></div></section>' +

        '<section class="sec sec--mist"><div class="wrap"><div class="grid cols2">' +
        '<figure class="panel fig rv"><div class="panel__h"><h3>Iraq and its 18 governorates</h3><span class="mono">Baghdad · Zain Pharma HQ</span></div>' + Z.iraqMap({ light: true, chip: 'Headquarters', label: 'Map of Iraq with its 18 governorates; Zain Pharma is based in Baghdad' }) +
        '<figcaption>Hover or focus a governorate to see its name. Boundaries: geoBoundaries ADM1, simplified.</figcaption></figure>' +
        '<figure class="panel fig rv" style="--d:120ms"><div class="panel__h"><h3>Iraq\'s population</h3><span class="mono">1995–2024</span></div>' + Z.popChart() + Z.popTable() +
        '<figcaption>One measure of the market Zain Pharma serves. Total population, as reported by the <a class="link" style="display:inline;border-bottom:1px solid" href="https://data.worldbank.org/indicator/SP.POP.TOTL?locations=IQ" target="_blank" rel="noopener">World Bank (SP.POP.TOTL)</a>, retrieved 18 November 2026.</figcaption></figure>' +
        '</div></div></section>' +
        CTA();
    }
  };

  /* ---------------- GOVERNMENT ---------------- */
  P.government = {
    title: 'Government Affairs',
    render: function () {
      var nodes = [
        { a: -90, i: 'steth', t: 'Ministry of Health' },
        { a: -18, i: 'scale', t: 'Ministry of Trade' },
        { a: 54, i: 'globe', t: 'Ministry of Foreign Affairs' },
        { a: 126, i: 'package', t: 'Customs release and clearance' },
        { a: 198, i: 'stamp', t: 'Official permits and approvals' }
      ].map(function (n) { return { a: n.a, html: '<div class="ico">' + ic(n.i, 26) + '</div><h3>' + n.t + '</h3>' }; });
      return Z.pageHero({
        crumbs: [{ t: 'Services', h: 'services' }, { t: 'Government Affairs' }], title: 'Government <em>Affairs</em>', img: 'government.webp?v=2', pos: '50% 45%',
        lead: 'Managing complex multi-ministry processes to ensure smooth product flow and legal compliance for our partners.',
        tags: [{ h: 'regulatory', t: 'Regulatory Affairs' }, { h: 'tenders', t: 'Tender & Direct Purchase' }, { h: 'market-access', t: 'Market Access' }]
      }) +
        '<section class="sec sec--ink"><div class="wrap">' + head('Government relations', 'Five points of <em>coordination</em>', 'The ministries, customs and permits that Government Affairs covers, with the bureau at the center.') +
        '<figure class="fig">' + Z.radial({ label: 'Zain Pharma at the center of five government coordination points', rx: 37, ry: 38, nodes: nodes, center: '<div style="width:56%">' + Z.mark(0, false) + '</div><b>Zain Pharma</b>' }) +
        '<figcaption style="text-align:center;margin-inline:auto">Ministry of Health, Ministry of Trade, Ministry of Foreign Affairs, customs release and clearance, and official permits and approvals.</figcaption></figure></div></section>' +

        '<section class="sec sec--paper"><div class="wrap">' + head('What it involves', 'Ministry-Level <em>Coordination</em>') +
        '<div class="grid cols3">' + [
          { i: 'landmark', n: '01', t: 'Managing processes with the Ministry of Health, Ministry of Trade, and Ministry of Foreign Affairs', p: 'Ensuring all regulatory pathways are properly handled and expedited.' },
          { i: 'package', n: '02', t: 'Supporting customs release and clearance documentation', p: 'Coordinating with relevant authorities to minimize delays in product importation and distribution.' },
          { i: 'stamp', n: '03', t: 'Issuing official permits and approvals', p: 'Including product import licenses, scientific bureau certifications, and government procurement authorizations.' }
        ].map(ncard).join('') + '</div>' +
        '<ul class="tag-list rv" style="margin-top:28px"><li>Product import licenses</li><li>Scientific bureau certifications</li><li>Government procurement authorizations</li></ul></div></section>' +

        '<section class="sec sec--mist" style="padding-block:clamp(56px,7vw,96px)"><div class="wrap duo"><div class="duo__h"><span class="eyebrow">Why local relationships matter</span></div>' +
        '<div class="duo__b">' + stmt('Navigating this landscape requires local expertise, strong government relationships, and a trusted operational partner on the ground.') + '</div></div></section>' +
        CTA();
    }
  };

  /* ---------------- PARTNERS ---------------- */
  P.partners = {
    title: 'Global Partners',
    render: function () {
      var rows = D.PARTNERS.map(function (p) {
        return '<tr data-grp="' + p.g + '" tabindex="0"><td class="no">' + p.n + '</td><td class="pn">' + Z.logo(p.k) + '</td><td class="co">' + p.c + '</td><td class="fo">' + p.f + '</td></tr>';
      }).join('');
      return Z.pageHero({
        crumbs: [{ t: 'Partners' }], title: 'Our Global <em>Partners</em>', img: 'handshake.webp?v=2', pos: '50% 50%',
        lead: 'We proudly collaborate with leading international pharmaceutical and medical device companies as their trusted partner in Iraq.',
        tags: [{ h: 'expansion', t: 'Expansion' }, { h: 'market-access', t: 'Market Access' }, { h: 'contact', t: 'Contact Us' }]
      }) +
        '<section class="sec sec--paper"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Exclusive agencies &amp; partnerships</span><h2 class="h2 rv">Five brands, <em>one bureau in Iraq</em></h2></div>' +
        '<p class="lead rv" style="--d:120ms">Through our exclusive agencies and strategic partnerships, we represent and support global brands in regulatory affairs, product registration, and market expansion across Iraq\'s healthcare sector.</p></div>' +
        '<div class="tbl-wrap rv"><table class="tbl tbl--stack" data-partners><caption class="sr">Zain Pharma exclusive agencies and global partners</caption><thead><tr><th scope="col">No.</th><th scope="col">Brand</th><th scope="col">Company</th><th scope="col">Focus</th></tr></thead><tbody>' + rows + '</tbody></table></div></div></section>' +

        '<section class="sec sec--mist"><div class="wrap split"><div class="stack"><span class="eyebrow">Partner mix</span><h2 class="h2 rv">What the five <em>focus on</em></h2>' +
        '<p class="rv" style="color:var(--on-light)">Each partner is counted once, under the focus shown in the table. Hover a segment, a legend row or a table row to link them.</p></div>' +
        '<div class="panel rv">' + Z.donut([
          { n: 2, g: 'dev', c: '#4a44a0', t: 'Medical Devices', s: 'Hi PROVE · Youkey' },
          { n: 1, g: 'pharma', c: '#a8872a', t: 'Pharmaceuticals', s: 'Kwality' },
          { n: 1, g: 'health', c: '#8f89d6', t: 'Healthcare solutions and biotech', s: 'Biozenta' },
          { n: 1, g: 'diag', c: '#1b1946', t: 'Diagnostic imaging', s: 'iMAX' }
        ], { label: 'Donut chart of the five partners by focus: two medical devices, one pharmaceuticals, one healthcare solutions and biotech, one diagnostic imaging', unit: 'PARTNERS' }) + '</div></div></section>' +

        '<section class="sec sec--ink"><div class="wrap">' + head('Where they come from', 'Routes <em>into Baghdad</em>', 'Mapped where the site states a country.') +
        '<figure class="fig">' + Z.worldMap() +
        '<figcaption>China: Qingdao Hiprove Medical Technologies. India: Kwality Pharmaceuticals Limited. iMAX, Youkey and Biozenta are not mapped because neither the profile nor the site gives a location for them.</figcaption></figure></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('Across the group', 'Partners of <em>Mecca and TMUZ</em>', 'The group\'s other two entities also list their partners.') +
        '<div class="logo-grp"><div class="logo-grp__h"><h3>Mecca Partners</h3></div>' + Z.logoWall(['rokit', 'aidex', 'equil', 'fortex', 'orzax'], 'Mecca partners') + '</div>' +
        '<div class="logo-grp"><div class="logo-grp__h"><h3>TMUZ Partners</h3></div>' + Z.logoWall(['afia', 'q', 'medicalpark', 'sumer', 'nippur'], 'TMUZ partners') + '</div>' +
        '<p style="margin-top:36px"><a class="link" href="#group">Our Group ' + chev() + '</a></p></div></section>' +
        CTA();
    }
  };

  /* ---------------- EXPANSION ---------------- */
  P.expansion = {
    title: 'Expansion',
    render: function () {
      var pillars = [
        'Broaden our portfolio by acquiring new exclusive international agencies across pharmaceutical, device, and consumer health sectors.',
        'Establish satellite offices and logistic hubs in key Iraqi cities beyond Baghdad to serve northern and southern governorates.',
        'Invest in advanced technologies to enhance service delivery — including digital regulatory tracking and e-procurement systems.',
        'Build stronger collaborations with government institutions and healthcare providers to deepen our national procurement footprint.'
      ];
      return Z.pageHero({
        crumbs: [{ t: 'Expansion' }], title: 'Our Expansion <em>Ambitions</em>', img: 'expansion.webp?v=2', pos: '50% 55%',
        lead: 'At Zain Pharma, we are driven by a clear vision to expand our presence beyond current boundaries. Our goal is to strengthen our footprint across all regions of Iraq and establish strategic partnerships across the Middle East and neighboring markets.',
        tags: [{ h: 'partners', t: 'Global Partners' }, { h: 'market-access', t: 'Market Access' }, { h: 'contact', t: 'Contact Us' }]
      }) +
        '<section class="sec sec--ink"><div class="wrap split" style="align-items:start"><div><span class="eyebrow">Future growth</span><h2 class="h2 rv" style="margin:14px 0 30px">Four <em>pillars</em></h2>' +
        '<div class="pillars">' + pillars.map(function (t, i) { return '<div class="pillar rv" style="--d:' + (i * 90) + 'ms"><b>' + String(i + 1).padStart(2, '0') + '</b><p>' + t + '</p></div>'; }).join('') + '</div></div>' +
        '<figure class="fig rv"><div class="zone-toggle" role="group" aria-label="Show expansion zones"><button type="button" aria-pressed="true" data-zone="n">Northern governorates</button><button type="button" aria-pressed="true" data-zone="s">Southern governorates</button></div>' +
        Z.iraqMap({ mode: 'expansion', chip: 'Headquarters', label: 'Map of Iraq with the northern and southern governorates shaded as expansion ambitions; Baghdad marked as headquarters' }) +
        '<figcaption>Illustrative. The plan names northern and southern governorates, not specific cities.</figcaption></figure></div></section>' +

        '<section class="sec sec--paper"><div class="wrap split split--top"><div class="stack">' +
        stmt('This expansion is not just about growth — it\'s about delivering impact, improving healthcare accessibility, and raising the standard of service across every market we enter.') + '</div>' +
        '<div class="stack"><p class="lead rv" style="color:var(--on-light)">We aim to position Zain Pharma as the definitive bridge between global healthcare innovation and Iraq\'s evolving healthcare needs.</p>' +
        '<p><a class="btn btn--ink" href="#contact">Contact Us</a></p></div></div></section>' +
        CTA();
    }
  };

  /* ---------------- PROVIDED SERVICES ---------------- */
  P.capabilities = {
    title: 'Provided Services',
    render: function () {
      /* profile p.13, verbatim */
      var core = [
        { i: 'package', t: 'Supplying hospitals and laboratories', s: 'Hospital and laboratory supply' },
        { i: 'monitor', t: 'Providing medical devices and supplies', s: 'Medical devices and supplies' },
        { i: 'wrench', t: 'After-sales services and maintenance', s: 'After-sales and maintenance' },
        { i: 'grad', t: 'Technical support and training', s: 'Technical support and training' },
        { i: 'clipboard', t: 'Follow-up on pharmaceutical and medical registration with the Ministry of Health', s: 'Ministry of Health registration follow-up' }
      ];
      /* site copy, consistent with the profile's regulatory and tender pages */
      var reg = [
        'Product registration dossier preparation and submission',
        'MOH inspection coordination and approval follow-up',
        'Import license and trade permit management',
        'Tender document preparation and competitive bidding support',
        'Direct purchase negotiations with public health institutions'
      ];
      /* profile p.14, verbatim */
      var prods = [
        { i: 'flask', t: 'Laboratory equipment' },
        { i: 'package', t: 'Medical consumables' },
        { i: 'steth', t: 'Diagnostic devices' },
        { i: 'printer', t: 'Bioprinting solutions' },
        { i: 'bandage', t: 'Wound care devices' }
      ];
      /* profile p.15, verbatim */
      var edge = [
        'Availability of permanent stock',
        'Fast supply and delivery',
        'Maintenance contracts and continuous support',
        'Long-term relationships with international agencies'
      ];
      var nodes = core.map(function (c, i) {
        return { a: [-90, -18, 54, 126, 198][i], html: '<div class="ico">' + ic(c.i, 26) + '</div><h3>' + c.s + '</h3>' };
      });
      return Z.pageHero({
        crumbs: [{ t: 'Services', h: 'services' }, { t: 'Provided Services' }], title: 'Provided <em>Services</em>', img: 'logistics.webp?v=2', pos: '50% 55%',
        lead: 'A breakdown of the services offered by the Scientific Office, across Iraq\'s healthcare supply chain.',
        tags: [{ h: 'regulatory', t: 'Regulatory Affairs' }, { h: 'tenders', t: 'Tender & Direct Purchase' }, { h: 'government', t: 'Government Affairs' }]
      }) +
        '<section class="sec sec--ink"><div class="wrap">' + head('Service detail', 'Across the <em>healthcare supply chain</em>', 'The five services offered by the Scientific Office, drawn around the supply chain they serve.') +
        '<figure class="fig">' + Z.radial({ label: 'Five services offered by the Scientific Office around the Iraqi healthcare supply chain', rx: 37, ry: 38, nodes: nodes, center: '<div style="width:50%">' + Z.mark(0, false) + '</div><b>Iraq\'s healthcare supply chain</b>' }) +
        '<figcaption style="text-align:center;margin-inline:auto">Full wording is in the list below.</figcaption></figure></div></section>' +

        '<section class="sec sec--paper"><div class="wrap"><div class="grid cols2" style="align-items:start">' +
        '<div class="rv"><span class="eyebrow">Operations</span><h3 class="h3" style="margin:14px 0 22px">Core Operational Services</h3><ul class="checks">' + core.map(function (c) { return li('check', c.t); }).join('') + '</ul></div>' +
        '<div class="rv" style="--d:120ms"><span class="eyebrow">Compliance</span><h3 class="h3" style="margin:14px 0 22px">Regulatory &amp; Procurement</h3><ul class="checks">' + reg.map(function (t) { return li('check', t); }).join('') + '</ul></div>' +
        '</div></div></section>' +

        '<section class="sec sec--mist"><div class="wrap">' + head('Product categories', 'Products and <em>Specialties</em>', 'The categories of products offered by Zain Pharma.') +
        '<div class="tiles">' + prods.map(function (t, i) { return '<div class="tile rv" style="--d:' + (i * 70) + 'ms"><div class="ico">' + ic(t.i, 26) + '</div>' + t.t + '</div>'; }).join('') + '</div></div></section>' +

        '<section class="sec sec--ink"><div class="wrap split" style="align-items:start"><div class="stack"><span class="eyebrow">What sets Zain Pharma apart</span><h2 class="h2 rv" style="margin:14px 0 0">Added Value &amp; <em>Competitive Edge</em></h2></div>' +
        '<div class="pillars">' + edge.map(function (t, i) { return '<div class="pillar rv" style="--d:' + (i * 90) + 'ms"><b>' + String(i + 1).padStart(2, '0') + '</b><p>' + t + '</p></div>'; }).join('') + '</div></div></section>' +

        '<section class="sec sec--mist" style="padding-block:clamp(56px,7vw,96px)"><div class="wrap"><a class="card rv" href="#services" style="flex-direction:row;flex-wrap:wrap;align-items:center;gap:20px 36px"><div class="ico">' + ic('package', 26) + '</div><div style="flex:1 1 360px"><h3 style="margin-bottom:8px">Sales &amp; Distribution</h3><p>' + svc('Sales & Distribution').p + '</p></div><span class="more">All services ' + chev() + '</span></a></div></section>' +
        CTA();
    }
  };

  /* ---------------- CONTACT ---------------- */
  P.contact = {
    title: 'Contact Us',
    render: function () {
      function fld(id, label, type, extra) {
        var ctl = type === 'textarea'
          ? '<textarea id="' + id + '" name="' + id + '" required aria-describedby="' + id + '-e"></textarea>'
          : '<input id="' + id + '" name="' + id + '" type="' + type + '" required aria-describedby="' + id + '-e"' + (extra || '') + '>';
        return '<div class="fld"><label for="' + id + '">' + label + '</label>' + ctl + '<div class="err" id="' + id + '-e" aria-live="polite"></div></div>';
      }
      function row(icon, label, body) { return '<div><span class="ico">' + ic(icon, 20) + '</span><dl style="margin:0"><dt>' + label + '</dt><dd>' + body + '</dd></dl></div>'; }
      var copyBtn = function (t) { return '<button class="copy" type="button" data-copy="' + t + '" aria-label="Copy ' + t + '">Copy</button>'; };
      var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      var week = days.map(function (d, i) { return '<span data-d="' + i + '"' + (i < 5 ? ' class="on"' : '') + '>' + d + '</span>'; }).join('');
      return Z.pageHero({
        crumbs: [{ t: 'Contact Us' }], title: 'Contact <em>Information</em>', img: 'contact.webp?v=2', pos: '24% 50%', noCta: true,
        lead: 'Ready to partner with Iraq\'s trusted scientific drug bureau? Reach out — we\'re here to help.',
        tags: [{ h: 'services', t: 'Our Services' }, { h: 'partners', t: 'Global Partners' }]
      }) +
        '<section class="sec sec--paper"><div class="wrap contact-grid">' +
        '<form class="form rv" data-form="contact" novalidate aria-describedby="cf-note"><div class="two">' + fld('cf-first', 'First name', 'text', ' autocomplete="given-name"') + fld('cf-last', 'Last name', 'text', ' autocomplete="family-name"') + '</div>' +
        fld('cf-email', 'Email', 'email', ' autocomplete="email"') + fld('cf-msg', 'Message', 'textarea') +
        '<div><button class="btn btn--ink" type="submit">Send Message</button></div><p class="note" id="cf-note" role="status">Preview only — this form is not connected yet.</p></form>' +
        '<div class="info rv" style="--d:120ms">' +
        row('globe', 'Website', '<a href="https://www.zainpharma.com" target="_blank" rel="noopener">www.zainpharma.com</a>') +
        row('mail', 'Email', '<a href="mailto:Q.kareem@zainpharma.com">Q.kareem@zainpharma.com</a>' + copyBtn('Q.kareem@zainpharma.com') + '<br><a href="mailto:Info@zainpharma.com">Info@zainpharma.com</a>' + copyBtn('Info@zainpharma.com')) +
        row('phone', 'Phone', '<a href="tel:+9647803400333">+964 7803400333</a>' + copyBtn('+964 7803400333')) +
        row('pin', 'Address', 'Al-Wathiq Sq. – Al-Karrada District Baghdad, Iraq') +
        row('clock', 'Working hours', 'Sunday – Thursday 9:00 AM – 5:00 PM (Baghdad Time)<div class="week" role="img" aria-label="Open Sunday to Thursday">' + week + '</div>' +
          '<p class="note" style="margin-top:18px"><span class="live-dot"></span><span data-open-text>Checking Baghdad time</span> · Baghdad time <span data-clock>--:--:--</span></p>') +
        '</div></div></section>' +

        '<section class="sec sec--ink"><div class="wrap split"><div class="stack"><span class="eyebrow">Find us</span><h2 class="h2 rv">Al-Karrada, <em>Baghdad</em></h2>' +
        '<p class="lead rv">Al-Wathiq Sq. – Al-Karrada District Baghdad, Iraq</p>' +
        '<p class="mono rv" style="color:var(--gold)">Baghdad city centre · 33.315° N, 44.366° E</p>' +
        '<p class="rv" style="padding-top:8px"><a class="btn btn--gold" href="https://www.google.com/maps/search/?api=1&amp;query=Al-Wathiq+Sq.+Al-Karrada+Baghdad+Iraq" target="_blank" rel="noopener">Open in Google Maps ' + ic('up', 16, 2.2) + '</a></p></div>' +
        '<figure class="fig rv">' + Z.iraqMap({ chip: 'Zain Pharma', label: 'Map of Iraq with Baghdad marked' }) + '<figcaption>The pin marks Baghdad, not the exact address.</figcaption></figure></div></section>';
    }
  };
})();
