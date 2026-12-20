/* Quiadsa · datos de la propuesta y de las demos. Todo lo que no lleva fuente es de demostración. */
window.EMPRESA = {
  slug: 'quiadsa',
  nombre: 'Quiadsa',
  razon: 'Industrias Químicas del Adhesivo, S.A.',
  logo: 'marca/logo.png',
  logoBlanco: 'marca/logo-blanco.png',
  fecha: 'diciembre de 2026',
  marca: {primario: '#f7ca00', acento: '#495e42', oscuro: '#1f1d1b', panel: '#efe9e4', fuente: 'Poppins', radio: 'medio',
    fuentes: 'Amarillo #f7ca00, negro y fondos #efe9e4 / #fcf6f2 de custom.css de quiadsa.com; Poppins es la tipografía de su web; logo de assets/img/logo-quiadsa.png'},
  paginas: [
    {id: 'propuesta', t: 'Propuesta', href: 'index.html'},
    {id: 'panel', t: 'Power BI', href: 'panel.html'},
    {id: 'app', t: 'App de planta', href: 'app.html'},
    {id: 'conecta', t: 'Claude y ChatGPT', href: 'conecta.html'},
    {id: '3d', t: 'Planta en 3D', href: 'modelo3d.html'},
    {id: 'sim', t: 'Gemelo digital', href: 'gemelo.html'}
  ]
};

/* Catálogo de demostración (nombres de gama de su web; referencias y datos técnicos inventados) */
window.CATALOGO = [
  {ref: 'TUR-290', n: 'Turbo', fam: 'Adhesivos de montaje', uso: 'Pegado de alto agarre inicial: rodapiés, piedra, espejos, metal', base: 'Polímero MS', agarre: 'Inmediato', piel: '10 min', curado: '3 mm / 24 h', temp: '−40 a 90 °C', exterior: true, humedo: true, formatos: '290 ml, 450 g'},
  {ref: 'INV-290', n: 'Invisible', fam: 'Sellado y pegado', uso: 'Sellar y pegar sin que se vea: vidrio, metacrilato, juntas transparentes', base: 'Polímero MS transparente', agarre: 'Medio', piel: '15 min', curado: '2,5 mm / 24 h', temp: '−40 a 90 °C', exterior: true, humedo: true, formatos: '290 ml'},
  {ref: 'SEL-290', n: 'Sella+', fam: 'Sellado y pegado', uso: 'Sellado elástico pintable de juntas de fachada, carpintería y sanitarios', base: 'Polímero MS', agarre: 'Medio', piel: '20 min', curado: '3 mm / 24 h', temp: '−40 a 90 °C', exterior: true, humedo: false, formatos: '290 ml, 600 ml'},
  {ref: 'HYD-R50', n: 'Hydro R-50', fam: 'Quiadsa Hydro', uso: 'Impermeabilizar cubiertas, terrazas y sumideros con membrana elástica', base: 'Poliuretano acrílico en fase agua', agarre: '—', piel: '1 h', curado: '24 h por capa', temp: '−20 a 80 °C', exterior: true, humedo: false, formatos: '1 kg, 5 kg, 20 kg'},
  {ref: 'SIL-AC', n: 'Silicona acética', fam: 'Siliconas', uso: 'Sellado de vidrio y sanitarios en interior', base: 'Silicona acética', agarre: 'Bajo', piel: '8 min', curado: '2 mm / 24 h', temp: '−50 a 150 °C', exterior: false, humedo: true, formatos: '280 ml'},
  {ref: 'SIL-HT', n: 'Sellador alta temperatura', fam: 'Selladores especiales', uso: 'Chimeneas, hornos y estufas hasta 1.500 °C', base: 'Silicato', agarre: '—', piel: '15 min', curado: '24 h + calentamiento', temp: 'Hasta 1.500 °C', exterior: false, humedo: false, formatos: '310 ml'},
  {ref: 'PU-750', n: 'Espuma de poliuretano', fam: 'Espuma de poliuretano', uso: 'Rellenar y aislar huecos de puertas y ventanas', base: 'Poliuretano monocomponente', agarre: '—', piel: '8 min', curado: '1 h corte', temp: '−40 a 90 °C', exterior: false, humedo: false, formatos: '750 ml cánula y pistola'},
  {ref: 'ANC-300', n: 'Anclaje químico', fam: 'Anclajes químicos', uso: 'Fijar varillas y pernos en hormigón y ladrillo', base: 'Poliéster sin estireno', agarre: '—', piel: '—', curado: '45 min a 20 °C', temp: '−40 a 80 °C', exterior: true, humedo: true, formatos: '300 ml, 410 ml'},
  {ref: 'COL-D3', n: 'Cola blanca D3', fam: 'Productos para la madera', uso: 'Encolado de madera en carpintería interior y exterior protegida', base: 'Acetato de polivinilo', agarre: 'Medio', piel: '—', curado: '24 h', temp: '—', exterior: false, humedo: false, formatos: '250 g, 1 kg, 5 kg'},
  {ref: 'CIA-20', n: 'Cianoacrilato', fam: 'Cianoacrilatos', uso: 'Pegado instantáneo de piezas pequeñas', base: 'Cianoacrilato', agarre: 'Instantáneo', piel: '—', curado: '10 s', temp: '−30 a 80 °C', exterior: false, humedo: false, formatos: '20 g'}
];

