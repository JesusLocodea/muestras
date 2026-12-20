/* Kit de propuestas Henares · visuales avanzados de Power BI (requiere kit.js).
   Todos dibujan en SVG, se redibujan al cambiar de tamaño, llevan información al pasar el ratón
   y aceptan o.onClick(nombre) + o.sel (nombre seleccionado) para filtrar el resto de la página.

   K.combo(el, {labels, barras:[{n,v,c?}], lineas:[{n,v,c?,dash?,eje2?}], fmt, fmt2, sel, onClick})   barras + líneas (2.º eje opcional)
   K.waterfall(el, {items:[{n, v, total?}], fmt})                       puente (p. ej. del margen de 2025 al de 2026)
   K.scatter(el, {items:[{n, x, y, r, c?}], fx, fy, ejeX, ejeY, cuadrantes:[x0,y0,['NO','NE','SO','SE']], sel, onClick})
   K.treemap(el, {items:[{n, v, c?, sub?}], fmt, sel, onClick})
   K.tilemap(el, {mapa:'espana'|'europa', items:{nombre: valor}, fmt, sel, onClick})
   K.pareto(el, {items:[{n,v}], fmt})                                   barras ordenadas + % acumulado
   K.bullet(el, {v, objetivo, rangos:[malo, regular, max], fmt, label})
   K.funnel(el, {items:[{n,v}], fmt})
   K.ring(el, {v, max, fmt, label, c?})                                 anillo de un indicador
   K.matrix(el, {cols:[{k, t, fmt?, barra?, spark?, texto?, color?(v,fila), ancho?}], filas, sel, onClick, clave})   tabla con barras de datos, minilíneas y color condicional
   K.kpi(el, {l, v, d, cls, spark, objetivo, prog})                     tarjeta de indicador con minilínea y barra de objetivo */
