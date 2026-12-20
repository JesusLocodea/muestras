/* kit-app.js · apps con el aspecto de las Code Apps de locodea. (Producción, Jornada, Almacén…), con la marca del cliente.
   Fondo de arena, cabecera blanca flotante en píldora con el logo y los módulos, tarjetas de radio 24, botones en píldora,
   titulares en 500 con punto final. Marco de tablet de 1280 × 800 que se escala al ancho disponible.

   const app = K.capp.shell('#el', {modulos:[{id, t, ico, aviso}], usuario:{n, rol}, inicio:'hoy', pintar:(id, main, app) => …})
   app.ir(id)  ·  K.capp.ico(nombre)  ·  clases: ca-h1 ca-sub ca-kpis ca-kpi ca-card ca-items ca-item ca-btn ca-tag ca-hero ca-tbl ca-seg ca-grid */
(function(){
const K = window.K, C = K.capp = {};
const hx = h => { h = String(h).replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
const toHex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
const lum = h => { const c = hx(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const con = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

const I = {
  hoy: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  matraz: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  caja: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  ruta: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
  escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
  llave: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5z"/>',
  personas: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 6 5"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  aviso: '<path d="M12 3l10 17H2L12 3z"/><path d="M12 10v4M12 17.5v.5"/>',
  mano: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6.5 7S5 18.5 4 16l-1.6-3.3a1.4 1.4 0 0 1 2.4-1.4L8 15"/>',
  flecha: '<path d="M9 6l6 6-6 6"/>', mas: '<path d="M12 5v14M5 12h14"/>', check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  foto: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', buscar: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', camion: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', fabrica: '<path d="M3 21V10l6 4v-4l6 4V5h6v16z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  grafico: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>', sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  salir: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>', pausa: '<path d="M9 5v14M15 5v14"/>', taza: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3"/>'
};
C.ico = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${I[n] || I.hoy}</svg>`;

let T;
C.tema = function(){
  const m = (window.EMPRESA || {}).marca || {}, p = m.primario || '#b07a4a', d = m.oscuro || '#1b1816';
  let ac = p, k = 0; while (con(ac, '#ffffff') < 3 && k < 10) { ac = mix(ac, d, .12); k++; }
  T = {p, d, ac, fondo: m.fondoApp || mix(m.panel || '#f4efe9', '#ffffff', .35), suave: mix(p, '#ffffff', .82), pOn: con(p, '#ffffff') >= 3 ? '#fff' : '#1b1816', font: m.fuente || 'DM Sans'};
  return T;
};

const CSS = () => `
.ca-escala{width:100%;position:relative;overflow:hidden}
.ca-marco{width:1280px;height:800px;position:relative;background:${T.fondo};font-family:"${T.font}",'DM Sans',system-ui,sans-serif;color:#1b1816;transform-origin:0 0;border-radius:28px;overflow:hidden;box-shadow:0 0 0 10px #1b1816,0 0 0 11px #3a3633,0 30px 60px -24px rgba(30,24,18,.5);-webkit-font-smoothing:antialiased;letter-spacing:-.005em}
.ca-marco *{box-sizing:border-box}
.ca-top{position:absolute;left:24px;right:24px;top:16px;height:60px;background:#fff;border-radius:999px;display:flex;align-items:center;padding:0 10px 0 26px;gap:6px;box-shadow:0 0 0 1px rgba(27,24,22,.05),0 6px 20px -12px rgba(27,24,22,.18);z-index:3}
.ca-top .lg{height:30px;max-width:150px;object-fit:contain;margin-right:16px}
.ca-top .md{display:flex;align-items:center;gap:7px;height:42px;padding:0 15px;border-radius:999px;font-size:14.5px;color:#4a4541;cursor:pointer;position:relative;white-space:nowrap}
.ca-top .md svg{width:17px;height:17px}
.ca-top .md.on{background:${T.suave};color:#1b1816;font-weight:500}
.ca-top .md .bd{position:absolute;top:3px;right:6px;min-width:16px;height:16px;border-radius:8px;background:${T.ac};color:#fff;font-size:10px;display:grid;place-items:center;padding:0 4px;font-weight:600}
.ca-top .us{margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13px;line-height:1.2;text-align:right}
.ca-top .us small{display:block;color:#7a736c;font-size:11.5px}
.ca-av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:600;background:#fff;box-shadow:0 0 0 1px rgba(27,24,22,.1);flex:none}
.ca-main{position:absolute;left:0;right:0;top:92px;bottom:0;overflow:auto;padding:14px 32px 40px;scrollbar-width:none}
.ca-main::-webkit-scrollbar{display:none}
.ca-demo{position:absolute;left:14px;bottom:14px;background:#1b1816;color:#fff;font-size:12px;border-radius:999px;padding:6px 14px;font-weight:500;z-index:4}
.ca-h1{font-size:42px;font-weight:500;letter-spacing:-.04em;line-height:1.05;margin:6px 0 8px}
.ca-sub{font-size:17px;color:#6f6a64;margin:0}
.ca-head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:22px}
.ca-btn{display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 22px;border-radius:999px;border:0;font:inherit;font-size:15px;font-weight:600;cursor:pointer;background:#1b1816;color:#fff;white-space:nowrap}
.ca-btn.bl{background:#fff;color:#1b1816;font-weight:500;box-shadow:0 0 0 1px rgba(27,24,22,.08)}
.ca-btn.ac{background:${T.p};color:${T.pOn}}
.ca-btn.sm{height:38px;padding:0 16px;font-size:13.5px}
.ca-btn.xl{height:96px;border-radius:32px;font-size:22px;justify-content:center;width:100%}
.ca-btn[disabled]{opacity:.4;cursor:not-allowed}
.ca-btn svg{width:18px;height:18px}
.ca-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:18px}
.ca-kpi{background:#fff;border-radius:24px;padding:20px 22px;box-shadow:0 0 0 1px rgba(27,24,22,.05)}
.ca-kpi .l{display:flex;align-items:center;gap:12px;font-size:14.5px;color:#4a4541}
.ca-kpi .l span{width:34px;height:34px;border-radius:11px;background:${T.suave};color:${T.ac};display:grid;place-items:center}
.ca-kpi .l svg{width:18px;height:18px}
.ca-kpi .v{font-size:36px;letter-spacing:-.04em;margin:14px 0 4px;line-height:1}
.ca-kpi .v small{font-size:16px;color:#7a736c;letter-spacing:0}
.ca-kpi .d{font-size:13.5px;color:#7a736c}
.ca-kpi.mal .l span{background:#f6e3df;color:#b8432f}.ca-kpi.mal .v{color:#b8432f}
.ca-card{background:#fff;border-radius:24px;padding:22px 24px;box-shadow:0 0 0 1px rgba(27,24,22,.05)}
.ca-card h3{font-size:21px;font-weight:500;letter-spacing:-.03em;margin:0 0 14px;display:flex;align-items:baseline;gap:10px}
.ca-card h3 small{font-size:13.5px;color:#7a736c;font-weight:400;letter-spacing:0}
.ca-grid{display:grid;gap:16px}
.ca-items{display:flex;flex-direction:column}
.ca-item{display:grid;grid-template-columns:44px 1fr auto;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid #f1ece6;cursor:pointer}
.ca-item:last-child{border-bottom:0}
.ca-item .ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:#f3efe9;color:#4a4541}
.ca-item .ic svg{width:21px;height:21px}
.ca-item b{font-weight:500;font-size:15.5px;display:block}
.ca-item small{display:block;color:#6f6a64;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:520px}
.ca-item .go{font-size:14px;display:flex;align-items:center;gap:2px;color:#1b1816}
.ca-item .go svg{width:16px;height:16px}
.ca-item.mal .ic{background:#f6e3df;color:#b8432f}.ca-item.mal b{color:#b8432f}
.ca-item.av .ic{background:#fbeccb;color:#a36a00}.ca-item.av b{color:#8a5a00}
.ca-item.ok .ic{background:#e0efe5;color:#2e7d4f}
.ca-tag{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;font-size:12.5px;font-weight:500;background:#f3efe9;color:#4a4541;white-space:nowrap}
.ca-tag::before{content:'';width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.85}
.ca-tag.ok{background:#e0efe5;color:#2e7d4f}.ca-tag.mal{background:#f6e3df;color:#b8432f}.ca-tag.av{background:#fbeccb;color:#8a5a00}.ca-tag.m{background:${T.suave};color:${mix(T.ac, '#000000', .1)}}
.ca-hero{background:radial-gradient(120% 140% at 80% 0%,${mix(T.d, T.p, .22)},${T.d} 60%);color:#fff;border-radius:32px;padding:28px 30px;box-shadow:0 24px 40px -24px rgba(0,0,0,.5)}
.ca-hero .ey{font-size:13.5px;color:rgba(255,255,255,.7);display:flex;align-items:center;gap:8px}
.ca-hero .ey::before{content:'';width:8px;height:8px;border-radius:50%;background:#4cc27a}
.ca-hero h2{color:#fff;font-size:44px;font-weight:500;letter-spacing:-.04em;margin:10px 0 6px;line-height:1.05}
.ca-hero .mt{color:rgba(255,255,255,.6);font-size:14.5px;display:flex;gap:18px}
.ca-hero .ca-btn.bl{background:rgba(255,255,255,.1);color:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.12)}
.ca-tbl{width:100%;border-collapse:collapse;font-size:14.5px}
.ca-tbl th{text-align:left;font-weight:500;font-size:12.5px;color:#7a736c;padding:0 12px 10px;border-bottom:1px solid #ece6df}
.ca-tbl td{padding:13px 12px;border-bottom:1px solid #f3eee8}
.ca-tbl tr.cl{cursor:pointer}.ca-tbl tr.cl:hover td{background:#fbf9f6}
.ca-tbl .n{text-align:right;font-variant-numeric:tabular-nums}
.ca-seg{display:inline-flex;background:#fff;border-radius:999px;padding:5px;gap:3px;box-shadow:0 0 0 1px rgba(27,24,22,.06)}
.ca-seg button{border:0;background:none;font:inherit;font-size:14px;height:36px;padding:0 16px;border-radius:999px;color:#4a4541;cursor:pointer}
.ca-seg button.on{background:#1b1816;color:#fff}
.ca-bar{height:8px;border-radius:99px;background:#f0ebe5;position:relative;overflow:hidden}.ca-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:${T.ac}}
.ca-fld{display:flex;flex-direction:column;gap:6px;font-size:13px;color:#6f6a64}
.ca-fld input,.ca-fld select,.ca-fld textarea{font:inherit;font-size:15px;color:#1b1816;border:0;border-radius:14px;padding:12px 14px;background:#f6f2ed;outline:none}
.ca-chk{display:flex;align-items:center;gap:12px;padding:11px 0;font-size:15px;border-bottom:1px solid #f3eee8;cursor:pointer}
.ca-chk i{width:24px;height:24px;border-radius:8px;box-shadow:inset 0 0 0 1.5px #cfc7bd;display:grid;place-items:center;flex:none}
.ca-chk.on i{background:#1b1816;box-shadow:none;color:#fff}.ca-chk i svg{width:15px;height:15px}
.ca-ring{width:96px;height:96px;flex:none}
html.captura .cap-wrap:has(.ca-marco){padding:18px}
`;

C.shell = function(el, cfg){
  C.tema(); if (!document.getElementById('ca-css')) { const s = document.createElement('style'); s.id = 'ca-css'; s.textContent = CSS(); document.head.appendChild(s); }
  el = typeof el === 'string' ? K.$(el) : el; const E = window.EMPRESA || {}, u = cfg.usuario || {n: 'Usuario', rol: ''};
  el.innerHTML = `<div class="ca-escala"><div class="ca-marco"><div class="ca-top">${E.logo ? `<img class="lg" src="${E.logo}" alt="${K.esc(E.nombre || '')}">` : ''}<div class="mds" style="display:flex;gap:2px"></div><div class="us"><div><b style="font-weight:500">${K.esc(u.n)}</b><small>${K.esc(u.rol)}</small></div><span class="ca-av">${K.esc(K.ini(u.n))}</span></div></div><div class="ca-main"></div><div class="ca-demo">Modo demostración · datos de ejemplo</div></div></div>`;
  const marco = K.$('.ca-marco', el), sc = K.$('.ca-escala', el), main = K.$('.ca-main', el), mds = K.$('.mds', el);
  const q = new URLSearchParams(location.search).get('modulo'); let act = cfg.modulos.some(m => m.id === q) ? q : cfg.inicio || cfg.modulos[0].id;
  const app = {
    ir(id, arg){ act = id; app.arg = arg; mds.innerHTML = cfg.modulos.filter(m => !m.oculto).map(m => `<span class="md ${m.id === (cfg.padre && cfg.padre[act] || act) ? 'on' : ''}" data-m="${m.id}">${C.ico(m.ico)}${K.esc(m.t)}${m.aviso ? `<span class="bd">${m.aviso}</span>` : ''}</span>`).join('');
      K.$$('[data-m]', mds).forEach(b => b.onclick = () => app.ir(b.dataset.m)); main.scrollTop = 0; cfg.pintar(act, main, app); },
    main
  };
  const ajustar = () => { if (document.documentElement.classList.contains('captura')) { marco.style.transform = ''; sc.style.height = '800px'; sc.style.overflow = 'visible'; return; } const s = Math.min(1, (sc.clientWidth - 24) / 1280); marco.style.transform = `translate(11px,11px) scale(${s})`; sc.style.height = 800 * s + 24 + 'px'; };
  app.ir(act, new URLSearchParams(location.search).get('arg')); ajustar(); addEventListener('resize', ajustar);
  return app;
};

/* Piezas que se repiten */
C.kpi = (ico, l, v, d, cls = '') => `<div class="ca-kpi ${cls}"><div class="l"><span>${C.ico(ico)}</span>${K.esc(l)}</div><div class="v">${v}</div><div class="d">${d}</div></div>`;
C.item = (o) => `<div class="ca-item ${o.cls || ''}" ${o.data || ''}><span class="ic">${C.ico(o.ico)}</span><div style="min-width:0"><b>${K.esc(o.t)}</b><small>${K.esc(o.s || '')}</small></div><span class="go">${K.esc(o.go || 'Ver')}${C.ico('flecha')}</span></div>`;
C.anillo = (p, txt, c) => { const r = 40, L = 2 * Math.PI * r; return `<svg class="ca-ring" viewBox="0 0 96 96"><circle cx="48" cy="48" r="${r}" fill="none" stroke="#f0ebe5" stroke-width="9"/><circle cx="48" cy="48" r="${r}" fill="none" stroke="${c || T.ac}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${L * Math.min(1, p)} ${L}" transform="rotate(-90 48 48)"/><text x="48" y="54" text-anchor="middle" font-size="20" font-family="inherit" fill="#1b1816">${txt}</text></svg>`; };
C.chk = (t, on) => `<label class="ca-chk ${on ? 'on' : ''}"><i>${on ? C.ico('check') : ''}</i>${K.esc(t)}</label>`;
C.activarChk = root => K.$$('.ca-chk', root).forEach(c => c.onclick = () => { c.classList.toggle('on'); K.$('i', c).innerHTML = c.classList.contains('on') ? C.ico('check') : ''; });
})();
