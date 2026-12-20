/* Kit de propuestas Henares · visuales «de escaparate» (estilo Cierzo / Ulmo Metal). Requiere kit.js.
   La regla: cada visual cuenta UNA cosa y la dice en el título; el gráfico la subraya con notas, umbrales y un «ahora».

   K.pro.hero(el, {l, der?, v, de?, pill?, tono?:'ok'|'mal'|'m'|'aviso', sub?})                  número grande con píldora
   K.pro.curve(el, {min?, max? (eje fijo), labels, series:[{n, v, tipo?:'area'|'linea'|'puntos', c?}], hoy?:i, pin?:'texto',
                    umbrales?:[{v, t, c?}], bandas?:[{de, a, t?}], notas?:[{i, s?, t}], fmt, fmtEje?, marcas?:[{i, t}]})
   K.pro.columns(el, {labels, v, previsto?:i (desde i, rayado), linea?:{n, v, c?}, objetivo?:{v, t}, destacar?:{i, t}, fmt, fmtEje?, sel?, onClick?})
   K.pro.bridge(el, {items:[{n, v, total?}], fmt, desde?, resumen?:'texto'})                     puente con conectores
   K.pro.quad(el, {items:[{n, x, y, r}], fx, fy, ejeX, ejeY, corte:[x0, y0], nombres:[NO, NE, SO, SE], sel?, onClick?})
   K.pro.rank(el, {filas:[{n, sub?, v, delta?, chip?, tono?}], fmt, max?, sel?, onClick?, iniciales?:true})
   K.pro.rings(el, {items:[{n, v, sub?, estado?:'ok'|'aviso'|'mal'}], max?:100})
   K.pro.beads(el, {filas:[{n, v, max, nota?, tono?}], cuentas?:12})
   K.pro.mix(el, {items:[{n, v, c?}], fmt})                                                      una barra 100 % con leyenda
   K.pro.timeline(el, {desde, hasta, ahora, fmt, hitos?:[{t, n, tono?}], bloques?:[{de, a, n}], onChange?})
   K.pro.whatif(el, {titulo, contexto?, controles:[{id, t, v, paso, min, max, fmt}], calc(vals)=>{l, v, de?, pill?, tono?, texto, consejo?}, boton?, aplicar?(vals)}) */
