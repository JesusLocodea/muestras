/* Kit de propuestas Henares · utilidades comunes (sin dependencias).
   Uso: <script src="kit/empresa.js"></script><script src="kit/kit.js"></script> y K.boot('id-de-pagina'). */
(function(){
const K = window.K = {};
const E = () => window.EMPRESA || {};
K.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
K.$ = (s, r) => (r || document).querySelector(s);
K.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
const nf = new Intl.NumberFormat('es-ES'), nf1 = new Intl.NumberFormat('es-ES', {maximumFractionDigits: 1});
K.num = (v, d) => (d == null ? nf : new Intl.NumberFormat('es-ES', {maximumFractionDigits: d, minimumFractionDigits: d})).format(v);
K.eur = (v, d = 0) => new Intl.NumberFormat('es-ES', {style: 'currency', currency: 'EUR', maximumFractionDigits: d}).format(v);
K.pct = (v, d = 1) => new Intl.NumberFormat('es-ES', {maximumFractionDigits: d}).format(v) + ' %';
K.k = v => Math.abs(v) >= 1e6 ? nf1.format(v / 1e6) + ' M' : Math.abs(v) >= 1e4 ? nf1.format(v / 1e3) + ' mil' : nf.format(v);
K.fecha = (d, o = {day: 'numeric', month: 'short'}) => new Date(d).toLocaleDateString('es-ES', o);
K.hoy = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
K.ini = n => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
K.lum = hex => { const h = String(hex).replace('#', ''); if (h.length < 6) return .4; const c = [0, 2, 4].map(i => { const v = parseInt(h.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
K.css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

/* Marca del cliente y navegación */
K.boot = function(pagina){
  const e = E(), m = e.marca || {}, r = document.documentElement.style;
  if (m.primario) r.setProperty('--m', m.primario);
  if (m.acento) r.setProperty('--m2', m.acento);
  if (m.oscuro) r.setProperty('--osc', m.oscuro);
  if (m.panel) r.setProperty('--pan', m.panel);
  if (m.fuente) {
    r.setProperty('--font', '"' + m.fuente + '"');
    if (!['DM Sans', 'Arial', 'Helvetica'].includes(m.fuente)) {
      const l = document.createElement('link'); l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(m.fuente) + ':wght@400;500;600;700&display=swap';
      document.head.appendChild(l);
    }
  }
  r.setProperty('--r', ({recto: .3, medio: .6, redondo: 1})[m.radio] ?? 1);
  // Marcas de color claro (amarillos, verdes lima…): texto oscuro sobre el color y un tono de texto más profundo
  const lum = K.lum(m.primario || '#b07a4a');
  if (lum > .5) { r.setProperty('--mon', '#1b1816'); r.setProperty('--mt', 'color-mix(in oklab,var(--m) 42%,#1b1816)'); r.setProperty('--mm', 'var(--m)'); }
  document.documentElement.dataset.claro = lum > .5 ? '1' : '0';
  if (/[?&]print=1/.test(location.search)) document.documentElement.classList.add('print');
  // Modo captura (?captura=1): solo se ve el prototipo marcado con data-captura, para las imágenes de la propuesta
  if (/[?&]captura=1/.test(location.search)) { const c = K.$('[data-captura]'); if (c) { document.documentElement.classList.add('captura'); const w = document.createElement('div'); w.className = 'cap-wrap'; document.body.prepend(w); w.appendChild(c); } }
  const dm = document.createElement('link'); dm.rel = 'stylesheet'; dm.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap'; document.head.appendChild(dm);
  const nav = K.$('#nav');
  if (nav && e.paginas) {
    nav.className = 'nav';
    nav.innerHTML = `<div><img class="logo" src="${K.esc(e.logo)}" alt="${K.esc(e.nombre)}"><span class="x">con <b>locodea.</b></span><ul>${e.paginas.map(p => `<li><a href="${K.esc(p.href)}" class="${p.id === pagina ? 'on' : ''}">${K.esc(p.t)}</a></li>`).join('')}</ul></div>`;
  }
  const f = K.$('#foot');
  if (f) { f.className = 'foot'; f.innerHTML = `<div class="wrap row sp"><span>Propuesta de <b style="color:var(--ink);font-weight:600;letter-spacing:-.03em">locodea.</b> para ${K.esc(e.nombre)} · ${K.esc(e.fecha || 'diciembre de 2026')}</span><span>Prototipo con datos de demostración. Nada está conectado a vuestros sistemas.</span></div>`; }
  document.title = (document.title || '') ;
};

/* Datos guardados en el navegador, con vuelta al estado inicial */
K.store = function(key, init){
  const kk = 'lh-' + (E().slug || 'x') + '-' + key;
  let v; try { v = JSON.parse(localStorage.getItem(kk)); } catch (e) {}
  if (v == null) v = structuredClone(init);
  return {
    get: () => v,
    set: nv => { v = nv; try { localStorage.setItem(kk, JSON.stringify(v)); } catch (e) {} return v; },
    reset: () => { v = structuredClone(init); try { localStorage.removeItem(kk); } catch (e) {} return v; }
  };
};

K.toast = function(msg, ms = 2600){
  K.$$('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = '<span class="dot"></span>'; t.append(document.createTextNode(msg));
  document.body.appendChild(t); setTimeout(() => t.remove(), ms);
};
K.dialog = function(html){
  const v = document.createElement('div'); v.className = 'dlg-v'; v.innerHTML = `<div class="dlg" role="dialog" aria-modal="true">${html}</div>`;
  const close = () => v.remove();
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', function k(e){ if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
  document.body.appendChild(v); const f = v.querySelector('input,select,textarea,button'); f && f.focus();
  return {el: v.firstChild, close};
};
K.tabs = function(el, onSel){
  K.$$('button', el).forEach(b => b.addEventListener('click', () => { K.$$('button', el).forEach(x => x.setAttribute('aria-selected', x === b)); onSel(b.dataset.v, b); }));
};

/* Gráficos SVG que se redibujan al cambiar de tamaño */
K.pal = () => [K.css('--m'), K.css('--osc'), K.css('--m2'), 'color-mix(in oklab,' + K.css('--m') + ' 45%,#fff)', 'color-mix(in oklab,' + K.css('--osc') + ' 55%,#fff)', '#9aa3ad', '#c9b79c'];
let tip;
function showTip(e, html){ if (!tip) { tip = document.createElement('div'); tip.className = 'ch-tip'; document.body.appendChild(tip); } tip.innerHTML = html; tip.style.display = 'block'; tip.style.left = (e.clientX + 12) + 'px'; tip.style.top = (e.clientY - 34) + 'px'; }
function hideTip(){ tip && (tip.style.display = 'none'); }
function mount(el, draw){
  if (typeof el === 'string') el = K.$(el);
  el.classList.add('fig'); let s = el.querySelector('svg');
  if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.appendChild(s); }
  const go = () => { const W = el.clientWidth, H = el.clientHeight; if (!W || !H) return; s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = draw(W, H); bindTips(s); };
  if (el._ro) el._ro.disconnect(); el._ro = new ResizeObserver(go); el._ro.observe(el); go();
  return {redraw: go};
}
function bindTips(s){ s.querySelectorAll('[data-tip]').forEach(n => { n.addEventListener('mousemove', e => showTip(e, n.getAttribute('data-tip'))); n.addEventListener('mouseleave', hideTip); }); }
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 11}" fill="${o.c || '#605e5c'}" text-anchor="${o.a || 'start'}" ${o.w ? 'font-weight="' + o.w + '"' : ''}>${K.esc(t)}</text>`;
function scaleMax(v){ if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p; return ([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(s => s >= n) || 10) * p; }
function axes(W, H, max, fmt, pad){
  let g = ''; for (let i = 0; i <= 4; i++) { const y = pad.t + (H - pad.t - pad.b) * (1 - i / 4); g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${y}" y2="${y}" stroke="#edebe9"/>` + (W > 300 ? T(pad.l - 6, y + 4, fmt(max * i / 4), {a: 'end'}) : ''); }
  return g;
}
/* Líneas o áreas: {labels, series:[{n, v:[...], c?}], fmt, area} */
K.line = (el, o) => mount(el, (W, H) => {
  const fmt = o.fmt || K.k, pad = {l: W > 300 ? 46 : 8, r: 10, t: 10, b: 26}, all = o.series.flatMap(s => s.v), max = scaleMax(Math.max(...all) * 1.05), n = o.labels.length, pal = K.pal();
  const X = i => pad.l + (W - pad.l - pad.r) * (n === 1 ? .5 : i / (n - 1)), Y = v => pad.t + (H - pad.t - pad.b) * (1 - v / max);
  let g = axes(W, H, max, fmt, pad), step = Math.ceil(n / Math.max(2, Math.floor(W / 70)));
  o.labels.forEach((l, i) => { if (i % step === 0) g += T(X(i), H - 8, l, {a: 'middle'}); });
  o.series.forEach((s, k) => { const c = s.c || pal[k]; const pts = s.v.map((v, i) => X(i) + ',' + Y(v)).join(' ');
    if (o.area && k === 0) g += `<polygon points="${X(0)},${Y(0)} ${pts} ${X(s.v.length - 1)},${Y(0)}" fill="${c}" opacity=".12"/>`;
    g += `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4" ${s.dash ? 'stroke-dasharray="5 4"' : ''} stroke-linejoin="round"/>`;
    s.v.forEach((v, i) => g += `<circle cx="${X(i)}" cy="${Y(v)}" r="7" fill="transparent" data-tip="${K.esc(o.labels[i] + ' · ' + s.n + ': ' + fmt(v))}"/><circle cx="${X(i)}" cy="${Y(v)}" r="2.6" fill="${c}" pointer-events="none"/>`); });
  return g;
});
/* Barras verticales agrupadas o apiladas: {labels, series, fmt, stack} */
K.bars = (el, o) => mount(el, (W, H) => {
  const fmt = o.fmt || K.k, pad = {l: W > 300 ? 46 : 8, r: 8, t: 10, b: 26}, n = o.labels.length, pal = K.pal(), ns = o.series.length;
  const tot = o.labels.map((_, i) => o.stack ? o.series.reduce((a, s) => a + s.v[i], 0) : Math.max(...o.series.map(s => s.v[i])));
  const max = scaleMax(Math.max(...tot) * 1.05), bw = (W - pad.l - pad.r) / n, Y = v => (H - pad.t - pad.b) * v / max;
  let g = axes(W, H, max, fmt, pad), step = Math.ceil(n / Math.max(2, Math.floor(W / 56)));
  o.labels.forEach((l, i) => { let acc = 0; const x0 = pad.l + bw * i + bw * .15, w = bw * .7;
    o.series.forEach((s, k) => { const v = s.v[i], h = Y(v), c = (s.cs && s.cs[i]) || s.c || pal[k];
      const x = o.stack ? x0 : x0 + w / ns * k, ww = o.stack ? w : w / ns - 2, y = H - pad.b - h - (o.stack ? acc : 0);
      g += `<rect x="${x}" y="${y}" width="${Math.max(1, ww)}" height="${Math.max(0, h)}" rx="2" fill="${c}" data-tip="${K.esc(l + ' · ' + s.n + ': ' + fmt(v))}"/>`; if (o.stack) acc += h; });
    if (i % step === 0) g += T(pad.l + bw * i + bw / 2, H - 8, l, {a: 'middle'}); });
  return g;
});
/* Barras horizontales: {items:[{n, v, c?}], fmt, max?} */
K.hbars = (el, o) => mount(el, (W, H) => {
  const fmt = o.fmt || K.k, it = o.items, lw = Math.min(190, W * .4), max = o.max || (Math.max(...it.map(x => x.v)) * 1.08) || 1, rh = Math.min(30, (H - 4) / it.length), pal = K.pal();
  return it.map((x, i) => { const y = 2 + i * rh, w = (W - lw - 60) * x.v / max;
    const mc = Math.max(6, Math.floor((lw - 10) / 6.2));
    return `<g data-tip="${K.esc(x.n + ': ' + fmt(x.v))}">` + T(lw - 8, y + rh / 2 + 4, x.n.length > mc ? x.n.slice(0, mc - 1) + '…' : x.n, {a: 'end'}) + '</g>' + `<rect x="${lw}" y="${y + rh * .18}" width="${Math.max(1, w)}" height="${rh * .64}" rx="3" fill="${x.c || pal[0]}" data-tip="${K.esc(x.n + ': ' + fmt(x.v))}"/>` + T(lw + w + 6, y + rh / 2 + 4, fmt(x.v), {c: '#252423'}); }).join('');
});
/* Anillo: {items:[{n, v, c?}], fmt, centro} */
K.donut = (el, o) => mount(el, (W, H) => {
  const it = o.items, tot = it.reduce((a, x) => a + x.v, 0) || 1, pal = K.pal(), lg = W > 380, rows = Math.ceil(it.length / 2), legH = lg ? 0 : rows * 18 + 6;
  const cx = lg ? Math.min(W * .3, H / 2 + 10) : W / 2, cy = (H - legH) / 2, R = Math.max(20, Math.min(lg ? W * .27 : W / 2 - 6, (H - legH) / 2 - 6)), r0 = R * .62;
  let a = -Math.PI / 2, g = '';
  it.forEach((x, i) => { const da = x.v / tot * Math.PI * 2, a1 = a + da, lf = da > Math.PI ? 1 : 0, c = x.c || pal[i % pal.length];
    const p = (rr, an) => [cx + rr * Math.cos(an), cy + rr * Math.sin(an)];
    const [x1, y1] = p(R, a), [x2, y2] = p(R, a1 - .0001), [x3, y3] = p(r0, a1 - .0001), [x4, y4] = p(r0, a);
    g += `<path d="M${x1},${y1}A${R},${R} 0 ${lf} 1 ${x2},${y2}L${x3},${y3}A${r0},${r0} 0 ${lf} 0 ${x4},${y4}Z" fill="${c}" data-tip="${K.esc(x.n + ': ' + (o.fmt || K.k)(x.v) + ' (' + K.pct(x.v / tot * 100) + ')')}"/>`; a = a1;
    const lab = x.n + ' · ' + K.pct(x.v / tot * 100, 0);
    if (lg) g += `<rect x="${cx + R + 24}" y="${cy - it.length * 11 + i * 22}" width="10" height="10" rx="2" fill="${c}"/>` + T(cx + R + 40, cy - it.length * 11 + i * 22 + 9, lab, {c: '#252423'});
    else { const col = i % 2, row = Math.floor(i / 2), lx = 6 + col * W / 2, ly = H - legH + 8 + row * 18, mc = Math.floor((W / 2 - 24) / 5.6); g += `<rect x="${lx}" y="${ly}" width="9" height="9" rx="2" fill="${c}"/>` + T(lx + 14, ly + 8, lab.length > mc ? lab.slice(0, mc - 1) + '…' : lab, {c: '#252423', fs: 10.5}); } });
  if (o.centro) g += T(cx, cy + 2, o.centro[0], {a: 'middle', fs: 20, c: '#252423', w: 600}) + T(cx, cy + 18, o.centro[1] || '', {a: 'middle'});
  return g;
});
K.gauge = (el, o) => mount(el, (W, H) => {
  const cx = W / 2, cy = H * .78, R = Math.min(W / 2 - 10, H * .7), r0 = R * .72, f = Math.max(0, Math.min(1, o.v / o.max)), pal = K.pal();
  const arc = (a0, a1, c) => { const p = (rr, a) => [cx + rr * Math.cos(Math.PI + a * Math.PI), cy + rr * Math.sin(Math.PI + a * Math.PI)]; const [x1, y1] = p(R, a0), [x2, y2] = p(R, a1), [x3, y3] = p(r0, a1), [x4, y4] = p(r0, a0); return `<path d="M${x1},${y1}A${R},${R} 0 0 1 ${x2},${y2}L${x3},${y3}A${r0},${r0} 0 0 0 ${x4},${y4}Z" fill="${c}"/>`; };
  let g = arc(0, 1, '#edebe9') + arc(0, Math.max(.001, f), pal[0]);
  if (o.objetivo != null) { const a = Math.PI + o.objetivo / o.max * Math.PI; g += `<line x1="${cx + (r0 - 4) * Math.cos(a)}" y1="${cy + (r0 - 4) * Math.sin(a)}" x2="${cx + (R + 4) * Math.cos(a)}" y2="${cy + (R + 4) * Math.sin(a)}" stroke="#252423" stroke-width="2"/>`; }
  return g + T(cx, cy - 6, (o.fmt || K.k)(o.v), {a: 'middle', fs: 24, c: '#252423', w: 600}) + T(cx, cy + 14, o.label || '', {a: 'middle'});
});
/* Mapa de calor: {filas, cols, v:[[...]], fmt, alerta} */
K.heat = (el, o) => mount(el, (W, H) => {
  const lw = Math.min(120, W * .28), th = 20, cw = (W - lw) / o.cols.length, rh = (H - th) / o.filas.length, all = o.v.flat(), mx = Math.max(...all), mn = Math.min(...all), base = o.alerta ? '#d64545' : K.css('--m');
  let g = o.cols.map((c, j) => T(lw + cw * j + cw / 2, 13, c, {a: 'middle'})).join('');
  o.filas.forEach((f, i) => { g += T(lw - 6, th + rh * i + rh / 2 + 4, f, {a: 'end'}); o.cols.forEach((c, j) => { const v = o.v[i][j], t = (v - mn) / ((mx - mn) || 1);
    g += `<rect x="${lw + cw * j + 1}" y="${th + rh * i + 1}" width="${cw - 2}" height="${rh - 2}" rx="3" fill="color-mix(in oklab,${base} ${Math.round(8 + t * 82)}%,#fff)" data-tip="${K.esc(f + ' · ' + c + ': ' + (o.fmt || K.k)(v))}"/>`;
    if (cw > 34 && rh > 16) g += T(lw + cw * j + cw / 2, th + rh * i + rh / 2 + 4, (o.fmt || K.k)(v), {a: 'middle', fs: 10.5, c: t > .55 ? '#fff' : '#252423'}); }); });
  return g;
});
/* Minilínea para tarjetas */
K.spark = (el, v, c) => mount(el, (W, H) => { const mx = Math.max(...v), mn = Math.min(...v), X = i => i / (v.length - 1) * W, Y = x => H - 3 - (x - mn) / ((mx - mn) || 1) * (H - 6); return `<polyline points="${v.map((x, i) => X(i) + ',' + Y(x)).join(' ')}" fill="none" stroke="${c || K.pal()[0]}" stroke-width="2"/>`; });
K.legend = (el, items) => { (typeof el === 'string' ? K.$(el) : el).innerHTML = '<div class="legend">' + items.map((n, i) => `<span><i style="background:${K.pal()[i]}"></i>${K.esc(n)}</span>`).join('') + '</div>'; };

/* Flujo de Power Automate dibujado: [{t, s, ico}] */
K.flow = (el, pasos) => { (typeof el === 'string' ? K.$(el) : el).innerHTML = '<div class="flow">' + pasos.map((p, i) => (i ? '<div class="ln"></div>' : '') + `<div class="st"><span class="ico">${K.esc(p.ico || String(i + 1).padStart(2, '0'))}</span><div><b>${K.esc(p.t)}</b><div class="small mut">${K.esc(p.s || '')}</div></div></div>`).join('') + '</div>'; };

/* Agente con Claude. Si la página no puede hablar con Claude, responde con las respuestas de demostración.
   o = {el, nombre, sistema, contexto, herramientas:[{name, description, inputSchema, execute}], sugerencias:[], demo:[{si:/regex/, r:'texto'}], saludo} */
K.agent = function(o){
  const root = typeof o.el === 'string' ? K.$(o.el) : o.el;
  root.innerHTML = `<div class="chat"><div class="win-bar" style="display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--line)"><span class="ini" style="background:var(--m);color:var(--mon)">${K.esc(K.ini(o.nombre))}</span><div><b>${K.esc(o.nombre)}</b><div class="small mut" data-st>Preparando…</div></div></div><div class="chat-log" aria-live="polite"></div><div class="sugs"></div><form class="chat-in"><input placeholder="Escribe tu pregunta" aria-label="Pregunta"><button class="btn m sm">Enviar</button></form></div>`;
  const log = K.$('.chat-log', root), st = K.$('[data-st]', root), inp = K.$('input', root), hist = [];
  let sample = null, live = false, busy = false;
  const add = (cls, txt) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.textContent = txt; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
  add('b', o.saludo || 'Hola, ¿en qué te ayudo?');
  K.$('.sugs', root).innerHTML = (o.sugerencias || []).map(s => `<button type="button">${K.esc(s)}</button>`).join('');
  K.$$('.sugs button', root).forEach(b => b.onclick = () => ask(b.textContent));
  st.textContent = 'Modo demostración';
  (async () => { try { if (window.claude && window.claude.use) { sample = await window.claude.use('sample'); if (sample) { live = true; st.textContent = 'Conectado a Claude · responde con vuestros datos de demostración'; } } } catch (e) {} })();
  function demo(q){ const d = (o.demo || []).find(x => x.si.test(q)); if (!d) return {r: o.demoDefecto || 'En la versión conectada respondo con vuestros datos reales. En esta demostración prueba con las preguntas sugeridas.'}; return {r: typeof d.r === 'function' ? d.r(q) : d.r, pasos: d.pasos || [], tarjeta: d.tarjeta}; }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function escribe(el, txt){ el.textContent = ''; const w = txt.split(/(\s+)/); for (let i = 0; i < w.length; i += 3) { el.textContent += w.slice(i, i + 3).join(''); log.scrollTop = log.scrollHeight; await sleep(18); } }
  function tarjeta(t){ if (!t) return; const d = document.createElement('div'); d.className = 'msg b'; d.style.whiteSpace = 'normal'; d.innerHTML = (t.titulo ? `<b>${K.esc(t.titulo)}</b>` : '') + '<table class="tbl" style="margin-top:6px;font-size:13.5px">' + (t.filas || []).map(f => `<tr>${f.map((c, i) => `<td class="${i ? 'n' : ''}">${K.esc(c)}</td>`).join('')}</tr>`).join('') + '</table>' + (t.boton ? `<div style="margin-top:10px"><button class="btn m sm" type="button">${K.esc(t.boton)}</button></div>` : ''); const b = d.querySelector('button'); if (b) b.onclick = () => K.toast(t.aviso || 'Hecho (demostración)'); log.appendChild(d); log.scrollTop = log.scrollHeight; }
  async function ask(q){
    if (!q || busy) return; busy = true; inp.value = ''; add('u', q); hist.push({role: 'user', content: q});
    if (live) {
      const out = add('b', '…');
      try {
        const tools = (o.herramientas || []).map(t => ({...t, execute: async inp2 => { add('tool', 'Consultando: ' + (t.etiqueta || t.name)); return t.execute(inp2); }}));
        const sys = `${o.sistema}\n\nContexto de la empresa (datos de demostración):\n${o.contexto || ''}\n\nResponde en español de España, breve y concreto (máximo 120 palabras salvo que pidan detalle), sin markdown con asteriscos ni almohadillas. Usa las herramientas para consultar datos antes de dar cifras. Si algo no está en los datos, dilo.`;
        const msgs = [{role: 'user', content: sys + '\n\n---\nA continuación, la conversación con el usuario.'}, {role: 'assistant', content: 'Entendido.'}, ...hist];
        log.appendChild(out);
        const r = await sample(msgs, {tools, cache: false, onText: ({text}) => { out.textContent = text; log.scrollTop = log.scrollHeight; }});
        out.textContent = r.text; hist.push({role: 'assistant', content: r.text});
      } catch (e) {
        if (e && e.code === 'not_granted') { live = false; st.textContent = 'Modo demostración'; }
        const d = demo(q); out.textContent = d.r; hist.push({role: 'assistant', content: d.r});
      }
    } else {
      const d = demo(q);
      for (const p of d.pasos) { add('tool', p); await sleep(520); }
      const out = add('b', ''); await sleep(250); await escribe(out, d.r); tarjeta(d.tarjeta);
      hist.push({role: 'assistant', content: d.r});
    }
    busy = false; inp.focus();
  }
  K.$('form', root).onsubmit = e => { e.preventDefault(); ask(inp.value.trim()); };
  // En las capturas se ve una conversación de ejemplo con la primera pregunta sugerida
  if (/[?&]captura=1/.test(location.search) && (o.sugerencias || []).length) setTimeout(() => ask(o.sugerencias[0]), 300);
  return {ask};
};
})();
