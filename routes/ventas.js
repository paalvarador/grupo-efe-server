const express = require("express");
const router = express.Router();
const {
  ventasBackOffice,
  ventasPorRegion,
  ventasPorTienda,
  catalogoCategorias,
} = require("../database/db");

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

/** Aplica filtro de fecha si se pasa ?fecha=YYYY-MM-DD */
function aplicarFecha(datos, fecha) {
  if (!fecha) return datos;
  return { ...datos, fecha_corte: fecha };
}

/** Calcula el top N de alertas ordenando por variación vs 2025 */
function calcularAlertas(items, campo, n = 3) {
  return [...items]
    .filter((i) => i[campo] !== null && i[campo] !== undefined)
    .sort((a, b) => a[campo] - b[campo])
    .slice(0, n)
    .map((i) => ({
      entidad: i.nombre || i.id,
      tipo: i.tienda_id ? "tienda" : "categoria",
      var_vs_25_dia_pct: i[campo],
      mensaje: "Mayor oportunidad de mejora",
    }));
}

// ─────────────────────────────────────────────────────────────
// GET /ventas/back-office
// Vista completa: toda la compañía, todas las regiones
// ─────────────────────────────────────────────────────────────
router.get("/back-office", (req, res) => {
  const { fecha, categoria } = req.query;
  let datos = aplicarFecha(ventasBackOffice, fecha);

  // Filtrar por categoría si se pide
  if (categoria) {
    const cat = datos.categorias.find(
      (c) => c.nombre.toLowerCase() === categoria.toLowerCase()
    );
    if (!cat) {
      return res.status(404).json({
        error: `Categoría "${categoria}" no encontrada`,
        categorias_disponibles: catalogoCategorias,
      });
    }
    return res.json({ ...datos, categorias: [cat], filtro: { categoria } });
  }

  res.json(datos);
});

// ─────────────────────────────────────────────────────────────
// GET /ventas/regional/:region_id
// Vista regional: tiendas y categorías de la región
// ─────────────────────────────────────────────────────────────
router.get("/regional/:region_id", (req, res) => {
  const regionId = req.params.region_id.toUpperCase();
  const { fecha, categoria, tienda, orden } = req.query;

  const region = ventasPorRegion[regionId];
  if (!region) {
    return res.status(404).json({
      error: `Región "${regionId}" no encontrada`,
      regiones_disponibles: Object.keys(ventasPorRegion),
    });
  }

  let datos = aplicarFecha(region, fecha);

  // Filtrar por categoría específica
  if (categoria) {
    const cat = datos.categorias.find(
      (c) => c.nombre.toLowerCase() === categoria.toLowerCase()
    );
    if (!cat) {
      return res.status(404).json({
        error: `Categoría "${categoria}" no encontrada en ${regionId}`,
      });
    }
    return res.json({ ...datos, categorias: [cat], tiendas: [], filtro: { categoria } });
  }

  // Filtrar por tienda específica dentro de la región
  if (tienda) {
    const tda = datos.tiendas.find((t) =>
      t.nombre.toLowerCase().includes(tienda.toLowerCase())
    );
    if (!tda) {
      return res.status(404).json({
        error: `Tienda "${tienda}" no encontrada en ${regionId}`,
        tiendas_disponibles: datos.tiendas.map((t) => t.nombre),
      });
    }
    return res.json({ ...datos, tiendas: [tda], categorias: [], filtro: { tienda } });
  }

  // Ordenar tiendas: ?orden=asc (peor primero) | desc (mejor primero)
  if (orden && datos.tiendas.length > 0) {
    datos = {
      ...datos,
      tiendas: [...datos.tiendas].sort((a, b) =>
        orden === "asc"
          ? (a.var_vs_25_dia_pct ?? 0) - (b.var_vs_25_dia_pct ?? 0)
          : (b.var_vs_25_dia_pct ?? 0) - (a.var_vs_25_dia_pct ?? 0)
      ),
    };
  }

  res.json(datos);
});

// ─────────────────────────────────────────────────────────────
// GET /ventas/tienda/:tienda_slug
// Vista de tienda: categorías y métricas de la tienda
// ─────────────────────────────────────────────────────────────
router.get("/tienda/:tienda_slug", (req, res) => {
  const slug = req.params.tienda_slug.toLowerCase();
  const { fecha, categoria } = req.query;

  const tienda = ventasPorTienda[slug];
  if (!tienda) {
    return res.status(404).json({
      error: `Tienda "${slug}" no encontrada`,
      tiendas_disponibles: Object.keys(ventasPorTienda),
      nota: "El slug se forma convirtiendo el nombre a minúsculas y reemplazando espacios y guiones por '-'. Ej: 'Trujillo I - EFE' → 'trujillo-i-efe'",
    });
  }

  let datos = aplicarFecha(tienda, fecha);

  if (categoria) {
    const cat = datos.categorias.find(
      (c) => c.nombre.toLowerCase() === categoria.toLowerCase()
    );
    if (!cat) {
      return res.status(404).json({
        error: `Categoría "${categoria}" no encontrada en esta tienda`,
      });
    }
    return res.json({ ...datos, categorias: [cat], filtro: { categoria } });
  }

  res.json(datos);
});

// ─────────────────────────────────────────────────────────────
// GET /ventas/alertas/top3?nivel=back_office&region_id=R3
// Top 3 alertas (categorías/tiendas con mayor caída vs 2025)
// ─────────────────────────────────────────────────────────────
router.get("/alertas/top3", (req, res) => {
  const { nivel, region_id, n } = req.query;
  const topN = parseInt(n) || 3;

  if (nivel === "back_office") {
    return res.json({
      scope: "compania",
      alertas: ventasBackOffice.alertas_top3.slice(0, topN),
    });
  }

  if (nivel === "regional" && region_id) {
    const region = ventasPorRegion[region_id.toUpperCase()];
    if (!region) {
      return res.status(404).json({ error: `Región ${region_id} no encontrada` });
    }
    return res.json({
      scope: `region_${region_id}`,
      alertas: region.alertas_top3.slice(0, topN),
    });
  }

  res.status(400).json({
    error: "Parámetros requeridos: nivel + region_id (si nivel=regional)",
    ejemplos: [
      "/ventas/alertas/top3?nivel=back_office",
      "/ventas/alertas/top3?nivel=regional&region_id=R3",
    ],
  });
});

// ─────────────────────────────────────────────────────────────
// GET /ventas/categorias
// Catálogo completo de categorías disponibles
// ─────────────────────────────────────────────────────────────
router.get("/categorias", (req, res) => {
  res.json({
    total: catalogoCategorias.length,
    categorias: catalogoCategorias,
  });
});

module.exports = router;