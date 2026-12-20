/* Natysal · datos de la propuesta y de las demos. Todo lo que no lleva fuente es de demostración. */
window.EMPRESA = {
  slug: 'natysal',
  nombre: 'Natysal',
  razon: 'Natysal, S.A. · Laboratorios Natysal',
  logo: 'marca/logo.png',
  logoBlanco: 'marca/logo-blanco.png',
  fecha: 'diciembre de 2026',
  marca: {primario: '#006441', acento: '#a8c59a', oscuro: '#1b4332', panel: '#e6efe9', fuente: 'Montserrat', radio: 'medio',
    fuentes: 'Verde #006441 (--color-brand), #1b4332, #a8c59a y fondo suave #e6efe9 (--color-brand-soft) de posthemeoptions_s_1.css y custom.css de natysal.com; Montserrat es la tipografía de su web (Google Fonts); logo de /img/logo-1784280124.jpg (PNG verde #236445)'},
  paginas: [
    {id: 'propuesta', t: 'Propuesta', href: 'index.html'},
    {id: 'panel', t: 'Power BI', href: 'panel.html'},
    {id: 'app', t: 'App de producción', href: 'app.html'},
    {id: 'conecta', t: 'Claude y ChatGPT', href: 'conecta.html'},
    {id: '3d', t: 'Planta en 3D', href: 'modelo3d.html'},
    {id: 'loca', t: 'Diseña con Claude', href: 'gemelo.html'}
  ]
};

/* Catálogo de demostración: nombres de producto de natysal.com. Composición tal como la publica su web
   cuando se indica; el resto de datos técnicos (formato, alérgenos, referencias) son de demostración. */
window.CATALOGO = [
  {ref: 'MAG-5F', n: 'Magnesio Complex 5 Fuentes', fam: 'Magnesio y minerales', formato: 'Comprimidos', uds: 60, dosis: '2 comprimidos al día', comp: 'Magnesio 232 mg (62 % VRN) de cinco fuentes, vitamina B6 como P-5-P 1,4 mg (100 % VRN), vitamina C 76 mg (95 % VRN), L-leucina 120 mg', decl: 'El magnesio y la vitamina B6 contribuyen a disminuir el cansancio y la fatiga.', vegano: false, gluten: false, lactosa: false, web: true},
  {ref: 'MAG-BIS', n: 'Magnesio Bisglicinato + Vitamina B6', fam: 'Magnesio y minerales', formato: 'Cápsulas vegetales', uds: 60, dosis: '2 cápsulas al día', comp: 'Bisglicinato de magnesio y vitamina B6 (cantidades de demostración)', decl: 'El magnesio contribuye al funcionamiento normal de los músculos.', vegano: true, gluten: false, lactosa: false},
  {ref: 'PSP-250', n: 'ProtecSapin Solución Oral 250 ml', fam: 'Própolis y defensas', formato: 'Solución oral', uds: 1, dosis: '10 ml al día', comp: 'Própolis, malva y cobre', decl: 'El cobre contribuye al funcionamiento normal del sistema inmunitario.', vegano: false, gluten: false, lactosa: false, web: true},
  {ref: 'PSP-C1000', n: 'ProtecSapin Vitamina C 1000 mg + D3 + Zinc', fam: 'Própolis y defensas', formato: 'Cápsulas', uds: 60, dosis: '2 cápsulas al día', comp: 'Por cápsula: vitamina C 500 mg, vitamina D3 25 µg, selenio 50 µg, zinc 10 mg', decl: 'La vitamina C, la vitamina D3, el selenio y el zinc contribuyen al funcionamiento normal del sistema inmunitario.', vegano: false, gluten: false, lactosa: false, web: true},
  {ref: 'LEV-60', n: 'Levacol', fam: 'Metabolismo y control de peso', formato: 'Cápsulas', uds: 60, dosis: '2 cápsulas al día', comp: 'Cromo, Berberis aristata, bergamota, Boswellia serrata, policosanoles de caña de azúcar y coenzima Q-10', decl: 'El cromo contribuye al metabolismo normal de los macronutrientes.', vegano: true, gluten: false, lactosa: false, web: true},
  {ref: 'MUJ-30', n: 'Multivitaminas y Minerales Mujer con Probióticos', fam: 'Vitaminas', formato: 'Cápsulas', uds: 30, dosis: '1 cápsula al día', comp: '13 vitaminas, 7 minerales y 8.000 millones de UFC de B. lactis BS01 y L. acidophilus LA02', decl: 'Varias vitaminas, niacina y hierro contribuyen a disminuir el cansancio y la fatiga.', vegano: false, gluten: false, lactosa: false, web: true},
  {ref: 'ASH-60', n: 'Ashwagandha KSM-66®', fam: 'Descanso y estrés', formato: 'Cápsulas vegetales', uds: 60, dosis: '1 cápsula al día', comp: 'Extracto de raíz de ashwagandha KSM-66® (cantidad de demostración)', decl: 'Sin declaraciones de propiedades saludables autorizadas para el extracto.', vegano: true, gluten: false, lactosa: false},
  {ref: 'COL-SI', n: 'Colágeno Hidrolizado con Silicio y Vitamina D3', fam: 'Colágeno y articulaciones', formato: 'Polvo', uds: 1, dosis: '1 cacito al día', comp: 'Colágeno hidrolizado, silicio y vitamina D3 (cantidades de demostración)', decl: 'La vitamina D contribuye al mantenimiento de los huesos en condiciones normales.', vegano: false, gluten: false, lactosa: false},
  {ref: 'HAR-CAP', n: 'Harpasul Cápsulas', fam: 'Harpasul', formato: 'Cápsulas', uds: 60, dosis: '2 cápsulas al día', comp: 'Fórmula de demostración', decl: 'Según ficha técnica', vegano: false, gluten: false, lactosa: false},
  {ref: 'HAR-GEL', n: 'Harpasul Gel Original 200 ml', fam: 'Harpasul', formato: 'Gel en tubo', uds: 1, dosis: 'Aplicar con masaje suave', comp: 'Gel cosmético de demostración', decl: 'Producto cosmético', vegano: false, gluten: false, lactosa: false},
  {ref: 'SER-C10', n: 'Sérum Vitamina C 10 % & Ácido Ferúlico 1 %', fam: 'Vitamina C', formato: 'Sérum en frasco', uds: 1, dosis: 'Aplicar por la mañana', comp: 'Vitamina C 10 % y ácido ferúlico 1 %', decl: 'Producto cosmético', vegano: true, gluten: false, lactosa: false, web: true},
  {ref: 'RET-30', n: 'RetinDual Liposomal Sérum Retinal y Retinol 30 ml', fam: 'Sérums y cremas faciales', formato: 'Sérum airless', uds: 1, dosis: 'Aplicar por la noche', comp: 'Retinal y retinol liposomado, HyRetin® y niacinamida', decl: 'Producto cosmético', vegano: false, gluten: false, lactosa: false, web: true},
  {ref: 'RMQ-30', n: 'Aceite de Rosa Mosqueta', fam: 'Rosa mosqueta', formato: 'Aceite en frasco', uds: 1, dosis: 'Aplicar unas gotas', comp: 'Aceite de rosa mosqueta (dato de demostración)', decl: 'Producto cosmético', vegano: true, gluten: false, lactosa: false}
];

