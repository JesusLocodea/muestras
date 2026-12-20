/* Zona Viva · datos de la propuesta y de las demos. Todo lo que no lleva fuente es de demostración.
   «Hoy» en todas las demos: lunes 14 de diciembre de 2026 (semana 51). */
window.EMPRESA = {
  slug: 'zona-viva',
  nombre: 'Zona Viva',
  razon: 'Zona Viva, S.L.',
  logo: 'marca/logo.png',
  logoBlanco: 'marca/logo-blanco.png',
  fecha: 'diciembre de 2026',
  marca: {primario: '#51245a', acento: '#fece01', oscuro: '#26102b', panel: '#f4eff5', fuente: 'Poppins', radio: 'medio',
    fuentes: 'Morado #51245a (el color más usado del CSS full-app.min.css y del círculo del logo) y amarillo #fece01 (botones y bloques destacados) de zona-viva.com; Poppins es la tipografía de su web; esquinas de 12 px; logo de wp-content/uploads/2025/12/logotipo.svg y versión blanca de logo-footer-zv.svg'},
  paginas: [
    {id: 'propuesta', t: 'Propuesta', href: 'index.html'},
    {id: 'panel', t: 'Power BI', href: 'panel.html'},
    {id: 'app', t: 'App de montajes', href: 'app.html'},
    {id: 'conecta', t: 'Claude y ChatGPT', href: 'conecta.html'},
    {id: '3d', t: 'Corner en 3D', href: 'modelo3d.html'},
    {id: 'sim', t: 'Diseña con Claude', href: 'gemelo.html'}
  ]
};

/* Tipos de elemento PLV (los nombres son los de su web; medidas, tiempos y materiales, de demostración) */
window.ELEMENTOS = [
  {id: 'EXP-SOB', n: 'Expositor de sobremesa', mat: 'Madera, metacrilato y vinilo', min: 20, nota: 'Se fija al mostrador con adhesivo de doble cara; nunca con tornillos en mobiliario de la tienda.'},
  {id: 'FLOOR', n: 'Expositor de suelo (floorstand)', mat: 'Cartón microcanal o DM lacado', min: 25, nota: 'Nivelar con las patas regulables. Comprobar que no tapa salidas de emergencia.'},
  {id: 'CAB-GON', n: 'Cabecera de góndola', mat: 'DM lacado, metal y PVC impreso', min: 45, nota: 'Retirar la cabecera anterior y devolverla al almacén de la delegación si la marca lo pide.'},
  {id: 'PODIUM', n: 'Podium', mat: 'DM lacado y metacrilato', min: 35, nota: 'El podium giratorio lleva motor de 12 V: probar el giro antes de colocar producto.'},
  {id: 'VITRINA', n: 'Tapizado de vitrina', mat: 'Tela técnica y foam', min: 60, nota: 'Trabajar con guantes. Fotografiar la vitrina vacía antes de empezar.'},
  {id: 'VISUAL', n: 'Visual retroiluminado', mat: 'Bastidor de aluminio, tela tensada y LED', min: 30, nota: 'Conectar al enchufe que indique el encargado. Probar el encendido en la foto final.'},
  {id: 'VINILO', n: 'Vinilo de escaparate', mat: 'Vinilo polimérico', min: 40, nota: 'Limpiar el cristal con alcohol isopropílico. Fuera de horario de apertura si es posible.'},
  {id: 'REGLETA', n: 'Regletas', mat: 'PVC impreso', min: 15, nota: 'Una regleta por balda según el planograma de la marca.'},
  {id: 'LONA', n: 'Lona', mat: 'Lona microperforada', min: 50, nota: 'En altura, siempre dos montadores y escalera homologada.'}
];

/* Campañas (clientes de demostración, nunca nombres reales).
   fact: facturación de la campaña · mPrev: margen previsto al presupuestar · vueltas: montajes repetidos (volver a la tienda) */
