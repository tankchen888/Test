(() => {
  const D = JSON.parse(document.getElementById('data').textContent), $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = { get(k) { try { return localStorage.getItem('b360.' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('b360.' + k, v); } catch {} } };
  const root = document.documentElement, ua = navigator.userAgent, lang = root.lang;
  root.classList.add('js');

  // Views
  const title = document.title;
  function route(focus) {
    let id = 'home'; try { id = decodeURIComponent(location.hash.slice(1)) || 'home'; } catch {}
    if (id === 'main') return;
    const view = $$('.view').find(v => v.id === id) || $('#home');
    $$('.view').forEach(v => { v.hidden = v !== view; });
    $$('[data-nav]').forEach(a => a.dataset.nav === view.dataset.tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.title = view.dataset.title ? `${view.dataset.title}｜${D.name}` : title;
    if (focus) { scrollTo(0, 0); $('h1', view).focus({ preventScroll: true }); }
  }
  addEventListener('hashchange', () => route(true)); route(false);

  // Mainland China mode: a guess from WeChat or the device time zone; the visitor can switch it.
  const wechat = /MicroMessenger/i.test(ua), zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const guess = wechat || ['Asia/Shanghai', 'Asia/Urumqi', 'Asia/Chongqing', 'PRC'].includes(zone), saved = store.get('cn');
  const cn = $('#cn'); cn.checked = saved === null ? guess : saved === '1';
  const setCn = () => $$('[data-not-cn]').forEach(x => { x.hidden = cn.checked; }); setCn();
  cn.addEventListener('change', () => { store.set('cn', cn.checked ? '1' : '0'); setCn(); });

  // Language
  $$('[data-lang]').forEach(a => a.addEventListener('click', () => store.set('lang', a.dataset.lang)));
  const l = (navigator.language || '').toLowerCase();
  const want = /^zh-(cn|sg|hans)/.test(l) ? 'zh-Hans' : l.startsWith('zh') ? 'zh-Hant' : l.startsWith('th') ? 'th' : 'en';
  if (!store.get('lang') && want !== lang) {
    const x = D.langs.find(o => o.code === want), a = document.createElement('a');
    a.href = D.base + x.dir; a.lang = x.code; a.textContent = x.label; a.addEventListener('click', () => store.set('lang', x.code));
    $('#langbar').append(a); $('#langbar').hidden = false;
  }

  // 24-hour dial: noon at the top, midnight at the bottom
  const NS = 'http://www.w3.org/2000/svg', dial = $('#dial'), rows = $$('#clocks li');
  const el = (n, at, cls) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); if (cls) e.setAttribute('class', cls); dial.append(e); return e; };
  const pt = (h, r) => { const a = (h - 12) / 24 * 2 * Math.PI; return [100 + r * Math.sin(a), 100 - r * Math.cos(a)].map(n => n.toFixed(2)); };
  el('circle', { cx: 100, cy: 100, r: 88 }, 'night');
  el('path', { d: `M${pt(6, 88)}A88 88 0 0 1 ${pt(18, 88)}` }, 'day');
  for (let h = 0; h < 24; h++) { const [x1, y1] = pt(h, 80), [x2, y2] = pt(h, h % 6 ? 77 : 70); el('line', { x1, y1, x2, y2 }, 'tick'); }
  [[0, 60], [6, 58], [12, 60], [18, 58]].forEach(([h, r]) => { const [x, y] = pt(h, r); el('text', { x, y: +y + 4, 'text-anchor': 'middle' }, 'hour').textContent = h; });
  const hands = D.clocks.map((c, i) => [el('line', { x1: 100, y1: 100 }, 'hand h' + i), el('circle', { r: 5 }, 'dot h' + i)]);
  function tick() {
    D.clocks.forEach((c, i) => {
      const s = new Intl.DateTimeFormat('en-GB', { timeZone: c.tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()), [h, m] = s.split(':').map(Number), [x, y] = pt(h + m / 60, 88);
      hands[i][0].setAttribute('x2', x); hands[i][0].setAttribute('y2', y); hands[i][1].setAttribute('cx', x); hands[i][1].setAttribute('cy', y); $('time', rows[i]).textContent = s;
    });
  }
  tick(); setInterval(tick, 15000);

  // Copy, with a manual fallback for browsers that block the clipboard
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const a = document.createElement('textarea'); a.value = text; a.className = 'vh'; document.body.append(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); return ok;
  }
  $$('[data-copy]').forEach(b => { const label = b.textContent; b.addEventListener('click', async () => { if (await copy(b.dataset.copy)) { b.textContent = D.t.copied; setTimeout(() => { b.textContent = label; }, 1800); } else getSelection().selectAllChildren(b.previousElementSibling); }); });

  // Forms: build a message on the device and hand it to the visitor's own app
  let filled = '';
  $$('[data-service]').forEach(a => a.addEventListener('click', () => {
    const F = $('#request-form').elements, d = a.dataset.detail || ''; F.service.value = a.dataset.service;
    if (!F.detail.value.trim() || F.detail.value === filled) { F.detail.value = d; filled = d; }
  }));
  $$('form').forEach(form => {
    const F = form.elements, err = $('.err', form), out = $('output', form), colon = lang.startsWith('zh') ? '：' : ': ';
    const clear = e => { err.textContent = out.textContent = ''; (e.target.type === 'radio' ? $$(`[name=${e.target.name}]`, form) : [e.target]).forEach(x => x.removeAttribute('aria-invalid')); };
    form.addEventListener('submit', e => e.preventDefault()); form.addEventListener('input', clear);
    const rows = () => $$('[data-label]', form).map(x => {
      const radio = x.matches('fieldset') && $('input:checked', x), first = x.matches('fieldset') ? $('input', x) : x;
      const v = x.matches('fieldset') ? (radio ? radio.value + ' / 5' : '') : x.matches('select') ? x.selectedOptions[0].text : x.value.trim();
      return { label: x.dataset.label, v, first, missing: first.required && !v };
    });
    $$('[data-send]', form).forEach(b => b.addEventListener('click', async () => {
      const all = rows(), miss = all.filter(r => r.missing), svc = F.service.value, how = b.dataset.send; out.textContent = err.textContent = '';
      if (miss.length) { err.textContent = D.t.fMissing + miss.map(r => r.label).join(lang.startsWith('zh') ? '、' : ', '); miss.forEach(r => r.first.setAttribute('aria-invalid', 'true')); miss[0].first.focus(); return; }
      const head = form.dataset.head, text = [head, ...all.filter(r => r.v).map(r => r.label + colon + r.v)].join('\n');
      if (how === 'whatsapp') { open(`https://wa.me/${D.contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); return; }
      if (how === 'email') { location.href = `mailto:${D.contact.email}?subject=${encodeURIComponent(head + ' ' + F.service.selectedOptions[0].text)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`; return; }
      const done = copy(text);
      if (how === 'line') open(D.line[svc] || D.contact.line, '_blank', 'noopener');
      const ok = await done;
      out.textContent = !ok ? D.t.copyFail + '\n\n' + text : how === 'wechat' ? D.t.wxDone.replace('{id}', D.wechat[svc] || D.contact.wechat) : D.t.copied;
    }));
  });

  // Connection
  const net = () => { $('#offline').hidden = navigator.onLine; }; addEventListener('online', net); addEventListener('offline', net); net();

  // Install
  const os = wechat ? 'wechat' : /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : '';
  const g = os && $(`[data-os=${os}]`); if (g) g.parentNode.prepend(g);
  const btn = $('#install'); let ask;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; btn.hidden = false; });
  btn.addEventListener('click', async () => { if (!ask) return; ask.prompt(); await ask.userChoice; ask = null; btn.hidden = true; });
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) { $('#standalone').hidden = false; $('.guides').hidden = true; }

  // Offline copy and updates
  if ('serviceWorker' in navigator) addEventListener('load', async () => {
    try {
      const had = !!navigator.serviceWorker.controller, reg = await navigator.serviceWorker.register(D.base + 'sw.js', { scope: D.base, updateViaCache: 'none' }), bar = $('#update');
      const offer = () => { if (reg.waiting && had) bar.hidden = false; };
      offer(); reg.addEventListener('updatefound', () => reg.installing.addEventListener('statechange', offer));
      $('button', bar).addEventListener('click', () => { navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); if (reg.waiting) reg.waiting.postMessage('update'); });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    } catch {}
  });
})();
