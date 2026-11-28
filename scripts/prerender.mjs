/*
 * Zain Pharma — static prerender + SEO block generator.
 *
 * The site draws every page with JavaScript (window.ZP_PAGES[route].render()). Search engines and link-preview
 * crawlers that do not run JS would see an empty page, so this script bakes the rendered markup, the header,
 * the footer and the SEO head tags (title, description, canonical, Open Graph, Twitter, JSON-LD) into each
 * public/*.html file. app.js then "hydrates" the existing markup instead of redrawing it.
 *
 * Run it after ANY change to js/pages*.js, js/lib.js or the nav/footer in js/app.js:
 *     PW=/path/to/playwright/index.mjs CHROME=/usr/bin/google-chrome node scripts/prerender.mjs
 * (needs Playwright + Chrome; it serves ./public itself, nothing else to start).
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const ORIGIN = 'https://www.zainpharma.com';   // canonical host (matches the Search Console property)
const OG_IMG = ORIGIN + '/img/og-zain-pharma.jpg?v=2';
const OG_ALT = 'Zain Pharma Scientific Drug Bureau, Baghdad: regulatory affairs, tenders and market access in Iraq';
const TODAY = process.env.LASTMOD || new Date().toISOString().slice(0, 10);
const { chromium } = await import(process.env.PW || 'playwright');

/* route -> file, title, description (descriptions kept to 160 characters or fewer) */
const ROUTES = ['home', 'about', 'group', 'structure', 'values', 'expertise', 'services', 'regulatory', 'tenders', 'market-access', 'coverage', 'government', 'capabilities', 'partners', 'expansion', 'contact'];
const file = r => (r === 'home' ? 'index.html' : r + '.html');
const url = r => (r === 'home' ? ORIGIN + '/' : ORIGIN + '/' + r);
const path_ = r => (r === 'home' ? '/' : '/' + r);
const META = {
  home: ['Zain Pharma Scientific Drug Bureau — Baghdad, Iraq', 'A leading Scientific Drug Bureau based in Baghdad, specializing in regulatory affairs, tender business, and end-to-end pharmaceutical solutions across Iraq.'],
  about: ['About Zain Pharma · Scientific Drug Bureau in Baghdad', 'Zain Pharma is a specialized Scientific Drug Bureau in Baghdad offering expert regulatory, tender business, and private market services across Iraq.'],
  group: ['Our Group · Zain Pharma, Mecca Scientific Bureau & TMUZ', 'An integrated healthcare and business development group in Iraq: three entities for regulatory expertise, scientific promotion and marketing innovation.'],
  structure: ['Organizational Structure · Zain Pharma Scientific Bureau', "Meet the teams behind the group's three entities, Zain Pharma, Mecca Scientific Bureau and TMUZ: technical, regulatory, market and commercial."],
  values: ['Core Values · Zain Pharma Scientific Bureau', "Five principles that define how Zain Pharma works in Iraq's healthcare landscape, and what stands behind our regulatory, tender and market access services."],
  expertise: ['Industry Expertise · Zain Pharma Scientific Bureau', 'Regulatory and market support across four healthcare product categories in Iraq: pharmaceuticals, generics, consumer health and medical devices.'],
  services: ['Our Services · Regulatory, Tenders & Market Access in Iraq', 'End-to-end solutions across regulatory affairs, market access, tender business, and strategic partnership development.'],
  regulatory: ['Regulatory Affairs & MOH Registration in Iraq · Zain Pharma', 'Product registration and full compliance with Iraqi health authorities — managing dossier preparation, MOH submissions, and import permissions.'],
  tenders: ['Tender & Direct Purchase Support in Iraq · Zain Pharma', "Comprehensive support for companies to participate in Iraq's public tenders and direct purchase opportunities with full compliance assurance."],
  'market-access': ['Market Access Consulting in Iraq · Zain Pharma', "Strategic guidance for successful market entry into Iraq's pharmaceutical and healthcare sector — from analysis to execution."],
  coverage: ['Market Coverage in Iraq · Zain Pharma Scientific Bureau', 'Private-sector presence and established public-sector access in Iraq, backed by a nationwide network of medical representatives, supervisors and sales managers.'],
  government: ['Government Affairs in Iraq · Zain Pharma Scientific Bureau', 'Managing complex multi-ministry processes to ensure smooth product flow and legal compliance for our partners.'],
  capabilities: ['Provided Services · Zain Pharma Scientific Bureau', "A breakdown of the services offered by the Scientific Office, across Iraq's healthcare supply chain."],
  partners: ['Global Partners in Iraq · Zain Pharma Scientific Bureau', 'We proudly collaborate with leading international pharmaceutical and medical device companies as their trusted partner in Iraq.'],
  expansion: ['Expansion · Zain Pharma Scientific Bureau', 'Zain Pharma is expanding across all regions of Iraq and building strategic partnerships across the Middle East and neighboring markets.'],
  contact: ['Contact Us · Zain Pharma Scientific Bureau, Baghdad', 'Reach Zain Pharma in Al-Karrada, Baghdad: call +964 7803400333 or email Info@zainpharma.com about regulatory, tender and market access support.']
};
const NAMES = { home: 'Home', about: 'About Us', group: 'Our Group', structure: 'Organizational Structure', values: 'Core Values', expertise: 'Industry Expertise', services: 'Our Services', regulatory: 'Regulatory Affairs', tenders: 'Tender & Direct Purchase', 'market-access': 'Market Access', coverage: 'Market Coverage', government: 'Government Affairs', capabilities: 'Provided Services', partners: 'Global Partners', expansion: 'Expansion', contact: 'Contact Us' };
const PARENT = { group: 'about', structure: 'about', values: 'about', expertise: 'about', regulatory: 'services', tenders: 'services', 'market-access': 'services', coverage: 'services', government: 'services', capabilities: 'services' };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonld = o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';

