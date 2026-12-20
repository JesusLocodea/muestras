/* kit-pbi.js · informes con el aspecto de los Power BI de locodea.
   Barra lateral oscura con el logo, segmentadores y navegador de páginas; cabecera con título, píldora y botones de periodo;
   tarjetas KPI con barra de color; objetos visuales en tarjetas blancas; panel de Filtros y pestañas de página como en Desktop.
   Lienzo de 1280 × 720 (como una página de Power BI) dentro de un marco de 1484 × 756.

   K.pbi.informe(el, {
     sub: 'Año 2026 · Empresa · datos de demostración',
     botones: ['T1','T2','T3','T4'], boton: 3,               // segmentador de botones arriba a la derecha (opcional)
     filtros: [{t:'Año', v:'2026'}, {t:'Familia', v:'Todas'}], // segmentadores de la barra lateral
     paginas: [{id, t, kpis:[{l, v, d, tono:'ok|mal|aviso|m'}], filas:[{h, v:[{span (de 12), t, s, tipo, ...}]}]}]
   })
   Tipos de objeto visual: linea, columnas, barras, anillo, matriz, calor, embudo, medidor, cascada, cascadaV, dispersion,
   progreso, gofres, mini, lista, treemap, html.  Cada uno recibe sus datos en el mismo objeto (ver cada función). */