(function(){
const K = window.K, esc = K.esc;
const pal = () => K.pal();
let tip;
function showTip(e, html){ if (!tip) { tip = document.createElement('div'); tip.className = 'ch-tip'; document.body.appendChild(tip); } tip.innerHTML = html; tip.style.display = 'block'; const r = tip.getBoundingClientRect(); tip.style.left = Math.min(innerWidth - r.width - 8, e.clientX + 14) + 'px'; tip.style.top = Math.max(8, e.clientY - r.height - 10) + 'px'; }
function hideTip(){ tip && (tip.style.display = 'none'); }
function mount(el, draw, o = {}){
  if (typeof el === 'string') el = K.$(el);
  if (!el) return;
  el.classList.add('fig'); let s = el.querySelector('svg');
  if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.appendChild(s); }
  const go = () => { const W = el.clientWidth, H = el.clientHeight; if (!W || !H) return; s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = draw(W, H);
    s.querySelectorAll('[data-tip]').forEach(n => { n.addEventListener('mousemove', e => showTip(e, n.getAttribute('data-tip'))); n.addEventListener('mouseleave', hideTip); });
    if (o.onClick) s.querySelectorAll('[data-k]').forEach(n => { n.style.cursor = 'pointer'; n.addEventListener('click', e => { e.stopPropagation(); hideTip(); o.onClick(n.getAttribute('data-k') === o.sel ? null : n.getAttribute('data-k')); }); }); };
  if (el._ro) el._ro.disconnect(); el._ro = new ResizeObserver(go); el._ro.observe(el); go();
  return {redraw: go};
}
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 11}" fill="${o.c || '#605e5c'}" text-anchor="${o.a || 'start'}" ${o.w ? 'font-weight="' + o.w + '"' : ''} ${o.ex || ''}>${esc(t)}</text>`;
function nice(v){ if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p; return ([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(s => s >= n) || 10) * p; }
const op = (o, n) => o.sel && o.sel !== n ? .28 : 1;
const tt = (t, v) => `<b>${esc(t)}</b><br>${v}`;

K.combo = (el, o) => mount(el, (W, H) => {
  const fmt = o.fmt || K.k, fmt2 = o.fmt2 || fmt, pad = {l: 46, r: o.lineas && o.lineas.some(l => l.eje2) ? 44 : 10, t: 12, b: o.labels.some(l => l.length > 12) ? 32 : 26}, n = o.labels.length, P = pal();
  const bmax = nice(Math.max(1e-9, ...o.barras.flatMap(b => b.v), ...(o.lineas || []).filter(l => !l.eje2).flatMap(l => l.v)) * 1.08);
  const l2 = (o.lineas || []).filter(l => l.eje2), lmax2 = l2.length ? (o.max2 || nice(Math.max(...l2.flatMap(l => l.v)) * 1.08)) : 1;
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b, bw = iw / n, X = i => pad.l + bw * (i + .5), Y = v => pad.t + ih * (1 - v / bmax), Y2 = v => pad.t + ih * (1 - v / lmax2);
  let g = '';
  for (let i = 0; i <= 4; i++) { const y = pad.t + ih * (1 - i / 4); g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${y}" y2="${y}" stroke="#edebe9"/>` + T(pad.l - 6, y + 4, fmt(bmax * i / 4), {a: 'end'}) + (l2.length ? T(W - pad.r + 6, y + 4, fmt2(lmax2 * i / 4)) : ''); }
  const nb = o.barras.length, step = Math.ceil(n / Math.max(2, Math.floor(iw / 48)));
  o.labels.forEach((lab, i) => {
    o.barras.forEach((b, k) => { const w = bw * .64 / nb, x = pad.l + bw * i + bw * .18 + w * k, v = b.v[i]; if (v == null) return; const c = (b.cs && b.cs[i]) || b.c || P[k];
      g += `<rect class="b" x="${x}" y="${Y(v)}" width="${Math.max(1, w - 2)}" height="${Math.max(0, Y(0) - Y(v))}" rx="3" fill="${c}" opacity="${op(o, lab)}" data-k="${esc(lab)}" data-tip="${esc(tt(lab, [b, ...(o.lineas || [])].map(s => s.n + ': ' + (s.v[i] == null ? '—' : (s.eje2 ? fmt2 : fmt)(s.v[i]))).join('<br>')))}"/>`; });
    if (i % step === 0) { const mc = Math.max(4, Math.floor(bw * step / 5.8)); if (lab.length <= mc) g += T(X(i), H - 8, lab, {a: 'middle'}); else { let a = '', b = ''; lab.split(' ').forEach(w => { if (!b && (a + ' ' + w).trim().length <= mc) a = (a + ' ' + w).trim(); else b = (b + ' ' + w).trim(); }); if (b.length > mc) b = b.slice(0, mc - 1) + '…'; g += T(X(i), H - 14, a || lab.slice(0, mc), {a: 'middle', fs: 10}) + T(X(i), H - 3, b, {a: 'middle', fs: 10}); } } });
  (o.lineas || []).forEach((l, k) => { const c = l.c || P[nb + k] || '#252423', YY = l.eje2 ? Y2 : Y; const pts = l.v.map((v, i) => v == null ? null : X(i) + ',' + YY(v)).filter(Boolean).join(' ');
    g += `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" ${l.dash ? 'stroke-dasharray="5 4"' : ''}/>` + l.v.map((v, i) => v == null ? '' : `<circle cx="${X(i)}" cy="${YY(v)}" r="3" fill="#fff" stroke="${c}" stroke-width="2"/>`).join(''); });
  return g;
}, o);

K.waterfall = (el, o) => mount(el, (W, H) => {
  const fmt = o.fmt || K.k, pad = {l: 6, r: 6, t: 22, b: 40}, it = o.items, n = it.length;
  let acc = 0; const bars = it.map(x => { if (x.total) { acc = x.v; return {...x, a: 0, b: x.v}; } const a = acc; acc += x.v; return {...x, a, b: acc}; });
  const mx = Math.max(...bars.map(b => Math.max(b.a, b.b))), mn = Math.min(0, ...bars.map(b => Math.min(b.a, b.b)));
  const lo = o.desde != null ? o.desde : mn, hi = mx + (mx - lo) * .08, ih = H - pad.t - pad.b, Y = v => pad.t + ih * (1 - (Math.max(lo, v) - lo) / (hi - lo)), bw = (W - pad.l - pad.r) / n;
  let g = '';
  bars.forEach((b, i) => { const x = pad.l + bw * i + bw * .14, w = bw * .72, c = b.total ? '#4a4642' : b.v >= 0 ? K.css('--ok') : K.css('--bad'), y1 = Y(Math.max(b.a, b.b)), y2 = Y(Math.min(b.a, b.b));
    g += `<rect x="${x}" y="${y1}" width="${w}" height="${Math.max(1, y2 - y1)}" rx="3" fill="${b.total ? (i ? K.css('--m') : '#4a4642') : c}" data-tip="${esc(tt(b.n, (b.total ? '' : b.v > 0 ? '+' : '') + fmt(b.v)))}"/>`;
    if (i < n - 1) g += `<line x1="${x + w}" x2="${x + bw}" y1="${Y(b.b)}" y2="${Y(b.b)}" stroke="#a19f9d" stroke-dasharray="2 2"/>`;
    const vl = (b.total ? '' : b.v > 0 ? '+' : '') + fmt(b.v), fs = bw < 70 ? 9.5 : 11;
    g += (b.v < 0 && !b.total) ? T(x + w / 2, y2 + 12, vl, {a: 'middle', c: '#b32d2d', w: 600, fs}) : T(x + w / 2, y1 - 5, vl, {a: 'middle', c: '#252423', w: 600, fs});
    const words = b.n.split(' '), mc = Math.max(4, Math.floor(bw / 5.6)); let l1 = '', l2 = ''; words.forEach(wd => { if ((l1 + ' ' + wd).trim().length <= mc && !l2) l1 = (l1 + ' ' + wd).trim(); else l2 = (l2 + ' ' + wd).trim(); });
    if (l2.length > mc) l2 = l2.slice(0, mc - 1) + '…';
    g += T(x + w / 2, H - 20, l1, {a: 'middle', fs: 10}) + (l2 ? T(x + w / 2, H - 8, l2, {a: 'middle', fs: 10}) : ''); });
  return g;
}, o);

K.scatter = (el, o) => mount(el, (W, H) => {
  const pad = {l: 46, r: 14, t: 14, b: 34}, it = o.items, fx = o.fx || K.k, fy = o.fy || K.k;
  const xs = it.map(i => i.x), ys = it.map(i => i.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), dx = (x1 - x0) * .14 || 1, dy = (y1 - y0) * .16 || 1;
  const X = v => pad.l + (W - pad.l - pad.r) * (v - (x0 - dx)) / ((x1 + dx) - (x0 - dx)), Y = v => pad.t + (H - pad.t - pad.b) * (1 - (v - (y0 - dy)) / ((y1 + dy) - (y0 - dy)));
  const rmax = Math.max(...it.map(i => i.r || 1)), R = v => 6 + 20 * Math.sqrt((v || 1) / rmax), P = pal();
  let g = '';
  for (let i = 0; i <= 4; i++) { const yv = (y0 - dy) + ((y1 + dy) - (y0 - dy)) * i / 4, xv = (x0 - dx) + ((x1 + dx) - (x0 - dx)) * i / 4;
    g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(yv)}" y2="${Y(yv)}" stroke="#f1efed"/>` + T(pad.l - 6, Y(yv) + 4, fy(yv), {a: 'end'}) + T(X(xv), H - 16, fx(xv), {a: 'middle'}); }
  if (o.cuadrantes) { const [qx, qy, nombres] = o.cuadrantes; g += `<line x1="${X(qx)}" x2="${X(qx)}" y1="${pad.t}" y2="${H - pad.b}" stroke="#a19f9d" stroke-dasharray="4 3"/><line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(qy)}" y2="${Y(qy)}" stroke="#a19f9d" stroke-dasharray="4 3"/>`;
    if (nombres) g += T(pad.l + 6, pad.t + 12, nombres[0], {w: 600, c: '#a19f9d'}) + T(W - pad.r - 6, pad.t + 12, nombres[1], {a: 'end', w: 600, c: '#a19f9d'}) + T(pad.l + 6, H - pad.b - 8, nombres[2], {w: 600, c: '#a19f9d'}) + T(W - pad.r - 6, H - pad.b - 8, nombres[3], {a: 'end', w: 600, c: '#a19f9d'}); }
  g += T((pad.l + W - pad.r) / 2, H - 2, o.ejeX || '', {a: 'middle', fs: 10.5}) + T(12, (pad.t + H - pad.b) / 2, o.ejeY || '', {a: 'middle', fs: 10.5, ex: `transform="rotate(-90 12 ${(pad.t + H - pad.b) / 2})"`});
  [...it].sort((a, b) => (b.r || 1) - (a.r || 1)).forEach((i, k) => { const c = i.c || P[0];
    g += `<circle cx="${X(i.x)}" cy="${Y(i.y)}" r="${R(i.r)}" fill="${c}" fill-opacity="${o.sel && o.sel !== i.n ? .15 : .55}" stroke="${c}" stroke-width="1.5" data-k="${esc(i.n)}" data-tip="${esc(tt(i.n, (o.ejeX || 'x') + ': ' + fx(i.x) + '<br>' + (o.ejeY || 'y') + ': ' + fy(i.y) + (i.r ? '<br>' + (o.ejeR || 'Tamaño') + ': ' + (o.fr || K.k)(i.r) : '')))}"/>`;
    if (R(i.r) > 12 || o.etiquetas) g += T(X(i.x), Y(i.y) - R(i.r) - 4, i.n.length > 18 ? i.n.slice(0, 17) + '…' : i.n, {a: 'middle', c: '#252423', fs: 10.5}); });
  return g;
}, o);

function squarify(items, x, y, w, h){
  const out = [], tot = items.reduce((a, i) => a + i.v, 0); if (!tot) return out;
  let rest = items.map(i => ({...i, a: i.v / tot * w * h})).sort((a, b) => b.a - a.a);
  const worst = (row, s) => { const sum = row.reduce((a, r) => a + r.a, 0), mx = Math.max(...row.map(r => r.a)), mn = Math.min(...row.map(r => r.a)); return Math.max(s * s * mx / (sum * sum), sum * sum / (s * s * mn)); };
  while (rest.length) { const s = Math.min(w, h); let row = [rest[0]], i = 1;
    while (i < rest.length && worst([...row, rest[i]], s) <= worst(row, s)) { row.push(rest[i]); i++; }
    const sum = row.reduce((a, r) => a + r.a, 0);
    if (w >= h) { const cw = sum / h; let cy = y; row.forEach(r => { const rh = r.a / cw; out.push({...r, x, y: cy, w: cw, h: rh}); cy += rh; }); x += cw; w -= cw; }
    else { const rh = sum / w; let cx = x; row.forEach(r => { const cw = r.a / rh; out.push({...r, x: cx, y, w: cw, h: rh}); cx += cw; }); y += rh; h -= rh; }
    rest = rest.slice(row.length); }
  return out;
}
K.treemap = (el, o) => mount(el, (W, H) => {
  const fmt = o.fmt || K.k, tot = o.items.reduce((a, i) => a + i.v, 0), P = pal();
  const claro = K.lum(K.css('--m')) > .5, sq = squarify(o.items, 0, 0, W, H), n = sq.length;
  return sq.map((r, i) => { const pc = Math.round(100 - i * (72 / Math.max(1, n - 1))), c = r.c || (claro ? `color-mix(in oklab,${P[0]} ${pc}%,#fff)` : `color-mix(in oklab,${P[0]} ${pc}%,#fff)`), txt = claro || pc < 55 ? '#1b1816' : '#fff', txt2 = claro || pc < 55 ? 'rgba(27,24,22,.7)' : 'rgba(255,255,255,.82)';
    return `<g data-k="${esc(r.n)}" data-tip="${esc(tt(r.n, fmt(r.v) + ' · ' + K.pct(r.v / tot * 100) + (r.sub ? '<br>' + r.sub : '')))}" opacity="${op(o, r.n)}"><rect x="${r.x + 1}" y="${r.y + 1}" width="${Math.max(0, r.w - 2)}" height="${Math.max(0, r.h - 2)}" rx="4" fill="${c}"/>`
      + (r.w > 64 && r.h > 34 ? T(r.x + 8, r.y + 18, r.n.length * 6.4 > r.w - 12 ? r.n.slice(0, Math.floor((r.w - 12) / 6.4)) + '…' : r.n, {c: txt, w: 600, fs: 11.5}) + (r.h > 50 ? T(r.x + 8, r.y + 34, fmt(r.v) + ' · ' + K.pct(r.v / tot * 100, 0), {c: txt2, fs: 11}) : '') : '') + '</g>'; }).join('');
}, o);

const COD = {'Galicia': 'GAL', 'Asturias': 'AST', 'Cantabria': 'CNT', 'País Vasco': 'PV', 'Navarra': 'NAV', 'Castilla y León': 'CyL', 'La Rioja': 'RIO', 'Aragón': 'ARA', 'Cataluña': 'CAT', 'Extremadura': 'EXT', 'Madrid': 'MAD', 'Castilla-La Mancha': 'CLM', 'C. Valenciana': 'VAL', 'Baleares': 'BAL', 'Andalucía': 'AND', 'Murcia': 'MUR', 'Canarias': 'CAN', 'Ceuta': 'CEU', 'Melilla': 'MEL', 'Noruega': 'NO', 'Suecia': 'SE', 'Finlandia': 'FI', 'Irlanda': 'IE', 'Reino Unido': 'UK', 'Países Bajos': 'NL', 'Dinamarca': 'DK', 'Bélgica': 'BE', 'Alemania': 'DE', 'Polonia': 'PL', 'Francia': 'FR', 'Suiza': 'CH', 'Austria': 'AT', 'Portugal': 'PT', 'España': 'ES', 'Italia': 'IT', 'Grecia': 'GR', 'Marruecos': 'MA'};
const TILES = {
  espana: {cols: 7, rows: 5, t: {'Galicia': [0, 0], 'Asturias': [1, 0], 'Cantabria': [2, 0], 'País Vasco': [3, 0], 'Navarra': [4, 0], 'Castilla y León': [1, 1], 'La Rioja': [3, 1], 'Aragón': [4, 1], 'Cataluña': [5, 1], 'Extremadura': [0, 2], 'Madrid': [2, 2], 'Castilla-La Mancha': [3, 2], 'C. Valenciana': [4, 2], 'Baleares': [6, 2], 'Andalucía': [1, 3], 'Murcia': [3, 3], 'Canarias': [0, 4], 'Ceuta': [2, 4], 'Melilla': [3, 4]}},
  europa: {cols: 6, rows: 6, t: {'Noruega': [3, 0], 'Suecia': [4, 0], 'Finlandia': [5, 0], 'Irlanda': [0, 1], 'Reino Unido': [1, 1], 'Países Bajos': [2, 1], 'Dinamarca': [3, 1], 'Bélgica': [2, 2], 'Alemania': [3, 2], 'Polonia': [4, 2], 'Francia': [2, 3], 'Suiza': [3, 3], 'Austria': [4, 3], 'Portugal': [0, 4], 'España': [1, 4], 'Italia': [3, 4], 'Grecia': [5, 5], 'Marruecos': [1, 5]}}
};
K.tilemap = (el, o) => mount(el, (W, H) => {
  const M = TILES[o.mapa || 'espana'], fmt = o.fmt || K.k, vals = Object.values(o.items), mx = Math.max(...vals, 1);
  const s = Math.min(W / M.cols, H / M.rows), ox = (W - s * M.cols) / 2, oy = (H - s * M.rows) / 2, base = K.css('--m');
  return Object.entries(M.t).map(([n, [c, r]]) => { const v = o.items[n], has = v != null && v > 0, t = has ? Math.sqrt(v / mx) : 0, x = ox + c * s, y = oy + r * s, ab = n.length > 9 ? n.replace('Castilla-La Mancha', 'C-La Mancha').replace('Castilla y León', 'C. y León').replace('C. Valenciana', 'Valencia').replace('Países Bajos', 'P. Bajos').replace('Reino Unido', 'R. Unido') : n;
    const fill = has ? `color-mix(in oklab,${base} ${Math.round(22 + t * 78)}%,#fff)` : '#f3f2f1', dark = has && t > .55 && K.lum(base) < .5;
    return `<g data-k="${esc(n)}" ${has ? `data-tip="${esc(tt(n, fmt(v)))}"` : ''} opacity="${op(o, n)}"><rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="${Math.min(10, s * .14)}" fill="${fill}" stroke="${o.sel === n ? '#252423' : 'none'}" stroke-width="2"/>`
      + T(x + s / 2, y + s / 2 - (s > 64 ? 2 : -3), s > 64 && ab.length * 5.4 <= s - 6 ? ab : COD[n] || ab.slice(0, 3), {a: 'middle', fs: s > 40 ? 10 : 9, c: dark ? '#fff' : '#252423', w: 600}) + (has && s > 64 ? T(x + s / 2, y + s / 2 + 13, fmt(v), {a: 'middle', fs: 10, c: dark ? 'rgba(255,255,255,.85)' : '#605e5c'}) : '') + '</g>'; }).join('');
}, o);

K.pareto = (el, o) => { const it = [...o.items].sort((a, b) => b.v - a.v), tot = it.reduce((a, x) => a + x.v, 0); let acc = 0;
  return K.combo(el, {labels: it.map(x => x.n), barras: [{n: o.nombre || 'Casos', v: it.map(x => x.v), cs: it.map((x, i) => { acc += x.v; return acc / tot <= .8 || i === 0 ? K.css('--m') : '#c9c2b8'; })}], lineas: [{n: '% acumulado', v: (acc = 0, it.map(x => (acc += x.v) / tot * 100)), eje2: true, c: '#252423'}], max2: 100, fmt: o.fmt || (v => K.num(v, 0)), fmt2: v => K.num(v, 0) + ' %'}); };

K.bullet = (el, o) => mount(el, (W, H) => {
  const fmt = o.fmt || K.k, [r1, r2, mx] = o.rangos, X = v => 4 + (W - 8) * Math.min(1, v / mx), y = H / 2 - 9;
  return `<rect x="4" y="${y}" width="${X(mx) - 4}" height="18" rx="4" fill="#f3f2f1"/><rect x="4" y="${y}" width="${X(r2) - 4}" height="18" rx="4" fill="#e8e6e3"/><rect x="4" y="${y}" width="${X(r1) - 4}" height="18" rx="4" fill="#dcd9d5"/>`
    + `<rect x="4" y="${y + 5}" width="${X(o.v) - 4}" height="8" rx="3" fill="${o.v >= (o.objetivo ?? 0) ? K.css('--m') : K.css('--bad')}" data-tip="${esc(tt(o.label || '', fmt(o.v) + (o.objetivo != null ? ' · objetivo ' + fmt(o.objetivo) : '')))}"/>`
    + (o.objetivo != null ? `<line x1="${X(o.objetivo)}" x2="${X(o.objetivo)}" y1="${y - 3}" y2="${y + 21}" stroke="#252423" stroke-width="2.5"/>` : '');
}, o);

K.funnel = (el, o) => mount(el, (W, H) => {
  const fmt = o.fmt || K.k, it = o.items, mx = it[0].v, rh = H / it.length, P = pal();
  return it.map((x, i) => { const w = Math.max(30, (W - 160) * x.v / mx), xx = (W - 160 - w) / 2, conv = i ? K.pct(x.v / it[i - 1].v * 100, 0) : '';
    return `<rect x="${xx}" y="${i * rh + 3}" width="${w}" height="${rh - 6}" rx="4" fill="color-mix(in oklab,${P[0]} ${100 - i * 16}%,#fff)" data-tip="${esc(tt(x.n, fmt(x.v) + (conv ? '<br>Pasa el ' + conv + ' de la etapa anterior' : '')))}"/>`
      + T(W - 152, i * rh + rh / 2 - 1, x.n, {c: '#252423', w: 600}) + T(W - 152, i * rh + rh / 2 + 13, fmt(x.v) + (conv ? ' · ' + conv : ''), {}); }).join('');
}, o);

K.ring = (el, o) => mount(el, (W, H) => {
  const R = Math.min(W, H) / 2 - 8, cx = W / 2, cy = H / 2, L = 2 * Math.PI * R, f = Math.max(0, Math.min(1, o.v / (o.max || 100))), c = o.c || K.css('--m');
  return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#edebe9" stroke-width="9"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${L * f} ${L}" transform="rotate(-90 ${cx} ${cy})"/>`
    + T(cx, cy + 4, (o.fmt || (v => K.num(v, 0) + ' %'))(o.v), {a: 'middle', fs: Math.max(12, R * .42), c: '#252423', w: 600}) + (o.label ? T(cx, cy + R * .42 + 8, o.label, {a: 'middle', fs: 10}) : '');
}, o);

K.matrix = (el, o) => {
  el = typeof el === 'string' ? K.$(el) : el; const clave = o.clave || o.cols[0].k;
  const ext = {}; o.cols.forEach(c => { if (c.barra) ext[c.k] = Math.max(...o.filas.map(f => Math.abs(f[c.k] || 0)), 1e-9); });
  el.innerHTML = `<div class="scroll"><table class="tbl mtx" style="font-size:12.5px"><thead><tr>${o.cols.map(c => `<th class="${!c.texto && c !== o.cols[0] ? 'n' : ''}" style="${c.ancho ? 'width:' + c.ancho : ''}">${esc(c.t)}</th>`).join('')}</tr></thead><tbody>${o.filas.map(f => `<tr class="${o.onClick ? 'click' : ''}" data-k="${esc(f[clave])}" style="opacity:${o.sel && o.sel !== f[clave] ? .35 : 1}">${o.cols.map((c, j) => { const v = f[c.k];
    if (c.spark) return `<td style="width:90px"><svg viewBox="0 0 80 22" width="80" height="22"><polyline points="${(() => { const mx = Math.max(...v), mn = Math.min(...v); return v.map((x, i) => (i / (v.length - 1) * 78 + 1) + ',' + (20 - (x - mn) / ((mx - mn) || 1) * 18)).join(' '); })()}" fill="none" stroke="${K.css('--m')}" stroke-width="1.8"/></svg></td>`;
    const txt = c.fmt ? c.fmt(v, f) : esc(v), col = c.color ? c.color(v, f) : '';
    if (c.barra) return `<td class="n" style="position:relative;min-width:110px"><span style="position:absolute;right:8px;top:7px;bottom:7px;width:${Math.abs(v) / ext[c.k] * 70}%;background:${v < 0 ? 'color-mix(in oklab,' + K.css('--bad') + ' 22%,#fff)' : 'color-mix(in oklab,' + K.css('--m') + ' 30%,#fff)'};border-radius:3px"></span><span style="position:relative;${col ? 'color:' + col : ''}">${txt}</span></td>`;
    return `<td class="${j && !c.texto ? 'n' : ''}" style="${col ? 'color:' + col + ';font-weight:600' : ''}">${txt}</td>`; }).join('')}</tr>`).join('')}${o.total ? `<tr style="font-weight:600">${o.cols.map((c, j) => `<td class="${j ? 'n' : ''}" style="border-top:2px solid #252423">${o.total[c.k] != null ? (c.fmt ? c.fmt(o.total[c.k], o.total) : esc(o.total[c.k])) : ''}</td>`).join('')}</tr>` : ''}</tbody></table></div>`;
  if (o.onClick) K.$$('tr[data-k]', el).forEach(tr => tr.onclick = () => o.onClick(tr.dataset.k === o.sel ? null : tr.dataset.k));
};

K.kpi = (el, o) => { el = typeof el === 'string' ? K.$(el) : el;
  el.innerHTML = `<div class="kp-l">${esc(o.l)}</div><div class="kp-v">${esc(o.v)}</div>${o.d ? `<div class="kp-d ${o.cls || ''}">${esc(o.d)}</div>` : ''}${o.prog != null ? `<div class="kp-p"><i style="width:${Math.min(100, o.prog)}%;background:${o.prog >= 100 ? K.css('--ok') : K.css('--m')}"></i>${o.objetivo ? `<span>${esc(o.objetivo)}</span>` : ''}</div>` : ''}${o.spark ? '<div class="kp-s"></div>' : ''}`;
  if (o.spark) K.spark(el.querySelector('.kp-s'), o.spark); };
})();