/* clean, crawlable links: #route / route.html -> /route */
function fixLinks(s) {
  return s.replace(/href="(?:#|\.?\/?)([a-z-]+?)(?:\.html)?"/g, (m, r) => {
    if (r === 'index') return 'href="/"';
    return ROUTES.includes(r) ? 'href="' + path_(r) + '"' : m;
  });
}

function schema(r) {
  const org = {
    '@type': ['Organization', 'ProfessionalService'], '@id': ORIGIN + '/#org',
    name: 'Zain Pharma Scientific Drug Bureau', alternateName: ['Zain Pharma', 'زين فارما'], url: ORIGIN + '/',
    logo: { '@type': 'ImageObject', url: ORIGIN + '/icon-512.png', width: 512, height: 512 }, image: OG_IMG,
    description: META.home[1], telephone: '+964 7803400333', email: 'Info@zainpharma.com',
    address: { '@type': 'PostalAddress', streetAddress: 'Al-Wathiq Sq., Al-Karrada District', addressLocality: 'Baghdad', addressCountry: 'IQ' },
    areaServed: { '@type': 'Country', name: 'Iraq' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '17:00' }],
    knowsAbout: ['Pharmaceutical regulatory affairs', 'MOH product registration in Iraq', 'Public tenders and direct purchase', 'Market access', 'Government affairs', 'Medical devices registration'],
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Zain Pharma services', itemListElement: ['Regulatory Affairs', 'Tender & Direct Purchase', 'Government Affairs', 'Market Access Consulting', 'Business Representation', 'Partnership Development', 'Sales & Distribution'].map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, areaServed: 'Iraq', provider: { '@id': ORIGIN + '/#org' } } })) },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: '+964 7803400333', email: 'Info@zainpharma.com', areaServed: 'IQ' }]
  };
  const site = { '@type': 'WebSite', '@id': ORIGIN + '/#website', url: ORIGIN + '/', name: 'Zain Pharma Scientific Drug Bureau', inLanguage: 'en', publisher: { '@id': ORIGIN + '/#org' } };
  const page = { '@type': r === 'contact' ? 'ContactPage' : (r === 'about' ? 'AboutPage' : 'WebPage'), '@id': url(r) + '#webpage', url: url(r), name: META[r][0], description: META[r][1], inLanguage: 'en', isPartOf: { '@id': ORIGIN + '/#website' }, publisher: { '@id': ORIGIN + '/#org' }, primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMG, width: 1200, height: 630 } };
  const g = [];
  if (r === 'home' || r === 'contact' || r === 'about') g.push(org);
  if (r === 'home') g.push(site);
  g.push(page);
  if (r !== 'home') {
    const trail = [['home', 'Home']];
    if (PARENT[r]) trail.push([PARENT[r], NAMES[PARENT[r]]]);
    trail.push([r, NAMES[r]]);
    const bc = { '@type': 'BreadcrumbList', '@id': url(r) + '#breadcrumb', itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t[1], item: url(t[0]) })) };
    page.breadcrumb = { '@id': bc['@id'] };
    g.push(bc);
  }
  return { '@context': 'https://schema.org', '@graph': g };
}

