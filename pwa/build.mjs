// Zero-dependency static build. Usage: node pwa/build.mjs   (writes ./one)
import { readFileSync, writeFileSync, mkdirSync, cpSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SITE_URL, LANGS, CONTACT, OFFICES, CLOCKS, SERVICES, BRANDS, TOURS, JGB, MEMBER, NEWS, T } from './content.mjs';

const src = dirname(fileURLToPath(import.meta.url)), out = process.argv[2] || join(src, '..', 'one');
mkdirSync(out, { recursive: true });
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tel = s => 'tel:' + s.replace(/[^\d+]/g, '');
const asset = (name, ext) => { const b = readFileSync(join(src, `${name}.${ext}`)); const f = `${name}.${ext}`; writeFileSync(join(out, f), b); return `${f}?v=${hash(b)}`; };
const png = readFileSync(join(src, 'icons/logo-group.png')), LOGO = { h: 36, w: Math.round(36 * png.readUInt32BE(16) / png.readUInt32BE(20)) };
const css = asset('app', 'css'), js = asset('app', 'js');
cpSync(join(src, 'icons'), join(out, 'icons'), { recursive: true });

function page(L, i) {
  const t = k => T[k][i], up = L.dir ? '../' : './';
  const ext = (url, label, cls = 'link', cnHide = '') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener"${cnHide}>${esc(label)}<span class="vh"> (${esc(t('external'))})</span></a>`;
  const copy = v => `<button class="copy" type="button" data-copy="${esc(v)}">${esc(t('copy'))}</button>`;
  const row = (k, v) => `<div class="fact"><dt>${esc(k)}</dt><dd>${v}</dd></div>`;
  const phones = a => a.map(n => `<a href="${tel(n)}">${esc(n)}</a>`).join('<br>');
  const entry = s => `<li><a class="task" ${s.open ? `href="${esc(s.open[i])}" target="_blank" rel="noopener"` : `href="#service-${s.id}"`}><b>${esc(s.title[i])}${s.open ? `<span class="vh"> (${esc(t('external'))})</span>` : ''}</b><span>${esc(s.lead[i])}</span></a></li>`;
  const brands = BRANDS.map(g => `<section class="brand${g.logo ? '' : ' wide'}"><h2>${g.logo ? `<img src="${up}icons/${g.logo}" width="56" height="56" alt="">` : ''}<span>${esc(g.name[i])}</span></h2><ul class="tasks">${SERVICES.filter(s => s.group === g.id).map(entry).join('')}</ul></section>`).join('');
  const pages = SERVICES.filter(s => !s.open);
  const opt = `${SERVICES.map(s => `<option value="${s.id}">${esc(s.title[i])}</option>`).join('')}<option value="other">${esc(t('fOther'))}</option>`;
  const label = (k, o = '') => `<span>${esc(t(k))}${o ? '' : ` <em>${esc(t('optional'))}</em>`}</span>`;
  const field = (k, name, attr = '', req = '') => `<label>${label(k, req)}<input name="${name}" data-label="${esc(t(k))}" ${req} ${attr}></label>`;
  const area = (k, name, req = '') => `<label>${label(k, req)}<textarea name="${name}" rows="4" data-label="${esc(t(k))}" ${req}></textarea></label>`;
  const pick = k => `<label>${esc(t(k))}<select name="service" data-label="${esc(t(k))}">${opt}</select></label>`;
  const form = (id, head, body) => `<form id="${id}-form" data-head="${esc(t(head))}" novalidate autocomplete="on">${body}
<fieldset><legend>${esc(t('send'))}</legend><p class="small">${esc(t('sendLead'))}</p><p class="err" role="alert"></p><div class="send">
<button class="btn" type="button" data-send="whatsapp" data-not-cn>${esc(t('viaWa'))}</button>
<button class="btn" type="button" data-send="line" data-not-cn>${esc(t('viaLine'))}</button>
<button class="btn" type="button" data-send="wechat">${esc(t('viaWx'))}</button>
<button class="btn ghost" type="button" data-send="email">${esc(t('viaMail'))}</button></div></fieldset>
<output></output></form>`;
  const care = `<ul class="tasks"><li><a class="task" href="#survey"><b>${esc(t('survey'))}</b><span>${esc(t('surveyLead'))}</span></a></li><li><a class="task" href="#complaint"><b>${esc(t('complaint'))}</b><span>${esc(t('complaintLead'))}</span></a></li></ul>`;
  const member = `<section class="member"><h2>${esc(t('memTitle'))}</h2><p>${esc(t('memLead'))}</p><table><thead><tr>${t('memCols').map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${t('memPlaces').map((c, n) => { const k = [null, 'pattaya', 'huahin'][n]; return `<tr><th scope="row">${esc(c)}</th>${['car', 'van'].map(v => `<td>${k ? '+' + MEMBER[v][k] : esc(t('memFree'))}</td>`).join('')}</tr>`; }).join('')}</tbody></table><p class="small">${esc(t('memNote'))}</p></section>`;
  const tours = `<h2>${esc(t('tours'))}</h2><div class="tours">${TOURS.map(([n, h, s]) => `<details><summary><b>${esc(n[i])}</b>${h ? `<span>${h}</span>` : ''}</summary><p>${esc(s[i])}</p><p><a class="btn ghost" href="#request" data-service="daytour" data-detail="${esc(n[i])}">${esc(t('tourAsk'))}</a></p></details>`).join('')}</div><p class="small">${esc(t('toursNote'))}</p>`;
  const steps = a => `<ol>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const wa = `https://wa.me/${CONTACT.whatsapp}`;
  const navs = Object.keys(T.nav).map(k => `<a href="#${k}" data-nav="${k}">${esc(T.nav[k][i])}</a>`).join('');
  const detail = s => `<section class="view" id="service-${s.id}" data-tab="home" data-title="${esc(s.title[i])}">
<a class="back" href="#home">${esc(t('back'))}</a>
<h1 tabindex="-1">${esc(s.title[i])}</h1><p class="brandline">${esc(s.brand[i])}</p><p class="lead">${esc(s.lead[i])}</p>
<ul class="points">${s.points.map(p => `<li>${esc(p[i])}</li>`).join('')}</ul>
${s.member ? member : ''}
<div class="actions"><a class="btn" href="#request" data-service="${s.id}">${esc(t('ask'))}</a>${ext(s.url.replace('{site}', s.id === 'accomy' ? '' : L.site), s.visit ? s.visit[i] : t('visit'), 'btn ghost')}</div>
${s.more ? `<p>${ext(s.more, t('resale'))}</p>` : ''}
${s.tours ? tours : ''}
<h2>${esc(t('direct'))}</h2><dl class="facts">
${row(t('phone'), phones([s.tel || OFFICES[0].tel[0]]))}
${row(t('wechat'), `<span>${esc(s.wechat || CONTACT.wechat)}</span>${copy(s.wechat || CONTACT.wechat)}`)}
<div class="fact" data-not-cn><dt>LINE</dt><dd>${ext(s.line || CONTACT.line, 'LINE')}</dd></div></dl></section>`;
  const data = { base: up, name: T.name, clocks: CLOCKS.map(c => ({ tz: c.tz, name: c.name[i] })), contact: CONTACT,
    wechat: Object.fromEntries(SERVICES.map(s => [s.id, s.wechat || CONTACT.wechat])), line: Object.fromEntries(SERVICES.map(s => [s.id, s.line || CONTACT.line])),
    langs: LANGS.map(l => ({ code: l.code, dir: l.dir, label: l.label })),
    t: Object.fromEntries(['wxDone', 'copied', 'copyFail', 'fMissing'].map(k => [k, t(k)])) };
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
<header class="top"><a class="mark" href="#home"><img src="${up}icons/logo-group.png" width="${LOGO.w}" height="${LOGO.h}" alt="BEYOND360 GROUP"></a><nav class="tabs" aria-label="${T.name}">${navs}</nav></header>
<p class="bar" id="langbar" hidden></p>
<p class="bar" id="offline" role="status" hidden>${esc(t('offline'))}</p>
<main id="main" tabindex="-1">
<section class="view" id="home" data-tab="home">
<div class="hero"><div><h1 tabindex="-1">${esc(t('slogan')).replace('\n', '<br>')}</h1><p>${esc(t('sub'))}</p><a class="btn sun" href="#request">${esc(t('cta'))}</a></div>
<figure class="dial"><svg id="dial" viewBox="0 0 200 200" aria-hidden="true"></svg><figcaption><p>${esc(t('now'))}</p><ul id="clocks">${CLOCKS.map(c => `<li><i></i><span>${esc(c.name[i])}</span><time>--:--</time></li>`).join('')}</ul></figcaption></figure></div>
<div class="pad"><section class="asset"><div><h2>${esc(t('assetsTitle'))}</h2><p>${esc(t('assetsLead'))}</p></div><div class="actions">${ext(JGB.login, t('assetsBtn'), 'btn')}<a href="#assets">${esc(t('assetsMore'))}</a></div></section>
<div class="brands">${brands}</div><p class="small risk">${esc(t('risk'))}</p>
<h2>${esc(t('news'))}</h2>${t('newsLang') ? `<p class="small">${esc(t('newsLang'))}</p>` : ''}<ul class="tasks">${NEWS.map(n => `<li><a class="task" href="${esc(n.by ? n.by[i] : n.url)}" target="_blank" rel="noopener"><b>${esc(n.title[i])}<span class="vh"> (${esc(t('external'))})</span></b></a></li>`).join('')}</ul>
<h2>${esc(t('care'))}</h2>${care}</div>
</section>
<section class="view" id="assets" data-tab="assets" data-title="${esc(t('assetsTitle'))}"><h1 tabindex="-1">${esc(t('assetsTitle'))}</h1><p class="lead">${esc(t('assetsLead'))}</p>
<div class="actions">${ext(JGB.login, t('assetsBtn'), 'btn')}</div><p class="small">${esc(t('assetsSafe'))}</p>
<h2>${esc(t('assetsSee'))}</h2><ul class="points cols">${t('assetsList').map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<h2>${esc(t('assetsHelp'))}</h2><p><a href="#contact">${esc(t('assetsAsk'))}</a></p></section>
${pages.map(detail).join('\n')}
<section class="view" id="request" data-tab="request" data-title="${esc(t('reqTitle'))}"><h1 tabindex="-1">${esc(t('reqTitle'))}</h1><p class="lead">${esc(t('reqLead'))}</p>
${form('request', 'msgHead', `${pick('fService')}${area('fDetail', 'detail', 'required')}<p class="small hint">${esc(t('fHint'))}</p>
<div class="two">${field('fPlace', 'place')}${field('fDate', 'date', 'type="date"')}</div>${field('fName', 'name', 'autocomplete="name"')}`)}</section>
<section class="view" id="survey" data-tab="contact" data-title="${esc(t('survey'))}"><a class="back" href="#contact">${esc(T.nav.contact[i])}</a><h1 tabindex="-1">${esc(t('survey'))}</h1><p class="lead">${esc(t('surveyLead'))}</p>
${form('survey', 'msgSurvey', `${pick('fAbout')}${t('surveyQ').map((q, n) => `<fieldset class="rate" data-label="${esc(q)}"><legend>${esc(q)}</legend><div>${[1, 2, 3, 4, 5].map(v => `<label><input type="radio" name="q${n}" value="${v}"${v === 1 ? ' required' : ''}><span>${v}</span></label>`).join('')}</div><p class="small" aria-hidden="true"><span>${esc(t('low'))}</span><span>${esc(t('high'))}</span></p></fieldset>`).join('')}${area('fComment', 'comment')}${field('fName', 'name', 'autocomplete="name"')}`)}</section>
<section class="view" id="complaint" data-tab="contact" data-title="${esc(t('complaint'))}"><a class="back" href="#contact">${esc(T.nav.contact[i])}</a><h1 tabindex="-1">${esc(t('complaint'))}</h1><p class="lead">${esc(t('complaintLead'))}</p>
${form('complaint', 'msgComplaint', `${pick('fAbout')}${area('fWhat', 'what', 'required')}<div class="two">${field('fRef', 'ref')}${field('fWhen', 'when', 'type="date"')}</div>${area('fWish', 'wish')}<div class="two">${field('fName', 'name', 'autocomplete="name"', 'required')}${field('fReach', 'reach', '', 'required')}</div>`)}</section>
<section class="view" id="contact" data-tab="contact" data-title="${esc(t('conTitle'))}"><h1 tabindex="-1">${esc(t('conTitle'))}</h1>
<h2>${esc(t('quick'))}</h2><dl class="facts">
<div class="fact" data-not-cn><dt>WhatsApp</dt><dd>${ext(wa, '+66 88 618 6688')}</dd></div><div class="fact" data-not-cn><dt>LINE</dt><dd>${ext(CONTACT.line, 'LINE')}</dd></div>
${row(t('wechat'), `<span>${CONTACT.wechat}</span>${copy(CONTACT.wechat)}`)}${row('Email', `<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`)}</dl>
<h2>${esc(t('care'))}</h2>${care}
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

const art = readdirSync(join(src, 'icons')).sort();
const pre = ['icons/icon-192.png', 'icons/apple-touch-icon.png', ...art.filter(f => /^(logo|brand)-/.test(f)).map(f => 'icons/' + f), css, js], sums = [css, js, ...art.map(f => hash(readFileSync(join(src, 'icons', f))))];
LANGS.forEach((L, i) => {
  mkdirSync(join(out, L.dir), { recursive: true });
  const html = page(L, i); writeFileSync(join(out, L.dir, 'index.html'), html);
  const m = JSON.stringify({ id: 'beyond360-one', name: T.name, short_name: 'Beyond360', description: T.desc[i], lang: L.code, start_url: `./${L.dir}`, scope: './', display: 'standalone', background_color: '#001a4d', theme_color: '#001a4d', categories: ['lifestyle', 'travel', 'business'],
    icons: [192, 512].flatMap(s => [{ src: `icons/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any' }, { src: `icons/maskable-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'maskable' }]),
    shortcuts: [['assets', T.nav.assets[i]], ['request', T.nav.request[i]], ['contact', T.nav.contact[i]]].map(([h, n]) => ({ name: n, url: `./${L.dir}#${h}` })) }, null, 1);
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