window.CAMPANAS = [
  {id: 'CP-26-142', n: 'Navidad · podiums y vitrinas', cliente: 'Marca de perfumería A (demo)', sector: 'Perfumería y cosmética', espacio: 'Grandes almacenes', tiendas: 64, hechas: 51, incid: 3, inicio: '2026-11-23', fin: '2026-12-16', gestor: 'Marta Calvo', elementos: ['PODIUM', 'VITRINA', 'VISUAL'], fact: 186400, mPrev: 34, vueltas: 7, fotosFalta: 9},
  {id: 'CP-26-151', n: 'Dermocosmética invierno · cabeceras', cliente: 'Laboratorio dermocosmético C (demo)', sector: 'Farmacia', espacio: 'Farmacias', tiendas: 210, hechas: 148, incid: 9, inicio: '2026-11-30', fin: '2026-12-22', gestor: 'Pablo Herrero', elementos: ['CAB-GON', 'REGLETA', 'EXP-SOB'], fact: 142800, mPrev: 29, vueltas: 11, fotosFalta: 14},
  {id: 'CP-26-139', n: 'Gafas de sol · floorstands de invierno', cliente: 'Marca de óptica B (demo)', sector: 'Óptica', espacio: 'Centros comerciales', tiendas: 120, hechas: 120, incid: 4, inicio: '2026-11-09', fin: '2026-11-27', gestor: 'Marta Calvo', elementos: ['FLOOR', 'EXP-SOB'], fact: 98600, mPrev: 30, vueltas: 3, fotosFalta: 0},
  {id: 'CP-26-147', n: 'Lanzamiento de móvil · lonas y mesas', cliente: 'Marca de tecnología D (demo)', sector: 'Tecnología', espacio: 'Centros comerciales', tiendas: 38, hechas: 31, incid: 2, inicio: '2026-12-01', fin: '2026-12-17', gestor: 'Andrea Lozano', elementos: ['LONA', 'EXP-SOB'], fact: 71300, mPrev: 27, vueltas: 4, fotosFalta: 5},
  {id: 'CP-26-136', n: 'Shop-in-shop de fragancias', cliente: 'Marca de lujo F (demo)', sector: 'Lujo y joyería', espacio: 'Duty free', tiendas: 6, hechas: 4, incid: 1, inicio: '2026-12-02', fin: '2026-12-18', gestor: 'Andrea Lozano', elementos: ['VITRINA', 'VISUAL', 'PODIUM'], fact: 118500, mPrev: 38, vueltas: 1, fotosFalta: 2},
  {id: 'CP-26-155', n: 'Rebajas de enero · vinilos', cliente: 'Cadena de moda E (demo)', sector: 'Textil', espacio: 'Escaparates de calle', tiendas: 85, hechas: 0, incid: 0, inicio: '2026-12-28', fin: '2027-01-04', gestor: 'Pablo Herrero', elementos: ['VINILO'], fact: 39100, mPrev: 26, vueltas: 0, fotosFalta: 0},
  {id: 'CP-26-149', n: 'Turrones y cava · cabeceras navideñas', cliente: 'Marca de gran consumo G (demo)', sector: 'Gran consumo', espacio: 'Supermercados', tiendas: 140, hechas: 133, incid: 6, inicio: '2026-11-25', fin: '2026-12-15', gestor: 'Pablo Herrero', elementos: ['CAB-GON', 'REGLETA'], fact: 84200, mPrev: 24, vueltas: 9, fotosFalta: 7}
];

/* Montajes de hoy de Raúl Medina, montador de la delegación Madrid Este (para la app).
   piezas y donde van en paralelo: qué se monta y dónde exactamente, según la ficha de la campaña */
window.MONTAJES = [
  {id: 'MT-26-4471', camp: 'CP-26-142', tienda: 'Gran almacén · Madrid Castellana (demo)', dir: 'Planta baja, perfumería, corner 14', ciudad: 'Madrid', hora: '07:30', enc: 'Elena Vidal', estado: 'Hecho', piezas: ['Visual retroiluminado 120 × 180', 'Podium giratorio Ø 60 cm', 'Tapizado de vitrina central'], donde: ['Pared del fondo, centrado sobre el podium', 'Delante del visual, a 40 cm de la pared', 'Vitrina central del corner, tela burdeos'], firma: 'Elena Vidal', inc: []},
  {id: 'MT-26-4472', camp: 'CP-26-142', tienda: 'Gran almacén · Alcalá de Henares (demo)', dir: 'Planta baja, isla de fragancias', ciudad: 'Alcalá de Henares', hora: '10:00', enc: 'Rocío Benítez', estado: 'En curso', piezas: ['Visual retroiluminado 120 × 180', 'Podium giratorio Ø 60 cm', 'Tapizado de vitrina central'], donde: ['Pared del fondo, centrado sobre el podium', 'Delante del visual, a 40 cm de la pared', 'Vitrina central de la isla, tela burdeos'], inc: []},
  {id: 'MT-26-4475', camp: 'CP-26-151', tienda: 'Farmacia Centro Alcalá (demo)', dir: 'Calle Mayor, junto al mostrador', ciudad: 'Alcalá de Henares', hora: '12:00', enc: 'Jorge Salinas', estado: 'Pendiente', piezas: ['Cabecera de góndola 100 cm', '4 regletas de balda', 'Expositor de sobremesa'], donde: ['Cabecera del lineal de dermocosmética', 'Una por balda, de la 1 a la 4', 'Mostrador, a la derecha de la caja'], inc: []},
  {id: 'MT-26-4476', camp: 'CP-26-151', tienda: 'Farmacia Torrejón Plaza (demo)', dir: 'Lineal de dermocosmética', ciudad: 'Torrejón de Ardoz', hora: '13:30', enc: 'Clara Moya', estado: 'Pendiente', piezas: ['Cabecera de góndola 100 cm', '4 regletas de balda', 'Expositor de sobremesa'], donde: ['Cabecera del lineal de dermocosmética', 'Una por balda, de la 1 a la 4', 'Mostrador principal, junto a la báscula'], inc: []},
  {id: 'MT-26-4480', camp: 'CP-26-147', tienda: 'Centro comercial Henares (demo) · tienda de telefonía', dir: 'Planta 1, local 112', ciudad: 'San Fernando de Henares', hora: '16:00', enc: 'Óscar Molina', estado: 'Incidencia', piezas: ['Lona 300 × 200', 'Mesa de demostración'], donde: ['Pared lateral izquierda, a 60 cm del suelo', 'Centro del local, frente a la entrada'], inc: [{tipo: 'Falta material', d: 'La lona llegó con la medida de la campaña anterior (250 × 200). Pedida a fábrica la correcta.', f: '2026-12-11'}]},
  {id: 'MT-26-4483', camp: 'CP-26-149', tienda: 'Supermercado Guadalajara Sur (demo)', dir: 'Pasillo central, cabecera 3', ciudad: 'Guadalajara', hora: '18:00', enc: 'Inés Robles', estado: 'Pendiente', piezas: ['Cabecera de góndola 120 cm', '4 regletas de balda'], donde: ['Cabecera 3 del pasillo central', 'Una por balda, de la 1 a la 4'], inc: []}
];