/* Lotes de fabricación de demostración (noviembre-diciembre de 2026) */
window.LOTES = [
  {lote: 'L26-1214', ref: 'MAG-5F', sala: 'Compresión 1', fecha: '2026-12-09', uds: 18400, cad: '2028-12', estado: 'En fabricación', paso: 5,
    mp: ['Bisglicinato de magnesio · MP-26-0871', 'Citrato de magnesio · MP-26-0855', 'Piridoxal 5-fosfato · MP-26-0790', 'Celulosa microcristalina · EX-26-0312'], ens: {peso: 1312, dureza: 128, desint: 14, humedad: 2.9}},
  {lote: 'L26-1211', ref: 'PSP-C1000', sala: 'Encapsulado 2', fecha: '2026-12-07', uds: 22600, cad: '2028-11', estado: 'Revisión de calidad', paso: 8,
    mp: ['Ácido L-ascórbico · MP-26-0802', 'Colecalciferol · MP-26-0766', 'Citrato de zinc · MP-26-0743', 'Cápsula de gelatina · EN-26-0198'], ens: {peso: 742, dureza: null, desint: 11, humedad: 3.4}},
  {lote: 'L26-1208', ref: 'COL-SI', sala: 'Mezcla y llenado de polvo', fecha: '2026-12-04', uds: 3900, cad: '2028-06', estado: 'Retenido', paso: 9,
    mp: ['Colágeno hidrolizado · MP-26-0812', 'Extracto de bambú (silicio) · MP-26-0688', 'Colecalciferol · MP-26-0766'], ens: {peso: null, dureza: null, desint: null, humedad: 6.8}},
  {lote: 'L26-1203', ref: 'MAG-BIS', sala: 'Encapsulado 1', fecha: '2026-12-02', uds: 20100, cad: '2028-12', estado: 'Cuarentena', paso: 9,
    mp: ['Bisglicinato de magnesio · MP-26-0871', 'Piridoxal 5-fosfato · MP-26-0790', 'Cápsula vegetal HPMC · EN-26-0204'], ens: {peso: 688, dureza: null, desint: 9, humedad: 3.1}},
  {lote: 'L26-1187', ref: 'MAG-5F', sala: 'Compresión 1', fecha: '2026-11-25', uds: 18250, cad: '2028-11', estado: 'Liberado', paso: 10,
    mp: ['Bisglicinato de magnesio · MP-26-0840', 'Citrato de magnesio · MP-26-0829', 'Piridoxal 5-fosfato · MP-26-0790', 'Celulosa microcristalina · EX-26-0301'], ens: {peso: 1305, dureza: 131, desint: 13, humedad: 2.7}},
  {lote: 'L26-1179', ref: 'PSP-250', sala: 'Líquidos', fecha: '2026-11-20', uds: 9600, cad: '2028-05', estado: 'Liberado', paso: 10,
    mp: ['Extracto de própolis · MP-26-0611', 'Extracto de malva · MP-26-0598', 'Gluconato de cobre · MP-26-0577', 'Frasco PET ámbar 250 ml · EN-26-0177'], ens: {peso: null, dureza: null, desint: null, humedad: null}},
  {lote: 'L26-1171', ref: 'SER-C10', sala: 'Cosmética · emulsión', fecha: '2026-11-17', uds: 7200, cad: '2028-05', estado: 'Liberado', paso: 10,
    mp: ['Ácido L-ascórbico · MP-26-0802', 'Ácido ferúlico · MP-26-0544', 'Frasco cuentagotas 30 ml · EN-26-0161'], ens: {peso: null, dureza: null, desint: null, humedad: null}}
];
/* Especificación de controles en proceso (demostración) */
window.ESPEC = {peso: [0.95, 1.05, 'mg', 'Peso medio (±5 % del teórico)'], dureza: [100, 160, 'N', 'Dureza'], desint: [0, 30, 'min', 'Disgregación'], humedad: [0, 5, '%', 'Humedad']};
window.TEORICO = {'MAG-5F': 1300, 'PSP-C1000': 735, 'MAG-BIS': 690, 'COL-SI': null};

