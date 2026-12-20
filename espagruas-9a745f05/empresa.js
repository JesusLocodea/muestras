/* Espagruas · datos de la propuesta y de las demos. Todo lo que no lleva fuente es de demostración. */
window.EMPRESA = {
  slug: 'espagruas',
  nombre: 'Espagruas',
  razon: 'Espagruas, S.L.',
  logo: 'marca/logo.png',
  logoBlanco: 'marca/logo-blanco.png',
  fecha: 'diciembre de 2026',
  marca: {primario: '#ca1f26', acento: '#7c211b', oscuro: '#232331', panel: '#f3eeee', fuente: 'Poppins', radio: 'medio', pbi: {serie2: '#232331'},
    fuentes: 'Rojo #ca1f26 (el color más repetido de uploads/composer/custom.css de espagruas.es y el del texto del logo), granate #7c211b y azul noche #232331 del mismo CSS; Poppins es la tipografía de su web; logo de wp-content/uploads/2018/06/Empresa-de-Gruas-Moviles-Espagruas.png, recompuesto en horizontal para cabeceras (el original vertical está en marca/logo-vertical.png)'},
  paginas: [
    {id: 'propuesta', t: 'Propuesta', href: 'index.html'},
    {id: 'panel', t: 'Power BI', href: 'panel.html'},
    {id: 'app', t: 'App de servicios', href: 'app.html'},
    {id: 'conecta', t: 'Claude y ChatGPT', href: 'conecta.html'},
    {id: 'sim', t: 'Planificador de izado', href: 'gemelo.html'},
    {id: 'flota', t: 'Gemelo de la flota', href: 'flota.html'}
  ]
};

/* Flota de demostración de la base de Alcalá. Las capacidades y modelos salen de su web (servicios, galería y actualidad);
   las tablas de carga son ORIENTATIVAS de demostración, no las del fabricante.
   Lmin/Lmax: pluma telescópica (m) · M: momento de carga con pluma corta y contrapeso completo (t·m) · cw: contrapeso máximo (t)
   G: peso de la grúa en servicio con contrapeso completo (t) · b: separación de estabilizadores (m) · gancho: peso del gancho (t) */