function seoBlock(r) {
  const [title, desc] = META[r];
  const L = [
    '<title>' + esc(title) + '</title>',
    '<meta name="description" content="' + esc(desc) + '">',
    '<link rel="canonical" href="' + url(r) + '">',
    '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">',
    '<link rel="icon" href="/favicon.ico" sizes="48x48">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Zain Pharma Scientific Drug Bureau">',
    '<meta property="og:locale" content="en_US">',
    '<meta property="og:title" content="' + esc(title) + '">',
    '<meta property="og:description" content="' + esc(desc) + '">',
    '<meta property="og:url" content="' + url(r) + '">',
    '<meta property="og:image" content="' + OG_IMG + '">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="' + esc(OG_ALT) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(title) + '">',
    '<meta name="twitter:description" content="' + esc(desc) + '">',
    '<meta name="twitter:image" content="' + OG_IMG + '">',
    '<meta name="twitter:image:alt" content="' + esc(OG_ALT) + '">',
    jsonld(schema(r)),
    '<noscript><style>.rv,.rvf{opacity:1!important;transform:none!important}.sector.rv .ph-img img{transform:none!important}</style></noscript>'
  ];
  return '<!-- seo:start -->\n' + L.join('\n') + '\n<!-- seo:end -->';
}

/* tiny static server for ./public (clean URLs like the Worker) */
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nf'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const base = 'http://127.0.0.1:' + server.address().port;

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
let bad = 0;
for (const r of ROUTES) {
  const f = path.join(ROOT, file(r));
  // 1) clean markup straight from render(): load everything except app.js (the shell that would redraw the page)
  const ctx1 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p1 = await ctx1.newPage();
  await p1.route('**/js/app.js*', route => route.abort());
  await p1.goto(base + '/' + file(r), { waitUntil: 'load' });
  const app = await p1.evaluate(() => window.ZP_PAGES[window.ZP_ROUTE].render());
  await ctx1.close();
  // 2) header / mobile menu / footer as the shell builds them (reduced motion, top of page)
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const p2 = await ctx2.newPage();
  await p2.goto(base + '/' + file(r), { waitUntil: 'networkidle' });
  const shell = await p2.evaluate(() => ({ hdr: document.getElementById('hdr').innerHTML, mnav: document.getElementById('mnav').innerHTML, ftr: document.getElementById('ftr').innerHTML }));
  await ctx2.close();

  let html = fs.readFileSync(f, 'utf8');
  const put = (re, inner, label) => { if (!re.test(html)) { console.log('MISSING', r, label); bad++; return; } html = html.replace(re, (m, a, b) => a + inner + b); };
  put(/(<main id="app"[^>]*>)[\s\S]*?(<\/main>)/, fixLinks(app), 'main');
  html = html.replace(/<main id="app"[^>]*>/, '<main id="app" tabindex="-1" data-pre>');
  put(/(<header class="hdr" id="hdr">)[\s\S]*?(<\/header>)/, fixLinks(shell.hdr), 'header');
  put(/(<div class="mnav" id="mnav" aria-label="Menu">)[\s\S]*?(<\/div>)/, fixLinks(shell.mnav), 'mnav');
  put(/(<footer class="ftr" id="ftr">)[\s\S]*?(<\/footer>)/, fixLinks(shell.ftr), 'footer');
  // SEO head: drop the old title/description/theme duplicates, then (re)write the managed block after theme-color
  html = html.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->\n?/, '');
  html = html.replace(/<title>[\s\S]*?<\/title>\n?/, '').replace(/<meta name="description"[^>]*>\n?/, '');
  html = html.replace(/(<meta name="theme-color"[^>]*>\n?)/, '$1' + seoBlock(r) + '\n');
  fs.writeFileSync(f, html);
  const h1 = (app.match(/<h1[\s>]/g) || []).length;
  console.log(r.padEnd(14), 'app', String(app.length).padStart(6), 'h1', h1, 'title', META[r][0].length, 'desc', META[r][1].length);
  if (h1 !== 1 || META[r][1].length > 160 || META[r][0].length > 66) { console.log('  ^ CHECK'); bad++; }
}
// sitemap
const sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ROUTES.map(r => `  <url><loc>${url(r)}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
await browser.close(); server.close();
console.log(bad ? 'PRERENDER FINISHED WITH ' + bad + ' WARNINGS' : 'PRERENDER OK');
