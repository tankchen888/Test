// Zero-dependency static build. Usage: node pwa/build.mjs   (writes ./one)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SITE_URL, LANGS, CONTACT, OFFICES, CLOCKS, SERVICES, NEWS, T } from './content.mjs';

const src = dirname(fileURLToPath(import.meta.url)), out = join(src, '..', 'one');
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tel = s => 'tel:' + s.replace(/[^\d+]/g, '');
const asset = (name, ext) => { const b = readFileSync(join(src, `${name}.${ext}`)); const f = `${name}.${hash(b)}.${ext}`; writeFileSync(join(out, f), b); return f; };
const css = asset('app', 'css'), js = asset('app', 'js');
cpSync(join(src, 'icons'), join(out, 'icons'), { recursive: true });

function page(L, i) {
  const t = k => T[k][i], up = L.dir ? '../' : './';
  const ext = (url, label, cls = 'link', cnHide = '') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener"${cnHide}>${esc(label)}<span class="vh"> (${esc(t('external'))})</span></a>`;
  const copy = v => `<button class="copy" type="button" data-copy="${esc(v)}">${esc(t('copy'))}</button>`;
  const row = (k, v) => `<div class="fact"><dt>${esc(k)}</dt><dd>${v}</dd></div>`;
  const phones = a => a.map(n => `<a href="${tel(n)}">${esc(n)}</a>`).join('<br>');
  const list = SERVICES.map(s => `<li><a class="task" href="#service-${s.id}"><b>${esc(s.title[i])}</b><span>${esc(s.brand[i])}</span></a></li>`).join('');
  const steps = a => `<ol>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const wa = `https://wa.me/${CONTACT.whatsapp}`;
  const navs = Object.keys(T.nav).map(k => `<a href="#${k}" data-nav="${k}">${esc(T.nav[k][i])}</a>`).join('');
  const detail = s => `<section class="view" id="service-${s.id}" data-tab="services" data-title="${esc(s.title[i])}">
<a class="back" href="#services">${esc(t('back'))}</a>
<h1 tabindex="-1">${esc(s.title[i])}</h1><p class="brandline">${esc(s.brand[i])}</p><p class="lead">${esc(s.lead[i])}</p>
<ul class="points">${s.points.map(p => `<li>${esc(p[i])}</li>`).join('')}</ul>
${s.note ? `<p class="note">${esc(s.note[i])}</p>` : ''}
<div class="actions"><a class="btn" href="#request" data-service="${s.id}">${esc(t('ask'))}</a>${ext(s.url.replace('{site}', s.id === 'accomy' ? '' : L.site), t('visit'), 'btn ghost')}</div>
${s.more ? `<p>${ext(s.more, t('projects'))}</p>` : ''}
<h2>${esc(t('direct'))}</h2><dl class="facts">
${row(t('phone'), phones([s.tel || OFFICES[0].tel[0]]))}
${row(t('wechat'), `<span>${esc(s.wechat || CONTACT.wechat)}</span>${copy(s.wechat || CONTACT.wechat)}`)}
<div class="fact" data-not-cn><dt>LINE</dt><dd>${ext(s.line || CONTACT.line, 'LINE')}</dd></div></dl></section>`;
  const data = { base: up, name: T.name, clocks: CLOCKS.map(c => ({ tz: c.tz, name: c.name[i] })), contact: CONTACT,
    wechat: Object.fromEntries(SERVICES.map(s => [s.id, s.wechat || CONTACT.wechat])), line: Object.fromEntries(SERVICES.map(s => [s.id, s.line || CONTACT.line])),
    langs: LANGS.map(l => ({ code: l.code, dir: l.dir, label: l.label })),
    t: Object.fromEntries(['fService', 'fName', 'fPlace', 'fDate', 'fDetail', 'msgHead', 'wxDone', 'copied', 'copyFail', 'fNeed'].map(k => [k, t(k)])) };
  const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: 'BEYOND360 GROUP', url: 'https://www.beyond360group.com/', slogan: '盛情築就，世代豐碩', foundingDate: '2014' };
  return `<!doctype html>
<html lang="${L.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'">
<title>${T.name}｜${esc(t('slogan').replace('\n', ' '))}</title>
<meta name="description" content="${esc(t('desc'))}">
<meta name="theme-color" content="#001a4d">
<meta name="format-detection" content="telephone=no">
<meta name="apple-mobile-web-app-title" content="Beyond360">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="canonical" href="${SITE_URL}${L.dir}">
${LANGS.map(l => `<link rel="alternate" hreflang="${l.code}" href="${SITE_URL}${l.dir}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE_URL}">
<link rel="manifest" href="${up}manifest.${L.code}.webmanifest">
<link rel="icon" href="${up}icons/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="${up}icons/apple-touch-icon.png">
<link rel="stylesheet" href="${up}${css}">
<meta property="og:type" content="website"><meta property="og:title" content="${T.name}"><meta property="og:description" content="${esc(t('desc'))}"><meta property="og:url" content="${SITE_URL}${L.dir}"><meta property="og:image" content="${SITE_URL}icons/icon-512.png">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script src="${up}${js}" defer></script>
</head>
<body>
<a class="skip" href="#main">${esc(t('skip'))}</a>
<header class="top"><a class="mark" href="#home">BEYOND<span>360</span> ONE</a><nav class="tabs" aria-label="${T.name}">${navs}</nav></header>
<p class="bar" id="langbar" hidden></p>
<p class="bar" id="offline" role="status" hidden>${esc(t('offline'))}</p>
<main id="main" tabindex="-1">
<section class="view" id="home" data-tab="home">
<div class="hero"><div><h1 tabindex="-1">${esc(t('slogan')).replace('\n', '<br>')}</h1><p>${esc(t('sub'))}</p><a class="btn sun" href="#request">${esc(t('cta'))}</a></div>
<figure class="dial"><svg id="dial" viewBox="0 0 200 200" aria-hidden="true"></svg><figcaption><p>${esc(t('now'))}</p><ul id="clocks">${CLOCKS.map(c => `<li><i></i><span>${esc(c.name[i])}</span><time>--:--</time></li>`).join('')}</ul></figcaption></figure></div>
<div class="pad"><h2>${esc(t('need'))}</h2><ul class="tasks">${list}</ul>
<h2>${esc(t('news'))}</h2>${t('newsLang') ? `<p class="small">${esc(t('newsLang'))}</p>` : ''}<ul class="news">${NEWS.map(n => `<li>${ext(n.url, n.title[i])}</li>`).join('')}</ul>
<p>${ext('https://www.beyond360group.com' + L.site + '/group-news', t('newsAll'))}</p></div>
</section>
<section class="view" id="services" data-tab="services" data-title="${esc(T.nav.services[i])}"><h1 tabindex="-1">${esc(T.nav.services[i])}</h1><ul class="tasks full">${SERVICES.map(s => `<li><a class="task" href="#service-${s.id}"><b>${esc(s.title[i])}</b><span>${esc(s.lead[i])}</span></a></li>`).join('')}</ul></section>
${SERVICES.map(detail).join('\n')}
<section class="view" id="request" data-tab="request" data-title="${esc(t('reqTitle'))}"><h1 tabindex="-1">${esc(t('reqTitle'))}</h1><p class="lead">${esc(t('reqLead'))}</p>
<form id="form" novalidate autocomplete="on">
<label>${esc(t('fService'))}<select name="service">${SERVICES.map(s => `<option value="${s.id}">${esc(s.title[i])}</option>`).join('')}<option value="other">${esc(t('fOther'))}</option></select></label>
<label>${esc(t('fDetail'))}<textarea name="detail" rows="4" required aria-describedby="hint err"></textarea></label><p class="small" id="hint">${esc(t('fHint'))}</p><p class="err" id="err" role="alert"></p>
<div class="two"><label><span>${esc(t('fPlace'))} <em>${esc(t('optional'))}</em></span><input name="place"></label><label><span>${esc(t('fDate'))} <em>${esc(t('optional'))}</em></span><input name="date" type="date"></label></div>
<label><span>${esc(t('fName'))} <em>${esc(t('optional'))}</em></span><input name="name" autocomplete="name"></label>
<fieldset><legend>${esc(t('send'))}</legend><div class="send">
<button class="btn" type="button" data-send="whatsapp" data-not-cn>${esc(t('viaWa'))}</button>
<button class="btn" type="button" data-send="line" data-not-cn>${esc(t('viaLine'))}</button>
<button class="btn" type="button" data-send="wechat">${esc(t('viaWx'))}</button>
<button class="btn ghost" type="button" data-send="email">${esc(t('viaMail'))}</button></div></fieldset>
<output id="result"></output></form></section>
<section class="view" id="contact" data-tab="contact" data-title="${esc(t('conTitle'))}"><h1 tabindex="-1">${esc(t('conTitle'))}</h1>
<h2>${esc(t('quick'))}</h2><dl class="facts">
<div class="fact" data-not-cn><dt>WhatsApp</dt><dd>${ext(wa, '+66 88 618 6688')}</dd></div><div class="fact" data-not-cn><dt>LINE</dt><dd>${ext(CONTACT.line, 'LINE')}</dd></div>
${row(t('wechat'), `<span>${CONTACT.wechat}</span>${copy(CONTACT.wechat)}`)}${row('Email', `<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`)}</dl>
<h2>${esc(t('offices'))}</h2><div class="offices">${OFFICES.map(o => `<article><h3>${esc(o.name[i])}</h3><dl class="facts">${row(t('phone'), phones(o.tel))}${o.wechat ? row(t('wechat'), `<span>${esc(o.wechat)}</span>${copy(o.wechat)}`) : ''}${o.email ? row('Email', `<a href="mailto:${o.email}">${o.email}</a>`) : ''}${o.address ? row(t('address'), `<span>${esc(o.address)}</span>${copy(o.address)}`) : ''}</dl></article>`).join('')}</div></section>
<section class="view" id="more" data-tab="more" data-title="${esc(t('moreTitle'))}"><h1 tabindex="-1">${esc(t('moreTitle'))}</h1>
<h2>${esc(t('language'))}</h2><p class="langs">${LANGS.map(l => `<a href="${up}${l.dir}" lang="${l.code}" data-lang="${l.code}"${l.code === L.code ? ' aria-current="true"' : ''}>${l.label}</a>`).join('')}</p>
<h2>${esc(t('install'))}</h2><p>${esc(t('installLead'))}</p><p id="standalone" hidden>${esc(t('installed'))}</p><p><button class="btn" id="install" type="button" hidden>${esc(t('installBtn'))}</button></p>
<div class="guides"><div data-os="ios"><h3>${esc(t('iosH'))}</h3>${steps(t('ios'))}</div><div data-os="android"><h3>${esc(t('andH'))}</h3>${steps(t('and'))}</div><div data-os="wechat"><h3>${esc(t('wxH'))}</h3>${steps(t('wx'))}</div></div>
<h2>${esc(t('cn'))}</h2><label class="switch"><input type="checkbox" id="cn"><span>${esc(t('cnLead'))}</span></label>
<h2>${esc(t('about'))}</h2><p>${esc(t('aboutLead'))}</p><p class="langs">${ext('https://www.beyond360group.com' + L.site + '/privacy-policy', t('privacy'))}${ext('https://www.beyond360group.com' + L.site + '/disclaimer', t('terms'))}${ext('https://www.beyond360group.com' + (L.site || '/'), t('group'))}</p>
<p class="small">© 2014–2026 BEYOND360 GROUP</p></section>
</main>
<div class="toast" id="update" role="status" hidden><span>${esc(t('update'))}</span><button type="button" class="btn sun">${esc(t('reload'))}</button></div>
</body>
</html>
`;
}

const pre = ['icons/icon-192.png', 'icons/apple-touch-icon.png', css, js], sums = [css, js];
LANGS.forEach((L, i) => {
  mkdirSync(join(out, L.dir), { recursive: true });
  const html = page(L, i); writeFileSync(join(out, L.dir, 'index.html'), html);
  const m = JSON.stringify({ id: 'beyond360-one', name: T.name, short_name: 'Beyond360', description: T.desc[i], lang: L.code, start_url: `./${L.dir}`, scope: './', display: 'standalone', background_color: '#001a4d', theme_color: '#001a4d', categories: ['lifestyle', 'travel', 'business'],
    icons: [192, 512].flatMap(s => [{ src: `icons/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any' }, { src: `icons/maskable-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'maskable' }]),
    shortcuts: [['request', T.nav.request[i]], ['contact', T.nav.contact[i]]].map(([h, n]) => ({ name: n, url: `./${L.dir}#${h}` })) }, null, 1);
  writeFileSync(join(out, `manifest.${L.code}.webmanifest`), m);
  pre.push(`./${L.dir}`, `manifest.${L.code}.webmanifest`); sums.push(html, m);
});
const sw = readFileSync(join(src, 'sw.js'), 'utf8');
writeFileSync(join(out, 'sw.js'), sw.replace('__VERSION__', hash(sums.join('') + sw)).replace('__FILES__', JSON.stringify(pre)));
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}sitemap.xml\n`);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${LANGS.map(l => `<url><loc>${SITE_URL}${l.dir}</loc></url>`).join('')}</urlset>\n`);
// Read by Cloudflare Pages
writeFileSync(join(out, '_headers'), `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/sw.js
  Cache-Control: no-cache
/app.*
  Cache-Control: public, max-age=31536000, immutable
`);
console.log('built', out);
