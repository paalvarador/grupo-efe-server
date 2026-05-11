// ============================================================
// MOCK DATABASE — Grupo EFE / Clicksense
// Datos reales extraídos de reportes del 17/03/2026
// ============================================================

// -----------------------------------------------------------
// TABLA: usuarios (simula Datum v2)
// Cambia tu número aquí para probar distintos roles
// -----------------------------------------------------------
const usuarios = [
  {
    whatsapp_number: "+593964041045", // 👈 PON TU NÚMERO AQUÍ
    nombre: "Roberto Guaman",
    nivel: "back_office",           // Cambia a: back_office | regional | tienda
    empresa: "Conecta",
    region_id: null,
    tienda_id: null,
    activo: true
  },
  // Puedes duplicar tu número con otro nivel para pruebas rápidas
  // (descomenta la fila que necesitas probar)
  // {
  //   whatsapp_number: "+51999999999",
  //   nombre: "Roberto Guaman",
  //   nivel: "regional",
  //   empresa: "Conecta",
  //   region_id: "R3",
  //   tienda_id: null,
  //   activo: true
  // },
  // {
  //   whatsapp_number: "+51999999999",
  //   nombre: "Roberto Guaman",
  //   nivel: "tienda",
  //   empresa: "EFE",
  //   region_id: "R3",
  //   tienda_id: "Trujillo I - EFE",
  //   activo: true
  // },

  // Usuarios de ejemplo para la demo
  { whatsapp_number: "+51900000001", nombre: "Carlos Mendoza",      nivel: "back_office", empresa: "Conecta",     region_id: null,   tienda_id: null,               activo: true },
  { whatsapp_number: "+51900000002", nombre: "Ana Torres",          nivel: "regional",    empresa: "Conecta",     region_id: "R3",   tienda_id: null,               activo: true },
  { whatsapp_number: "+51900000003", nombre: "Luis Paredes",        nivel: "regional",    empresa: "Conecta",     region_id: "R1",   tienda_id: null,               activo: true },
  { whatsapp_number: "+51900000004", nombre: "Maria Quispe",        nivel: "regional",    empresa: "Efectiva",    region_id: "R5",   tienda_id: null,               activo: true },
  { whatsapp_number: "+51900000005", nombre: "Juan Flores",         nivel: "tienda",      empresa: "EFE",         region_id: "R3",   tienda_id: "Trujillo I - EFE", activo: true },
  { whatsapp_number: "+51900000006", nombre: "Rosa Huanca",         nivel: "tienda",      empresa: "La Curacao",  region_id: "R3",   tienda_id: "Chimbote - LC",    activo: true }
];

// -----------------------------------------------------------
// TABLA: regiones
// -----------------------------------------------------------
const regiones = [
  { region_id: "R1", nombre: "Región 1", empresa: "Conecta" },
  { region_id: "R2", nombre: "Región 2", empresa: "Conecta" },
  { region_id: "R3", nombre: "Región 3", empresa: "Conecta" },
  { region_id: "R4", nombre: "Región 4", empresa: "Conecta" },
  { region_id: "R5", nombre: "Región 5", empresa: "Conecta" },
  { region_id: "R6", nombre: "Región 6", empresa: "Conecta" },
  { region_id: "R7", nombre: "Región 7", empresa: "Conecta" },
  { region_id: "R8", nombre: "Región 8", empresa: "Conecta" },
  { region_id: "R9", nombre: "Región 9", empresa: "Conecta" }
];

