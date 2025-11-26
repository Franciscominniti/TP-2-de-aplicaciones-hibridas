import { Router } from "express";
import { body, query } from "express-validator";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

import {
  crearTareaController,
  listarTareasPorProyectoController,
  obtenerTareaController,
  actualizarTareaController,
  eliminarTareaController,
} from "../controllers/tarea.controller.js";

const router = Router();

// POST /api/tareas
router.post(
  "/",
  requireAuth,
  [
    body("titulo").notEmpty().withMessage("El título es obligatorio"),
    body("proyectoId").notEmpty().withMessage("El proyectoId es obligatorio"),
    validate,
  ],
  crearTareaController
);

// GET /api/tareas?proyectoId=xxx
router.get(
  "/",
  requireAuth,
  [query("proyectoId").notEmpty().withMessage("proyectoId es requerido"), validate],
  listarTareasPorProyectoController
);

// GET /api/tareas/:id
router.get("/:id", requireAuth, obtenerTareaController);

// PUT /api/tareas/:id
router.put(
  "/:id",
  requireAuth,
  [
    body("titulo")
      .optional()
      .notEmpty()
      .withMessage("Título no puede estar vacío"),
    body("estado")
      .optional()
      .isIn(["pendiente", "en_progreso", "completada"])
      .withMessage("Estado inválido"),
    validate,
  ],
  actualizarTareaController
);

// DELETE /api/tareas/:id
router.delete("/:id", requireAuth, eliminarTareaController);

export default router;
