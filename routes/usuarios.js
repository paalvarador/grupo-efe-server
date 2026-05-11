const express = require("express");
const router = express.Router();
const { usuarios } = require("../database/db");

// ─────────────────────────────────────────────
// GET /usuarios
// Lista todos los usuarios activos
// Usado por la Jelou Function (cron 8am)
// ─────────────────────────────────────────────
router.get("/", (req, res) => {
  const activos = usuarios.filter((u) => u.activo);
  res.json({
    total: activos.length,
    usuarios: activos,
  });
});

// ─────────────────────────────────────────────
// GET /usuarios/identificar?numero=+51999999999
// Identifica a un usuario por su número WhatsApp
// Usado por el agente en Brain al recibir mensaje
// ─────────────────────────────────────────────
router.get("/identificar", (req, res) => {
  const { numero } = req.query;

  if (!numero) {
    return res.status(400).json({
      error: "Parámetro requerido: numero",
      ejemplo: "/usuarios/identificar?numero=+51999999999",
    });
  }

  const usuario = usuarios.find(
    (u) => u.whatsapp_number === numero && u.activo
  );

  if (!usuario) {
    return res.status(404).json({
      encontrado: false,
      mensaje: "Usuario no registrado o inactivo",
      numero,
    });
  }

  res.json({
    encontrado: true,
    usuario,
  });
});

// ─────────────────────────────────────────────
// POST /usuarios
// Crea o actualiza un usuario (útil para pruebas)
// ─────────────────────────────────────────────
router.post("/", (req, res) => {
  const { whatsapp_number, nombre, nivel, empresa, region_id, tienda_id } = req.body;

  if (!whatsapp_number || !nombre || !nivel) {
    return res.status(400).json({
      error: "Campos requeridos: whatsapp_number, nombre, nivel",
    });
  }

  const nivelesValidos = ["back_office", "regional", "tienda"];
  if (!nivelesValidos.includes(nivel)) {
    return res.status(400).json({
      error: `Nivel inválido. Valores válidos: ${nivelesValidos.join(", ")}`,
    });
  }

  // Busca si ya existe
  const existente = usuarios.findIndex(
    (u) => u.whatsapp_number === whatsapp_number
  );

  const nuevoUsuario = {
    whatsapp_number,
    nombre,
    nivel,
    empresa: empresa || "Conecta",
    region_id: region_id || null,
    tienda_id: tienda_id || null,
    activo: true,
  };

  if (existente >= 0) {
    usuarios[existente] = nuevoUsuario;
    return res.json({ accion: "actualizado", usuario: nuevoUsuario });
  }

  usuarios.push(nuevoUsuario);
  res.status(201).json({ accion: "creado", usuario: nuevoUsuario });
});

// ─────────────────────────────────────────────
// PATCH /usuarios/:numero/nivel
// Cambia el nivel de un usuario (para pruebas rápidas)
// Ej: PATCH /usuarios/+51999999999/nivel  body: { nivel: "regional", region_id: "R3" }
// ─────────────────────────────────────────────
router.patch("/:numero/nivel", (req, res) => {
  const numero = decodeURIComponent(req.params.numero);
  const { nivel, region_id, tienda_id } = req.body;

  const usuario = usuarios.find((u) => u.whatsapp_number === numero);
  if (!usuario) {
    return res.status(404).json({ error: "Usuario no encontrado", numero });
  }

  const nivelesValidos = ["back_office", "regional", "tienda"];
  if (!nivelesValidos.includes(nivel)) {
    return res.status(400).json({
      error: `Nivel inválido. Valores válidos: ${nivelesValidos.join(", ")}`,
    });
  }

  usuario.nivel = nivel;
  usuario.region_id = region_id || null;
  usuario.tienda_id = tienda_id || null;

  res.json({
    mensaje: `✅ Rol actualizado correctamente`,
    usuario,
  });
});

module.exports = router;