/* Lotes de fabricación de demostración (noviembre-diciembre de 2026) */
window.LOTES = [
  {lote: '26-1203-TUR', ref: 'TUR-290', linea: 'Línea 2 · cartuchos', fecha: '2026-12-03', kg: 4200, uds: 13800, estado: 'Cuarentena', mp: ['Polímero MS · L-8812', 'Carbonato cálcico · C-2290', 'Plastificante · P-1177'], ens: {visc: 412, dens: 1.52, piel: 11, ext: 168}},
  {lote: '26-1202-INV', ref: 'INV-290', linea: 'Línea 1 · cartuchos', fecha: '2026-12-02', kg: 3100, uds: 10200, estado: 'Liberado', mp: ['Polímero MS transp. · L-8790', 'Sílice pirogénica · S-0431'], ens: {visc: 298, dens: 1.04, piel: 14, ext: 210}},
  {lote: '26-1202-HYD', ref: 'HYD-R50', linea: 'Mezclador 3 · botes', fecha: '2026-12-02', kg: 6000, uds: 1180, estado: 'Retenido', mp: ['Dispersión acrílica · D-5520', 'Fibra · F-0091', 'Pigmento gris · G-3302'], ens: {visc: 655, dens: 1.31, piel: 75, ext: null}},
  {lote: '26-1201-SEL', ref: 'SEL-290', linea: 'Línea 2 · cartuchos', fecha: '2026-12-01', kg: 3900, uds: 12900, estado: 'Liberado', mp: ['Polímero MS · L-8812', 'Carbonato cálcico · C-2290'], ens: {visc: 388, dens: 1.49, piel: 19, ext: 175}},
  {lote: '26-1130-ANC', ref: 'ANC-300', linea: 'Línea 3 · bicomponente', fecha: '2026-11-30', kg: 1500, uds: 4600, estado: 'Liberado', mp: ['Resina poliéster · R-1408', 'Peróxido · K-0077'], ens: {visc: 520, dens: 1.68, piel: null, ext: 140}},
  {lote: '26-1128-PU', ref: 'PU-750', linea: 'Llenado de aerosol', fecha: '2026-11-28', kg: 5200, uds: 7400, estado: 'Liberado', mp: ['Prepolímero MDI · M-6610', 'Propelente · G-0212'], ens: {visc: null, dens: 0.92, piel: 8, ext: null}},
  {lote: '26-1127-TUR', ref: 'TUR-290', linea: 'Línea 2 · cartuchos', fecha: '2026-11-27', kg: 4200, uds: 13750, estado: 'Liberado', mp: ['Polímero MS · L-8774', 'Carbonato cálcico · C-2281', 'Plastificante · P-1177'], ens: {visc: 405, dens: 1.51, piel: 10, ext: 171}}
];
window.ESPEC = {visc: [350, 450, 'Pa·s'], dens: [1.45, 1.55, 'g/ml'], piel: [8, 14, 'min'], ext: [150, 200, 'g/min']};

/* Clientes de demostración (nunca nombres reales) */
window.CLIENTES = [
  {c: 'Cadena de ferreterías Norte (demo)', canal: 'Distribución ferretería', pais: 'España'},
  {c: 'Gran superficie de bricolaje (demo)', canal: 'Gran superficie', pais: 'España'},
  {c: 'Almacén de construcción Levante (demo)', canal: 'Almacén de construcción', pais: 'España'},
  {c: 'Distribuidor Lisboa (demo)', canal: 'Exportación', pais: 'Portugal'},
  {c: 'Négoce Lyon (demo)', canal: 'Exportación', pais: 'Francia'},
  {c: 'Groothandel Utrecht (demo)', canal: 'Exportación', pais: 'Países Bajos'}
];
window.PEDIDOS = [
  {p: 'PV-26-4418', c: 0, lote: '26-1127-TUR', uds: 2400, f: '2026-11-29'}, {p: 'PV-26-4421', c: 3, lote: '26-1127-TUR', uds: 1800, f: '2026-11-30'},
  {p: 'PV-26-4430', c: 1, lote: '26-1127-TUR', uds: 3600, f: '2026-12-01'}, {p: 'PV-26-4433', c: 4, lote: '26-1202-INV', uds: 1200, f: '2026-12-03'},
  {p: 'PV-26-4436', c: 2, lote: '26-1201-SEL', uds: 2000, f: '2026-12-03'}, {p: 'PV-26-4440', c: 5, lote: '26-1201-SEL', uds: 900, f: '2026-12-04'},
  {p: 'PV-26-4441', c: 0, lote: '26-1130-ANC', uds: 600, f: '2026-12-04'}, {p: 'PV-26-4445', c: 2, lote: '26-1128-PU', uds: 1500, f: '2026-12-05'}
];
window.STOCK = {'TUR-290': 18400, 'INV-290': 9600, 'SEL-290': 14100, 'HYD-R50': 820, 'SIL-AC': 22300, 'SIL-HT': 3100, 'PU-750': 11800, 'ANC-300': 5200, 'COL-D3': 7400, 'CIA-20': 26000};