/* Delegaciones (las 14 con más montajes; la red completa tiene 30).
   mont: montadores · inst: instalaciones en noviembre · pri: % bien a la primera · inc: incidencias por 100 · h: horas por montaje · inf: % informes con fotos en 24 h · falt: % informes con fotos que faltan */
window.DELEG = [
  {n: 'Madrid Centro', z: 'Madrid', mont: 18, inst: 412, pri: 96.1, inc: 2.4, h: 1.6, inf: 97, falt: 2.1},
  {n: 'Madrid Este · Alcalá', z: 'Madrid', mont: 12, inst: 268, pri: 95.2, inc: 3.0, h: 1.7, inf: 94, falt: 3.0},
  {n: 'Barcelona', z: 'Cataluña', mont: 14, inst: 331, pri: 94.8, inc: 3.3, h: 1.8, inf: 91, falt: 4.2},
  {n: 'Valencia', z: 'C. Valenciana', mont: 9, inst: 204, pri: 93.6, inc: 3.9, h: 1.7, inf: 88, falt: 5.1},
  {n: 'Sevilla', z: 'Andalucía', mont: 8, inst: 187, pri: 92.4, inc: 4.6, h: 1.9, inf: 82, falt: 6.8},
  {n: 'Málaga', z: 'Andalucía', mont: 7, inst: 169, pri: 95.9, inc: 2.6, h: 1.6, inf: 93, falt: 2.9},
  {n: 'Bilbao', z: 'País Vasco', mont: 6, inst: 121, pri: 96.7, inc: 2.1, h: 1.5, inf: 96, falt: 1.8},
  {n: 'Zaragoza', z: 'Aragón', mont: 5, inst: 98, pri: 94.1, inc: 3.5, h: 1.7, inf: 90, falt: 4.0},
  {n: 'A Coruña', z: 'Galicia', mont: 5, inst: 92, pri: 90.6, inc: 5.2, h: 2.0, inf: 79, falt: 8.4},
  {n: 'Valladolid', z: 'Castilla y León', mont: 4, inst: 77, pri: 93.5, inc: 3.8, h: 1.8, inf: 87, falt: 4.6},
  {n: 'Las Palmas', z: 'Canarias', mont: 4, inst: 71, pri: 89.4, inc: 6.1, h: 2.2, inf: 74, falt: 9.7},
  {n: 'Palma', z: 'Baleares', mont: 3, inst: 58, pri: 94.8, inc: 3.4, h: 1.8, inf: 89, falt: 4.4},
  {n: 'Lisboa', z: 'Portugal', mont: 5, inst: 96, pri: 92.7, inc: 4.1, h: 1.9, inf: 84, falt: 5.9},
  {n: 'Andorra', z: 'Andorra', mont: 2, inst: 24, pri: 95.8, inc: 2.9, h: 1.7, inf: 92, falt: 3.2}
];

/* Pedidos express en fábrica (los tres centros de producción) */
window.EXPRESS = [
  {p: 'OF-26-0912', camp: 'CP-26-147', pieza: 'Lona 300 × 200 (reposición)', centro: 'Centro 1 · impresión', h: 6, estado: 'En impresión'},
  {p: 'OF-26-0909', camp: 'CP-26-151', pieza: '12 cabeceras de góndola de 100 cm', centro: 'Centro 2 · carpintería', h: 22, estado: 'Lacado'},
  {p: 'OF-26-0905', camp: 'CP-26-136', pieza: '2 podiums giratorios', centro: 'Centro 3 · metal y montaje', h: 30, estado: 'Esperando motor'}
];