// -----------------------------------------------------------
// VENTAS: Back Office — vista completa de la compañía
// -----------------------------------------------------------
const ventasBackOffice = {
  fecha_corte: "2026-03-17",
  hora_corte: "15:37",
  nivel: "back_office",
  resumen: {
    venta_dia_miles: 1044.8,
    venta_mes_miles: 53616.5,
    avance_dia_pct: 27,
    avance_mes_pct: 91,
    variacion_vs_25_dia_pct: -36,
    variacion_vs_24_dia_pct: 0
  },
  regiones: [
    { id: "CENTRAL", nombre: "Central",   venta_dia_miles: 114.3, venta_mes_miles: 3932.1,  var_vs_25_dia_pct: -82, var_vs_24_dia_pct: -46 },
    { id: "R1",      nombre: "Región 1",  venta_dia_miles: 76.7,  venta_mes_miles: 4418.0,  var_vs_25_dia_pct: -5,  var_vs_24_dia_pct: 17  },
    { id: "R2",      nombre: "Región 2",  venta_dia_miles: 97.1,  venta_mes_miles: 5765.6,  var_vs_25_dia_pct: -27, var_vs_24_dia_pct: 25  },
    { id: "R3",      nombre: "Región 3",  venta_dia_miles: 160.6, venta_mes_miles: 7408.5,  var_vs_25_dia_pct: -23, var_vs_24_dia_pct: 68  },
    { id: "R4",      nombre: "Región 4",  venta_dia_miles: 86.6,  venta_mes_miles: 4344.6,  var_vs_25_dia_pct: 21,  var_vs_24_dia_pct: 57  },
    { id: "R5",      nombre: "Región 5",  venta_dia_miles: 88.0,  venta_mes_miles: 5791.9,  var_vs_25_dia_pct: -15, var_vs_24_dia_pct: 5   },
    { id: "R6",      nombre: "Región 6",  venta_dia_miles: 114.2, venta_mes_miles: 5185.0,  var_vs_25_dia_pct: 20,  var_vs_24_dia_pct: 15  },
    { id: "R7",      nombre: "Región 7",  venta_dia_miles: 59.6,  venta_mes_miles: 5483.8,  var_vs_25_dia_pct: -28, var_vs_24_dia_pct: -58 },
    { id: "R8",      nombre: "Región 8",  venta_dia_miles: 133.8, venta_mes_miles: 6142.2,  var_vs_25_dia_pct: 31,  var_vs_24_dia_pct: 56  },
    { id: "R9",      nombre: "Región 9",  venta_dia_miles: 113.7, venta_mes_miles: 5149.8,  var_vs_25_dia_pct: -13, var_vs_24_dia_pct: -13 }
  ],
  categorias: [
    { nombre: "LINEA BLANCA",             venta_dia_miles: 369.2, venta_mes_miles: 18043.7, var_vs_25_dia_pct: -1,  var_vs_24_dia_pct: -8  },
    { nombre: "COMPUTO",                  venta_dia_miles: 205.4, venta_mes_miles: 12331.3, var_vs_25_dia_pct: 14,  var_vs_24_dia_pct: -28 },
    { nombre: "VIDEO",                    venta_dia_miles: 136.3, venta_mes_miles: 6798.5,  var_vs_25_dia_pct: -80, var_vs_24_dia_pct: 18  },
    { nombre: "MOTOS",                    venta_dia_miles: 58.9,  venta_mes_miles: 4221.7,  var_vs_25_dia_pct: -52, var_vs_24_dia_pct: 188 },
    { nombre: "TELEFONIA",                venta_dia_miles: 65.3,  venta_mes_miles: 4046.1,  var_vs_25_dia_pct: -34, var_vs_24_dia_pct: -17 },
    { nombre: "GARANTIA Y SEGUROS",       venta_dia_miles: 25.4,  venta_mes_miles: 1564.6,  var_vs_25_dia_pct: -18, var_vs_24_dia_pct: 13  },
    { nombre: "SERVICIOS",                venta_dia_miles: 30.9,  venta_mes_miles: 1637.0,  var_vs_25_dia_pct: -16, var_vs_24_dia_pct: 37  },
    { nombre: "PADS",                     venta_dia_miles: 37.9,  venta_mes_miles: 2130.3,  var_vs_25_dia_pct: -10, var_vs_24_dia_pct: 4   },
    { nombre: "AUDIO",                    venta_dia_miles: 16.8,  venta_mes_miles: 1131.9,  var_vs_25_dia_pct: -30, var_vs_24_dia_pct: -30 },
    { nombre: "HOGAR",                    venta_dia_miles: 36.0,  venta_mes_miles: 929.0,   var_vs_25_dia_pct: 208, var_vs_24_dia_pct: 66  },
    { nombre: "ACCESORIOS TECNOLOGICOS",  venta_dia_miles: 52.7,  venta_mes_miles: 301.5,   var_vs_25_dia_pct: 970, var_vs_24_dia_pct: 557 },
    { nombre: "DIGITAL",                  venta_dia_miles: 8.7,   venta_mes_miles: 391.2,   var_vs_25_dia_pct: 64,  var_vs_24_dia_pct: -35 }
  ],
  alertas_top3: [
    { entidad: "VIDEO",     tipo: "categoria", var_vs_25_dia_pct: -80, mensaje: "Mayor caída vs 2025" },
    { entidad: "MOTOS",     tipo: "categoria", var_vs_25_dia_pct: -52, mensaje: "Segunda mayor caída vs 2025" },
    { entidad: "TELEFONIA", tipo: "categoria", var_vs_25_dia_pct: -34, mensaje: "Tercera mayor caída vs 2025" }
  ]
};

