// src/routes/comentario.routes.js
import { Router } from "express";
import { body, query } from "express-validator";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

import {
  crearComentarioController,
  listarComentariosPorTareaController,
  eliminarComentarioController,
} from "../controllers/comentario.controller.js";

const router = Router();

// POST /api/comentarios
router.post(
  "/",
  requireAuth,
  [
    body("texto").notEmpty().withMessage("El texto es obligatorio"),
    body("tareaId").notEmpty().withMessage("El tareaId es obligatorio"),
    validate,
  ],
  crearComentarioController
);

// GET /api/comentarios?tareaId=xxx
router.get(
  "/",
  requireAuth,
  [query("tareaId").notEmpty().withMessage("tareaId es requerido"), validate],
  listarComentariosPorTareaController
);

// DELETE /api/comentarios/:id
router.delete("/:id", requireAuth, eliminarComentarioController);

export default router;
