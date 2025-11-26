// backend/src/routes/proyecto.routes.js
import { Router } from "express";
import { body } from "express-validator";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

import {
  crearProyectoController,
  listarProyectosController,
  obtenerProyectoController,
  actualizarProyectoController,
  eliminarProyectoController,
} from "../controllers/proyecto.controller.js";

const router = Router();

// POST /api/proyectos
router.post(
  "/",
  requireAuth,
  [
    body("titulo").notEmpty().withMessage("El título es obligatorio"),
    body("descripcion").notEmpty().withMessage("La descripción es obligatoria"),
    validate,
  ],
  crearProyectoController
);

// GET /api/proyectos
router.get("/", requireAuth, listarProyectosController);

// GET /api/proyectos/:id
router.get("/:id", requireAuth, obtenerProyectoController);

// PUT /api/proyectos/:id
router.put(
  "/:id",
  requireAuth,
  [
    body("titulo")
      .optional()
      .notEmpty()
      .withMessage("El título no puede estar vacío"),
    body("descripcion")
      .optional()
      .notEmpty()
      .withMessage("La descripción no puede estar vacía"),
    validate,
  ],
  actualizarProyectoController
);

// DELETE /api/proyectos/:id
router.delete("/:id", requireAuth, eliminarProyectoController);

export default router;