// -----------------------------------------------------------
// VENTAS: por Región (R3 con datos completos)
// -----------------------------------------------------------
const ventasPorRegion = {
  R3: {
    fecha_corte: "2026-03-17",
    hora_corte: "15:37",
    nivel: "regional",
    region_id: "R3",
    nombre_region: "Región 3",
    resumen: {
      venta_dia_miles: 166.0,
      venta_mes_miles: 7713.4,
      avance_dia_pct: 35,
      avance_mes_pct: 99,
      variacion_vs_25_dia_pct: -24,
      variacion_vs_24_dia_pct: 74
    },
    tiendas: [
      { nombre: "Trujillo I - EFE",        venta_dia_miles: 34.5, venta_mes_miles: 869.5,  var_vs_25_dia_pct: 43,   var_vs_24_dia_pct: 74   },
      { nombre: "TRUJILLO - LC",            venta_dia_miles: 34.9, venta_mes_miles: 1191.0, var_vs_25_dia_pct: 15,   var_vs_24_dia_pct: 202  },
      { nombre: "Chimbote - LC",            venta_dia_miles: 14.9, venta_mes_miles: 552.8,  var_vs_25_dia_pct: 21,   var_vs_24_dia_pct: 98   },
      { nombre: "Huaraz - LC",              venta_dia_miles: 9.2,  venta_mes_miles: 336.8,  var_vs_25_dia_pct: -4,   var_vs_24_dia_pct: 163  },
      { nombre: "Huaral - LC",              venta_dia_miles: 9.3,  venta_mes_miles: 341.6,  var_vs_25_dia_pct: -18,  var_vs_24_dia_pct: 81   },
      { nombre: "Chimbote - EFE",           venta_dia_miles: 8.9,  venta_mes_miles: 536.5,  var_vs_25_dia_pct: -34,  var_vs_24_dia_pct: 92   },
      { nombre: "Viru - LC",                venta_dia_miles: 8.4,  venta_mes_miles: 237.1,  var_vs_25_dia_pct: 36,   var_vs_24_dia_pct: 111  },
      { nombre: "Huaraz - EFE",             venta_dia_miles: 5.8,  venta_mes_miles: 321.3,  var_vs_25_dia_pct: -46,  var_vs_24_dia_pct: 722  },
      { nombre: "Trujillo - MC",            venta_dia_miles: 5.4,  venta_mes_miles: 196.7,  var_vs_25_dia_pct: -30,  var_vs_24_dia_pct: null },
      { nombre: "Trujillo II - EFE",        venta_dia_miles: 5.0,  venta_mes_miles: 298.6,  var_vs_25_dia_pct: 0,    var_vs_24_dia_pct: 74   },
      { nombre: "Barranca - EFE",           venta_dia_miles: 4.1,  venta_mes_miles: 405.3,  var_vs_25_dia_pct: -84,  var_vs_24_dia_pct: 119  },
      { nombre: "Chimbote II - EFE",        venta_dia_miles: 4.5,  venta_mes_miles: 104.2,  var_vs_25_dia_pct: null, var_vs_24_dia_pct: -20  },
      { nombre: "Huamachuco - LC",          venta_dia_miles: 5.4,  venta_mes_miles: 141.2,  var_vs_25_dia_pct: -68,  var_vs_24_dia_pct: 23   },
      { nombre: "Huacho - LC",              venta_dia_miles: 3.8,  venta_mes_miles: 283.9,  var_vs_25_dia_pct: -14,  var_vs_24_dia_pct: null },
      { nombre: "Barranca - LC",            venta_dia_miles: 1.7,  venta_mes_miles: 318.7,  var_vs_25_dia_pct: -91,  var_vs_24_dia_pct: 78   },
      { nombre: "Huacho - EFE",             venta_dia_miles: 2.9,  venta_mes_miles: 469.0,  var_vs_25_dia_pct: -45,  var_vs_24_dia_pct: -75  },
      { nombre: "Huaral - EFE",             venta_dia_miles: 1.6,  venta_mes_miles: 259.0,  var_vs_25_dia_pct: -48,  var_vs_24_dia_pct: 22   },
      { nombre: "Casa Grande - EFE",        venta_dia_miles: 2.8,  venta_mes_miles: 104.8,  var_vs_25_dia_pct: -14,  var_vs_24_dia_pct: -38  },
      { nombre: "Huamachuco - EFE",         venta_dia_miles: 0.8,  venta_mes_miles: 317.9,  var_vs_25_dia_pct: 803,  var_vs_24_dia_pct: 28   },
      { nombre: "Trujillo II - LC",         venta_dia_miles: 1.2,  venta_mes_miles: 209.7,  var_vs_25_dia_pct: -78,  var_vs_24_dia_pct: -78  },
      { nombre: "Chancay - LC",             venta_dia_miles: 0.9,  venta_mes_miles: 61.0,   var_vs_25_dia_pct: null, var_vs_24_dia_pct: null },
      { nombre: "Caraz Itinerante - EFE",   venta_dia_miles: 0.0,  venta_mes_miles: 33.2,   var_vs_25_dia_pct: null, var_vs_24_dia_pct: null },
      { nombre: "Chancay Itinerante - EFE", venta_dia_miles: 0.0,  venta_mes_miles: 0.0,    var_vs_25_dia_pct: -100, var_vs_24_dia_pct: null },
      { nombre: "Huarmey Itinerante - LC",  venta_dia_miles: 0.2,  venta_mes_miles: 15.4,   var_vs_25_dia_pct: null, var_vs_24_dia_pct: null },
      { nombre: "Huaraz - MC",              venta_dia_miles: 0.0,  venta_mes_miles: 108.3,  var_vs_25_dia_pct: null, var_vs_24_dia_pct: null }
    ],
    categorias: [
      { nombre: "LINEA BLANCA",       venta_dia_miles: 72.2,  venta_mes_miles: 2591.0, var_vs_25_dia_pct: 23,   var_vs_24_dia_pct: 80   },
      { nombre: "COMPUTO",            venta_dia_miles: 27.9,  venta_mes_miles: 1198.2, var_vs_25_dia_pct: -4,   var_vs_24_dia_pct: 9    },
      { nombre: "VIDEO",              venta_dia_miles: 18.0,  venta_mes_miles: 1032.1, var_vs_25_dia_pct: -33,  var_vs_24_dia_pct: 120  },
      { nombre: "MOTOS",              venta_dia_miles: 16.4,  venta_mes_miles: 1311.3, var_vs_25_dia_pct: -76,  var_vs_24_dia_pct: null },
      { nombre: "TELEFONIA",          venta_dia_miles: 10.8,  venta_mes_miles: 568.2,  var_vs_25_dia_pct: 75,   var_vs_24_dia_pct: 76   },
      { nombre: "PADS",               venta_dia_miles: 6.2,   venta_mes_miles: 297.7,  var_vs_25_dia_pct: 26,   var_vs_24_dia_pct: 274  },
      { nombre: "SERVICIOS",          venta_dia_miles: 5.4,   venta_mes_miles: 271.0,  var_vs_25_dia_pct: -43,  var_vs_24_dia_pct: 36   },
      { nombre: "GARANTIA Y SEGUROS", venta_dia_miles: 2.2,   venta_mes_miles: 200.4,  var_vs_25_dia_pct: -32,  var_vs_24_dia_pct: -12  },
      { nombre: "HOGAR",              venta_dia_miles: 3.2,   venta_mes_miles: 78.1,   var_vs_25_dia_pct: 1171, var_vs_24_dia_pct: -3   },
      { nombre: "AUDIO",              venta_dia_miles: 2.8,   venta_mes_miles: 124.2,  var_vs_25_dia_pct: -34,  var_vs_24_dia_pct: -13  }
    ],
    alertas_top3: [
      { entidad: "MOTOS",          tipo: "categoria", var_vs_25_dia_pct: -76, mensaje: "Mayor caída vs 2025" },
      { entidad: "VIDEO",          tipo: "categoria", var_vs_25_dia_pct: -33, mensaje: "Segunda mayor caída vs 2025" },
      { entidad: "Barranca - EFE", tipo: "tienda",    var_vs_25_dia_pct: -84, mensaje: "Tienda con mayor caída del día" }
    ]
  },
  // Regiones R1..R9 con datos resumidos (expandir cuando EFE provea data real)
  R1: { fecha_corte: "2026-03-17", nivel: "regional", region_id: "R1", nombre_region: "Región 1", resumen: { venta_dia_miles: 76.7,  venta_mes_miles: 4418.0, avance_dia_pct: 32, avance_mes_pct: 88, variacion_vs_25_dia_pct: -5,  variacion_vs_24_dia_pct: 17  }, tiendas: [], categorias: [], alertas_top3: [] },
  R2: { fecha_corte: "2026-03-17", nivel: "regional", region_id: "R2", nombre_region: "Región 2", resumen: { venta_dia_miles: 97.1,  venta_mes_miles: 5765.6, avance_dia_pct: 29, avance_mes_pct: 93, variacion_vs_25_dia_pct: -27, variacion_vs_24_dia_pct: 25  }, tiendas: [], categorias: [], alertas_top3: [] },
  R4: { fecha_corte: "2026-03-17", nivel: "regional", region_id: "R4", nombre_region: "Región 4", resumen: { venta_dia_miles: 86.6,  venta_mes_miles: 4344.6, avance_dia_pct: 38, avance_mes_pct: 95, variacion_vs_25_dia_pct: 21,  variacion_vs_24_dia_pct: 57  }, tiendas: [], categorias: [], alertas_top3: [] },
  R5: { fecha_corte: "2026-03-17", nivel: "regional", region_id: "R5", nombre_region: "Región 5", resumen: { venta_dia_miles: 88.0,  venta_mes_miles: 5791.9, avance_dia_pct: 30, avance_mes_pct: 90, variacion_vs_25_dia_pct: -15, variacion_vs_24_dia_pct: 5   }, tiendas: [], categorias: [], alertas_top3: [] },
  R6: { fecha_corte: "2026-03-17", nivel: "regional", region_id: "R6", nombre_region: "Región 6", resumen: { venta_dia_miles: 114.2, venta_mes_miles: 5185.0, avance_dia_pct: 40, avance_mes_pct: 97, variacion_vs_25_dia_pct: 20,  variacion_vs_24_dia_pct: 15  }, tiendas: [], categorias: [], alertas_top3: [] },
  R7: { fecha_corte: "2026-03-17", nivel: "regional", region_id: "R7", nombre_region: "Región 7", resumen: { venta_dia_miles: 59.6,  venta_mes_miles: 5483.8, avance_dia_pct: 22, avance_mes_pct: 85, variacion_vs_25_dia_pct: -28, variacion_vs_24_dia_pct: -58 }, tiendas: [], categorias: [], alertas_top3: [] },
  R8: { fecha_corte: "2026-03-17", nivel: "regional", region_id: "R8", nombre_region: "Región 8", resumen: { venta_dia_miles: 133.8, venta_mes_miles: 6142.2, avance_dia_pct: 42, avance_mes_pct: 98, variacion_vs_25_dia_pct: 31,  variacion_vs_24_dia_pct: 56  }, tiendas: [], categorias: [], alertas_top3: [] },
  R9: { fecha_corte: "2026-03-17", nivel: "regional", region_id: "R9", nombre_region: "Región 9", resumen: { venta_dia_miles: 113.7, venta_mes_miles: 5149.8, avance_dia_pct: 35, avance_mes_pct: 92, variacion_vs_25_dia_pct: -13, variacion_vs_24_dia_pct: -13 }, tiendas: [], categorias: [], alertas_top3: [] }
};

