/* Maestrans · datos de la propuesta y de las demos. Todo lo que no lleva fuente es de demostración. */
window.EMPRESA = {
  slug: 'maestrans',
  nombre: 'Maestrans',
  razon: 'Operador de Transportes Maestrans, S.L.U.',
  logo: 'marca/logo.png',
  logoBlanco: 'marca/logo-blanco.png',
  fecha: 'diciembre de 2026',
  marca: {primario: '#263869', acento: '#fdd947', oscuro: '#16224a', panel: '#eef1f7', fuente: 'Roboto', radio: 'medio',
    fuentes: 'Azul marino #263869 (cabecera, pie y títulos) y amarillo #fdd947 (enlaces y menú) de las variables CSS del tema de maestrans.com; Roboto es la tipografía de su web; logo blanco de wp-content/uploads/2019/11/logo-contacto.png, recoloreado en azul para fondos claros'},
  paginas: [
    {id: 'propuesta', t: 'Propuesta', href: 'index.html'},
    {id: 'panel', t: 'Power BI', href: 'panel.html'},
    {id: 'app', t: 'App del conductor', href: 'app.html'},
    {id: 'conecta', t: 'Claude y ChatGPT', href: 'conecta.html'},
    {id: '3d', t: 'Frigorífico en 3D', href: 'modelo3d.html'},
    {id: 'sim', t: 'Gemelo de flota y almacén', href: 'gemelo.html'}
  ]
};

/* Clientes de demostración (nunca nombres reales) */
window.CLIENTES = [
  {c: 'Laboratorio farmacéutico Henares (demo)', tipo: 'Laboratorios y farmacia'},
  {c: 'Distribuidor farmacéutico Centro (demo)', tipo: 'Laboratorios y farmacia'},
  {c: 'Cadena de supermercados Sur (demo)', tipo: 'Alimentación y gran consumo'},
  {c: 'Fabricante de lácteos Norte (demo)', tipo: 'Alimentación y gran consumo'},
  {c: 'Fabricante de pinturas Levante (demo)', tipo: 'Industria química'},
  {c: 'Tienda online de moda (demo)', tipo: 'Comercio electrónico'},
  {c: 'Marca textil Madrid (demo)', tipo: 'Textil y moda'},
  {c: 'Transitario aéreo Barajas (demo)', tipo: 'Carga aérea y transitarios'},
  {c: 'Distribuidor de electrónica (demo)', tipo: 'Comercio electrónico'},
  {c: 'Química del Henares (demo)', tipo: 'Industria química'}
];

/* Una parte de la flota (los 200 vehículos están en el programa de flota). Matrículas inventadas. */
window.FLOTA = [
  {mat: '2817 LZK', tipo: 'Frigorífico tráiler', clase: 'ATP FRC', gdp: true, multi: true, cond: 'Raúl Ortega', estado: 'En ruta', pos: 'A-2, km 98 (Guadalajara)', consigna: '2 a 8 °C', t: 5.1, itv: '2027-03-12', atp: '2026-12-28', adr: null, tac: '2027-06-02', km: 412300},
  {mat: '5530 KXR', tipo: 'Frigorífico tráiler', clase: 'ATP FRC', gdp: true, multi: false, cond: 'Sonia Prieto', estado: 'En ruta', pos: 'A-4, km 312 (Bailén)', consigna: '2 a 8 °C', t: 4.6, itv: '2027-01-20', atp: '2029-05-10', adr: null, tac: '2027-02-15', km: 388900},
  {mat: '7741 MBS', tipo: 'Frigorífico rígido', clase: 'ATP FRC', gdp: true, multi: true, cond: 'Iván Cano', estado: 'Cargando', pos: 'Meco · muelle 4', consigna: '15 a 25 °C', t: 18.2, itv: '2027-08-03', atp: '2030-02-01', adr: null, tac: '2027-09-11', km: 161200},
  {mat: '1196 LTP', tipo: 'Frigorífico tráiler', clase: 'ATP FRC', gdp: false, multi: true, cond: 'Marta Gil', estado: 'En ruta', pos: 'A-3, km 205 (Motilla)', consigna: '−18 °C', t: -19.4, itv: '2026-12-22', atp: '2028-11-30', adr: null, tac: '2027-04-18', km: 455100},
  {mat: '3308 MDF', tipo: 'Frigorífico tráiler', clase: 'ATP FRC', gdp: false, multi: false, cond: 'Óscar Lozano', estado: 'En ruta', pos: 'AP-68 (Logroño)', consigna: '0 a 4 °C', t: 2.8, itv: '2027-05-14', atp: '2029-07-07', adr: null, tac: '2027-01-09', km: 298700},
  {mat: '8820 MGH', tipo: 'Isotermo furgón', clase: 'ATP IN', gdp: false, multi: false, cond: 'David Ruiz', estado: 'Reparto', pos: 'Madrid · Vallecas', consigna: '—', t: null, itv: '2027-02-02', atp: '2031-03-01', adr: null, tac: '2027-07-20', km: 96400},
  {mat: '4412 LRW', tipo: 'Lona tauliner', clase: '—', gdp: false, multi: false, cond: 'Javier Molina', estado: 'En ruta', pos: 'AP-2 (Lleida)', consigna: '—', t: null, itv: '2027-06-30', atp: null, adr: null, tac: '2027-03-03', km: 520300},
  {mat: '6075 MJC', tipo: 'City Trailer 27 palés', clase: 'ATP IN', gdp: false, multi: false, cond: 'Laura Vidal', estado: 'Reparto', pos: 'Madrid · Coslada', consigna: '—', t: null, itv: '2027-10-09', atp: '2031-01-15', adr: null, tac: '2027-10-09', km: 74100},
  {mat: '9154 LNB', tipo: 'Cisterna y carga ADR', clase: 'ADR', gdp: false, multi: false, cond: 'Andrés Navas', estado: 'En ruta', pos: 'A-31 (Albacete)', consigna: '—', t: null, itv: '2027-04-11', atp: null, adr: '2026-12-19', tac: '2027-05-30', km: 341800},
  {mat: '2290 MCL', tipo: 'Carga aérea rodillos', clase: '—', gdp: false, multi: false, cond: 'Pablo Serrano', estado: 'Taller', pos: 'Meco · taller', consigna: '—', t: null, itv: '2026-12-17', atp: null, adr: null, tac: '2027-08-22', km: 287600},
  {mat: '0583 MKP', tipo: 'Doble piso Bi-T', clase: 'ATP FRC', gdp: true, multi: true, cond: 'Elena Rubio', estado: 'En base', pos: 'Meco · parking', consigna: '2 a 8 °C', t: 6.0, itv: '2027-07-01', atp: '2030-06-20', adr: null, tac: '2027-06-01', km: 133500},
  {mat: '7362 LWS', tipo: 'Prenda colgada', clase: '—', gdp: false, multi: false, cond: 'Carlos Peña', estado: 'En ruta', pos: 'A-6 (Tordesillas)', consigna: '—', t: null, itv: '2027-01-05', atp: null, adr: null, tac: '2026-12-30', km: 402100}
];

