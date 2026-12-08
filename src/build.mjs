import { access, cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import {
  company, solutions, projects, facilities, organizations, clients, images, services, contacts,
} from './content.mjs';

const origin = 'https://www.ahujagroup.site';
const name = company.name || 'Ahuja Group';
const launchDescription = 'Turnkey industrial solutions for manufacturing and infrastructure across India. Explore industrial piping, compressors, automation, and material handling from Ahuja Group.';
const navigation = [
  ['Home', '/'],
  ['Solutions', '/solutions/'],
  ['Projects', '/projects/'],
  ['Company', '/company/'],
  ['Contact', '/contact/'],
];
const routes = [];
const assets = new Set();
const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

const escape = (text) => String(text ?? '').replace(/[&<>"']/g, (char) => htmlEntities[char]);
const slugOf = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const slug = (item) => item.slug || slugOf(item.title || item.name);
const homePath = (kind, item) => `/${kind}/${slug(item)}/`;
const label = (item) => item.title || item.name;
const list = (values) => Array.isArray(values) ? values : values ? [values] : [];
const email = company.email || 'projects@ahujagroup.in';
const phone = company.phone || '+91 70235 40310';
const tel = (number) => `tel:${number.replace(/[^\d+]/g, '')}`;
const telephone = tel(phone);
const inquiry = `mailto:${email}?subject=${encodeURIComponent('Project enquiry | Ahuja Group')}`;
const featuredProjects = ['kalyan-diesel-loco-shed', 'mankind-pharma', 'safari-manufacturing']
  .map((id) => projects.find((item) => item.slug === id)).filter(Boolean);

function paragraphs(values) {
  return list(values).filter(Boolean).map((value) => `<p>${escape(value)}</p>`).join('\n');
}

function imageFile(value) {
  const path = typeof value === 'object' && value !== null ? value.file || value.src || value.image : value;
  return typeof path === 'string' ? path.replace(/^\/?assets\//, '') : '';
}

function imagePath(value) {
  const file = imageFile(value);
  if (!file) return '';
  if (file.includes('..') || /^https?:/i.test(file)) throw new Error(`Expected a local image, received ${file}`);
  assets.add(file);
  return `/assets/${file}`;
}

function photo(value, alt, { priority = false, className = '' } = {}) {
  const path = imagePath(value);
  if (!path) return '';
  const description = typeof value === 'object' ? value.alt || alt : alt;
  return `<img${className ? ` class="${escape(className)}"` : ''} src="${escape(path)}" alt="${escape(description)}" ${priority ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">`;
}

function button(text, href, variant = 'solid') {
  return `<a class="button button--${variant}" href="${escape(href)}">${escape(text)} <span class="arrow-icon" aria-hidden="true"></span></a>`;
}

function brand() {
  return `<a class="brand" href="/" aria-label="Ahuja Group home"><span class="brand-mark" aria-hidden="true"><img src="/assets/favicon.png" width="42" height="42" alt=""></span><span class="brand-name">Ahuja Group</span></a>`;
}

function header(active) {
  return `
<header class="site-header">
  <div class="wrap header-inner">
    ${brand()}
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-navigation"><span>Menu</span><span class="menu-icon" aria-hidden="true"></span></button>
    <nav class="site-nav" id="main-navigation" aria-label="Main navigation">
      ${navigation.map(([title, href]) => `<a href="${href}"${active === href ? ' aria-current="page"' : ''}>${title}</a>`).join('\n')}
      ${button('Get a quote', '/contact/#enquire')}
    </nav>
  </div>
</header>`;
}

function contactBand() {
  return `
<section class="contact-band">
  <div class="wrap contact-inner">
    <div><p class="eyebrow">Work with us</p><h2>Let’s talk about<br>your next project.</h2></div>
    <div class="contact-actions">
      ${button('Start an enquiry', '/contact/#enquire')}
      <a class="contact-email" href="mailto:${escape(email)}">${escape(email)}</a>
    </div>
  </div>
</section>`;
}

function footer() {
  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>${brand()}<p>Turnkey industrial solutions<br>from Jaipur, India.</p></div>
    <div><h3>Explore</h3><nav aria-label="Footer navigation"><ul>
      ${navigation.slice(1).map(([title, href]) => `<li><a href="${href}">${title}</a></li>`).join('\n')}
    </ul></nav></div>
    <div><h3>Contact</h3><ul><li><a href="${escape(telephone)}">${escape(phone)}</a></li><li><a href="mailto:${escape(email)}">${escape(email)}</a></li></ul></div>
  </div>
  <div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} ${escape(company.legalName || name)}</span><a href="#top">Back to top</a></div>
</footer>`;
}

function sectionHead({ eyebrow, title, intro = '', action = '' }) {
  return `
<div class="section-head">
  <div>${eyebrow ? `<p class="eyebrow">${escape(eyebrow)}</p>` : ''}<h2>${escape(title)}</h2></div>
  ${intro || action ? `<div class="section-intro">${intro ? paragraphs(intro) : ''}${action}</div>` : ''}
</div>`;
}

function card(item, kind) {
  const isProject = kind === 'projects';
  const type = isProject ? 'project' : 'solution';
  const title = label(item);
  const overview = item.excerpt || item.description;
  return `
<a class="${type}-card" href="${homePath(kind, item)}"${isProject ? ` data-project-category="${escape(item.category)}"` : ''}>
  <div class="card-media">${photo(item.image, item.alt || title)}</div>
  <div class="${isProject ? 'project-copy' : 'card-copy'}">
    ${item.brand || item.category ? `<span class="card-label">${escape(item.brand || item.category)}</span>` : ''}
    <h3>${escape(title)}</h3>
    ${paragraphs(overview)}
    <span class="card-arrow" aria-hidden="true"><span class="arrow-icon"></span></span>
  </div>
</a>`;
}

function cardGrid(items, kind) {
  return `<div class="${kind === 'projects' ? 'project' : 'solution'}-grid">${items.map((item) => card(item, kind)).join('\n')}</div>`;
}

function breadcrumbs(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([title, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${escape(title)}</a>` : `<span aria-current="page">${escape(title)}</span>`}`).join('')}</nav>`;
}

function pageHero({ title, eyebrow, intro, trail, action = '' }) {
  return `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs(trail)}
    <p class="eyebrow">${escape(eyebrow)}</p>
    <h1>${escape(title)}</h1>
    ${intro ? `<div class="section-intro">${paragraphs(intro)}</div>` : ''}
    ${action}
  </div>
</section>`;
}

function infoCard(item) {
  return `<article class="info-card">
    ${photo(item.image, item.alt || label(item))}
    <div><h3>${escape(label(item))}</h3>
    ${paragraphs(item.description || item.address)}
    ${item.size ? `<p class="info-size">${escape(item.size)}</p>` : ''}
    ${item.address && item.address !== item.description ? paragraphs(item.address) : ''}</div>
  </article>`;
}

function infoSection(title, items, eyebrow = '') {
  if (!items.length) return '';
  return `<section class="section"><div class="wrap">
    ${sectionHead({ eyebrow, title })}
    <div class="info-grid">${items.map(infoCard).join('\n')}</div>
  </div></section>`;
}

function clientGrid(items) {
  return `<ul class="client-grid" role="list">${items.map((item) => {
    const title = typeof item === 'string' ? item : label(item);
    const icon = typeof item === 'object' ? photo(item.image || item.logo, title) : '';
    return `<li>${icon || `<span class="client-name">${escape(title)}</span>`}</li>`;
  }).join('')}</ul>`;
}

function clientSection(items, full = false) {
  if (!items.length) return '';
  return `<section class="section client-section"><div class="wrap">
    ${sectionHead({ eyebrow: 'Our customers', title: 'Built with industry.', action: !full && clients.length > items.length ? button('Meet our customers', '/customers/', 'outline') : '' })}
    ${clientGrid(items)}
  </div></section>`;
}

function buildHome() {
  return `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Ahuja Group · Est. ${escape(company.founded || 1970)}</p>
      <h1>Engineered<br>for <span>industry.</span></h1>
      <p class="hero-description">Turnkey industrial solutions for manufacturers and infrastructure projects across India.</p>
      <div class="hero-actions">${button('Explore our solutions', '/solutions/')} <a class="text-link" href="/company/">Our story <span class="arrow-icon" aria-hidden="true"></span></a></div>
    </div>
    <figure class="hero-media">
      ${photo(images.hero, images.heroAlt, { priority: true })}
      <figcaption class="hero-caption">Ahuja Group facility · Jaipur, India</figcaption>
    </figure>
  </div>
</section>
<section class="proof-strip" aria-label="Ahuja Group at a glance">
  <div class="wrap proof-grid">
    <div class="proof-item"><strong>${escape(company.founded || 1970)}</strong><span>Year established</span></div>
    <div class="proof-item"><strong>${escape(company.metrics.projects)}</strong><span>Projects completed</span></div>
    <div class="proof-item"><strong>${escape(company.metrics.projectStates)}</strong><span>States served</span></div>
    <div class="proof-item"><strong>${escape(company.certification)}</strong><span>Certified quality management</span></div>
  </div>
</section>
<section class="section solutions-section" id="solutions">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Industrial solutions', title: 'What we do.', intro: 'From moving compressed air and water to automating production and lifting materials, we help industrial teams keep operations moving.' })}
    ${cardGrid(solutions, 'solutions')}
  </div>
</section>
<section class="section projects-section" id="projects">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Project portfolio', title: 'On the ground.', intro: 'Project work across manufacturing, transport and infrastructure.', action: button('Explore the portfolio', '/projects/', 'light') })}
    ${cardGrid(featuredProjects, 'projects')}
  </div>
</section>
<section class="section story-section" id="company">
  <div class="wrap story-grid">
    <div class="story-image">${photo(images.story, images.storyAlt)}</div>
    <div class="story-copy">
      <p class="eyebrow">Our story</p>
      <h2>Built in Jaipur.<br>Working across India.</h2>
      ${paragraphs(storyIntroduction())}
      ${button('Meet Ahuja Group', '/company/', 'outline')}
    </div>
  </div>
</section>
${clientSection(clients.slice(0, 6))}
${contactBand()}`;
}

function storyIntroduction() {
  return `Founded in ${company.founded} by ${company.founder}, Ahuja Group grew from a Jaipur workshop into a provider of turnkey industrial systems.`;
}

function buildCompany() {
  const story = list(company.story).filter(Boolean);
  return `
${pageHero({ title: 'Industry has been our work since 1970.', eyebrow: 'Company', intro: company.description, trail: [['Company']] })}
<section class="section story-section">
  <div class="wrap story-grid">
    <div class="story-image">${photo(images.story, 'Ahuja Group’s early workshop')}</div>
    <div class="story-copy"><p class="eyebrow">Our story</p><h2>From a Jaipur workshop.</h2>
      ${paragraphs(story.length ? story : 'Engineer Virendra Kumar Ahuja founded the group in Jaipur in 1970.')}
    </div>
  </div>
</section>
${infoSection('Industry associations.', organizations)}
${infoSection('Our facilities.', facilities, 'Jaipur, India')}
${clientSection(clients.slice(0, 6))}
${contactBand()}`;
}

function projectFilters() {
  const categories = [...new Set(projects.map((project) => project.category))];
  return `<div class="project-filters" role="group" aria-label="Filter projects by system" hidden>
    ${['All projects', ...categories].map((category, index) => `<button type="button" data-filter="${index ? escape(category) : ''}" aria-pressed="${index === 0}">${escape(category)}</button>`).join('')}
    <span class="visually-hidden" role="status"></span>
  </div>`;
}

function serviceSection() {
  return `<section class="section section--tinted"><div class="wrap detail-grid">
    <div class="detail-image">${photo(images.heroAlternate, images.heroAlternateAlt)}</div>
    <div class="detail-copy"><p class="eyebrow">Industrial services</p><h2>Support through the lifecycle.</h2>
      <ul>${services.map((service) => `<li>${escape(service)}</li>`).join('')}</ul>
      <div class="section-actions">${button('Talk to our team', '/contact/')}</div>
    </div>
  </div></section>`;
}

function buildDirectory(kind) {
  const isProject = kind === 'projects';
  return `
${pageHero({
    title: isProject ? 'Industrial projects.' : 'Industrial solutions.',
    eyebrow: isProject ? 'Project portfolio' : 'Turnkey capabilities',
    intro: isProject ? 'Explore projects for manufacturing sites, transport operators and infrastructure across India.' : 'Explore the brands and industrial systems we use to solve challenges in manufacturing and infrastructure.',
    trail: [[isProject ? 'Projects' : 'Solutions']],
  })}
<section class="section ${isProject ? 'projects-directory' : 'solutions-section'}"><div class="wrap">
  ${isProject ? projectFilters() : ''}
  ${cardGrid(isProject ? projects : solutions, kind)}
</div></section>
${isProject ? '' : serviceSection()}
${contactBand()}`;
}

function detailItems(item) {
  const items = list(item.details || item.features || item.products).filter(Boolean);
  if (!items.length) return '';
  return `<ul class="detail-list">${items.map((entry) => `<li>${escape(typeof entry === 'string' ? entry : label(entry) || entry.description)}</li>`).join('')}</ul>`;
}

function projectFacts(item) {
  const facts = [['Industry', item.industry], ['Location', item.location], ['Material', item.material]].filter(([, value]) => value);
  return `<dl class="project-facts">${facts.map(([key, value]) => `<div><dt>${key}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`;
}

function buildDetail(kind, item) {
  const isProject = kind === 'projects';
  const listTitle = isProject ? 'Projects' : 'Solutions';
  const description = item.description || item.excerpt;
  const detail = item.overview || item.story || item.summary;
  const related = (isProject ? projects : solutions).filter((entry) => slug(entry) !== slug(item)).slice(0, 3);
  return `
${pageHero({
    title: label(item), eyebrow: item.brand || item.category || (isProject ? 'Project portfolio' : 'Industrial solutions'),
    intro: item.location || item.subheading, trail: [[listTitle, `/${kind}/`], [label(item)]],
  })}
<section class="section detail-section">
  <div class="wrap detail-grid">
    <figure class="detail-figure">
      <div class="detail-image">${photo(item.image, item.alt || label(item), { priority: true })}</div>
      ${isProject ? '<figcaption>Representative system imagery</figcaption>' : ''}
    </figure>
    <div class="detail-copy">
      <h2>${isProject ? 'Project overview.' : 'Solution overview.'}</h2>
      ${paragraphs(description)}
      ${detail && detail !== description ? paragraphs(detail) : ''}
      ${detailItems(item)}
      ${isProject ? projectFacts(item) : ''}
      <div class="section-actions">${button('Discuss your requirements', '/contact/#enquire')}</div>
    </div>
  </div>
</section>
${related.length ? `<section class="section section--tinted"><div class="wrap">${sectionHead({ title: isProject ? 'More projects.' : 'More solutions.', action: button(`All ${kind}`, `/${kind}/`, 'outline') })}${cardGrid(related, kind)}</div></section>` : ''}
${contactBand()}`;
}

function buildContact() {
  return `
${pageHero({ title: 'Let’s get to work.', eyebrow: 'Contact Ahuja Group', intro: 'Talk to our team about equipment, project requirements or an industrial solution for your site.', trail: [['Contact']], action: button('Email your enquiry', inquiry) })}
<section class="section contact-section" id="enquire">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Project enquiries', title: 'Reach our team.' })}
    <div class="contact-options">
      ${contacts.map((contact) => `<article class="contact-card"><h3>${escape(contact.title)}</h3><a href="${escape(tel(contact.phone))}">${escape(contact.phone)}</a>${contact.email ? `<a href="mailto:${escape(contact.email)}">${escape(contact.email)}</a>${button('WhatsApp our team', company.whatsapp, 'outline')}` : ''}</article>`).join('')}
    </div>
  </div>
</section>
<section class="section section--tinted"><div class="wrap">
  ${sectionHead({ eyebrow: 'Jaipur, India', title: 'Visit our offices.' })}
  <div class="info-grid">
    ${facilities.map((office) => `<article class="info-card">${photo(office.image, office.alt)}<div><h3>${escape(office.title)}</h3><address>${escape(office.address)}</address><a class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Ahuja Group, ${office.address}`)}">Get directions <span class="arrow-icon" aria-hidden="true"></span></a></div></article>`).join('')}
  </div>
</div></section>`;
}

function layout({ title, description, body, path, active = '/', page = 'detail', image = images.hero }) {
  const canonical = new URL(path, origin).href;
  const siteTitle = path === '/' ? 'Ahuja Group | Industrial Solutions Since 1970' : `${title} | ${name}`;
  const thumbnail = imagePath(image);
  const metadata = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url: origin,
    foundingDate: String(company.founded || 1970),
    email,
    telephone: phone,
    ...(imageFile(images.logo) ? { logo: origin + imagePath(images.logo) } : {}),
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(siteTitle)}</title>
  <meta name="description" content="${escape(description || launchDescription)}">
  <meta name="theme-color" content="#f7f5ec">
  ${page === 'error' ? '<meta name="robots" content="noindex">' : ''}
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(siteTitle)}">
  <meta property="og:description" content="${escape(description || launchDescription)}">
  <meta property="og:url" content="${canonical}">
  ${thumbnail ? `<meta property="og:image" content="${origin}${escape(thumbnail)}">` : ''}
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preload" href="/assets/fonts/barlow-condensed-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <script type="application/ld+json">${JSON.stringify(metadata).replace(/</g, '\\u003c')}</script>
  <script defer src="/assets/site.js"></script>
  <noscript><style>.nav-toggle{display:none!important}@media(max-width:860px){.site-nav{display:flex!important;position:static!important;flex-wrap:wrap}.header-inner{flex-wrap:wrap}}</style></noscript>
</head>
<body id="top" data-page="${escape(page)}">
  <a class="skip-link" href="#main-content">Skip to content</a>
  ${header(active)}
  <main id="main-content" tabindex="-1">${body}</main>
  ${footer()}
</body>
</html>
`;
}

async function writePage(path, options) {
  if (routes.includes(path)) throw new Error(`Duplicate route ${path}`);
  routes.push(path);
  const output = join('dist', path.slice(1), 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, layout({ ...options, path }));
}

await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
await cp('src/assets', 'dist/assets', { recursive: true });
await cp('src/site.css', 'dist/assets/site.css');
await cp('src/site.js', 'dist/assets/site.js');
await writePage('/', { title: name, body: buildHome(), page: 'home' });
await writePage('/company/', { title: 'Our company', active: '/company/', body: buildCompany() });
await writePage('/solutions/', { title: 'Industrial solutions', active: '/solutions/', body: buildDirectory('solutions') });
await writePage('/projects/', { title: 'Project portfolio', active: '/projects/', body: buildDirectory('projects') });
await writePage('/contact/', { title: 'Contact', active: '/contact/', body: buildContact() });
if (clients.length) {
  await writePage('/customers/', {
    title: 'Our customers', active: '/company/',
    body: pageHero({ title: 'Our customers.', eyebrow: 'Ahuja Group', trail: [['Company', '/company/'], ['Our customers']] }) + clientSection(clients, true) + contactBand(),
  });
}
for (const [kind, entries] of [['solutions', solutions], ['projects', projects]]) {
  for (const item of entries) {
    await writePage(homePath(kind, item), {
      title: label(item), description: item.excerpt || list(item.description)[0],
      body: buildDetail(kind, item), active: `/${kind}/`, image: item.image,
    });
  }
}
await writeFile('dist/404.html', layout({
  title: 'Page not found', page: 'error', path: '/404/',
  body: pageHero({ title: 'Page not found.', eyebrow: 'Ahuja Group', trail: [], action: button('Back to the homepage', '/') }),
}));
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((path) => `\n  <url><loc>${origin}${path}</loc></url>`).join('')}\n</urlset>\n`);

for (const asset of assets) await access(join('dist/assets', asset));
await access('dist/assets/favicon.png');
console.log(`Built ${routes.length} pages and verified ${assets.size} image assets.`);
