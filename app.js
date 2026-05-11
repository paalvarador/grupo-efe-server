const express = require("express");
const cors = require("cors");

const usuariosRouter = require('./routes/usuarios');
const ventasRouter = require("./routes/ventas");

const app = express();

// ─────────────────────────────────────────────
// Middlewares
// ─────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Logger simple para ver cada request en consola
app.use((req, res, next) => {
  const ts = new Date().toISOString().slice(11, 19);
  console.log(`[${ts}] ${req.method} ${req.url}`);
  next();
});

// ─────────────────────────────────────────────
// Health check
// ─────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    nombre: "Mock API — Clicksense Grupo EFE",
    version: "1.0.0",
    estado: "online",
    endpoints: {
      health:     "GET  /health",
      usuarios: {
        listar:      "GET  /usuarios",
        identificar: "GET  /usuarios/identificar?numero=+51999999999",
        crear:       "POST /usuarios",
        cambiarRol:  "PATCH /usuarios/:numero/nivel",
      },
      ventas: {
        backOffice: "GET  /ventas/back-office",
        regional:   "GET  /ventas/regional/:region_id",
        tienda:     "GET  /ventas/tienda/:tienda_slug",
        alertas:    "GET  /ventas/alertas/top3?nivel=back_office",
        categorias: "GET  /ventas/categorias",
      },
    },
    params_utiles: {
      "?fecha=YYYY-MM-DD": "Filtra por fecha",
      "?categoria=VIDEO":  "Filtra por categoría específica",
      "?tienda=Trujillo":  "Filtra por tienda (búsqueda parcial)",
      "?orden=asc":        "Ordena tiendas de peor a mejor (asc) o mejor a peor (desc)",
      "?n=5":              "Cambia el top N de alertas",
    },
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ─────────────────────────────────────────────
// Rutas
// ─────────────────────────────────────────────
app.use("/usuarios", usuariosRouter);
app.use("/ventas", ventasRouter);

// ─────────────────────────────────────────────
// 404
// ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint no encontrado",
    url: req.url,
    sugerencia: "Visita GET / para ver todos los endpoints disponibles",
  });
});

module.exports = app;