/* Los diez pasos del registro de lote electrónico (comprimidos y cápsulas) */
window.PASOS = [
  {t: 'Despeje de línea', s: 'Sala limpia, sin restos del lote anterior, etiqueta de estado «Limpio»', v: true},
  {t: 'Pesada de materias primas', s: 'Cada materia prima pesada en la báscula calibrada y verificada por otra persona', v: true},
  {t: 'Tamizado y mezcla', s: 'Mezclador en V · 20 min a 12 rpm', v: false},
  {t: 'Control de homogeneidad', s: 'Muestra de la mezcla al laboratorio', v: true},
  {t: 'Compresión o encapsulado', s: 'Ajuste de máquina y arranque', v: false},
  {t: 'Controles en proceso', s: 'Peso medio, dureza y disgregación cada 30 min', v: true},
  {t: 'Acondicionamiento', s: 'Blíster o bote, estuche y prospecto con lote y consumo preferente', v: false},
  {t: 'Conciliación de material', s: 'Etiquetas y estuches entregados, usados, destruidos y devueltos', v: true},
  {t: 'Revisión del registro', s: 'Calidad revisa el registro completo y las desviaciones', v: true},
  {t: 'Liberación del lote', s: 'Firma de la directora técnica', v: false}
];

/* Clientes de demostración (nunca nombres reales) */
window.CLIENTES = [
  {c: 'Farmacia Plaza Mayor (demo)', canal: 'Farmacia', zona: 'Madrid'},
  {c: 'Cadena de parafarmacias Norte (demo)', canal: 'Parafarmacia', zona: 'País Vasco'},
  {c: 'Herbolario La Sierra (demo)', canal: 'Herbolario', zona: 'Castilla y León'},
  {c: 'Gran almacén · sección parafarmacia (demo)', canal: 'Gran almacén', zona: 'Madrid'},
  {c: 'Tienda online · 412 pedidos (demo)', canal: 'Tienda online', zona: 'Toda España'},
  {c: 'Distribuidor farmacéutico Levante (demo)', canal: 'Farmacia', zona: 'C. Valenciana'}
];
window.PEDIDOS = [
  {p: 'PV-26-3318', c: 0, lote: 'L26-1187', uds: 240, f: '2026-11-28'}, {p: 'PV-26-3322', c: 1, lote: 'L26-1187', uds: 1800, f: '2026-11-29'},
  {p: 'WEB-18342', c: 4, lote: 'L26-1187', uds: 610, f: '2026-11-30'}, {p: 'PV-26-3341', c: 5, lote: 'L26-1187', uds: 2400, f: '2026-12-02'},
  {p: 'PV-26-3345', c: 3, lote: 'L26-1179', uds: 900, f: '2026-12-03'}, {p: 'PV-26-3350', c: 2, lote: 'L26-1179', uds: 120, f: '2026-12-04'},
  {p: 'PV-26-3352', c: 1, lote: 'L26-1171', uds: 1100, f: '2026-12-04'}, {p: 'WEB-18719', c: 4, lote: 'L26-1171', uds: 380, f: '2026-12-05'}
];
/* Stock de producto terminado: unidades, consumo preferente del lote más antiguo y venta media mensual */
window.STOCK = {
  'MAG-5F': [2423, '2028-11', 2900], 'MAG-BIS': [3160, '2028-09', 1700], 'PSP-250': [185, '2028-05', 1450], 'PSP-C1000': [1971, '2028-04', 1900],
  'LEV-60': [244, '2027-10', 520], 'MUJ-30': [487, '2027-08', 610], 'ASH-60': [1320, '2027-03', 480], 'COL-SI': [96, '2027-02', 640],
  'HAR-CAP': [880, '2027-06', 420], 'HAR-GEL': [2110, '2028-01', 1250], 'SER-C10': [1540, '2027-05', 690], 'RET-30': [445, '2027-12', 330], 'RMQ-30': [760, '2027-04', 380]
};