window.FLOTA = [
  {id: 'IR-30', n: 'Intervención rápida 30 t', modelo: 'Tadano Faun ATF 30-2L', tipo: 'Autopropulsada', cap: 30, ejes: 2, Lmin: 8.6, Lmax: 31, M: 96, cw: 6, cwOp: [0, 3, 6], G: 24, b: 5.6, gancho: .25, horas: 6120, rev: '2027-01-20', estado: 'En servicio', op: 'Rubén Calvo'},
  {id: 'AP-40', n: 'Autopropulsada 40 t', modelo: 'Autopropulsada todoterreno 40 t', tipo: 'Autopropulsada', cap: 40, ejes: 3, Lmin: 9.4, Lmax: 35, M: 130, cw: 8.6, cwOp: [0, 4.3, 8.6], G: 30, b: 6.0, gancho: .3, horas: 9870, rev: '2026-12-21', estado: 'En servicio', op: 'Iván Robles'},
  {id: 'AP-60', n: 'Autopropulsada 60 t', modelo: 'Autopropulsada todoterreno 60 t', tipo: 'Autopropulsada', cap: 60, ejes: 3, Lmin: 10.4, Lmax: 40, M: 200, cw: 12, cwOp: [0, 6, 12], G: 40, b: 6.3, gancho: .45, horas: 8240, rev: '2027-02-02', estado: 'Disponible', op: 'Marta Gallego'},
  {id: 'AP-70', n: 'Autopropulsada 70 t', modelo: 'Liebherr LTM 1070-4.2', tipo: 'Autopropulsada', cap: 70, ejes: 4, Lmin: 10.4, Lmax: 50, M: 250, cw: 16.5, cwOp: [0, 7.8, 16.5], G: 52, b: 6.9, gancho: .55, horas: 7410, rev: '2027-01-11', estado: 'En servicio', op: 'Óscar Pineda'},
  {id: 'AP-100', n: 'Autopropulsada 100 t', modelo: 'Liebherr LTM 1100-4.2', tipo: 'Autopropulsada', cap: 100, ejes: 4, Lmin: 11.2, Lmax: 60, M: 432, cw: 23.4, cwOp: [0, 12.2, 23.4], G: 72, b: 7.4, gancho: .8, horas: 3150, rev: '2027-03-08', estado: 'En servicio', op: 'Javier Montes'},
  {id: 'AP-120', n: 'Autopropulsada 120 t', modelo: 'Autopropulsada todoterreno 120 t', tipo: 'Autopropulsada', cap: 120, ejes: 5, Lmin: 11.5, Lmax: 62, M: 520, cw: 30, cwOp: [0, 15, 30], G: 84, b: 7.8, gancho: .9, horas: 10560, rev: '2026-12-17', estado: 'Taller', op: 'Alberto Sanz'},
  {id: 'AP-160', n: 'Autopropulsada 160 t', modelo: 'Autopropulsada todoterreno 160 t', tipo: 'Autopropulsada', cap: 160, ejes: 5, Lmin: 12, Lmax: 64, M: 700, cw: 45, cwOp: [0, 22, 45], G: 105, b: 8.3, gancho: 1.1, horas: 8890, rev: '2027-01-28', estado: 'Disponible', op: 'Daniel Ortega'},
  {id: 'AP-220', n: 'Autopropulsada 220 t', modelo: 'Liebherr LTM 1220-5.2', tipo: 'Autopropulsada', cap: 220, ejes: 5, Lmin: 13.2, Lmax: 60, M: 980, cw: 72, cwOp: [0, 35, 72], G: 132, b: 8.5, gancho: 1.6, horas: 7020, rev: '2027-02-15', estado: 'En servicio', op: 'Francisco León'},
  {id: 'AP-250', n: 'Autopropulsada 250 t', modelo: 'Liebherr LTM 1250-6.1', tipo: 'Autopropulsada', cap: 250, ejes: 6, Lmin: 15.2, Lmax: 72, M: 1200, cw: 80, cwOp: [0, 40, 80], G: 148, b: 9.0, gancho: 2, horas: 5980, rev: '2027-04-06', estado: 'Disponible', op: 'Francisco León'},
  {id: 'CG-27', n: 'Camión grúa PK 27000', modelo: 'Camión grúa articulada PK 27000', tipo: 'Camión grúa', cap: 8, ejes: 3, horas: 11200, rev: '2027-01-05', estado: 'En servicio', op: 'Pablo Rivas'},
  {id: 'CG-44', n: 'Camión grúa PK 44000', modelo: 'Camión grúa articulada PK 44000', tipo: 'Camión grúa', cap: 12, ejes: 3, horas: 9310, rev: '2027-02-22', estado: 'En servicio', op: 'Hugo Navarro'},
  {id: 'CG-72', n: 'Camión grúa PK 72000', modelo: 'Camión grúa articulada PK 72000', tipo: 'Camión grúa', cap: 18, ejes: 4, horas: 6870, rev: '2026-12-29', estado: 'Disponible', op: 'Sergio Peña'},
  {id: 'CG-110', n: 'Camión grúa PK 110002 SH', modelo: 'Palfinger PK 110002 SH', tipo: 'Camión grúa', cap: 25, ejes: 4, horas: 2410, rev: '2027-05-10', estado: 'En servicio', op: 'Luis Herrera'},
  {id: 'CT-01', n: 'Cabeza tractora con grúa', modelo: 'Cabeza tractora con grúa y góndola', tipo: 'Transporte especial', cap: 40, ejes: 3, horas: 8030, rev: '2027-01-14', estado: 'Disponible', op: 'Antonio Prieto'},
  {id: 'MG-03', n: 'Minigrúa 3 t', modelo: 'Minigrúa de orugas', tipo: 'Minigrúa', cap: 3, ejes: 0, horas: 2150, rev: '2027-03-01', estado: 'En servicio', op: 'Rubén Calvo'}
];

/* Gruistas de demostración (nombres inventados). Carnet A: hasta 130 t; carnet B: más de 130 t (fuente: su artículo «¿Cómo puedo convertirme en operador de grúa autopropulsada?») */
window.OPERADORES = [
  {n: 'Francisco León', carnet: 'B', base: 'Alcalá', tel: '6xx xx1 101'}, {n: 'Daniel Ortega', carnet: 'B', base: 'Alcalá', tel: '6xx xx1 102'},
  {n: 'Javier Montes', carnet: 'B', base: 'Alcalá', tel: '6xx xx1 103'}, {n: 'Óscar Pineda', carnet: 'A', base: 'Alcalá', tel: '6xx xx1 104'},
  {n: 'Alberto Sanz', carnet: 'B', base: 'Alcalá', tel: '6xx xx1 105'}, {n: 'Marta Gallego', carnet: 'A', base: 'Alcalá', tel: '6xx xx1 106'},
  {n: 'Iván Robles', carnet: 'A', base: 'Alcalá', tel: '6xx xx1 107'}, {n: 'Rubén Calvo', carnet: 'A', base: 'Alcalá', tel: '6xx xx1 108'},
  {n: 'Pablo Rivas', carnet: 'Camión grúa', base: 'Alcalá', tel: '6xx xx1 109'}, {n: 'Hugo Navarro', carnet: 'Camión grúa', base: 'Alcalá', tel: '6xx xx1 110'},
  {n: 'Sergio Peña', carnet: 'Camión grúa', base: 'Alcalá', tel: '6xx xx1 111'}, {n: 'Luis Herrera', carnet: 'Camión grúa', base: 'Alcalá', tel: '6xx xx1 112'},
  {n: 'Antonio Prieto', carnet: 'Transporte especial', base: 'Alcalá', tel: '6xx xx1 113'}
];