/* Conductores de demostración */
window.CONDUCTORES = [
  {n: 'Raúl Ortega', adr: null, cap: '2028-04-10', horas: 41, mat: '2817 LZK'}, {n: 'Sonia Prieto', adr: '2028-09-01', cap: '2027-11-20', horas: 47, mat: '5530 KXR'},
  {n: 'Iván Cano', adr: null, cap: '2029-01-15', horas: 28, mat: '7741 MBS'}, {n: 'Marta Gil', adr: '2027-03-22', cap: '2027-06-30', horas: 52, mat: '1196 LTP'},
  {n: 'Óscar Lozano', adr: null, cap: '2026-12-31', horas: 39, mat: '3308 MDF'}, {n: 'David Ruiz', adr: null, cap: '2028-02-11', horas: 35, mat: '8820 MGH'},
  {n: 'Javier Molina', adr: '2029-05-05', cap: '2028-07-07', horas: 49, mat: '4412 LRW'}, {n: 'Laura Vidal', adr: null, cap: '2029-09-09', horas: 31, mat: '6075 MJC'},
  {n: 'Andrés Navas', adr: '2027-01-08', cap: '2027-12-01', horas: 44, mat: '9154 LNB'}, {n: 'Elena Rubio', adr: '2028-12-12', cap: '2028-10-03', horas: 22, mat: '0583 MKP'}
];

