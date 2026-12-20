/* Espagruas · motor de la demostración de izado (tablas de carga orientativas) y grúa autopropulsada en 3D.
   IZADO.plan(encargo, opciones) elige la grúa de FLOTA, la pluma y el contrapeso y comprueba la tabla con margen.
   GRUA3D.build(v, THREE, opciones) monta una grúa autopropulsada en una escena de kit/k3d.js.
   Todo es de demostración: el plan de izado real lo calcula y firma el departamento técnico con las tablas del fabricante. */
(function(){
const PIV = 1.8, H0 = 3.2;           // pivote de la pluma: 1,8 m por detrás del eje de giro y a 3,2 m del suelo
const VERDE = 75, AMBAR = 90;        // criterio de la demo: hasta el 75 % verde, hasta el 90 % lo decide el técnico, más es rojo

const r1 = v => Math.round(v * 10) / 10;
const autop = () => (window.FLOTA || []).filter(g => g.M);

/* Capacidad de la tabla (t) para un radio, una pluma y una fracción de contrapeso */
function capacidad(g, R, L, cwFrac = 1){
  if (!g || !g.M) return 0;
  const fL = 1 - .5 * (L - g.Lmin) / (g.Lmax - g.Lmin), fc = .45 + .55 * cwFrac;
  const mom = g.M * fc / (R + 2) * fL, est = g.cap * Math.pow(g.Lmin / L, 1.3);
  return Math.max(0, Math.min(g.cap, est, mom));
}
/* Pluma mínima para llegar al radio con el gancho a la altura pedida y librando el borde del edificio */
function pluma(g, R, alturaPunta, dEdif, hEdif){
  let tip = alturaPunta;
  if (dEdif > 0 && hEdif > 0 && dEdif < R) tip = Math.max(tip, H0 + (hEdif + 1.5 - H0) * (R + PIV) / (dEdif + PIV));
  let L = Math.sqrt(Math.pow(R + PIV, 2) + Math.pow(Math.max(0, tip - H0), 2));
  L = Math.max(g.Lmin, Math.ceil(L * 2) / 2);
  if (L > g.Lmax) return null;
  if ((R + PIV) / L < .17) return null;   // más de 80° de pluma: no se trabaja así
  return L;
}
const angulo = (R, L) => Math.acos(Math.min(1, (R + PIV) / L)) * 180 / Math.PI;
const nivel = p => p <= VERDE ? 'verde' : p <= AMBAR ? 'ambar' : 'rojo';

/* Medidas por defecto de cada tipo de carga: largo, ancho, alto (m) */
const TIPOS = {
  clima: {n: 'Equipo de climatización', dim: [4.2, 2.2, 2.3]},
  viga: {n: 'Viga metálica', dim: [12, .45, .7]},
  deposito: {n: 'Depósito', dim: [6, 2.6, 2.6]},
  trafo: {n: 'Transformador', dim: [4, 2.6, 3.2]},
  modulo: {n: 'Módulo prefabricado', dim: [6, 2.4, 2.8]},
  maquina: {n: 'Máquina industrial', dim: [4.5, 2.2, 2.4]},
  generica: {n: 'Carga', dim: [3, 2, 2]}
};

/* Convierte la frase del cliente en un encargo. Es lo que hace Claude cuando está conectado; aquí, con reglas sencillas. */
function leer(texto){
  const t = ' ' + String(texto || '').toLowerCase().replace(/(\d),(\d)/g, '$1.$2') + ' ';
  const e = {texto: String(texto || '').trim()};
  e.tipo = /climatiz|enfriador|bomba de calor|aire acondicionado|\bclima/.test(t) ? 'clima' : /viga|cercha|perfil/.test(t) ? 'viga' : /dep[óo]sito|silo|tanque/.test(t) ? 'deposito' : /transformador|trafo/.test(t) ? 'trafo' : /m[óo]dulo|caseta|prefabricad/.test(t) ? 'modulo' : /m[áa]quina|inyectora|prensa|torno/.test(t) ? 'maquina' : 'generica';
  const kg = t.match(/(\d+(?:\.\d+)?)\s*(?:kg|kilos)/), tn = t.match(/(\d+(?:\.\d+)?)\s*(?:t|tn|toneladas?)\b/);
  e.carga = tn ? +tn[1] : kg ? +kg[1] / 1000 : null;
  const ms = [...t.matchAll(/(\d+(?:\.\d+)?)\s*(?:m|metros)\b(?=(.{0,32}))/g)].map(m => ({v: +m[1], des: m[2], antes: t.slice(Math.max(0, m.index - 26), m.index)}));
  ms.forEach(m => {
    if (/radio/.test(m.antes)) e.R = m.v;
    else if (/^\s*((del|de la|desde el|desde la)\s+(edificio|fachada|borde|nave|muro|pared)|de distancia|separad)/.test(m.des) || /se puede poner|puede ponerse|puede colocarse|a una distancia|se coloca/.test(m.antes)) e.dEdif = m.v;
    else if (e.hDest == null) e.hDest = m.v;
  });
  if (/cubierta|azotea|tejado|terraza/.test(t)) { e.hEdif = e.hDest; }
  else if (e.dEdif != null && e.hDest != null) e.hEdif = e.hDest;
  else e.hEdif = 0;
  const d = TIPOS[e.tipo].dim; e.largo = d[0]; e.ancho = d[1]; e.alto = d[2];
  e.entrada = e.tipo === 'viga' ? 3 : 4;
  return e;
}
const completo = e => e && e.carga > 0 && e.hDest != null && (e.R > 0 || e.dEdif > 0);

/* El plan: elige grúa, pluma y contrapeso, y compara toda la flota */
function plan(e, o = {}){
  const R = o.R || e.R || (e.dEdif || 0) + (e.entrada || 4);
  const hPaso = Math.max(e.hDest || 0, e.hEdif || 0) + 1.5;          // la carga pasa 1,5 m por encima del borde
  const tip = hPaso + (e.alto || 2) + 3.5 + 1.5;                     // eslingas y gancho 3,5 m, cable mínimo 1,5 m
  const acc = Math.max(.15, e.carga * .04);                          // eslingas, grilletes y balancín
  const filas = autop().map(g => {
    const L = o.forzar === g.id && o.L ? o.L : pluma(g, R, tip, e.dEdif, e.hEdif);
    if (!L) return {g, ok: false, motivo: 'No llega con su pluma'};
    const total = e.carga + acc + g.gancho;
    let cwSel = g.cwOp[g.cwOp.length - 1], cap = capacidad(g, R, L, 1);
    if (!(o.forzar === g.id && o.cw != null)) { for (const c of g.cwOp) { const k = capacidad(g, R, L, c / g.cw); if (total / k * 100 <= VERDE) { cwSel = c; cap = k; break; } } }
    else { cwSel = o.cw; cap = capacidad(g, R, L, o.cw / g.cw); }
    const pct = total / cap * 100;
    return {g, ok: true, L, cw: cwSel, cap, total, pct, nivel: nivel(pct), ang: angulo(R, L)};
  });
  let el = o.forzar ? filas.find(f => f.g.id === o.forzar) : filas.find(f => f.ok && f.pct <= VERDE && f.g.estado !== 'Taller');
  if (!el) el = filas.filter(f => f.ok).sort((a, b) => a.pct - b.pct)[0];
  const res = {e, R, tip, hPaso, acc, filas, el};
  if (el && el.ok) {
    const G = el.g.G - el.g.cw + el.cw, Q = el.total;
    const reac = (G + Q) / 4 + Q * R / (2 * el.g.b);                // apoyo más cargado (aproximación de demostración)
    let lado = Math.max(1, Math.ceil(Math.sqrt(reac * 1000 / 2) / 100 * 5) / 5);
    res.apoyo = {reac, lado, presion: reac * 1000 / Math.pow(lado * 100, 2)};
    res.viento = r1(e.largo * e.alto);
  }
  return res;
}

window.IZADO = {PIV, H0, VERDE, AMBAR, capacidad, pluma, angulo, nivel, leer, completo, plan, TIPOS,
  ENCARGOS: [
    {t: 'Climatización a cubierta', q: 'Subir un equipo de climatización de 3,2 t a una cubierta a 18 m; la grúa puede ponerse a 12 m del edificio.'},
    {t: 'Viga de estructura', q: 'Colocar una viga metálica de 7,5 t a 14 m de altura con un radio de 20 m.'},
    {t: 'Módulo a una azotea alta', q: 'Subir un módulo prefabricado de 9 t a una azotea de 32 m; la grúa se puede poner a 22 m del edificio.'},
    {t: 'Transformador', q: 'Colocar un transformador de 28 t en una bancada de 1,5 m de altura con un radio de 16 m.'}
  ]};

/* ---------- Grúa autopropulsada en 3D ---------- */
window.GRUA3D = {build(v, THREE, o = {}){
  const rojo = v.mat(o.color || '#ca1f26', {rugo: .38, metal: .2}), blanco = v.mat('#f2f0ee', {rugo: .45}), gris = v.mat('#3b3d44', {rugo: .55, metal: .3}), acero = v.mat('#b8bcc2', {rugo: .3, metal: .75}), negro = v.mat('#1d1e22', {rugo: .8}), vidrio = v.mat('#9fb7c6', {rugo: .08, metal: .3, opacidad: .7}), amar = v.mat('#e8b21c', {rugo: .5});
  const root = v.grupo(o.pos || [0, 0, 0]); if (o.rotY) root.rotation.y = o.rotY;
  const clk = o.click || (() => {});
  const ejes = o.ejes || 4, Lc = 13.2, cx = 2.5;     // chasis de 13,2 m; eje de giro 2,5 m por detrás del centro
  const carro = v.grupo([0, 0, 0], root);
  v.caja(Lc, .9, 2.55, gris, [cx, 1.05, 0], {en: carro, click: () => clk('chasis')});
  v.caja(Lc - 1.6, .55, 2.75, rojo, [cx - .3, 1.72, 0], {en: carro, radio: .06, click: () => clk('chasis')});
  v.caja(Lc - 1.4, .08, 2.8, blanco, [cx - .3, 1.42, 0], {en: carro});
  // cabina de conducción delante
  const cab = v.grupo([cx + Lc / 2 - .9, 0, -.15], carro);
  v.caja(1.7, 1.55, 2.4, blanco, [0, 2.55, 0], {en: cab, radio: .1, click: () => clk('chasis')});
  v.caja(.06, .8, 2.1, vidrio, [.86, 2.7, 0], {en: cab}); v.caja(1.2, .7, .05, vidrio, [.05, 2.75, 1.21], {en: cab});
  v.caja(1.75, .35, 2.45, rojo, [0, 1.75, 0], {en: cab});
  // ruedas
  const xs = Array.from({length: ejes}, (_, i) => cx - Lc / 2 + 1.5 + i * (Lc - 3.2) / Math.max(1, ejes - 1));
  xs.forEach(x => [-1.1, 1.1].forEach(z => { v.cil(.62, .62, .55, negro, [x, .62, z], {en: carro, rot: [Math.PI / 2, 0, 0], seg: 28}); v.cil(.32, .32, .57, acero, [x, .62, z], {en: carro, rot: [Math.PI / 2, 0, 0], seg: 20}); }));
  // estabilizadores
  const estab = [];
  [cx - Lc / 2 + .7, cx + Lc / 2 - 2.3].forEach(x => [-1, 1].forEach(s => {
    const g = v.grupo([x, 1.15, 0], carro);
    v.caja(.42, .36, 2.8, amar, [0, 0, s * 1.3], {en: g, click: () => clk('estab')});
    const pie = v.grupo([0, 0, s * 2.7], g); v.cil(.16, .16, 1.0, acero, [0, -.55, 0], {en: pie}); v.caja(.5, .3, .5, gris, [0, 0, 0], {en: pie});
    const chapon = v.caja(1.4, .08, 1.4, v.mat('#8a6b45', {rugo: .9}), [0, -1.11, 0], {en: pie, click: () => clk('estab')});
    estab.push({g, s, pie, chapon});
  }));
  // superestructura
  const sup = v.grupo([0, 1.95, 0], root);
  v.cil(1.25, 1.25, .35, gris, [0, .17, 0], {en: sup, seg: 40});
  v.caja(5.4, .9, 2.4, rojo, [-.6, .75, 0], {en: sup, radio: .08, click: () => clk('sup')});
  const cabG = v.grupo([1.25, 0, 1.55], sup);
  v.caja(1.9, 1.6, 1.0, blanco, [0, 1.25, 0], {en: cabG, radio: .12, click: () => clk('cabina')}); v.caja(.05, 1.1, .8, vidrio, [.96, 1.35, 0], {en: cabG}); v.caja(1.5, .9, .05, vidrio, [0, 1.4, .51], {en: cabG});
  // contrapeso por placas
  const placas = []; for (let i = 0; i < 5; i++) placas.push(v.caja(1.1, .42, 2.6, i % 2 ? gris : rojo, [-3.0, 1.0 + i * .44, 0], {en: sup, radio: .04, click: () => clk('contrapeso')}));
  // pluma telescópica
  const piv = v.grupo([-PIV, H0 - 1.95, 0], sup);
  v.caja(.9, .9, .9, gris, [0, 0, 0], {en: piv});
  const pl = v.grupo([0, 0, 0], piv), secs = [];
  for (let i = 0; i < 5; i++) { const h = 1.05 - i * .14, w = .82 - i * .1; secs.push(v.caja(10.4, h, w, i ? blanco : rojo, [5.2, 0, 0], {en: pl, radio: .05, click: () => clk('pluma')})); }
  const cabeza = v.grupo([0, 0, 0], pl); v.caja(.8, .8, .62, rojo, [0, 0, 0], {en: cabeza, click: () => clk('pluma')}); v.cil(.32, .32, .5, acero, [.25, -.2, 0], {en: cabeza, rot: [Math.PI / 2, 0, 0]});
  // cilindro de elevación
  const cil = v.cil(.2, .2, 1, acero, [0, 0, 0], {en: sup}), cil2 = v.cil(.27, .27, 1, gris, [0, 0, 0], {en: sup});
  // cable y gancho (en coordenadas de la escena)
  const cable = v.cil(.035, .035, 1, negro, [0, 0, 0], {sombra: false});
  const gancho = v.grupo([0, 0, 0]); v.caja(.7, .9, .5, rojo, [0, .45, 0], {en: gancho, radio: .05, click: () => clk('gancho')}); v.toro(.22, .06, acero, [0, -.2, 0], {en: gancho, arco: Math.PI * 1.6});
  const Y = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  function barra(m, a, b, sup2){ tmp.copy(b).sub(a); const l = tmp.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(Y, tmp.normalize()); }
  const st = {L: 11, ang: 12, giro: 0, estab: 1, cw: 1, gancho: null};
  function update(){
    const e = st.estab;
    estab.forEach(x => { x.g.children[0].position.z = x.s * (1.3 + e * 1.4); x.pie.position.z = x.s * (2.7 + e * ((o.b || 7.4) / 2 - 2.7 + .2)); x.pie.position.x = 0; x.pie.children[0].scale.y = 1; x.pie.children[0].position.y = -.55 * e - .05; x.chapon.position.y = -1.11 * e - .02; x.chapon.visible = e > .6; });
    carro.position.y = Math.max(0, e - .7) / .3 * .12; sup.position.y = 1.95 + carro.position.y;
    sup.rotation.y = st.giro;
    placas.forEach((p, i) => p.visible = i < Math.round(st.cw * 5));
    pl.rotation.z = st.ang * Math.PI / 180;
    const ext = Math.max(0, st.L - 10.4); secs.forEach((s, i) => s.position.x = 5.2 + ext * i / 4);
    cabeza.position.x = st.L + .1;
    // cilindro: de la superestructura a 4,2 m de pluma
    const a = new THREE.Vector3(1.2, .55, 0), b = new THREE.Vector3(-PIV + 4.2 * Math.cos(pl.rotation.z), H0 - 1.95 + 4.2 * Math.sin(pl.rotation.z) - .45, 0);
    const mid = a.clone().lerp(b, .55); barra(cil2, a, mid); barra(cil, mid.clone().lerp(a, .1), b);
    root.updateMatrixWorld(true);
    const tip = punta();
    const gy = st.gancho == null ? Math.max(.5, tip.y - 6) : st.gancho;
    gancho.position.set(tip.x, gy, tip.z);
    barra(cable, tmp2.set(tip.x, tip.y - .35, tip.z).clone(), new THREE.Vector3(tip.x, gy + .9, tip.z));
  }
  function punta(){ return cabeza.localToWorld(new THREE.Vector3(.25, -.45, 0)); }
  update();
  return {root, sup, pluma: pl, gancho, st, punta, update, set(p){ Object.assign(st, p); update(); }, ejes: xs};
}};
})();
