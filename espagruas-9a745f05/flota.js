/* Espagruas · gemelo de la flota: reparte una semana de servicios entre las grúas y los gruistas de la base de Alcalá.
   Modelo de demostración: 5 días × 2 medias jornadas por grúa. SIMFLOTA.simular(p) devuelve el tablero y los indicadores. */
(function(){
const DIAS = ['Lun 14', 'Mar 15', 'Mié 16', 'Jue 17', 'Vie 18'];
const MUN = ['Alcalá', 'Torrejón', 'Coslada', 'San Fernando', 'Guadalajara', 'Madrid', 'Meco', 'Azuqueca', 'Arganda', 'Toledo', 'Daganzo', 'Getafe', 'Camarma', 'Alcobendas'];
const TRAB = {auto: ['Montaje de estructura', 'Izado a cubierta', 'Montaje de grúa torre', 'Colocación de prefabricados', 'Descarga de maquinaria', 'Prelosas', 'Climatización', 'Torre de telecomunicaciones'], camion: ['Descarga de material', 'Traslado de maquinaria', 'Carga de palés', 'Colocación de contenedor'], transporte: ['Transporte especial con góndola'], mini: ['Montaje en patio interior']};
const BASE = {dem: 100, urg: 15, bajas: 0, taller: ['AP-120'], obra250: false};
function rng(s){ return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function pick(r, pares){ let x = r(), a = 0; for (const [v, w] of pares) { a += w; if (x <= a) return v; } return pares[pares.length - 1][0]; }
// Bolsa fija de servicios posibles; la demanda decide cuántos se piden
const POOL = (() => { const r = rng(2026), out = [];
  for (let i = 0; i < 110; i++) {
    const tipo = pick(r, [['auto', .6], ['camion', .3], ['transporte', .05], ['mini', .05]]);
    const req = tipo === 'auto' ? pick(r, [[30, .17], [40, .17], [60, .15], [70, .15], [100, .14], [120, .08], [160, .07], [220, .04], [250, .03]]) : tipo === 'camion' ? pick(r, [[8, .3], [12, .3], [18, .25], [25, .15]]) : tipo === 'mini' ? 3 : 40;
    let dur = pick(r, [[1, .55], [2, .36], [4, .06], [6, .03]])
    if (dur >= 4 && req < 70) dur = 2;
    out.push({n: i, tipo, req, dur, dia: Math.min(Math.floor(r() * 5), Math.floor((10 - dur) / 2)), mun: MUN[Math.floor(r() * MUN.length)], trabajo: TRAB[tipo][Math.floor(r() * TRAB[tipo].length)], u: r()});
  }
  return out; })();
function simular(p0){
  const p = {...BASE, ...p0}, F = window.FLOTA, OPS = window.OPERADORES;
  const N = Math.round(60 * p.dem / 100), servs = POOL.slice(0, N).map(s => ({...s, urgente: s.u < p.urg / 100}));
  const taller = new Set(p.taller || []);
  const tab = {}; F.forEach(g => tab[g.id] = Array(10).fill(null));
  // gruistas por tipo de carnet y media jornada
  const pool = {B: OPS.filter(o => o.carnet === 'B').length, A: OPS.filter(o => o.carnet === 'A').length, camion: OPS.filter(o => o.carnet === 'Camión grúa').length, transporte: OPS.filter(o => o.carnet === 'Transporte especial').length};
  let bajas = p.bajas || 0; const bB = Math.min(bajas, 1); pool.B -= bB; pool.A = Math.max(0, pool.A - (bajas - bB));
  const usoOp = Array.from({length: 10}, () => ({B: 0, A: 0, camion: 0, transporte: 0}));
  if (p.obra250) { for (let k = 0; k < 10; k++) { tab['AP-250'][k] = {obra: true, mun: 'Obra fija', trabajo: 'Obra grande toda la semana', req: 250}; usoOp[k].B++; } }
  const tipoDe = g => g.tipo === 'Autopropulsada' ? 'auto' : g.tipo === 'Camión grúa' ? 'camion' : g.tipo === 'Minigrúa' ? 'mini' : 'transporte';
  const opNecesario = g => tipoDe(g) === 'camion' ? 'camion' : tipoDe(g) === 'transporte' ? 'transporte' : g.cap > 130 ? 'B' : 'AoB';
  function hayOp(g, k){ const n = opNecesario(g), u = usoOp[k]; if (n === 'B') return u.B < pool.B; if (n === 'AoB') return u.A < pool.A || u.B < pool.B; if (n === 'mini') return true; return u[n] < pool[n]; }
  function tomaOp(g, k){ const n = opNecesario(g), u = usoOp[k]; if (n === 'B') u.B++; else if (n === 'AoB') { if (u.A < pool.A) u.A++; else u.B++; } else if (u[n] != null) u[n]++; }
  const res = {servs, propios: 0, sub: 0, perdidos: 0, sobre: 0, lista: []};
  const orden = [...servs].sort((a, b) => (a.urgente - b.urgente) || (b.dur - a.dur) || (b.req - a.req) || (a.n - b.n));
  for (const s of orden) {
    const cand = F.filter(g => tipoDe(g) === s.tipo && g.cap >= s.req && !taller.has(g.id)).sort((a, b) => a.cap - b.cap);
    let hecho = null, sinOp = false;
    const inicios = s.dur === 1 ? [s.dia * 2, s.dia * 2 + 1] : [s.dia * 2];
    for (const g of cand.slice(0, s.urgente ? 5 : 4)) {
      for (const k0 of inicios) { const ks = Array.from({length: s.dur}, (_, i) => k0 + i); if (ks[ks.length - 1] > 9) continue;
        if (ks.every(k => !tab[g.id][k]) && !ks.every(k => hayOp(g, k))) sinOp = true;
        if (ks.every(k => !tab[g.id][k] && hayOp(g, k))) { ks.forEach((k, i) => { tab[g.id][k] = {...s, ini: i === 0, len: s.dur}; tomaOp(g, k); }); hecho = g; break; } }
      if (hecho) break;
    }
    if (hecho) { res.propios++; if (hecho.cap > s.req) res.sobre++; s.g = hecho.id; }
    else if (s.urgente) { res.perdidos++; res.lista.push({...s, que: 'No atendido', motivo: sinOp ? 'sin gruista' : 'sin grúa'}); }
    else { res.sub++; res.lista.push({...s, que: 'Subcontratado', motivo: sinOp ? 'sin gruista' : 'sin grúa'}); }
  }
  const act = F.filter(g => !taller.has(g.id));
  res.uso = Object.fromEntries(F.map(g => [g.id, taller.has(g.id) ? null : tab[g.id].filter(Boolean).length / 10 * 100]));
  res.ocup = act.reduce((a, g) => a + tab[g.id].filter(Boolean).length, 0) / (act.length * 10) * 100;
  res.porDia = DIAS.map((_, d) => ({pedido: servs.filter(s => s.dia === d).length, atendido: servs.filter(s => s.dia === d && s.g).length}));
  const autos = act.filter(g => g.tipo === 'Autopropulsada');
  res.ocupAuto = autos.reduce((a, g) => a + tab[g.id].filter(Boolean).length, 0) / (autos.length * 10) * 100;
  res.pctPropios = res.propios / servs.length * 100;
  res.cuello = Object.entries(res.uso).filter(([, v]) => v != null).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k);
  const tot = pool.A + pool.B + pool.camion + pool.transporte; res.opUso = usoOp.reduce((a, u) => a + u.A + u.B + u.camion + u.transporte, 0) / (tot * 10) * 100; res.sinGruista = res.lista.filter(s => s.motivo === 'sin gruista').length; res.pool = pool;
  res.opB = Math.max(...usoOp.map(u => u.B)) / Math.max(1, pool.B) * 100;
  Object.assign(res, {tab, p, taller, N});
  return res;
}
window.SIMFLOTA = {DIAS, BASE, simular, POOL};
})();