/* Envíos de hoy, lunes 14 de diciembre de 2026 (demostración) */
window.ENVIOS = [
  {id: 'MT-26-120418', cli: 0, serv: 'Farmacia GDP', dest: 'Hospital de Guadalajara (demo)', ciudad: 'Guadalajara', ventana: '08:00–10:00', mat: '2817 LZK', rango: [2, 8], estado: 'Entregado', eta: '09:12', pal: 6, kg: 2140, nat: 'Medicamentos refrigerados', pod: {quien: 'Ana Sanz (recepción)', hora: '09:14'}},
  {id: 'MT-26-120421', cli: 0, serv: 'Farmacia GDP', dest: 'Almacén farmacéutico Alcalá (demo)', ciudad: 'Alcalá de Henares', ventana: '10:30–12:00', mat: '2817 LZK', rango: [2, 8], estado: 'En ruta', eta: '11:05', pal: 4, kg: 1380, nat: 'Medicamentos refrigerados'},
  {id: 'MT-26-120422', cli: 1, serv: 'Farmacia GDP', dest: 'Plataforma farmacéutica Sevilla (demo)', ciudad: 'Sevilla', ventana: '14:00–16:00', mat: '5530 KXR', rango: [2, 8], estado: 'En ruta', eta: '15:20', pal: 18, kg: 6900, nat: 'Vacunas y productos biológicos', exc: true},
  {id: 'MT-26-120425', cli: 2, serv: 'Frigorífico ATP', dest: 'Plataforma de frescos Valencia (demo)', ciudad: 'Valencia', ventana: '12:00–14:00', mat: '1196 LTP', rango: [-22, -18], estado: 'En ruta', eta: '12:40', pal: 33, kg: 19800, nat: 'Congelados'},
  {id: 'MT-26-120427', cli: 3, serv: 'Frigorífico ATP', dest: 'Centro de distribución Logroño (demo)', ciudad: 'Logroño', ventana: '11:00–13:00', mat: '3308 MDF', rango: [0, 4], estado: 'En ruta', eta: '13:35', pal: 26, kg: 14200, nat: 'Lácteos frescos', retraso: true},
  {id: 'MT-26-120430', cli: 0, serv: 'Farmacia GDP', dest: 'Clínica privada Madrid (demo)', ciudad: 'Madrid', ventana: '13:00–15:00', mat: '7741 MBS', rango: [15, 25], estado: 'En carga', eta: '13:50', pal: 3, kg: 640, nat: 'Medicamentos a temperatura ambiente controlada'},
  {id: 'MT-26-120433', cli: 4, serv: 'Mercancías peligrosas ADR', dest: 'Almacén de pinturas Albacete (demo)', ciudad: 'Albacete', ventana: '10:00–12:00', mat: '9154 LNB', rango: null, estado: 'En ruta', eta: '11:10', pal: 22, kg: 15400, nat: 'Pinturas · UN 1263, clase 3, grupo de embalaje III'},
  {id: 'MT-26-120436', cli: 5, serv: 'Reparto capilar y City Trailer', dest: '42 entregas en Madrid este (demo)', ciudad: 'Madrid', ventana: '08:00–19:00', mat: '6075 MJC', rango: null, estado: 'En ruta', eta: '18:10', pal: 27, kg: 5200, nat: 'Paquetería de comercio electrónico'},
  {id: 'MT-26-120438', cli: 6, serv: 'Carga completa', dest: 'Tienda insignia Valladolid (demo)', ciudad: 'Valladolid', ventana: '09:00–11:00', mat: '7362 LWS', rango: null, estado: 'Entregado', eta: '10:20', pal: 0, kg: 3100, nat: 'Prenda colgada', pod: {quien: 'Marcos León (almacén)', hora: '10:24'}},
  {id: 'MT-26-120440', cli: 7, serv: 'Carga completa', dest: 'Terminal de carga aérea Barcelona (demo)', ciudad: 'Barcelona', ventana: '16:00–18:00', mat: '4412 LRW', rango: null, estado: 'En ruta', eta: '16:45', pal: 24, kg: 11800, nat: 'Carga general consolidada'},
  {id: 'MT-26-120442', cli: 2, serv: 'Paquetería exprés', dest: '18 tiendas en Toledo (demo)', ciudad: 'Toledo', ventana: '07:00–13:00', mat: '8820 MGH', rango: null, estado: 'Incidencia', eta: '12:30', pal: 8, kg: 1900, nat: 'Paquetería', inc: 'Destinatario cerrado en la parada 11'},
  {id: 'MT-26-120445', cli: 1, serv: 'Farmacia GDP', dest: 'Farmacia hospitalaria Lisboa (demo)', ciudad: 'Lisboa', ventana: 'Mañana 08:00–10:00', mat: '0583 MKP', rango: [2, 8], estado: 'Pendiente', eta: 'Mañana 08:40', pal: 12, kg: 4300, nat: 'Medicamentos refrigerados'}
];

/* Lecturas de la sonda de temperatura de un envío (cada 15 minutos). Determinista por envío. */
window.SERIE_TEMP = function(env){
  if (!env.rango) return null;
  const [a, b] = env.rango, mid = (a + b) / 2, n = 28; let s = 0; for (const ch of env.id) s = (s * 31 + ch.charCodeAt(0)) % 9973;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  return Array.from({length: n}, (_, i) => { let v = mid + (r() - .5) * (b - a) * .35 + Math.sin(i / 3) * (b - a) * .08; if (env.exc && i >= 17 && i <= 18) v = b + 1.1 - (i - 17) * .4; if (i < 2) v = mid + (b - a) * .3; return Math.round(v * 10) / 10; });
};

/* Incidencias recientes (demostración) */
window.INCIDENCIAS = [
  {id: 'IN-26-0912', f: '2026-12-14', env: 'MT-26-120442', tipo: 'Destinatario ausente', desc: 'Tienda cerrada en la parada 11. Se deja aviso y se reprograma para la tarde.', quien: 'David Ruiz', estado: 'Abierta'},
  {id: 'IN-26-0910', f: '2026-12-14', env: 'MT-26-120422', tipo: 'Temperatura fuera de rango', desc: 'Puerta abierta 18 minutos en la descarga parcial de Córdoba. Máximo 9,1 °C durante 20 minutos.', quien: 'Sonia Prieto', estado: 'En revisión'},
  {id: 'IN-26-0904', f: '2026-12-12', env: 'MT-26-120377', tipo: 'Retraso', desc: 'Retención en la A-3 por accidente. Llegada 45 minutos tarde. Cliente avisado.', quien: 'Marta Gil', estado: 'Cerrada'}
];