(function(){
const K = window.K, esc = K.esc, P = {};
K.pro = P;
const C = () => ({m: K.css('--m'), osc: K.css('--osc') || '#1b1816', ok: '#12805c', mal: '#d4583a', aviso: '#d99a00', gris: '#9a958f', red: '#efebe6', txt: '#2a2622'});
let tip;
function showTip(e, h){ if (!tip) { tip = document.createElement('div'); tip.className = 'ch-tip'; document.body.appendChild(tip); } tip.innerHTML = h; tip.style.display = 'block'; const r = tip.getBoundingClientRect(); tip.style.left = Math.min(innerWidth - r.width - 8, e.clientX + 14) + 'px'; tip.style.top = Math.max(8, e.clientY - r.height - 12) + 'px'; }
function hideTip(){ tip && (tip.style.display = 'none'); }
const el$ = el => typeof el === 'string' ? K.$(el) : el;
function svg(el, draw, o = {}){
  el = el$(el); if (!el) return; el.classList.add('pro-fig'); let s = el.querySelector(':scope > svg');
  if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.appendChild(s); }
  const go = () => { const W = el.clientWidth, H = el.clientHeight; if (!W || !H) return; s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = draw(W, H);
    s.querySelectorAll('[data-tip]').forEach(n => { n.addEventListener('mousemove', e => showTip(e, n.getAttribute('data-tip'))); n.addEventListener('mouseleave', hideTip); });
    if (o.onClick) s.querySelectorAll('[data-k]').forEach(n => { n.style.cursor = 'pointer'; n.addEventListener('click', e => { e.stopPropagation(); hideTip(); o.onClick(n.getAttribute('data-k') === o.sel ? null : n.getAttribute('data-k')); }); }); };
  if (el._ro) el._ro.disconnect(); el._ro = new ResizeObserver(go); el._ro.observe(el); go();
}
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 11}" fill="${o.c || '#8a847d'}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 400}" ${o.ls ? 'letter-spacing="' + o.ls + '"' : ''} ${o.ex || ''}>${esc(t)}</text>`;
function nice(v){ if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p; return ([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(s => s >= n) || 10) * p; }
function ticks(lo, hi, n = 4, cubrir = -Infinity){ const st = nice((hi - lo) / n), a = []; let v = Math.floor(lo / st + 1e-9) * st; for (; v <= hi + st * .001; v += st) a.push(+v.toFixed(10)); while (a[a.length - 1] < cubrir) a.push(+(a[a.length - 1] + st).toFixed(10)); return a; }
// Curva suave sin rebotes (Fritsch-Carlson)
function smooth(pts){ const n = pts.length; if (n < 2) return ''; if (n === 2) return `M${pts[0][0]},${pts[0][1]}L${pts[1][0]},${pts[1][1]}`;
  const dx = [], dy = [], m = [], t = []; for (let i = 0; i < n - 1; i++) { dx[i] = pts[i + 1][0] - pts[i][0]; dy[i] = pts[i + 1][1] - pts[i][1]; m[i] = dy[i] / dx[i]; }
  t[0] = m[0]; t[n - 1] = m[n - 2]; for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : 3 * (dx[i - 1] + dx[i]) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
  let d = `M${pts[0][0]},${pts[0][1]}`; for (let i = 0; i < n - 1; i++) { const h = dx[i] / 3; d += `C${pts[i][0] + h},${pts[i][1] + t[i] * h} ${pts[i + 1][0] - h},${pts[i + 1][1] - t[i + 1] * h} ${pts[i + 1][0]},${pts[i + 1][1]}`; } return d; }
const pill = (x, y, t, o = {}) => { const w = t.length * (o.fs || 11) * .58 + 18, h = (o.fs || 11) + 11, x0 = o.a === 'end' ? x - w : o.a === 'start' ? x : x - w / 2;
  return `<g pointer-events="none"><rect x="${x0}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${o.bg || '#1b1816'}" ${o.st ? 'stroke="' + o.st + '"' : ''}/>${T(x0 + w / 2, y + (o.fs || 11) * .36, t, {a: 'middle', c: o.c || '#fff', fs: o.fs || 11, w: 600})}</g>`; };
let uid = 0;
const hatch = (id, c) => `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="color-mix(in oklab,${c} 14%,#fff)"/><rect width="2.4" height="6" fill="${c}"/></pattern>`;
const cut = (s, n) => s.length > n ? s.slice(0, Math.max(1, n - 1)) + '…' : s;

/* ---------- Número grande ---------- */
P.hero = (el, o) => { el = el$(el); const tono = {ok: 'ok', mal: 'mal', m: 'm', aviso: 'aviso'}[o.tono] || 'm';
  el.innerHTML = `<div class="pro-hero"><div class="row sp"><span class="ey">${esc(o.l)}</span>${o.der ? `<span class="ey">${esc(o.der)}</span>` : ''}</div>
  <div class="hv"><b>${esc(o.v)}</b>${o.de ? `<span class="de">${esc(o.de)}</span>` : ''}${o.pill ? `<span class="pp ${tono}">${esc(o.pill)}</span>` : ''}</div>${o.sub ? `<p class="hs">${o.sub}</p>` : ''}</div>`; };

/* ---------- Curva con «ahora», umbrales, bandas y notas ---------- */
P.curve = (el, o) => svg(el, (W, H) => {
  const c = C(), fmt = o.fmt || K.k, fe = o.fmtEje || fmt, n = o.labels.length, all = o.series.flatMap(s => s.v).filter(v => v != null).concat((o.umbrales || []).map(u => u.v));
  const mn = o.min != null ? o.min : Math.min(0, ...all), hi = o.max != null ? o.max : nice(Math.max(...all) * (o.min != null ? 1.03 : 1.12)), tk = ticks(mn, hi, H > 220 ? 4 : 3, Math.max(...all)), lo0 = tk[0];
  const pad = {l: 40, r: (o.umbrales || []).length ? 14 : 14, t: o.hoy != null || o.marcas ? 40 : 14, b: 26}, iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const X = i => pad.l + (n === 1 ? iw / 2 : i / (n - 1) * iw), Y = v => pad.t + ih * (1 - (v - lo0) / (tk[tk.length - 1] - lo0)), id = 'pc' + (++uid);
  let g = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.series[0].c || c.m}" stop-opacity=".32"/><stop offset="1" stop-color="${o.series[0].c || c.m}" stop-opacity="0"/></linearGradient></defs>`;
  tk.forEach(t => g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${c.red}"/>` + T(pad.l - 8, Y(t) + 4, fe(t), {a: 'end', fs: 10.5}));
  (o.bandas || []).forEach(b => { const x0 = X(b.de) - iw / (n - 1) * .4, x1 = X(b.a) + iw / (n - 1) * .4; g += `<rect x="${x0}" y="${pad.t}" width="${x1 - x0}" height="${ih}" rx="4" fill="color-mix(in oklab,${c.m} 16%,transparent)"/>` + (b.t ? T((x0 + x1) / 2, pad.t - 6, b.t, {a: 'middle', fs: 10, c: c.m, w: 600}) : ''); });
  const step = Math.max(1, Math.ceil(n / Math.max(3, Math.floor(iw / 70))));
  o.labels.forEach((l, i) => { if (i % step === 0 || i === o.hoy) g += T(X(i), H - 6, l, {a: 'middle', fs: 11, c: i === o.hoy ? c.txt : '#8a847d', w: i === o.hoy ? 600 : 400}); });
  (o.umbrales || []).forEach(u => { const cc = u.c || c.aviso; g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(u.v)}" y2="${Y(u.v)}" stroke="${cc}" stroke-width="1.4" stroke-dasharray="5 4"/>` + T(u.pos === 'izq' ? pad.l + 6 : W - pad.r, Y(u.v) - 6, u.t, {a: u.pos === 'izq' ? 'start' : 'end', fs: 11, c: cc, w: 600, ex: 'paint-order="stroke" stroke="#fff" stroke-width="3"'}); });
  o.series.forEach((s, k) => { const cc = s.c || (k ? c.gris : c.m), pts = s.v.map((v, i) => v == null ? null : [X(i), Y(v)]), tipo = s.tipo || (k ? 'puntos' : 'area');
    const real = o.hoy != null && k === 0 ? pts.slice(0, o.hoy + 1).filter(Boolean) : pts.filter(Boolean), prev = o.hoy != null && k === 0 ? pts.slice(o.hoy).filter(Boolean) : [];
    if (tipo === 'area') { const d = smooth(real); g += `<path d="${d}L${real[real.length - 1][0]},${Y(lo0)}L${real[0][0]},${Y(lo0)}Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${cc}" stroke-width="2.6" stroke-linecap="round"/>`;
      if (prev.length > 1) { const d2 = smooth(prev); g += `<path d="${d2}L${prev[prev.length - 1][0]},${Y(lo0)}L${prev[0][0]},${Y(lo0)}Z" fill="url(#${id})" opacity=".45"/><path d="${d2}" fill="none" stroke="${cc}" stroke-width="2.2" stroke-dasharray="6 5" stroke-linecap="round"/>`; } }
    else if (tipo === 'linea') g += `<path d="${smooth(pts.filter(Boolean))}" fill="none" stroke="${cc}" stroke-width="2.2" stroke-linecap="round"/>`;
    else g += `<path d="${smooth(pts.filter(Boolean))}" fill="none" stroke="${cc}" stroke-width="1.6" stroke-dasharray="1.5 4" stroke-linecap="round"/>`; });
  (o.notas || []).forEach(nt => { const s = o.series[nt.s || 0], v = s.v[nt.i]; if (v == null) return; const x = X(nt.i), y = Y(v), up = y - pad.t > 34;
    g += `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="${s.c || c.m}" stroke-width="2.4"/>` + pill(Math.min(W - pad.r - 4, Math.max(pad.l + 4, x)), up ? y - 20 : y + 20, nt.t, {bg: '#fff', c: c.txt, st: c.red, fs: 10.5, a: x > W * .7 ? 'end' : x < W * .25 ? 'start' : 'middle'}); });
  (o.marcas || []).forEach(m => g += T(X(m.i), pad.t - 22, m.t, {a: 'middle', fs: 15}));
  if (o.hoy != null) { const x = X(o.hoy), v = o.series[0].v[o.hoy], y = Y(v); g += `<line x1="${x}" x2="${x}" y1="${pad.t - 12}" y2="${Y(lo0)}" stroke="${c.osc}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="5.5" fill="#fff" stroke="${c.osc}" stroke-width="2.4"/><circle cx="${x}" cy="${Y(lo0)}" r="4.5" fill="#fff" stroke="${c.osc}" stroke-width="2"/>` + pill(Math.min(W - 60, Math.max(60, x)), pad.t - 22, o.pin || (o.labels[o.hoy] + ' · ' + fmt(v))); }
  else { const s = o.series[0], i = s.v.length - 1; g += `<circle cx="${X(i)}" cy="${Y(s.v[i])}" r="4.5" fill="#fff" stroke="${s.c || c.m}" stroke-width="2.4"/>`; }
  const cw = iw / Math.max(1, n - 1); o.labels.forEach((l, i) => g += `<rect x="${X(i) - cw / 2}" y="${pad.t}" width="${cw}" height="${ih}" fill="transparent" data-tip="${esc('<b>' + esc(l) + '</b><br>' + o.series.map(s => s.v[i] == null ? '' : esc(s.n) + ': <b>' + esc(fmt(s.v[i])) + '</b>').filter(Boolean).join('<br>'))}"/>`);
  return g;
});

/* ---------- Columnas: reales, previstas rayadas, línea y la mejor destacada ---------- */
P.columns = (el, o) => svg(el, (W, H) => {
  const c = C(), fmt = o.fmt || K.k, fe = o.fmtEje || fmt, n = o.labels.length, lv = o.linea ? o.linea.v : [], hi = nice(Math.max(...o.v, ...lv, o.objetivo ? o.objetivo.v : 0) * 1.14), tk = ticks(0, hi, H > 220 ? 4 : 3);
  const pad = {l: 40, r: 10, t: o.destacar ? 34 : 14, b: 26}, iw = W - pad.l - pad.r, ih = H - pad.t - pad.b, bw = iw / n, Y = v => pad.t + ih * (1 - v / tk[tk.length - 1]), id = 'ph' + (++uid);
  let g = `<defs>${hatch(id, c.m)}</defs>`; tk.forEach(t => g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${c.red}"/>` + T(pad.l - 8, Y(t) + 4, fe(t), {a: 'end', fs: 10.5}));
  const w = Math.max(3, Math.min(34, bw * .62)), r = Math.min(6, w / 2.4), step = Math.max(1, Math.ceil(n / Math.max(4, Math.floor(iw / 46))));
  o.v.forEach((v, i) => { const x = pad.l + bw * i + (bw - w) / 2, y = Y(v), h = Y(0) - y, pv = o.previsto != null && i >= o.previsto, hl = o.destacar && o.destacar.i === i, dim = o.sel && o.sel !== o.labels[i];
    const fill = pv ? `url(#${id})` : hl ? c.osc : c.m;
    g += `<path data-k="${esc(o.labels[i])}" d="M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z" fill="${fill}" opacity="${dim ? .3 : 1}" data-tip="${esc('<b>' + esc(o.labels[i]) + '</b><br>' + (pv ? 'Previsto' : 'Real') + ': <b>' + esc(fmt(v)) + '</b>' + (o.linea ? '<br>' + esc(o.linea.n) + ': ' + esc(fmt(lv[i])) : ''))}"/>`;
    if (i % step === 0 || hl) g += T(pad.l + bw * i + bw / 2, H - 6, o.labels[i], {a: 'middle', fs: 11, c: hl ? c.txt : '#8a847d', w: hl ? 600 : 400}); });
  if (o.objetivo) g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(o.objetivo.v)}" y2="${Y(o.objetivo.v)}" stroke="${c.aviso}" stroke-width="1.4" stroke-dasharray="5 4"/>` + T(o.objetivo.pos === 'der' ? W - pad.r : pad.l + 6, Y(o.objetivo.v) - 6, o.objetivo.t, {a: o.objetivo.pos === 'der' ? 'end' : 'start', fs: 11, c: c.aviso, w: 600, ex: 'paint-order="stroke" stroke="#fff" stroke-width="3"'});
  if (o.linea) { const pts = lv.map((v, i) => [pad.l + bw * i + bw / 2, Y(v)]); g += `<path d="${smooth(pts)}" fill="none" stroke="${o.linea.c || c.txt}" stroke-width="2" stroke-linecap="round"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="#fff" stroke="${o.linea.c || c.txt}" stroke-width="2"/>`).join(''); }
  if (o.destacar) { const i = o.destacar.i; g += pill(Math.min(W - 70, Math.max(70, pad.l + bw * i + bw / 2)), Y(o.v[i]) - 16, o.destacar.t, {bg: c.osc}); }
  return g;
}, o);

/* ---------- Puente ---------- */
P.bridge = (el, o) => svg(el, (W, H) => {
  const c = C(), fmt = o.fmt || K.k, it = o.items, n = it.length; let acc = 0; const bars = it.map(b => { if (b.total) { acc = b.v; return {...b, a: 0, b: b.v}; } const a = acc; acc += b.v; return {...b, a, b: acc}; });
  const mx = Math.max(...bars.map(b => Math.max(b.a, b.b))), lo = o.desde != null ? o.desde : Math.min(0, ...bars.map(b => Math.min(b.a, b.b))), hi = mx + (mx - lo) * .1;
  const pad = {l: 8, r: 8, t: o.resumen ? 40 : 22, b: 38}, ih = H - pad.t - pad.b, Y = v => pad.t + ih * (1 - (Math.max(lo, v) - lo) / (hi - lo)), bw = (W - pad.l - pad.r) / n, w = Math.min(54, bw * .66);
  let g = '';
  bars.forEach((b, i) => { const x = pad.l + bw * i + (bw - w) / 2, y1 = Y(Math.max(b.a, b.b)), y2 = Y(Math.min(b.a, b.b)), col = b.total ? (i ? c.m : c.osc) : b.v >= 0 ? c.ok : c.mal;
    g += `<rect x="${x}" y="${y1}" width="${w}" height="${Math.max(2, y2 - y1)}" rx="5" fill="${col}" ${b.total && i ? '' : b.total ? '' : 'fill-opacity=".9"'} data-tip="${esc('<b>' + esc(b.n) + '</b><br>' + esc((b.total ? '' : b.v > 0 ? '+' : '') + fmt(b.v)))}"/>`;
    if (i < n - 1) g += `<line x1="${x + w}" x2="${x + bw}" y1="${Y(b.b)}" y2="${Y(b.b)}" stroke="#b9b2aa" stroke-dasharray="2 3"/>`;
    const vl = (b.total ? '' : b.v > 0 ? '+' : '') + fmt(b.v); g += T(x + w / 2, (b.v < 0 && !b.total ? y2 + 15 : y1 - 7), vl, {a: 'middle', fs: bw < 70 ? 10.5 : 12, c: b.total ? c.txt : col, w: 700});
    const mc = Math.max(5, Math.floor(bw / 6.2)), wd = b.n.split(' '); let l1 = '', l2 = ''; wd.forEach(x2 => { if (!l2 && (l1 + ' ' + x2).trim().length <= mc) l1 = (l1 + ' ' + x2).trim(); else l2 = (l2 + ' ' + x2).trim(); });
    g += T(x + w / 2, H - 21, l1, {a: 'middle', fs: 10.5, c: b.total ? c.txt : '#8a847d', w: b.total ? 600 : 400}) + (l2 ? T(x + w / 2, H - 8, cut(l2, mc), {a: 'middle', fs: 10.5}) : ''); });
  if (o.resumen) { const f = bars[0], l = bars[n - 1], x0 = pad.l + (bw - w) / 2 + w / 2, x1 = pad.l + bw * (n - 1) + (bw - w) / 2 + w / 2, yy = 14;
    g += `<path d="M${x0},${yy + 10}V${yy}H${x1}V${yy + 10}" fill="none" stroke="${c.osc}" stroke-width="1.3"/>` + pill((x0 + x1) / 2, yy, o.resumen, {bg: l.b >= f.b ? c.ok : c.mal}); }
  return g;
});

/* ---------- Cuadrantes con burbujas ---------- */
P.quad = (el, o) => svg(el, (W, H) => {
  const c = C(), it = o.items, fx = o.fx || (v => K.num(v, 0)), fy = o.fy || fx, xs = it.map(d => d.x), ys = it.map(d => d.y), rmx = Math.max(...it.map(d => d.r || 1));
  const xr = [Math.min(...xs), Math.max(...xs)], yr = [Math.min(...ys), Math.max(...ys)], px = (xr[1] - xr[0]) * .14 || 1, py = (yr[1] - yr[0]) * .16 || 1;
  const x0 = xr[0] - px, x1 = xr[1] + px, y0 = yr[0] - py, y1 = yr[1] + py, pad = {l: 40, r: 14, t: 14, b: 34}, iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const X = v => pad.l + (v - x0) / (x1 - x0) * iw, Y = v => pad.t + ih * (1 - (v - y0) / (y1 - y0)), [cx, cy] = o.corte || [(x0 + x1) / 2, (y0 + y1) / 2], qx = X(cx), qy = Y(cy), nm = o.nombres || ['', '', '', ''];
  let g = `<rect x="${qx}" y="${pad.t}" width="${W - pad.r - qx}" height="${qy - pad.t}" rx="10" fill="color-mix(in oklab,${c.m} 12%,transparent)"/><rect x="${pad.l}" y="${qy}" width="${qx - pad.l}" height="${pad.t + ih - qy}" rx="10" fill="color-mix(in oklab,${c.mal} 7%,transparent)"/>`;
  g += `<line x1="${qx}" x2="${qx}" y1="${pad.t}" y2="${pad.t + ih}" stroke="#c9c2b9" stroke-dasharray="4 4"/><line x1="${pad.l}" x2="${W - pad.r}" y1="${qy}" y2="${qy}" stroke="#c9c2b9" stroke-dasharray="4 4"/>`;
  g += T(pad.l + 10, pad.t + 18, nm[0].toUpperCase(), {fs: 10.5, w: 600, ls: '.1em'}) + T(W - pad.r - 10, pad.t + 18, nm[1].toUpperCase(), {a: 'end', fs: 10.5, w: 700, ls: '.1em', c: c.m}) + T(pad.l + 10, pad.t + ih - 10, nm[2].toUpperCase(), {fs: 10.5, w: 600, ls: '.1em', c: c.mal}) + T(W - pad.r - 10, pad.t + ih - 10, nm[3].toUpperCase(), {a: 'end', fs: 10.5, w: 600, ls: '.1em'});
  ticks(x0, x1, 4).forEach(t => g += T(X(t), H - 16, fx(t), {a: 'middle', fs: 10.5})); ticks(y0, y1, 3).forEach(t => g += T(pad.l - 8, Y(t) + 4, fy(t), {a: 'end', fs: 10.5}));
  g += T(pad.l + iw / 2, H - 2, o.ejeX || '', {a: 'middle', fs: 11, c: c.txt, w: 600}) + `<text transform="translate(11,${pad.t + ih / 2}) rotate(-90)" font-size="11" fill="${c.txt}" font-weight="600" text-anchor="middle">${esc(o.ejeY || '')}</text>`;
  const R = d => 7 + Math.sqrt((d.r || 1) / rmx) * Math.min(26, W / 22);
  [...it].sort((a, b) => (b.r || 0) - (a.r || 0)).forEach(d => { const x = X(d.x), y = Y(d.y), r = R(d), sel = o.sel === d.n, dim = o.sel && !sel, col = sel ? c.osc : d.x >= cx && d.y >= cy ? c.m : d.x < cx && d.y < cy ? c.mal : `color-mix(in oklab,${c.m} 55%,#8a847d)`;
    g += `<g data-k="${esc(d.n)}" opacity="${dim ? .3 : 1}" data-tip="${esc('<b>' + esc(d.n) + '</b><br>' + esc(o.ejeX || 'x') + ': ' + esc(fx(d.x)) + '<br>' + esc(o.ejeY || 'y') + ': ' + esc(fy(d.y)) + (o.fr ? '<br>' + esc(o.fr(d.r)) : ''))}"><circle cx="${x}" cy="${y}" r="${r + 5}" fill="${col}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" fill-opacity=".88" stroke="#fff" stroke-width="2"/></g>`; });
  // Etiquetas sin solaparse: prueba derecha, izquierda, arriba y abajo de cada burbuja y se queda con la primera libre
  const cajas = [], bub = it.map(d => ({x: X(d.x), y: Y(d.y), r: R(d)})), ancho = s => Math.min(s.length, 22) * 6.1 + 4;
  const choca = b => cajas.some(c => b.x0 < c.x1 && b.x1 > c.x0 && b.y0 < c.y1 && b.y1 > c.y0) || bub.some(u => u.x > b.x0 - u.r && u.x < b.x1 + u.r && u.y > b.y0 - u.r && u.y < b.y1 + u.r && !(b.own === u)) || b.x0 < pad.l || b.x1 > W - pad.r + 4 || b.y0 < pad.t - 4 || b.y1 > H - pad.b;
  [...it].map((d, i) => ({d, u: bub[i]})).sort((a, b) => b.u.r - a.u.r).forEach(({d, u}) => {
    const w = ancho(d.n), op = [['start', u.x + u.r + 6, u.y + 4], ['end', u.x - u.r - 6, u.y + 4], ['middle', u.x, u.y - u.r - 6], ['middle', u.x, u.y + u.r + 14], ['start', u.x + u.r + 6, u.y + 17], ['end', u.x - u.r - 6, u.y - 9]];
    const caja = ([a, x, y]) => { const x0 = a === 'start' ? x : a === 'end' ? x - w : x - w / 2; return {x0, x1: x0 + w, y0: y - 11, y1: y + 3, own: u}; };
    const sel = op.find(o => !choca(caja(o))) || op[u.x < W * .68 ? 0 : 1];
    cajas.push(caja(sel));
    g += T(sel[1], sel[2], cut(d.n, 22), {a: sel[0], fs: 11, c: c.txt, w: o.sel === d.n ? 700 : 500, ex: 'pointer-events="none" paint-order="stroke" stroke="#fff" stroke-width="3"'});
  });
  return g;
}, o);

/* ---------- Ranking con barras y deltas ---------- */
P.rank = (el, o) => { el = el$(el); const fmt = o.fmt || K.k, mx = o.max || Math.max(...o.filas.map(f => f.v)) || 1;
  el.innerHTML = `<div class="pro-rank ${o.iniciales === false ? 'noav' : ''}">${o.filas.map(f => { const d = f.delta, tono = f.tono || (d == null ? '' : d >= 0 ? 'ok' : 'mal');
    return `<div class="rr ${o.sel === f.n ? 'on' : ''} ${o.sel && o.sel !== f.n ? 'dim' : ''}" data-k="${esc(f.n)}">${o.iniciales !== false ? `<span class="av">${esc(K.ini ? K.ini(f.n) : f.n.slice(0, 2))}</span>` : ''}
    <span class="nm"><b>${esc(f.n)}</b>${f.sub ? `<small>${esc(f.sub)}</small>` : ''}</span><span class="br"><i style="width:${Math.max(2, f.v / mx * 100)}%"></i></span><span class="vv">${esc(fmt(f.v))}</span>
    ${d != null || f.chip ? `<span class="pp ${tono}">${esc(f.chip || ((d > 0 ? '+' : '') + K.num(d, 1) + ' %'))}</span>` : ''}</div>`; }).join('')}</div>`;
  if (o.onClick) K.$$('.rr', el).forEach(r => { r.style.cursor = 'pointer'; r.onclick = () => o.onClick(r.dataset.k === o.sel ? null : r.dataset.k); }); };

/* ---------- Anillos ---------- */
P.rings = (el, o) => { el = el$(el); const c = C(), mx = o.max || 100;
  el.innerHTML = `<div class="pro-rings">${o.items.map(d => { const col = {ok: c.m, aviso: c.aviso, mal: c.mal}[d.estado || 'ok'], f = Math.max(0, Math.min(1, d.v / mx)), R = 30, L = 2 * Math.PI * R;
    return `<div class="rg" ${d.tip ? `title="${esc(d.tip)}"` : ''}><svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="${R}" fill="none" stroke="#efe9e2" stroke-width="7"/><circle cx="38" cy="38" r="${R}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${L * f} ${L}" transform="rotate(-90 38 38)"/><text x="38" y="43" text-anchor="middle" font-size="16" font-weight="600" fill="#2a2622">${esc(K.num(d.v, 0))}<tspan font-size="9" fill="#8a847d">${esc(o.unidad || '%')}</tspan></text></svg>
    <b>${esc(d.n)}</b>${d.sub ? `<small><i class="dot" style="background:${col}"></i>${esc(d.sub)}</small>` : ''}</div>`; }).join('')}</div>`; };

/* ---------- Cuentas (colchones, capacidad) ---------- */
P.beads = (el, o) => { el = el$(el); const n = o.cuentas || 12, c = C();
  el.innerHTML = `<div class="pro-beads">${o.filas.map(f => { const on = Math.round(f.v / f.max * n), col = {mal: c.mal, aviso: c.aviso, ok: c.m}[f.tono || 'ok'];
    return `<div class="bd"><div class="row sp"><span>${esc(f.n)}</span><b>${esc(f.nota || (K.num(f.v) + ' / ' + K.num(f.max)))}</b></div><div class="bb">${Array.from({length: n}, (_, i) => `<i style="background:${i < on ? col : '#ece6df'}"></i>`).join('')}</div></div>`; }).join('')}</div>`; };

/* ---------- Mezcla en una barra ---------- */
P.mix = (el, o) => { el = el$(el); const fmt = o.fmt || K.k, tot = o.items.reduce((a, x) => a + x.v, 0) || 1, c = C(), pal = [c.m, c.osc, `color-mix(in oklab,${c.m} 55%,#fff)`, `color-mix(in oklab,${c.osc} 45%,#fff)`, '#c8bfb4', '#e3ddd5'];
  el.innerHTML = `<div class="pro-mix"><div class="mb">${o.items.map((x, i) => `<i style="flex:${x.v};background:${x.c || pal[i % pal.length]}" title="${esc(x.n + ': ' + fmt(x.v))}"></i>`).join('')}</div>
  <div class="ml">${o.items.map((x, i) => `<div><span class="dot" style="background:${x.c || pal[i % pal.length]}"></span><span>${esc(x.n)}</span><b>${K.num(x.v / tot * 100, 0)} %</b><small>${esc(fmt(x.v))}</small></div>`).join('')}</div></div>`; };

/* ---------- Línea de tiempo con «ahora» arrastrable ---------- */
P.timeline = (el, o) => { el = el$(el); const fmt = o.fmt || (v => v), span = o.hasta - o.desde, pc = v => (v - o.desde) / span * 100;
  const draw = () => { el.innerHTML = `<div class="pro-tl"><div class="tk">${(o.hitos || []).map(h => `<span style="left:${pc(h.t)}%" class="${h.tono || ''}">${esc(h.n)}</span>`).join('')}</div>
    <div class="tr"><i class="fl" style="width:${pc(o.ahora)}%"></i>${(o.bloques || []).map(b => `<i class="bl" style="left:${pc(b.de)}%;width:${pc(b.a) - pc(b.de)}%" title="${esc(b.n)}"></i>`).join('')}<span class="kn" style="left:${pc(o.ahora)}%"><em>${esc(fmt(o.ahora))}</em></span></div>
    <div class="hx">${Array.from({length: 9}, (_, i) => `<span>${esc(fmt(o.desde + span * i / 8))}</span>`).join('')}</div></div>`;
    const tr = K.$('.tr', el); tr.onpointerdown = e => { tr.setPointerCapture(e.pointerId); const mv = ev => { const r = tr.getBoundingClientRect(); o.ahora = o.desde + Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * span; if (o.paso) o.ahora = Math.round(o.ahora / o.paso) * o.paso; draw(); o.onChange && o.onChange(o.ahora); }; mv(e); tr.onpointermove = mv; tr.onpointerup = () => tr.onpointermove = null; }; };
  draw(); };

/* ---------- Prueba una decisión ---------- */
P.whatif = (el, o) => { el = el$(el); const vals = Object.fromEntries(o.controles.map(x => [x.id, x.v]));
  const draw = () => { const r = o.calc(vals);
    el.innerHTML = `<div class="pro-wi"><div class="row sp" style="align-items:flex-start;gap:12px"><span class="ey">Prueba una decisión</span><span class="ey m">${esc(o.titulo)}</span></div>${o.contexto ? `<p class="hs" style="margin-top:6px">${esc(o.contexto)}</p>` : ''}
    <div class="ct">${o.controles.map(x => `<div><span class="ey">${esc(x.t)}</span><div class="spn"><button data-id="${x.id}" data-d="-1" aria-label="Menos">−</button><b>${esc((x.fmt || String)(vals[x.id]))}</b><button data-id="${x.id}" data-d="1" aria-label="Más">+</button></div></div>`).join('')}</div>
    <span class="ey">${esc(r.l)}</span><div class="hv"><b>${esc(r.v)}</b>${r.de ? `<span class="de">${esc(r.de)}</span>` : ''}${r.pill ? `<span class="pp ${r.tono || 'm'}">${esc(r.pill)}</span>` : ''}</div>
    <p class="hs">${r.texto}</p>${r.consejo ? `<div class="cj"><p>${r.consejo}</p>${o.boton ? `<button class="btn m sm" id="wi-ap">${esc(o.boton)}</button>` : ''}</div>` : ''}</div>`;
    K.$$('.spn button', el).forEach(b => b.onclick = () => { const x = o.controles.find(c => c.id === b.dataset.id); vals[x.id] = Math.max(x.min, Math.min(x.max, +(vals[x.id] + x.paso * b.dataset.d).toFixed(4))); draw(); });
    const ap = K.$('#wi-ap', el); if (ap) ap.onclick = () => o.aplicar && o.aplicar(vals, r); };
  draw(); return {vals, draw}; };
})();
