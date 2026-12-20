/* kit-conecta.js · «Vuestros datos, en Claude o ChatGPT»: demo guiada de lo que hace una persona de la empresa cuando
   conectamos de forma segura su programa de gestión, su CRM o sus apps a Claude o a ChatGPT.
   Lenguaje de usuario, sin nombres técnicos. Con ?captura=1 se reproduce sola la primera tarea.

   K.conecta('#el', {
     sistemas: [{n: 'Programa de gestión', s: 'ventas, stock y lotes'}, …],          // lo que se conecta
     usuario: 'Laura',                                                                  // quien pregunta
     tareas: [{p: 'pregunta', corto: 'texto del botón', pasos: [{s: 'Programa de gestión', t: 'Busco el lote…'}],
               r: 'respuesta (\n = párrafo)', tabla: {cols: [...], filas: [[...]]},
               accion: {t: 'Preparar los correos', pide: '¿Los preparo?', hecho: 'Listo: …'}, antes: 'media mañana', ahora: '1 minuto'}]
   }) */
(function(){
const K = window.K;
const CSS = `
.cx{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:22px;align-items:start}
@media(max-width:960px){.cx{grid-template-columns:1fr}}
.cx-chat{background:#fff;border-radius:26px;box-shadow:0 0 0 1px rgba(27,24,22,.06),0 24px 50px -30px rgba(27,24,22,.35);overflow:hidden;display:flex;flex-direction:column;min-height:620px}
.cx-top{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid #f0ebe5}
.cx-ia{display:inline-flex;background:#f4f0ea;border-radius:999px;padding:4px;gap:2px}
.cx-ia button{border:0;background:none;font:inherit;font-size:14px;padding:7px 14px;border-radius:999px;cursor:pointer;color:#5f5a54;display:flex;align-items:center;gap:7px}
.cx-ia button i{width:9px;height:9px;border-radius:50%}
.cx-ia button.on{background:#fff;color:#1b1816;box-shadow:0 1px 3px rgba(0,0,0,.1)}
.cx-con{margin-left:auto;display:flex;align-items:center;gap:8px;font-size:13px;color:#5f5a54}
.cx-con b{font-weight:500;color:#1b1816}.cx-con span{width:8px;height:8px;border-radius:50%;background:#3aa76d}
.cx-log{flex:1;padding:22px 24px;display:flex;flex-direction:column;gap:14px;overflow:auto;max-height:560px}
.cx-u{align-self:flex-end;background:#f4f0ea;border-radius:20px 20px 6px 20px;padding:12px 16px;max-width:80%;font-size:15.5px}
.cx-a{max-width:94%;font-size:15.5px;line-height:1.55}
.cx-a p{margin:0 0 10px}
.cx-paso{display:flex;align-items:center;gap:10px;font-size:13.5px;color:#5f5a54;background:#faf8f5;border-radius:12px;padding:8px 12px;margin-bottom:6px;width:fit-content}
.cx-paso .lg{font-size:11px;font-weight:600;background:var(--m);color:var(--mon);border-radius:6px;padding:2px 7px}
.cx-paso .ok{color:#3aa76d;font-weight:700}
.cx-tb{width:100%;border-collapse:collapse;font-size:13.5px;margin:6px 0 10px;background:#faf8f5;border-radius:14px;overflow:hidden}
.cx-tb th{text-align:left;font-weight:500;color:#7a736c;font-size:12px;padding:9px 12px}
.cx-tb td{padding:8px 12px;border-top:1px solid #efe9e2}
.cx-pide{background:#fff7e0;border-radius:16px;padding:14px 16px;font-size:14.5px;margin-top:6px}
.cx-pide .row{gap:8px;margin-top:10px}
.cx-sug{padding:14px 18px;border-top:1px solid #f0ebe5;display:flex;flex-wrap:wrap;gap:8px}
.cx-sug button{border:0;font:inherit;font-size:13.5px;background:#f4f0ea;border-radius:999px;padding:9px 14px;cursor:pointer;color:#1b1816;text-align:left}
.cx-sug button:hover{background:var(--ms)}
.cx-in{margin:0 18px 18px;border-radius:999px;background:#f4f0ea;padding:12px 18px;color:#9a938b;font-size:14.5px}
.cx-side{display:flex;flex-direction:column;gap:16px}
.cx-flujo{display:grid;grid-template-columns:1fr 26px 1fr 26px 1fr;align-items:center;gap:4px;text-align:center;font-size:13px}
.cx-flujo>div{background:#faf8f5;border-radius:16px;padding:12px 8px;min-height:86px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.cx-flujo>div.mid{background:var(--osc);color:#fff}
.cx-flujo b{font-weight:500;font-size:14px}.cx-flujo small{color:#7a736c;font-size:12px}.cx-flujo .mid small{color:rgba(255,255,255,.65)}
.cx-flujo>span{color:#a39b92;font-size:18px}
.cx-t{display:grid;grid-template-columns:1fr auto;gap:4px 14px;padding:11px 0;border-bottom:1px solid #f0ebe5;font-size:14.5px;cursor:pointer}
.cx-t:last-child{border:0}.cx-t small{color:#7a736c;font-size:12.5px}.cx-t .tm{text-align:right;font-size:13px;white-space:nowrap}.cx-t .tm s{color:#a39b92}.cx-t .tm b{display:block;font-weight:600;color:#2e7d4f}
.cx-seg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cx-seg div{background:#faf8f5;border-radius:16px;padding:13px 14px;font-size:13.5px;line-height:1.4}
.cx-seg b{display:block;font-weight:500;font-size:14.5px;margin-bottom:3px}
`;
K.conecta = function(el, cfg){
  if (!document.getElementById('cx-css')) { const s = document.createElement('style'); s.id = 'cx-css'; s.textContent = CSS; document.head.appendChild(s); }
  el = typeof el === 'string' ? K.$(el) : el; const E = window.EMPRESA || {}, IA = {claude: ['Claude', '#d97757'], chatgpt: ['ChatGPT', '#1b1816']};
  let ia = 'claude', ocupado = false;
  el.innerHTML = `<div class="cx"><div class="cx-chat">
    <div class="cx-top"><div class="cx-ia"><button data-ia="claude" class="on"><i style="background:${IA.claude[1]}"></i>Claude</button><button data-ia="chatgpt"><i style="background:${IA.chatgpt[1]}"></i>ChatGPT</button></div>
      <div class="cx-con"><span></span>Conectado a <b>${K.esc(E.nombre || '')}</b></div></div>
    <div class="cx-log"><div class="cx-a mut" data-ini>Elige una tarea de abajo. Es lo que haría ${K.esc(cfg.usuario || 'cualquier persona del equipo')} desde su ordenador, con sus permisos de siempre.</div></div>
    <div class="cx-sug">${cfg.tareas.map((t, i) => `<button data-t="${i}">${K.esc(t.corto || t.p)}</button>`).join('')}</div>
    <div class="cx-in">Pregunta lo que necesites…</div></div>
  <div class="cx-side">
    <div class="card"><h4>Cómo se conecta.</h4><p class="small mut" style="margin:4px 0 14px">No cambiáis de programa. Ponemos un conector seguro en medio.</p>
      <div class="cx-flujo"><div><b>Vuestros datos</b><small>${cfg.sistemas.map(s => K.esc(s.n)).join(' · ')}</small></div><span>→</span><div class="mid"><b>Conector</b><small>en vuestro Microsoft 365</small></div><span>→</span><div><b>Claude o ChatGPT</b><small>el que ya uséis</small></div></div></div>
    <div class="card"><h4>Lo que antes llevaba horas.</h4><div style="margin-top:6px">${cfg.tareas.map((t, i) => `<div class="cx-t" data-t="${i}"><div>${K.esc(t.corto || t.p)}</div><div class="tm"><s>${K.esc(t.antes || '')}</s><b>${K.esc(t.ahora || '')}</b></div></div>`).join('')}</div></div>
    <div class="card"><h4>Seguro.</h4><div class="cx-seg" style="margin-top:12px">
      <div><b>Ve lo que tú ves</b>Cada persona entra con su usuario y solo ve sus datos.</div>
      <div><b>Pregunta antes de actuar</b>No envía ni cambia nada sin tu «sí».</div>
      <div><b>Todo queda apuntado</b>Quién preguntó qué y cuándo.</div>
      <div><b>Vuestros datos son vuestros</b>No se usan para entrenar la IA y se desconecta con un clic.</div></div></div>
  </div></div>`;
  const log = K.$('.cx-log', el), sleep = ms => new Promise(r => setTimeout(r, /[?&]captura=1/.test(location.search) ? 0 : ms));
  const add = h => { const d = document.createElement('div'); d.innerHTML = h; const n = d.firstElementChild; log.appendChild(n); log.scrollTop = log.scrollHeight; return n; };
  async function correr(i){
    if (ocupado) return; ocupado = true; const t = cfg.tareas[i]; const ini = K.$('[data-ini]', log); if (ini) ini.remove();
    add(`<div class="cx-u">${K.esc(t.p)}</div>`); const a = add('<div class="cx-a"></div>');
    for (const p of t.pasos) { const s = document.createElement('div'); s.className = 'cx-paso'; s.innerHTML = `<span class="lg">${K.esc(p.s)}</span>${K.esc(p.t)} <span class="ok" hidden>✓</span>`; a.appendChild(s); await sleep(650); K.$('.ok', s).hidden = false; }
    await sleep(300);
    a.insertAdjacentHTML('beforeend', t.r.split('\n').filter(Boolean).map(x => `<p>${x}</p>`).join(''));
    if (t.tabla) a.insertAdjacentHTML('beforeend', `<table class="cx-tb"><thead><tr>${t.tabla.cols.map(c => `<th>${K.esc(c)}</th>`).join('')}</tr></thead><tbody>${t.tabla.filas.map(f => `<tr>${f.map(c => `<td>${K.esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
    if (t.accion) { const pd = document.createElement('div'); pd.className = 'cx-pide'; pd.innerHTML = `${K.esc(t.accion.pide)}<div class="row"><button class="btn sm">${K.esc(t.accion.t)}</button><button class="btn g sm">Ahora no</button></div>`; a.appendChild(pd);
      const [si, no] = K.$$('button', pd); si.onclick = () => { pd.innerHTML = '✓ ' + K.esc(t.accion.hecho); }; no.onclick = () => { pd.innerHTML = 'Vale, no hago nada.'; }; }
    log.scrollTop = log.scrollHeight; ocupado = false;
  }
  K.$$('[data-t]', el).forEach(b => b.onclick = () => correr(+b.dataset.t));
  K.$$('[data-ia]', el).forEach(b => b.onclick = () => { ia = b.dataset.ia; K.$$('[data-ia]', el).forEach(x => x.classList.toggle('on', x === b)); });
  if (/[?&]captura=1/.test(location.search)) correr(0);
};
})();