// -----------------------------------------------------------
// VENTAS: por Tienda
// -----------------------------------------------------------
const ventasPorTienda = {
  "trujillo-i-efe": {
    fecha_corte: "2026-03-17", nivel: "tienda",
    tienda_id: "Trujillo I - EFE", region_id: "R3", empresa: "EFE",
    resumen: { venta_dia_miles: 34.5, venta_mes_miles: 869.5, avance_dia_pct: null, avance_mes_pct: null, variacion_vs_25_dia_pct: 43, variacion_vs_24_dia_pct: 74 },
    categorias: [
      { nombre: "LINEA BLANCA",       var_vs_25_dia_pct: 23,  var_vs_24_dia_pct: 80,  aporte_estimado_pct: 43 },
      { nombre: "COMPUTO",            var_vs_25_dia_pct: -4,  var_vs_24_dia_pct: 9,   aporte_estimado_pct: 17 },
      { nombre: "VIDEO",              var_vs_25_dia_pct: -33, var_vs_24_dia_pct: 120, aporte_estimado_pct: 11 },
      { nombre: "SERVICIOS",          var_vs_25_dia_pct: -43, var_vs_24_dia_pct: 36,  aporte_estimado_pct: 3  },
      { nombre: "GARANTIA Y SEGUROS", var_vs_25_dia_pct: -32, var_vs_24_dia_pct: -12, aporte_estimado_pct: 1  }
    ],
    alertas_top3: [
      { entidad: "VIDEO",              tipo: "categoria", var_vs_25_dia_pct: -33, mensaje: "Caída vs 2025" },
      { entidad: "SERVICIOS",          tipo: "categoria", var_vs_25_dia_pct: -43, mensaje: "Caída vs 2025" },
      { entidad: "GARANTIA Y SEGUROS", tipo: "categoria", var_vs_25_dia_pct: -32, mensaje: "Caída vs 2025" }
    ]
  },
  "chimbote-lc": {
    fecha_corte: "2026-03-17", nivel: "tienda",
    tienda_id: "Chimbote - LC", region_id: "R3", empresa: "La Curacao",
    resumen: { venta_dia_miles: 14.9, venta_mes_miles: 552.8, avance_dia_pct: null, avance_mes_pct: null, variacion_vs_25_dia_pct: 21, variacion_vs_24_dia_pct: 98 },
    categorias: [
      { nombre: "LINEA BLANCA", var_vs_25_dia_pct: 23,  var_vs_24_dia_pct: 80,  aporte_estimado_pct: 43 },
      { nombre: "COMPUTO",      var_vs_25_dia_pct: -4,  var_vs_24_dia_pct: 9,   aporte_estimado_pct: 17 },
      { nombre: "VIDEO",        var_vs_25_dia_pct: -33, var_vs_24_dia_pct: 120, aporte_estimado_pct: 11 }
    ],
    alertas_top3: [
      { entidad: "VIDEO",    tipo: "categoria", var_vs_25_dia_pct: -33, mensaje: "Caída vs 2025" },
      { entidad: "COMPUTO",  tipo: "categoria", var_vs_25_dia_pct: -4,  mensaje: "Leve caída vs 2025" },
      { entidad: "SERVICIOS",tipo: "categoria", var_vs_25_dia_pct: -10, mensaje: "Oportunidad de mejora" }
    ]
  },
  "barranca-efe": {
    fecha_corte: "2026-03-17", nivel: "tienda",
    tienda_id: "Barranca - EFE", region_id: "R3", empresa: "EFE",
    resumen: { venta_dia_miles: 4.1, venta_mes_miles: 405.3, avance_dia_pct: null, avance_mes_pct: null, variacion_vs_25_dia_pct: -84, variacion_vs_24_dia_pct: 119 },
    categorias: [],
    alertas_top3: [
      { entidad: "VENTA DIA", tipo: "resumen", var_vs_25_dia_pct: -84, mensaje: "Fuerte caída vs 2025" }
    ]
  }
};

// -----------------------------------------------------------
// CATÁLOGO de categorías
// -----------------------------------------------------------
const catalogoCategorias = [
  "LINEA BLANCA","COMPUTO","VIDEO","MOTOS","TELEFONIA","PADS","SERVICIOS",
  "GARANTIA Y SEGUROS","HOGAR","AUDIO","ACCESORIOS TECNOLOGICOS","DIGITAL",
  "DEPORTE","OTROS","OPERADOR MOVIL","BELLEZA Y SALUD","MEJORAMIENTO DEL HOGAR",
  "NO COMERCIAL","TECNOLOGIA","MODA HOMBRE","ELECTROHOGAR","BEBE Y JUGUETES",
  "MODA INFANTIL","LIBRERIA"
];

module.exports = { usuarios, regiones, ventasBackOffice, ventasPorRegion, ventasPorTienda, catalogoCategorias };