(function(){
const K = window.K, P = K.pbi = {};
const W = 1280, H = 720, X0 = 272, X1 = 1264, GAP = 16, SIDE = 212;
const esc = s => K.esc(s);
const hx = h => { h = String(h).replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
const toHex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const mix = P.mix = (a, b, t) => { const A = hx(a), B = hx(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
const lum = h => { const c = hx(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const con = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const n = (v, d) => K.num(v, d);

/* ---------- Tema a partir de la marca ---------- */
let T;
P.tema = function(){
  const m = (window.EMPRESA || {}).marca || {}, o = m.pbi || {};
  const p = m.primario || '#b07a4a', d = m.oscuro || '#1b1816', a = m.acento || d;
  let s1 = o.serie || p, k = 0; while (con(s1, '#ffffff') < 2.6 && k < 8) { s1 = mix(s1, d, .12); k++; }
  let s2 = o.serie2 || (con(a, '#ffffff') > 3 && Math.abs(lum(a) - lum(s1)) > .02 ? a : d);
  T = {p, d, a, s1, s2, fondo: o.fondo || m.panel || '#f4efe9', barra: o.barra || d,
    ink: '#252423', mut: '#605e5c', faint: '#8a8886', line: '#e1dfdd', ok: '#2e7d4f', mal: '#b8432f', aviso: '#c08a1e'};
  T.seq = [T.s1, mix(T.s1, '#ffffff', .25), mix(T.s1, '#ffffff', .45), mix(T.s1, '#ffffff', .62), mix(T.s1, '#ffffff', .78)];
  T.cat = [T.s1, T.s2, mix(T.s1, '#ffffff', .45), mix(T.s2, '#ffffff', .5), mix(T.s1, T.d, .5), '#a19f9d', mix(T.s2, '#ffffff', .75)];
  T.pOn = con(p, '#ffffff') >= 3 ? '#ffffff' : '#1b1816';
  T.tono = t => ({ok: T.ok, mal: T.mal, aviso: T.aviso, m: T.s1, mut: T.mut})[t] || T.mut;
  return T;
};

/* ---------- Estilos ---------- */
const CSS = `
.pbi-escala{width:100%;position:relative;overflow:hidden}
.pbi-marco{width:1484px;height:756px;position:relative;background:#f3f2f1;font-family:'Segoe UI','Segoe UI Web (West European)',-apple-system,sans-serif;color:#252423;transform-origin:0 0;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 18px 50px -20px rgba(30,24,18,.35);border-radius:6px;overflow:hidden;-webkit-font-smoothing:antialiased}
.pbi-marco *{box-sizing:border-box}
.pbi-pag{position:absolute;left:0;top:0;width:1280px;height:720px;overflow:hidden}
.pbi-pag .ab{position:absolute}
.pbi-side-l{font-size:10px;letter-spacing:.09em;color:rgba(255,255,255,.5);font-weight:600}
.pbi-dd{height:26px;border:1px solid rgba(255,255,255,.75);border-radius:2px;display:flex;align-items:center;justify-content:space-between;padding:0 8px;color:#fff;font-size:13px;font-weight:600}
.pbi-dd svg{width:14px;height:14px}
.pbi-nav{height:36px;width:180px;border-radius:3px;display:flex;align-items:center;padding-left:14px;font-size:15px;color:rgba(255,255,255,.88);cursor:pointer;transition:background .15s}
.pbi-nav:hover{background:rgba(255,255,255,.07)}
.pbi-nav.on{font-weight:700;font-size:14.5px}
.pbi-tit{font-size:27px;font-weight:600;letter-spacing:-.005em;white-space:nowrap}
.pbi-pill{height:24px;border-radius:12px;background:rgba(255,255,255,.88);display:flex;align-items:center;padding:0 16px;font-size:13px;color:#605e5c;font-weight:600;box-shadow:0 0 0 1px rgba(0,0,0,.03)}
.pbi-btn{height:40px;width:74px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:600;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.06);cursor:pointer}
.pbi-kpi,.pbi-v{background:#fff;border-radius:10px;box-shadow:0 0 0 1px rgba(0,0,0,.045),0 2px 6px -2px rgba(40,30,20,.12)}
.pbi-kpi::before,.pbi-v::before{content:'';position:absolute;left:-2px;top:6px;width:16px;height:2.5px;border-radius:2px;background:var(--pbi-s1);transform:rotate(-45deg);transform-origin:0 50%}
.pbi-v::after{content:'';position:absolute;right:-2px;bottom:6px;width:16px;height:2.5px;border-radius:2px;background:var(--pbi-s1);opacity:.45;transform:rotate(-45deg);transform-origin:100% 50%}
.pbi-kpi .bar{position:absolute;left:18px;top:18px;width:4px;height:48px;border-radius:2px;background:var(--pbi-s1)}
.pbi-kpi .l{position:absolute;left:32px;top:13px;font-size:13px;color:#605e5c;white-space:nowrap}
.pbi-kpi .v{position:absolute;left:31px;top:30px;font-size:28.5px;letter-spacing:-.01em;white-space:nowrap}
.pbi-kpi .d{position:absolute;left:32px;top:69px;font-size:12.5px;font-weight:600;white-space:nowrap}
.pbi-v .vt{position:absolute;left:15px;top:11px;right:15px;font-size:15.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pbi-v .vs{position:absolute;left:15px;top:33px;right:15px;font-size:12px;color:#605e5c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pbi-v .vb{position:absolute;left:12px;right:12px;bottom:10px}
.pbi-v .vp{position:absolute;right:14px;top:12px;font-size:11px;font-weight:600;border-radius:10px;padding:2px 9px 2px 20px}
.pbi-v .vp::before{content:'';position:absolute;left:8px;top:7px;width:7px;height:7px;border-radius:50%;background:currentColor}
.pbi-v svg{display:block;overflow:visible}
.pbi-v text{font-family:'Segoe UI',sans-serif}
.pbi-fp{position:absolute;left:1284px;top:0;width:200px;height:756px;background:#fff;border-left:1px solid #e1dfdd;padding:12px 10px;font-size:12px;color:#252423}
.pbi-fp .h{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:600;margin:0 0 12px 2px}
.pbi-fp .h span{margin-left:auto;color:#605e5c;font-size:14px;letter-spacing:2px}
.pbi-fp .s{height:30px;border:1px solid #8a8886;border-radius:2px;display:flex;align-items:center;gap:8px;padding:0 10px;color:#605e5c;font-size:13px;margin-bottom:16px}
.pbi-fp .g{display:flex;justify-content:space-between;color:#252423;font-size:12px;margin:12px 0 6px 2px}.pbi-fp .g b{font-weight:400;color:#605e5c}
.pbi-fp .add{height:44px;border:1px solid #c8c6c4;display:flex;align-items:center;justify-content:center;color:#252423;font-size:12px;border-radius:2px}
.pbi-fp .fc{border:1px solid #e1dfdd;border-radius:2px;padding:7px 10px;margin-bottom:6px;background:#faf9f8;display:flex;justify-content:space-between;align-items:center}
.pbi-fp .fc small{display:block;color:#605e5c;font-size:11.5px}
.pbi-tabs{position:absolute;left:0;top:720px;width:1284px;height:36px;background:#f3f2f1;border-top:1px solid #e1dfdd;display:flex;align-items:stretch;font-size:12.5px;color:#252423;padding-left:8px}
.pbi-tabs .ar{display:flex;align-items:center;padding:0 7px;color:#605e5c;font-size:13px}
.pbi-tabs .tb{display:flex;align-items:center;padding:0 16px;border-right:1px solid #e1dfdd;cursor:pointer;position:relative;white-space:nowrap}
.pbi-tabs .tb.on{background:#fff;font-weight:600}.pbi-tabs .tb.on::after{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;background:#f2c811}
.pbi-tabs .pl{display:flex;align-items:center;padding:0 14px;font-size:18px;color:#605e5c}
.pbi-tabs .pg{margin-left:auto;display:flex;align-items:center;padding:0 14px;color:#605e5c;font-size:12px}
.pbi-tt{position:fixed;z-index:99;pointer-events:none;background:#fff;color:#252423;font:12px 'Segoe UI',sans-serif;padding:7px 10px;box-shadow:0 2px 10px rgba(0,0,0,.18);border-radius:2px;display:none;white-space:nowrap}
.pbi-tt b{font-weight:600}
.pbi-mx{width:100%;border-collapse:collapse;font-size:12px;table-layout:auto}
.pbi-mx th{font-size:11px;color:#605e5c;font-weight:700;text-align:right;padding:0 6px 6px;border-bottom:1.5px solid #252423;white-space:nowrap}
.pbi-mx th:first-child,.pbi-mx td:first-child{text-align:left}
.pbi-mx td{padding:0 6px;text-align:right;white-space:nowrap;border-bottom:1px solid #f0eeec}
.pbi-mx td:first-child{border-right:1px solid #605e5c;max-width:190px;overflow:hidden;text-overflow:ellipsis}
.pbi-mx tr.tot td{font-weight:700;border-top:1.5px solid #252423;border-bottom:0}
.pbi-mx tr.b td{font-weight:600}
.pbi-mx .pl{display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:600;border-radius:9px;padding:1px 8px;min-width:58px;justify-content:center}
.pbi-mx .db{display:inline-flex;align-items:center;gap:6px;justify-content:flex-start;width:100%}
.pbi-mx .db i{display:block;height:12px;border-radius:2px}
.pbi-mx .es{display:inline-flex;align-items:center;gap:6px}.pbi-mx .es i{width:8px;height:8px;border-radius:50%}
.pbi-ls{display:flex;flex-direction:column;gap:9px}
.pbi-ls>div{display:grid;grid-template-columns:10px 1fr;gap:9px;font-size:12.5px;line-height:1.3}
.pbi-ls i{width:10px;height:10px;border-radius:2px;margin-top:3px}
.pbi-ls small{display:block;color:#605e5c;font-size:11.5px}
html.captura .cap-wrap:has(.pbi-marco){padding:0}
html.captura .pbi-marco{border-radius:0;box-shadow:none}
`;
function estilos(){ if (document.getElementById('pbi-css')) return; const s = document.createElement('style'); s.id = 'pbi-css'; s.textContent = CSS; document.head.appendChild(s); }

/* ---------- Escalas y utilidades de dibujo ---------- */
const nice = v => { if (v <= 0) return 1; const e = Math.pow(10, Math.floor(Math.log10(v))), f = v / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; };
const rango = (vals, o = {}) => {
  const v = vals.filter(x => x != null && isFinite(x)); let lo = o.min != null ? o.min : Math.min(0, ...v), hi = o.max != null ? o.max : Math.max(...v);
  if (o.min == null && Math.min(...v) > 0 && o.desdeCero === false) lo = Math.min(...v) - (hi - Math.min(...v)) * .25;
  const st = nice((hi - lo) / 3 || 1); if (o.max == null) hi = Math.ceil(hi * 1.04 / st) * st; if (o.min == null) lo = Math.floor(lo / st) * st;
  const tk = []; for (let x = lo; x <= hi + st * .01; x += st) tk.push(+x.toFixed(10));
  return {lo, hi, tk};
};
const txt = (x, y, s, o = {}) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${o.fs || 11}" fill="${o.c || T.mut}" ${o.a ? `text-anchor="${o.a}"` : ''} ${o.w ? `font-weight="${o.w}"` : ''} ${o.extra || ''}>${esc(s)}</text>`;
const tt = s => `data-tt="${esc(s)}"`;
function curva(pts, suave){
  const p = pts.filter(Boolean); if (!p.length) return '';
  if (!suave || p.length < 3) return p.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('');
  // monótona (Fritsch–Carlson)
  const nn = p.length, dx = [], dy = [], m = [], t = [];
  for (let i = 0; i < nn - 1; i++){ dx[i] = p[i + 1][0] - p[i][0]; dy[i] = p[i + 1][1] - p[i][1]; m[i] = dy[i] / dx[i]; }
  t[0] = m[0]; t[nn - 1] = m[nn - 2];
  for (let i = 1; i < nn - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : 3 * (dx[i - 1] + dx[i]) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < nn - 1; i++){ const h = dx[i] / 3; d += `C${(p[i][0] + h).toFixed(1)},${(p[i][1] + t[i] * h).toFixed(1)} ${(p[i + 1][0] - h).toFixed(1)},${(p[i + 1][1] - t[i + 1] * h).toFixed(1)} ${p[i + 1][0].toFixed(1)},${p[i + 1][1].toFixed(1)}`; }
  return d;
}
const leyenda = (w, items, y = 6) => { let x = w; return items.slice().reverse().map(it => { const tw = it.n.length * 6.3 + 22; x -= tw; return `<g><circle cx="${x + 6}" cy="${y}" r="5" fill="${it.c}" ${it.hueco ? `fill-opacity="0" stroke="${it.c}" stroke-width="2"` : ''}/>${txt(x + 14, y + 4, it.n, {fs: 12, c: T.mut})}</g>`; }).join(''); };
const svg = (w, h, inner) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;

/* ---------- Objetos visuales ---------- */
const V = P.v = {};

/* linea: {cats, series:[{n, v, c?, estilo:'solida'|'puntos'|'discontinua', marcas?, area?, prev? (índice desde el que es previsión)}],
   fmt, fmtEje, min, max, suave (true), lineas:[{v, t, c}], ultima (etiqueta en el último valor), etiquetas: índice o 'todas' */
V.linea = (w, h, o) => {
  const S = o.series.map((s, i) => ({...s, c: s.c || (s.estilo === 'puntos' ? T.d : i === 0 ? T.s1 : T.cat[i])}));
  const all = S.flatMap(s => s.v).concat((o.lineas || []).map(l => l.v)); const R = rango(all, {min: o.min, max: o.max, desdeCero: o.desdeCero});
  const pl = o.sinEje ? 8 : 46, pr = o.ultima ? 54 : 14, pt = o.leyenda === false ? 10 : 28, pb = 22;
  const X = i => pl + (w - pl - pr) * (o.cats.length === 1 ? .5 : i / (o.cats.length - 1)), Y = v => pt + (h - pt - pb) * (1 - (v - R.lo) / (R.hi - R.lo || 1));
  const fe = o.fmtEje || o.fmt || (v => n(v)), f = o.fmt || fe;
  let g = '';
  if (!o.sinEje) R.tk.forEach(v => { g += txt(pl - 8, Y(v) + 4, fe(v), {a: 'end'}); if (o.rejilla) g += `<line x1="${pl}" x2="${w - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#edebe9" stroke-dasharray="1 3"/>`; });
  const paso = Math.ceil(o.cats.length / Math.max(2, Math.floor((w - pl - pr) / 38)));
  o.cats.forEach((c, i) => { if (i % paso === 0 || i === o.cats.length - 1) g += txt(X(i), h - 4, c, {a: 'middle'}); });
  (o.lineas || []).forEach(l => { const y = Y(l.v), c = l.c || T.d; g += `<line x1="${pl}" x2="${w - pr}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="1.2" stroke-dasharray="5 4" opacity=".75"/>` + txt(l.izq ? pl + 4 : w - pr, y - 5, l.t, {a: l.izq ? 'start' : 'end', fs: 10.5, c, w: 600}); });
  S.forEach((s, si) => {
    const pts = s.v.map((v, i) => v == null ? null : [X(i), Y(v)]), dash = s.estilo === 'puntos' ? 'stroke-dasharray="2 4"' : s.estilo === 'discontinua' ? 'stroke-dasharray="6 4"' : '';
    const sw = s.estilo === 'puntos' ? 2 : 2.6, suave = o.suave !== false;
    if (s.area) { const q = pts.filter(Boolean); g += `<defs><linearGradient id="ga${si}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity=".22"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></linearGradient></defs><path d="${curva(q, suave)}L${q[q.length - 1][0]},${h - pb}L${q[0][0]},${h - pb}Z" fill="url(#ga${si})"/>`; }
    if (s.prev != null) {
      g += `<path d="${curva(pts.slice(0, s.prev + 1), suave)}" fill="none" stroke="${s.c}" stroke-width="${sw}" stroke-linecap="round" ${dash}/>`;
      g += `<path d="${curva(pts.slice(s.prev), suave)}" fill="none" stroke="${s.c}" stroke-width="${sw}" stroke-dasharray="5 4" opacity=".8"/>`;
    } else {
      // segmentos continuos (los null cortan la línea)
      let seg = []; const segs = []; pts.forEach(p => { if (p) seg.push(p); else if (seg.length) { segs.push(seg); seg = []; } }); if (seg.length) segs.push(seg);
      segs.forEach(sg => g += `<path d="${curva(sg, suave)}" fill="none" stroke="${s.c}" stroke-width="${sw}" stroke-linecap="round" ${dash}/>`);
    }
    if (s.marcas !== false && s.estilo !== 'puntos') pts.forEach((p, i) => { if (p) g += `<circle cx="${p[0]}" cy="${p[1]}" r="${s.estilo === 'discontinua' ? 2.5 : 3.6}" fill="${s.c}" ${tt(o.cats[i] + ' · ' + s.n + ': ' + f(s.v[i]))}/>`; });
    else pts.forEach((p, i) => { if (p) g += `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="transparent" ${tt(o.cats[i] + ' · ' + s.n + ': ' + f(s.v[i]))}/>`; });
    if (o.ultima && si === 0) { let li = s.v.length - 1; while (li > 0 && s.v[li] == null) li--; g += txt(X(li) + 8, Y(s.v[li]) + 4, f(s.v[li]), {fs: 11.5, c: s.c, w: 700}); }
    if (o.etiquetas != null && si === 0) (o.etiquetas === 'todas' ? s.v.map((_, i) => i) : [].concat(o.etiquetas)).forEach(i => { if (s.v[i] != null) g += txt(X(i), Y(s.v[i]) - 9, f(s.v[i]), {a: 'middle', fs: 10.5, c: T.ink, w: 600}); });
  });
  if (o.leyenda !== false) g += leyenda(w - 4, S.map(s => ({n: s.n, c: s.c})));
  return svg(w, h, g);
};

/* columnas: {cats, series:[{n, v, c?}], linea:{n, v, c?, estilo}, fmt, fmtEje, etiquetas (true), colores:[por categoría], prev (índice desde el que es previsión), objetivo:{v, t}} */
V.columnas = (w, h, o) => {
  const S = o.series.map((s, i) => ({...s, c: s.c || T.cat[i]})), L = o.linea;
  const all = S.flatMap(s => s.v).concat(L ? L.v : []).concat(o.objetivo ? [o.objetivo.v] : []); const R = rango(all, {min: o.min ?? Math.min(0, ...all.filter(x => x != null)), max: o.max});
  const pl = o.sinEje ? 6 : 44, pr = 10, pt = S.length > 1 || L ? 28 : 16, pb = 22, n_ = o.cats.length, bw = (w - pl - pr) / n_;
  const Y = v => pt + (h - pt - pb) * (1 - (v - R.lo) / (R.hi - R.lo || 1)), fe = o.fmtEje || o.fmt || (v => n(v)), f = o.fmt || fe;
  let g = '';
  if (!o.sinEje) R.tk.forEach(v => g += txt(pl - 8, Y(v) + 4, fe(v), {a: 'end'}));
  if (R.lo < 0) g += `<line x1="${pl}" x2="${w - pr}" y1="${Y(0)}" y2="${Y(0)}" stroke="${T.line}"/>`;
  const inner = bw * (S.length > 1 ? .78 : .62), cw = inner / S.length;
  o.cats.forEach((c, i) => {
    g += txt(pl + bw * (i + .5), h - 4, c, {a: 'middle'});
    S.forEach((s, si) => {
      const v = s.v[i]; if (v == null) return; const base = R.lo > 0 ? R.lo : 0, x = pl + bw * i + (bw - inner) / 2 + si * cw, y0 = Y(Math.max(base, v)), y1 = Y(Math.min(base, v));
      const col = (o.colores && si === 0 && o.colores[i]) || (v < 0 && o.negRojo ? T.mal : s.c), prev = o.prev != null && i >= o.prev;
      g += `<path d="M${x},${y1}V${y0 + 3}Q${x},${y0} ${x + 3},${y0}H${x + cw - 4}Q${x + cw - 1},${y0} ${x + cw - 1},${y0 + 3}V${y1}Z" fill="${prev ? 'url(#rayas)' : col}" ${prev ? `stroke="${col}" stroke-width="1"` : ''} ${tt(c + ' · ' + s.n + ': ' + f(v))}/>`;
      if (o.etiquetas !== false && (S.length === 1 || bw > 46)) g += txt(x + (cw - 1) / 2, (v >= 0 ? y0 - 5 : y1 + 12), f(v), {a: 'middle', fs: 10, c: T.mut});
    });
  });
  g = `<defs><pattern id="rayas" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="${mix(T.s1, '#ffffff', .75)}"/><line x1="0" y1="0" x2="0" y2="6" stroke="${T.s1}" stroke-width="2"/></pattern></defs>` + g;
  if (L) { const lc = L.c || T.d, pts = L.v.map((v, i) => v == null ? null : [pl + bw * (i + .5), Y(v)]); g += `<path d="${curva(pts.filter(Boolean), true)}" fill="none" stroke="${lc}" stroke-width="2.2" ${L.estilo === 'puntos' ? 'stroke-dasharray="2 4"' : ''}/>` + pts.map((p, i) => p ? `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${lc}" ${tt(o.cats[i] + ' · ' + L.n + ': ' + f(L.v[i]))}/>` : '').join(''); }
  if (o.objetivo) { const y = Y(o.objetivo.v); g += `<line x1="${pl}" x2="${w - pr}" y1="${y}" y2="${y}" stroke="${T.d}" stroke-width="1.3" stroke-dasharray="5 4"/>` + `<rect x="${pl + 2}" y="${y - 17}" width="${o.objetivo.t.length * 5.9 + 10}" height="14" rx="3" fill="#fff" opacity=".9"/>` + txt(pl + 7, y - 6, o.objetivo.t, {fs: 10.5, c: T.d, w: 600}); }
  if (S.length > 1 || L) g += leyenda(w - 4, S.map(s => ({n: s.n, c: s.c})).concat(L ? [{n: L.n, c: L.c || T.d}] : []));
  return svg(w, h, g);
};

/* barras horizontales: {items:[{n, v, c?, nota?}], fmt, ancho (de las etiquetas), divergente (positivos verdes y negativos rojos), max} */
V.barras = (w, h, o) => {
  const it = o.items, lw = o.ancho || Math.min(170, Math.max(...it.map(d => d.n.length)) * 6.4 + 12), f = o.fmt || (v => n(v));
  const vr = o.notas ? 92 : 62, rh = Math.min(o.alto || 24, h / it.length), bh = Math.min(16, rh * .62), mx = o.max || Math.max(...it.map(d => Math.abs(d.v)));
  const z = o.divergente ? lw + (w - lw - vr) / 2 : lw, esc_ = (w - lw - vr) / (o.divergente ? 2 : 1) / mx;
  const off = (h - rh * it.length) / 2;
  let g = '';
  it.forEach((d, i) => {
    const y = off + rh * i + rh / 2, len = Math.abs(d.v) * esc_, col = d.c || (o.divergente ? (d.v >= 0 ? T.ok : T.mal) : T.seq[Math.min(4, Math.floor(i * 4 / Math.max(1, it.length - 1)))]);
    const x = o.divergente && d.v < 0 ? z - len : z;
    g += txt(lw - 10, y + 4, d.n, {a: 'end', fs: 11.5, c: T.ink, w: d.b ? 700 : 400});
    g += `<rect x="${x}" y="${y - bh / 2}" width="${Math.max(1.5, len)}" height="${bh}" rx="2" fill="${col}" ${tt(d.n + ': ' + f(d.v))}/>`;
    g += txt((o.divergente && d.v < 0 ? z + 6 : x + len + 6), y + 4, f(d.v), {fs: 11, c: d.cv || T.mut, w: d.cv ? 700 : 400});
    if (d.nota) g += txt(w - 2, y + 4, d.nota, {a: 'end', fs: 10.5, c: T.faint});
  });
  if (o.divergente) g += `<line x1="${z}" x2="${z}" y1="${off}" y2="${off + rh * it.length}" stroke="${T.line}"/>`;
  return svg(w, h, g);
};

/* anillo: {items:[{n, v, c?}], centro:{t, v}, fmt} */
V.anillo = (w, h, o) => {
  const it = o.items, tot = it.reduce((a, d) => a + d.v, 0), r = Math.min(h / 2 - 6, w * .2), cx = r + 10, cy = h / 2, th = r * .3, f = o.fmt || (v => n(v));
  let a0 = -Math.PI / 2, g = '';
  it.forEach((d, i) => {
    const a1 = a0 + d.v / tot * Math.PI * 2, c = d.c || T.cat[i % T.cat.length], la = a1 - a0 > Math.PI ? 1 : 0, ri = r - th;
    const P1 = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)], P2 = a => [cx + ri * Math.cos(a), cy + ri * Math.sin(a)];
    g += `<path d="M${P1(a0)}A${r},${r} 0 ${la} 1 ${P1(a1)}L${P2(a1)}A${ri},${ri} 0 ${la} 0 ${P2(a0)}Z" fill="${c}" stroke="#fff" stroke-width="1.5" ${tt(d.n + ': ' + f(d.v) + ' · ' + n(d.v / tot * 100, 0) + ' %')}/>`;
    a0 = a1;
  });
  if (o.centro) g += txt(cx, cy - 10, o.centro.t, {a: 'middle', fs: 11}) + txt(cx, cy + 14, o.centro.v, {a: 'middle', fs: Math.min(22, r * .3), c: T.ink, w: 600});
  const lx = cx + r + 22, lh = Math.min(34, (h - 8) / it.length);
  it.forEach((d, i) => { const y = (h - lh * it.length) / 2 + lh * i + 12, c = d.c || T.cat[i % T.cat.length]; g += `<rect x="${lx}" y="${y - 9}" width="10" height="10" rx="2" fill="${c}"/>` + txt(lx + 16, y, d.n, {fs: 11.5, c: T.ink}) + txt(lx + 16, y + 14, f(d.v) + ' · ' + n(d.v / tot * 100, 0) + ' %', {fs: 10.5, c: T.mut}); });
  return svg(w, h, g);
};

/* matriz: {cols:[{t, k, tipo:'texto'|'num'|'delta'|'barra'|'chispa'|'calor'|'estado'|'objetivo', fmt, max, inv (para delta: bajar es bueno)}], filas:[{...}], total:{...}} */
V.matriz = (w, h, o) => {
  const filas = o.filas.concat(o.total ? [{...o.total, _tot: 1}] : []), rh = Math.max(18, Math.min(o.alto || 27, (h - 26) / filas.length));
  const cel = (c, r) => {
    const v = r[c.k], f = c.fmt || (x => typeof x === 'number' ? n(x) : x);
    if (v == null) return '';
    if (c.tipo === 'delta') { const bueno = c.inv ? v <= 0 : v >= 0, cl = bueno ? T.ok : T.mal; return `<span class="pl" style="background:${mix(cl, '#ffffff', .86)};color:${cl}">${v >= 0 ? '▲' : '▼'} ${esc(f(v))}</span>`; }
    if (c.tipo === 'barra') { const mx = c.max || Math.max(...o.filas.map(x => Math.abs(x[c.k] || 0))); return `<span class="db"><i style="width:${Math.max(2, Math.abs(v) / mx * (c.ancho || 70))}px;background:${r._tot ? T.s1 : T.seq[2]}"></i>${esc(f(v))}</span>`; }
    if (c.tipo === 'chispa') { const s = v, mn = Math.min(...s), mx = Math.max(...s), ww = 72, hh = 18, X = i => i / (s.length - 1) * ww, Y = x => hh - 2 - (x - mn) / ((mx - mn) || 1) * (hh - 4); return `<svg width="${ww + 4}" height="${hh}" style="vertical-align:middle"><path d="${curva(s.map((x, i) => [X(i), Y(x)]), false)}" fill="none" stroke="${T.s1}" stroke-width="1.4"/><circle cx="${X(s.length - 1)}" cy="${Y(s[s.length - 1])}" r="2.4" fill="${T.s1}"/></svg>`; }
    if (c.tipo === 'calor') { const [lo, hi] = c.rango || [0, 100], t = Math.max(0, Math.min(1, (v - lo) / (hi - lo))); const bg = c.inv ? mix(T.ok, T.mal, t) : mix(T.mal, T.ok, t); return `<span class="pl" style="background:${mix(bg, '#ffffff', .78)};color:${mix(bg, '#000000', .25)};min-width:44px">${esc(f(v))}</span>`; }
    if (c.tipo === 'estado') { const tn = r[c.k + 'Tono'] || 'mut'; return `<span class="es"><i style="background:${T.tono(tn)}"></i>${esc(f(v))}</span>`; }
    if (c.tipo === 'objetivo') { const p = Math.max(0, Math.min(1.25, v)), cl = v >= 1 ? T.ok : v >= .9 ? T.s1 : T.mal; return `<span class="db" style="gap:8px"><svg width="58" height="10"><rect width="58" height="10" rx="2" fill="#f0eeec"/><rect width="${p / 1.25 * 58}" height="10" rx="2" fill="${cl}"/><line x1="${58 / 1.25}" x2="${58 / 1.25}" y1="-2" y2="12" stroke="${T.ink}" stroke-width="1.5"/></svg><small style="color:${cl};font-weight:600">${n(v * 100, 0)} %</small></span>`; }
    return esc(f(v));
  };
  return `<table class="pbi-mx" style="width:${w}px"><thead><tr>${o.cols.map(c => `<th style="${c.al ? 'text-align:' + c.al : ''}">${esc(c.t)}</th>`).join('')}</tr></thead><tbody>${filas.map(r => `<tr class="${r._tot ? 'tot' : r.b ? 'b' : ''}" style="height:${rh}px">${o.cols.map((c, i) => `<td style="${c.al ? 'text-align:' + c.al + ';' : ''}${i === 0 && c.color ? 'color:' + (r.c || T.s1) : ''}${r.cv && c.k === r.cvk ? 'color:' + r.cv : ''}">${cel(c, r)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
};

/* calor: {filas:[nombres], cols:[nombres], v:[[...]], umbral:[malo, bueno], inv (bajar es bueno), fmt, total:[...] (columna final)} */
V.calor = (w, h, o) => {
  const lw = o.ancho || Math.max(...o.filas.map(s => s.length)) * 5.6 + 12, tw = o.total ? 48 : 0, cw = (w - lw - tw) / o.cols.length, rh = Math.min(22, (h - 18) / o.filas.length), f = o.fmt || (v => n(v, 0));
  const [ma, bu] = o.umbral, col = v => { const bueno = o.inv ? v <= bu : v >= bu, malo = o.inv ? v >= ma : v <= ma; return bueno ? [mix(T.ok, '#ffffff', .1 + .5 * Math.max(0, 1 - Math.abs(v - bu) / Math.abs(bu - ma) * 2)), '#fff'] : malo ? [T.mal, '#fff'] : [mix(T.s1, '#ffffff', .45), T.ink]; };
  let g = '';
  o.cols.forEach((c, j) => g += txt(lw + cw * (j + .5), 10, c, {a: 'middle', fs: 10}));
  if (o.total) g += txt(w - 2, 10, o.totalT || 'Total', {a: 'end', fs: 10});
  o.filas.forEach((r, i) => {
    const y = 18 + rh * i; g += txt(lw - 8, y + rh / 2 + 3.5, r, {a: 'end', fs: 10, c: T.ink});
    o.v[i].forEach((v, j) => { const [bg, fg] = col(v); g += `<rect x="${lw + cw * j + 1.5}" y="${y + 1.5}" width="${cw - 3}" height="${rh - 3}" rx="2.5" fill="${bg}" ${tt(r + ' · ' + o.cols[j] + ': ' + f(v))}/>` + txt(lw + cw * (j + .5), y + rh / 2 + 3.5, f(v), {a: 'middle', fs: 9.5, c: fg, w: 600}); });
    if (o.total) g += txt(w - 2, y + rh / 2 + 3.5, o.fmtTotal ? o.fmtTotal(o.total[i]) : f(o.total[i]), {a: 'end', fs: 10, c: T.ink});
  });
  return svg(w, h, g);
};

/* embudo: {items:[{n, v}], fmt, conv (true: % sobre la etapa anterior)} */
V.embudo = (w, h, o) => {
  const it = o.items, mx = it[0].v, lw = 96, cw = 64, bw = w - lw - cw, rh = h / it.length, f = o.fmt || (v => n(v));
  let g = o.conv !== false ? txt(w - 4, 8, 'conversión', {a: 'end', fs: 10}) : '';
  it.forEach((d, i) => {
    const y = rh * i + rh / 2, len = Math.max(28, d.v / mx * bw), c = mix(T.s1, '#ffffff', .72 - .72 * i / Math.max(1, it.length - 1));
    g += txt(10, y + 4, d.n, {fs: 11, c: T.ink});
    g += `<rect x="${lw + (bw - len) / 2}" y="${y - rh * .36}" width="${len}" height="${rh * .72}" rx="5" fill="${c}" ${tt(d.n + ': ' + f(d.v))}/>`;
    g += txt(lw + bw / 2, y + 4, f(d.v), {a: 'middle', fs: 11, c: lum(c) > .45 ? T.ink : '#fff', w: 600});
    if (i && o.conv !== false) g += txt(w - 4, y + 4, n(d.v / it[i - 1].v * 100, 0) + ' %', {a: 'end', fs: 11, c: T.s1, w: 600});
  });
  return svg(w, h, g);
};

/* medidor: {v, min, max, objetivo, fmt, bajo (texto bajo el valor), nota, componentes:[{n, v, fmt, delta, tono}]} */
V.medidor = (w, h, o) => {
  const gw = o.componentes ? w * .55 : w, r = Math.min(gw / 2 - 18, h - 46), cx = gw / 2, cy = r + 22, lo = o.min || 0, hi = o.max || 100, f = o.fmt || (v => n(v, 1));
  const A = v => Math.PI + (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * Math.PI, Pt = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  const arco = (a0, a1, c, sw) => `<path d="M${Pt(a0, r)}A${r},${r} 0 0 1 ${Pt(a1, r)}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="butt"/>`;
  let g = arco(Math.PI, 2 * Math.PI, '#efece8', 16);
  if (o.bandas) o.bandas.forEach(b => g += arco(A(b.de), A(b.a), b.c, 5).replace(`stroke-width="5"`, `stroke-width="5" transform="translate(0,0)" opacity=".85"`));
  g += arco(Math.PI, A(o.v), o.v >= (o.objetivo ?? -Infinity) ? T.ok : T.s1, 16);
  if (o.objetivo != null) { const a = A(o.objetivo); g += `<line x1="${Pt(a, r - 13)[0]}" y1="${Pt(a, r - 13)[1]}" x2="${Pt(a, r + 13)[0]}" y2="${Pt(a, r + 13)[1]}" stroke="${T.ink}" stroke-width="2.5"/>` + txt(Pt(a, r + 22)[0], Pt(a, r + 22)[1], f(o.objetivo), {a: 'middle', fs: 10}); }
  const av = A(o.v); g += `<circle cx="${Pt(av, r)[0]}" cy="${Pt(av, r)[1]}" r="7" fill="#fff" stroke="${T.ink}" stroke-width="2"/>`;
  g += txt(cx, cy - 8, f(o.v), {a: 'middle', fs: Math.min(34, r * .38), c: T.ink, w: 400}) + (o.bajo ? txt(cx, cy + 10, o.bajo, {a: 'middle', fs: 10.5}) : '');
  g += txt(cx - r, cy + 16, f(lo), {a: 'middle', fs: 10}) + txt(cx + r, cy + 16, f(hi), {a: 'middle', fs: 10});
  if (o.nota) g += txt(cx, h - 4, o.nota, {a: 'middle', fs: 11, c: T.ok, w: 600});
  if (o.componentes) { const x0 = gw + 14, cwid = w - x0 - 4, ch = Math.min(58, (h - 10) / o.componentes.length);
    o.componentes.forEach((c, i) => { const y = 8 + ch * i, ff = c.fmt || f, p = Math.max(0, Math.min(1, (c.v - (c.min || 0)) / ((c.max || 100) - (c.min || 0))));
      g += txt(x0, y + 10, c.n, {fs: 10.5}) + txt(x0, y + 30, ff(c.v), {fs: 17, c: T.ink}) + (c.delta ? txt(x0 + cwid, y + 30, c.delta, {a: 'end', fs: 10, c: T.tono(c.tono || 'mut'), w: 600}) : '') + `<rect x="${x0}" y="${y + 37}" width="${cwid}" height="4" rx="2" fill="#efece8"/><rect x="${x0}" y="${y + 37}" width="${cwid * p}" height="4" rx="2" fill="${T.seq[1]}"/>`; }); }
  return svg(w, h, g);
};

/* cascada horizontal (de dónde a dónde): {items:[{n, v, tipo:'total'|'menos'|'mas', nota}], fmt} */
V.cascada = (w, h, o) => {
  const it = o.items, f = o.fmt || (v => n(v)), lw = o.ancho || 150, vr = 86, nr = o.notas === false ? 0 : 70, bw = w - lw - vr - nr, rh = h / it.length;
  const mx = Math.max(...it.filter(d => d.tipo === 'total').map(d => d.v)), Xs = v => v / mx * bw;
  let run = 0, g = '';
  it.forEach((d, i) => {
    const y = rh * i + rh / 2, bh = Math.min(15, rh * .62);
    let x0, x1, c;
    if (d.tipo === 'total') { x0 = 0; x1 = d.v; run = d.v; c = i === it.length - 1 ? (o.cFinal || T.ok) : i === 0 ? mix(T.s1, '#ffffff', .72) : mix(T.s1, '#ffffff', .45); }
    else if (d.tipo === 'mas') { x0 = run; x1 = run + d.v; run = x1; c = T.ok; }
    else { x1 = run; x0 = run - Math.abs(d.v); run = x0; c = Math.abs(d.v) > mx * .05 ? T.mal : mix(T.s1, '#ffffff', .2); }
    g += txt(10, y + 4, d.n, {fs: 11, c: d.tipo === 'total' ? T.ink : T.mut, w: d.tipo === 'total' ? 600 : 400});
    g += `<rect x="${lw + Xs(Math.min(x0, x1))}" y="${y - bh / 2}" width="${Math.max(3, Xs(Math.abs(x1 - x0)))}" height="${bh}" rx="2" fill="${c}" ${tt(d.n + ': ' + f(d.v))}/>`;
    g += txt(lw + bw + 10, y + 4, (d.tipo === 'menos' ? '−' : d.tipo === 'mas' ? '+' : '') + f(Math.abs(d.v)), {fs: 11, c: d.tipo === 'total' ? (i === it.length - 1 ? T.ok : T.ink) : d.tipo === 'mas' ? T.ok : T.mal, w: 600});
    if (d.nota && nr) g += txt(w - 4, y + 4, d.nota, {a: 'end', fs: 10.5});
  });
  return svg(w, h, g);
};

/* cascadaV (columnas de Power BI): {items:[{n, v, total}], fmt, fmtEje} */
V.cascadaV = (w, h, o) => {
  const it = o.items, f = o.fmt || (v => n(v)); let run = 0; const bars = it.map(d => { let a, b; if (d.total) { a = 0; b = d.v; run = d.v; } else { a = run; b = run + d.v; run = b; } return {...d, a, b}; });
  const vals = bars.flatMap(b => [b.a, b.b]), lo0 = o.desde ?? Math.min(...vals), R = rango(vals, {min: lo0, max: o.max}), pl = 46, pr = 8, pt = 22, pb = 34, bw = (w - pl - pr) / it.length;
  const Y = v => pt + (h - pt - pb) * (1 - (v - R.lo) / (R.hi - R.lo));
  let g = ''; R.tk.forEach(v => g += txt(pl - 8, Y(v) + 4, (o.fmtEje || f)(v), {a: 'end'}));
  bars.forEach((b, i) => {
    const x = pl + bw * i + bw * .18, ww = bw * .64, y0 = Y(Math.max(b.a, b.b, R.lo)), y1 = Y(Math.max(R.lo, Math.min(b.a, b.b))), c = b.total ? T.s1 : b.v >= 0 ? T.ok : T.mal;
    g += `<rect x="${x}" y="${y0}" width="${ww}" height="${Math.max(1.5, y1 - y0)}" rx="2" fill="${c}" ${tt(b.n + ': ' + f(b.v))}/>`;
    if (i < bars.length - 1) g += `<line x1="${x + ww}" x2="${x + bw}" y1="${Y(b.b)}" y2="${Y(b.b)}" stroke="${T.faint}" stroke-dasharray="2 2"/>`;
    g += txt(x + ww / 2, y0 - 5, (b.total ? '' : b.v >= 0 ? '+' : '') + f(b.v), {a: 'middle', fs: 10, c: b.total ? T.ink : c, w: 600});
    const lines = b.n.split(' '); let l1 = '', l2 = ''; lines.forEach(wd => { if ((l1 + ' ' + wd).trim().length <= Math.max(8, bw / 6.2) && !l2) l1 = (l1 + ' ' + wd).trim(); else l2 = (l2 + ' ' + wd).trim(); });
    g += txt(x + ww / 2, h - 18, l1, {a: 'middle', fs: 10}) + (l2 ? txt(x + ww / 2, h - 6, l2, {a: 'middle', fs: 10}) : '');
  });
  return svg(w, h, g);
};

/* dispersion: {items:[{n, x, y, r, c?}], ejeX, ejeY, fx, fy, fr, cortes:[x, y], nombres:[arriba-izq, arriba-der, abajo-izq, abajo-der]} */
V.dispersion = (w, h, o) => {
  const it = o.items, pl = 44, pr = 14, pt = 12, pb = 34, xs = it.map(d => d.x), ys = it.map(d => d.y), rx = rango(xs, {min: Math.floor(Math.min(...xs) - 2), desdeCero: false}), ry = rango(ys, {min: Math.floor(Math.min(...ys) - 2), desdeCero: false});
  const X = v => pl + (w - pl - pr) * (v - rx.lo) / (rx.hi - rx.lo), Y = v => pt + (h - pt - pb) * (1 - (v - ry.lo) / (ry.hi - ry.lo)), mr = Math.max(...it.map(d => d.r || 1)), R = d => 6 + 16 * Math.sqrt((d.r || 1) / mr);
  const fx = o.fx || (v => n(v)), fy = o.fy || (v => n(v));
  let g = '';
  rx.tk.forEach(v => g += txt(X(v), h - 18, fx(v), {a: 'middle', fs: 10})); ry.tk.forEach(v => g += txt(pl - 6, Y(v) + 4, fy(v), {a: 'end', fs: 10}));
  g += txt(pl + (w - pl - pr) / 2, h - 2, o.ejeX || '', {a: 'middle', fs: 10.5, c: T.ink});
  if (o.cortes) { const [cx, cy] = o.cortes; g += `<line x1="${X(cx)}" x2="${X(cx)}" y1="${pt}" y2="${h - pb}" stroke="${T.faint}" stroke-dasharray="4 4"/><line x1="${pl}" x2="${w - pr}" y1="${Y(cy)}" y2="${Y(cy)}" stroke="${T.faint}" stroke-dasharray="4 4"/>`;
    if (o.nombres) [[pl + 6, pt + 12, 'start'], [w - pr - 4, pt + 12, 'end'], [pl + 6, h - pb - 6, 'start'], [w - pr - 4, h - pb - 6, 'end']].forEach(([x, y, a], i) => g += txt(x, y, o.nombres[i], {a, fs: 10.5, c: T.faint, w: 600})); }
  const cajas = [], bub = it.map(d => ({d, x: X(d.x), y: Y(d.y), r: R(d)}));
  it.slice().sort((a, b) => (b.r || 0) - (a.r || 0)).forEach(d => {
    const x = X(d.x), y = Y(d.y), r = R(d), c = d.c || (o.cortes && d.x >= o.cortes[0] && d.y >= o.cortes[1] ? T.s1 : mix(T.s1, '#ffffff', .45));
    g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".85" stroke="#fff" stroke-width="1.5" ${tt(d.n + ' · ' + (o.ejeX || 'x') + ': ' + fx(d.x) + ' · ' + (o.ejeY || 'y') + ': ' + fy(d.y) + (o.fr && d.r ? ' · ' + o.fr(d.r) : ''))}/>`;
    const tw = Math.min(d.n.length, 26) * 5.7, cand = [[x + r + 4, y + 4, 'start'], [x - r - 4, y + 4, 'end'], [x, y - r - 5, 'middle'], [x, y + r + 12, 'middle']];
    for (const [lx, ly, a] of cand) { const x0 = a === 'start' ? lx : a === 'end' ? lx - tw : lx - tw / 2, b = {x0, x1: x0 + tw, y0: ly - 10, y1: ly + 2};
      if (b.x0 < pl || b.x1 > w || b.y1 > h - pb - 2 || b.y0 < 0 || cajas.some(q => !(b.x1 < q.x0 || b.x0 > q.x1 || b.y1 < q.y0 || b.y0 > q.y1)) || bub.some(u => u.d !== d && u.x + u.r > b.x0 && u.x - u.r < b.x1 && u.y + u.r > b.y0 && u.y - u.r < b.y1)) continue; cajas.push(b); g += txt(lx, ly, d.n.length > 26 ? d.n.slice(0, 25) + '…' : d.n, {a, fs: 10.5, c: T.ink}); break; }
  });
  g += `<text transform="translate(10,${pt + (h - pt - pb) / 2}) rotate(-90)" font-size="10.5" fill="${T.ink}" text-anchor="middle">${esc(o.ejeY || '')}</text>`;
  return svg(w, h, g);
};

/* progreso (camino a un objetivo): {l, v, pct, pctT, segs:[{n, v, c?}], objetivo:{v, t}, fmt} */
V.progreso = (w, h, o) => {
  const f = o.fmt || (v => n(v)), tot = o.segs.reduce((a, s) => a + s.v, 0), mx = Math.max(tot, o.objetivo.v) * 1.04, bw = w - 20, X = v => 10 + v / mx * bw;
  let g = txt(10, 14, o.l, {fs: 10.5}) + txt(10, 44, o.v, {fs: 26, c: T.ink}) + txt(w - 10, 30, o.pct, {a: 'end', fs: 20, c: T.s1, w: 600}) + txt(w - 10, 46, o.pctT || '', {a: 'end', fs: 10});
  const by = Math.min(h * .45, 74); let x = 0;
  o.segs.forEach((s, i) => { const c = s.c || [T.s1, mix(T.s1, '#ffffff', .25), mix(T.s1, '#ffffff', .5), mix(T.s1, '#ffffff', .72)][i]; g += `<rect x="${X(x)}" y="${by}" width="${X(x + s.v) - X(x)}" height="26" fill="${c}" ${i === 0 ? 'rx="4"' : ''} ${tt(s.n + ': ' + f(s.v))}/>`; x += s.v; });
  const xo = X(o.objetivo.v); g += `<line x1="${xo}" x2="${xo}" y1="${by - 8}" y2="${by + 34}" stroke="${T.ink}" stroke-width="2"/>` + txt(xo, by + 48, o.objetivo.t, {a: 'end', fs: 10, c: T.ink, w: 600});
  o.segs.forEach((s, i) => { const c = s.c || [T.s1, mix(T.s1, '#ffffff', .25), mix(T.s1, '#ffffff', .5), mix(T.s1, '#ffffff', .72)][i], lx = 10 + (i % 2) * bw / 2, ly = by + 70 + Math.floor(i / 2) * 20; g += `<rect x="${lx}" y="${ly - 8}" width="9" height="9" rx="2" fill="${c}"/>` + txt(lx + 14, ly, s.n + ' ' + f(s.v), {fs: 10.5, c: T.ink}); });
  return svg(w, h, g);
};

/* gofres (una casilla por elemento): {grupos:[{n, v, c?}], cols} */
V.gofres = (w, h, o) => {
  const tot = o.grupos.reduce((a, g) => a + g.v, 0), cols = o.cols || 10, gw = w * .62, sz = Math.min(gw / cols, h / Math.ceil(tot / cols)) - 3;
  const cs = [T.mal, T.aviso, mix(T.s1, '#ffffff', .55)];
  let g = '', k = 0;
  o.grupos.forEach((gr, gi) => { const c = gr.c || cs[gi]; for (let i = 0; i < gr.v; i++, k++) g += `<rect x="${(k % cols) * (sz + 3)}" y="${Math.floor(k / cols) * (sz + 3)}" width="${sz}" height="${sz}" rx="2.5" fill="${c}" ${tt(gr.n)}/>`; });
  const x = cols * (sz + 3) + 18, gh = Math.min(56, h / o.grupos.length);
  o.grupos.forEach((gr, gi) => { const c = gr.c || cs[gi]; g += txt(x, gh * gi + 24, String(gr.v), {fs: 24, c, w: 400}) + txt(x, gh * gi + 40, gr.n, {fs: 10.5}); });
  if (o.pie) g += txt(0, h - 2, o.pie, {fs: 10.5});
  return svg(w, h, g);
};

/* mini (tarjeta de área con su objetivo): {v, obj, pct (0-1.2), delta, tono, serie:[...], objetivoSerie:[...], datos:[[l, v], [l, v]]} */
V.mini = (w, h, o) => {
  const c = T.tono(o.tono || 'm'); let g = txt(0, 30, o.v, {fs: 30, c: T.ink}) + txt(0, 50, o.obj || '', {fs: 10.5}) + txt(w, 50, o.delta || '', {a: 'end', fs: 10.5, c: o.deltaTono ? T.tono(o.deltaTono) : T.ok, w: 600});
  const p = Math.min(1, (o.pct || 0) / 1.2); g += `<rect x="0" y="58" width="${w}" height="6" rx="3" fill="#efece8"/><rect x="0" y="58" width="${w * p}" height="6" rx="3" fill="${c}"/><line x1="${w / 1.2}" x2="${w / 1.2}" y1="54" y2="68" stroke="${T.ink}" stroke-width="2"/>`;
  const sy = 78, sh = Math.max(30, h - sy - 24 - (o.datos ? o.datos.length * 24 : 0)), s = o.serie, all = s.concat(o.objetivoSerie || []), mn = Math.min(...all), mx = Math.max(...all), X = i => i / (s.length - 1) * w, Y = v => sy + sh - (v - mn) / ((mx - mn) || 1) * sh;
  g += `<path d="${curva(s.map((v, i) => [X(i), Y(v)]), false)}L${w},${sy + sh}L0,${sy + sh}Z" fill="${c}" opacity=".08"/>`;
  if (o.objetivoSerie) g += `<path d="${curva(o.objetivoSerie.map((v, i) => [X(i), Y(v)]), false)}" fill="none" stroke="${T.d}" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>`;
  g += `<path d="${curva(s.map((v, i) => [X(i), Y(v)]), false)}" fill="none" stroke="${T.s1}" stroke-width="1.6"/><circle cx="${w}" cy="${Y(s[s.length - 1])}" r="3.2" fill="${c}"/>`;
  g += txt(0, sy + sh + 13, o.desde || 'ene', {fs: 9.5}) + txt(w / 2, sy + sh + 13, '--- objetivo', {a: 'middle', fs: 9.5}) + txt(w, sy + sh + 13, o.hasta || 'nov', {a: 'end', fs: 9.5});
  (o.datos || []).forEach(([l, v], i) => { const y = sy + sh + 24 + i * 24; g += `<line x1="0" x2="${w}" y1="${y - 6}" y2="${y - 6}" stroke="#f0eeec"/>` + txt(0, y + 10, l, {fs: 11}) + txt(w, y + 10, v, {a: 'end', fs: 11.5, c: T.ink, w: 600}); });
  return svg(w, h, g);
};

/* lista (lo que hay que saber): {items:[{t, s, tono}]} */
V.lista = (w, h, o) => `<div class="pbi-ls" style="width:${w}px">${o.items.map(i => `<div><i style="background:${T.tono(i.tono || 'm')}"></i><div><b style="font-weight:600">${esc(i.t)}</b>${i.s ? `<small>${esc(i.s)}</small>` : ''}</div></div>`).join('')}</div>`;

/* treemap: {items:[{n, v, c?}], fmt} */
V.treemap = (w, h, o) => {
  const it = o.items.slice().sort((a, b) => b.v - a.v), tot = it.reduce((a, d) => a + d.v, 0), f = o.fmt || (v => n(v)); let g = '';
  const pon = (items, x, y, ww, hh) => { if (!items.length) return; if (items.length === 1) return caja(items[0], x, y, ww, hh);
    const s = items.reduce((a, d) => a + d.v, 0); let acc = 0, k = 0; while (k < items.length - 1 && acc + items[k].v < s / 2) acc += items[k++].v; if (k === 0) { acc = items[0].v; k = 1; }
    const fr = acc / s; if (ww >= hh) { pon(items.slice(0, k), x, y, ww * fr, hh); pon(items.slice(k), x + ww * fr, y, ww * (1 - fr), hh); } else { pon(items.slice(0, k), x, y, ww, hh * fr); pon(items.slice(k), x, y + hh * fr, ww, hh * (1 - fr)); } };
  const caja = (d, x, y, ww, hh) => { const i = it.indexOf(d), c = d.c || mix(T.s1, '#ffffff', Math.min(.75, i * .1)), tc = lum(c) > .42 ? T.ink : '#fff';
    g += `<rect x="${x + 1}" y="${y + 1}" width="${ww - 2}" height="${hh - 2}" fill="${c}" ${tt(d.n + ': ' + f(d.v) + ' · ' + n(d.v / tot * 100, 0) + ' %')}/>`;
    if (ww > 60 && hh > 30) g += txt(x + 8, y + 17, d.n.length * 6 > ww - 12 ? d.n.slice(0, Math.floor((ww - 16) / 6)) + '…' : d.n, {fs: 11, c: tc, w: 600}) + txt(x + 8, y + 31, f(d.v), {fs: 10.5, c: tc}); };
  pon(it, 0, 0, w, h); return svg(w, h, g);
};

V.html = (w, h, o) => o.html;

/* ---------- Página ---------- */
const ICO = {chev: '<svg viewBox="0 0 16 16"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>', fun: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M2 3h12l-4.6 5.4V13l-2.8 1.2V8.4z" fill="none" stroke="#252423" stroke-width="1.2"/></svg>', lupa: '<svg width="14" height="14" viewBox="0 0 16 16"><circle cx="6.5" cy="6.5" r="4.5" fill="none" stroke="#605e5c" stroke-width="1.3"/><path d="M10 10l4 4" stroke="#605e5c" stroke-width="1.3"/></svg>'};

function fondo(cfg, ia){
  const ya = 186 + ia * 42, bx = SIDE, e = (dx, k) => `M${dx},-10 L${bx + dx},-10 L${bx + dx},${ya - 70} C${bx + dx},${ya - 34} ${bx + 26 + dx - k},${ya - 24} ${bx + 26 + dx - k},${ya} C${bx + 26 + dx - k},${ya + 24} ${bx + dx},${ya + 34} ${bx + dx},${ya + 70} L${bx + dx},730`;
  const logo = cfg.logoBlanco ? `<image href="${cfg.logoBlanco}" x="20" y="18" width="172" height="40" preserveAspectRatio="xMinYMid meet"/>` : '';
  return `<svg class="ab" style="left:0;top:0" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><linearGradient id="pbB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.barra}"/><stop offset="1" stop-color="${mix(T.barra, '#000000', .28)}"/></linearGradient>
  <radialGradient id="pbG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${T.p}" stop-opacity=".22"/><stop offset="1" stop-color="${T.p}" stop-opacity="0"/></radialGradient>
  <radialGradient id="pbS" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${T.p}" stop-opacity=".32"/><stop offset="1" stop-color="${T.p}" stop-opacity="0"/></radialGradient>
  <linearGradient id="pbL" x1="0" x2="1"><stop offset="0" stop-color="${T.s1}" stop-opacity=".05"/><stop offset=".5" stop-color="${T.s1}" stop-opacity=".55"/><stop offset="1" stop-color="${T.s1}" stop-opacity=".05"/></linearGradient>
  <clipPath id="pbC"><path d="${e(0, 0)} L0,730 Z"/></clipPath></defs>
  <rect width="${W}" height="${H}" fill="${T.fondo}"/>
  <ellipse cx="1000" cy="40" rx="560" ry="230" fill="url(#pbG)"/><ellipse cx="760" cy="740" rx="520" ry="140" fill="url(#pbG)" opacity=".6"/>
  <path d="M${X0 + 28},${95} C520,90 640,40 800,46 S1000,30 1010,26" fill="none" stroke="url(#pbL)" stroke-width="1.3"/>
  ${[0, .25, .5, .75].map(t => { const x = 470 + t * 520, y = 84 - t * 54; return `<circle cx="${x}" cy="${y}" r="${2.6 - t}" fill="${T.s1}" opacity="${.5 - t * .3}"/>`; }).join('')}
  ${[1, 2, 3].map(k => `<path d="${e(8 * k, 6 * k)}" fill="none" stroke="${T.s1}" stroke-width="1.1" opacity="${[.5, .3, .15][k - 1]}"/>`).join('')}
  <path d="${e(0, 0)} L0,730 Z" fill="url(#pbB)"/>
  <g clip-path="url(#pbC)"><ellipse cx="60" cy="700" rx="240" ry="160" fill="url(#pbS)"/>
   ${[0, 1, 2, 3].map(i => `<path d="M-20,${600 + i * 28} C60,${560 + i * 28} 140,${640 + i * 28} 240,${590 + i * 28}" fill="none" stroke="${T.p}" stroke-width="1" opacity="${.18 - i * .03}"/>`).join('')}</g>
  <rect x="${bx + 30}" y="${ya - 5}" width="10" height="10" fill="${T.p}" transform="rotate(45 ${bx + 35} ${ya})"/>
  ${logo}
  <rect x="${X0 + 4}" y="${32}" width="6" height="6" rx="1.5" fill="${T.s1}" opacity=".45"/><rect x="${X0 + 12}" y="${28}" width="6" height="10" rx="1.5" fill="${T.s1}" opacity=".7"/><rect x="${X0 + 20}" y="${24}" width="6" height="14" rx="1.5" fill="${T.s1}"/>
  </svg>`;
}

function caja(box, v){
  const [x, y, w, h] = box, top = v.s ? 54 : 38, bw = w - 24, bh = h - top - 10;
  const cuerpo = (V[v.tipo] || V.html)(bw, bh, v);
  const pill = v.pill ? `<span class="vp" style="background:${mix(T.tono(v.pill[1]), '#ffffff', .86)};color:${T.tono(v.pill[1])}">${esc(v.pill[0])}</span>` : '';
  return `<div class="ab pbi-v" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${v.t ? `<div class="vt" ${v.pill ? 'style="right:110px"' : ''}>${esc(v.t)}</div>` : ''}${v.s ? `<div class="vs">${esc(v.s)}</div>` : ''}${pill}<div class="vb" style="top:${top}px">${cuerpo}</div></div>`;
}

P.pagina = function(cfg, pg, ia){
  const E = window.EMPRESA || {}; let h = fondo({logoBlanco: E.logoBlanco}, ia);
  if (!E.logoBlanco && E.logo) h += `<div class="ab" style="left:16px;top:16px;width:180px;height:48px;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center"><img src="${E.logo}" style="max-width:150px;max-height:32px"></div>`;
  // barra lateral
  const sl = (t, y) => `<div class="ab pbi-side-l" style="left:20px;top:${y}px">${t}</div>`, dd = (v, x, y, w) => `<div class="ab pbi-dd" style="left:${x}px;top:${y}px;width:${w}px">${esc(v)}${ICO.chev}</div>`;
  h += sl('BUSCAR', 84) + dd(cfg.buscar || 'Todas', 20, 100, 172) + sl('PÁGINAS', 154);
  cfg.paginas.forEach((p, i) => h += `<div class="ab pbi-nav ${i === ia ? 'on' : ''}" data-pag="${i}" style="left:16px;top:${168 + i * 42}px;${i === ia ? `background:linear-gradient(90deg,${T.p},${mix(T.p, '#ffffff', .12)});color:${T.pOn}` : ''}">${esc(p.t)}</div>`);
  let fy = 168 + cfg.paginas.length * 42 + 22; h += sl('FILTROS', fy); fy += 18;
  const fl = pg.filtros || cfg.filtros || [];
  for (let i = 0; i < fl.length; i++) {
    const f = fl[i], g2 = f.medio && fl[i + 1] && fl[i + 1].medio;
    if (g2) { const f2 = fl[++i]; h += `<div class="ab" style="left:20px;top:${fy}px;color:rgba(255,255,255,.88);font-size:13px">${esc(f.t)}</div><div class="ab" style="left:110px;top:${fy}px;color:rgba(255,255,255,.88);font-size:13px">${esc(f2.t)}</div>` + dd(f.v, 20, fy + 20, 80) + dd(f2.v, 110, fy + 20, 82); }
    else h += `<div class="ab" style="left:20px;top:${fy}px;color:rgba(255,255,255,.88);font-size:13px">${esc(f.t)}</div>` + dd(f.v, 20, fy + 20, 172);
    fy += 64;
  }
  // cabecera
  h += `<div class="ab pbi-tit" style="left:${X0 + 36}px;top:10px">${esc(pg.titulo || pg.t)}</div><div class="ab pbi-pill" style="left:${X0 + 30}px;top:52px">${esc(pg.sub || cfg.sub || '')}</div>`;
  const bt = pg.botones || cfg.botones || []; bt.forEach((b, i) => { const act = (pg.boton ?? cfg.boton) === i; h += `<div class="ab pbi-btn" style="left:${X1 - (bt.length - i) * 80 + 6}px;top:16px;${act ? `background:${T.p};color:${T.pOn}` : ''}">${esc(b)}</div>`; });
  // KPI
  let y = 86;
  if (pg.kpis) { const nK = pg.kpis.length, kw = (X1 - X0 - GAP * (nK - 1)) / nK;
    pg.kpis.forEach((k, i) => h += `<div class="ab pbi-kpi" style="left:${X0 + i * (kw + GAP)}px;top:${y}px;width:${kw}px;height:96px"><div class="bar" style="${k.c ? 'background:' + k.c : ''}"></div><div class="l">${esc(k.l)}</div><div class="v">${esc(k.v)}</div><div class="d" style="color:${T.tono(k.tono || 'ok')}">${esc(k.d || '')}</div></div>`);
    y += 96 + GAP; }
  // filas de objetos visuales
  const filas = pg.filas || [], resto = 706 - y - GAP * (filas.length - 1), fijo = filas.reduce((a, f) => a + (f.h || 0), 0), libres = filas.filter(f => !f.h).length;
  filas.forEach(f => { const fh = f.h || (resto - fijo) / libres; let x = X0; const tot = f.v.reduce((a, v) => a + (v.span || 12 / f.v.length), 0);
    f.v.forEach(v => { const vw = (X1 - X0 - GAP * (f.v.length - 1)) * (v.span || 12 / f.v.length) / tot;
      if (v.pila) { let yy = y; const th = fh - GAP * (v.pila.length - 1), sumh = v.pila.reduce((a, q) => a + (q.h || 1), 0); v.pila.forEach(q => { const qh = th * (q.h || 1) / sumh; h += caja([x, yy, vw, qh], q); yy += qh + GAP; }); }
      else h += caja([x, y, vw, fh], v); x += vw + GAP; });
    y += fh + GAP; });
  (pg.extra || []).forEach(e => h += caja(e.caja, e));
  return h;
};

P.informe = function(el, cfg){
  estilos(); P.tema(); el = typeof el === 'string' ? K.$(el) : el;
  const q = new URLSearchParams(location.search).get('pagina'); let ia = Math.max(0, cfg.paginas.findIndex(p => p.id === q));
  el.innerHTML = `<div class="pbi-escala"><div class="pbi-marco" style="--pbi-s1:${T.s1}"><div class="pbi-pag"></div>
    <div class="pbi-fp"><div class="h">${ICO.fun} Filtros<span>⊘ »</span></div><div class="s">${ICO.lupa} Buscar</div>
      <div class="g">Filtros en esta página <b>···</b></div><div class="fpp"></div><div class="add">Agregar campos de datos aquí</div>
      <div class="g" style="margin-top:18px">Filtros en todas las páginas <b>···</b></div><div class="fc"><div><b style="font-weight:600">Año</b><small>es 2026</small></div>${ICO.chev.replace('<svg', '<svg width="14" height="14"')}</div><div class="add">Agregar campos de datos aquí</div></div>
    <div class="pbi-tabs"><span class="ar">‹</span><span class="ar">›</span>${cfg.paginas.map((p, i) => `<span class="tb" data-pag="${i}">${esc(p.t)}</span>`).join('')}<span class="pl">+</span><span class="pg"></span></div></div></div>`;
  const marco = K.$('.pbi-marco', el), esc_ = K.$('.pbi-escala', el), pag = K.$('.pbi-pag', el);
  const pintar = () => { const pg = cfg.paginas[ia]; pag.innerHTML = P.pagina(cfg, pg, ia);
    K.$$('.tb', el).forEach((t, i) => t.classList.toggle('on', i === ia)); K.$('.pg', el).textContent = `Página ${ia + 1} de ${cfg.paginas.length}`;
    K.$('.fpp', el).innerHTML = (pg.filtrosPagina || []).map(f => `<div class="fc"><div><b style="font-weight:600">${esc(f[0])}</b><small>${esc(f[1])}</small></div></div>`).join('');
    K.$$('[data-pag]', el).forEach(b => b.onclick = () => { ia = +b.dataset.pag; pintar(); if (cfg.onPagina) cfg.onPagina(cfg.paginas[ia]); });
    if (pg.despues) pg.despues(pag); };
  const ajustar = () => { if (document.documentElement.classList.contains('captura')) { marco.style.transform = ''; esc_.style.height = '756px'; return; } const s = Math.min(1, esc_.clientWidth / 1484); marco.style.transform = `scale(${s})`; esc_.style.height = 756 * s + 'px'; };
  pintar(); ajustar(); addEventListener('resize', ajustar);
  // información sobre herramientas al estilo de Power BI
  let tip = K.$('.pbi-tt'); if (!tip) { tip = document.createElement('div'); tip.className = 'pbi-tt'; document.body.appendChild(tip); }
  el.addEventListener('mousemove', ev => { const t = ev.target.closest('[data-tt]'); if (!t) { tip.style.display = 'none'; return; } const [a, ...b] = t.dataset.tt.split(': '); tip.innerHTML = b.length ? `${esc(a)} <b style="margin-left:10px">${esc(b.join(': '))}</b>` : esc(a); tip.style.display = 'block'; tip.style.left = ev.clientX + 14 + 'px'; tip.style.top = ev.clientY + 14 + 'px'; });
  el.addEventListener('mouseleave', () => tip.style.display = 'none');
  return {ir: i => { ia = i; pintar(); }};
};
})();