/* Clientes de demostración (nunca nombres reales) */
window.CLIENTES = [
  {c: 'Constructora Henares (demo)', sector: 'Construcción', del: 'Madrid'},
  {c: 'Climatización Corredor (demo)', sector: 'Instalaciones', del: 'Madrid'},
  {c: 'Estructuras Metálicas Centro (demo)', sector: 'Montaje industrial', del: 'Madrid'},
  {c: 'Logística Coslada (demo)', sector: 'Industria y naves', del: 'Madrid'},
  {c: 'Eléctrica de distribución (demo)', sector: 'Energía y telecomunicaciones', del: 'Madrid'},
  {c: 'Ayuntamiento de la zona (demo)', sector: 'Administración y eventos', del: 'Madrid'},
  {c: 'Prefabricados del Tajo (demo)', sector: 'Construcción', del: 'Madrid'},
  {c: 'Torres y Antenas Norte (demo)', sector: 'Energía y telecomunicaciones', del: 'Madrid'},
  {c: 'Constructora Genil (demo)', sector: 'Construcción', del: 'Granada'},
  {c: 'Agroindustria Vega (demo)', sector: 'Industria y naves', del: 'Granada'},
  {c: 'Renovables Sur (demo)', sector: 'Energía y telecomunicaciones', del: 'Granada'},
  {c: 'Montajes Alhambra (demo)', sector: 'Montaje industrial', del: 'Granada'}
];

/* Agenda de la semana del 14 al 18 de diciembre de 2026 (demostración) */
window.SERVICIOS = [
  {id: 'SV-26-6412', f: '2026-12-14', h: '07:30', c: 0, mun: 'Torrejón de Ardoz', u: 'AP-70', op: 'Óscar Pineda', trabajo: 'Descarga y colocación de prelosas en forjado de 3.ª planta', horas: 6, estado: 'En curso'},
  {id: 'SV-26-6413', f: '2026-12-16', h: '08:00', c: 1, mun: 'Alcalá de Henares', u: 'AP-60', op: 'Marta Gallego', trabajo: 'Izado de equipo de climatización de 3,2 t a cubierta de nave', horas: 4, estado: 'En curso'},
  {id: 'SV-26-6414', f: '2026-12-14', h: '08:00', c: 2, mun: 'San Fernando de Henares', u: 'AP-100', op: 'Javier Montes', trabajo: 'Montaje de cerchas de cubierta metálica (2 días)', horas: 9, estado: 'En curso'},
  {id: 'SV-26-6415', f: '2026-12-14', h: '09:30', c: 3, mun: 'Coslada', u: 'CG-110', op: 'Luis Herrera', trabajo: 'Carga y traslado de transpaleta industrial y estanterías', horas: 5, estado: 'En curso'},
  {id: 'SV-26-6416', f: '2026-12-14', h: '10:00', c: 5, mun: 'Madrid · Chamartín', u: 'IR-30', op: 'Rubén Calvo', trabajo: 'Retirada de árbol de navidad municipal (con permiso de vía pública)', horas: 3, estado: 'Pendiente'},
  {id: 'SV-26-6417', f: '2026-12-14', h: '12:00', c: 6, mun: 'Azuqueca de Henares', u: 'CG-44', op: 'Hugo Navarro', trabajo: 'Descarga de piezas prefabricadas', horas: 4, estado: 'Pendiente'},
  {id: 'SV-26-6418', f: '2026-12-15', h: '07:00', c: 4, mun: 'Guadalajara', u: 'AP-220', op: 'Francisco León', trabajo: 'Sustitución de transformador de 28 t en subestación', horas: 8, estado: 'Programado'},
  {id: 'SV-26-6419', f: '2026-12-15', h: '08:00', c: 2, mun: 'San Fernando de Henares', u: 'AP-100', op: 'Javier Montes', trabajo: 'Montaje de cerchas de cubierta metálica (día 2)', horas: 9, estado: 'Programado'},
  {id: 'SV-26-6420', f: '2026-12-15', h: '08:30', c: 7, mun: 'Meco', u: 'AP-160', op: 'Daniel Ortega', trabajo: 'Montaje de torre de telecomunicaciones de 36 m', horas: 8, estado: 'Programado'},
  {id: 'SV-26-6421', f: '2026-12-16', h: '07:30', c: 0, mun: 'Alcalá de Henares', u: 'AP-250', op: 'Francisco León', trabajo: 'Montaje de grúa torre en obra de viviendas', horas: 10, estado: 'Programado'},
  {id: 'SV-26-6422', f: '2026-12-16', h: '09:00', c: 3, mun: 'Daganzo de Arriba', u: 'CT-01', op: 'Antonio Prieto', trabajo: 'Transporte especial de inyectora de 32 t con góndola', horas: 7, estado: 'Programado'},
  {id: 'SV-26-6423', f: '2026-12-17', h: '08:00', c: 1, mun: 'Camarma de Esteruelas', u: 'MG-03', op: 'Rubén Calvo', trabajo: 'Montaje de unidades de ventilación en patio interior', horas: 5, estado: 'Programado'},
  {id: 'SV-26-6424', f: '2026-12-18', h: '07:30', c: 6, mun: 'Toledo', u: 'AP-70', op: 'Óscar Pineda', trabajo: 'Colocación de silos en planta de hormigón', horas: 8, estado: 'Programado'}
];

/* Partes de servicio recientes (demostración) */
window.PARTES = [
  {id: 'PT-26-6398', f: '2026-12-11', sv: 'SV-26-6398', c: 2, u: 'AP-100', op: 'Javier Montes', h: 8.5, desp: 1.5, estado: 'Pendiente de firma', nota: 'El encargado de obra no estaba al terminar'},
  {id: 'PT-26-6401', f: '2026-12-11', sv: 'SV-26-6401', c: 1, u: 'AP-40', op: 'Iván Robles', h: 4, desp: 1, estado: 'Firmado', nota: ''},
  {id: 'PT-26-6403', f: '2026-12-11', sv: 'SV-26-6403', c: 0, u: 'AP-70', op: 'Óscar Pineda', h: 7, desp: 1, estado: 'Firmado', nota: 'Media hora de espera por la descarga del camión'},
  {id: 'PT-26-6405', f: '2026-12-10', sv: 'SV-26-6405', c: 4, u: 'AP-220', op: 'Francisco León', h: 9, desp: 2.5, estado: 'Facturado', nota: ''},
  {id: 'PT-26-6406', f: '2026-12-10', sv: 'SV-26-6406', c: 3, u: 'CG-110', op: 'Luis Herrera', h: 5, desp: 1, estado: 'Facturado', nota: ''},
  {id: 'PT-26-6408', f: '2026-12-10', sv: 'SV-26-6408', c: 6, u: 'CG-44', op: 'Hugo Navarro', h: 3.5, desp: 1, estado: 'Pendiente de firma', nota: 'Parte a mano: falta escanear'},
  {id: 'PT-26-6409', f: '2026-12-09', sv: 'SV-26-6409', c: 5, u: 'IR-30', op: 'Rubén Calvo', h: 3, desp: .5, estado: 'Facturado', nota: ''}
];

/* Permisos de ocupación de la vía pública en trámite (demostración; el proceso sale de su artículo sobre permisos en Madrid) */
window.PERMISOS = [
  {id: 'OVP-26-118', mun: 'Madrid · Chamberí', calle: 'Calle de demostración 12', f: '2026-12-22', u: 'AP-100', estado: 'Concedido', paso: 'Señalizar 48 h antes y reportaje de fotos', dias: 27},
  {id: 'OVP-26-121', mun: 'Madrid · Salamanca', calle: 'Calle de demostración 40', f: '2027-01-12', u: 'AP-70', estado: 'Requerimiento', paso: 'Piden plano de desvíos alternativos', dias: 19},
  {id: 'OVP-26-124', mun: 'Alcalá de Henares', calle: 'Calle de demostración 3', f: '2026-12-18', u: 'IR-30', estado: 'Concedido', paso: 'Señales colocadas; falta enviar las fotos', dias: 12},
  {id: 'OVP-26-127', mun: 'Madrid · Retiro', calle: 'Calle de demostración 7', f: '2027-01-20', u: 'AP-160', estado: 'Presentado', paso: 'En revisión por la Junta de Distrito', dias: 6}
];
